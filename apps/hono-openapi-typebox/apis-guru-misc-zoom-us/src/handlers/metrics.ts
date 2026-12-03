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
                toStandardSchemaV1(
                  Type.Object({
                    client_feedbacks: Type.Optional(
                      Type.Array(
                        Type.Object({
                          feedback_id: Type.Optional(Type.String({ description: 'Feedback Id' })),
                          feedback_name: Type.Optional(
                            Type.String({ description: 'Feedback Name' }),
                          ),
                          participants_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of participants that upvoted the feedback.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    from: Type.Optional(
                      Type.String({ format: 'date', description: 'Start date for this report' }),
                    ),
                    to: Type.Optional(
                      Type.String({ format: 'date', description: 'End date for this report' }),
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
                    client_feedbacks: Type.Optional(
                      Type.Array(
                        Type.Object({
                          feedback_id: Type.Optional(Type.String({ description: 'Feedback Id' })),
                          feedback_name: Type.Optional(
                            Type.String({ description: 'Feedback Name' }),
                          ),
                          participants_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of participants that upvoted the feedback.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    from: Type.Optional(
                      Type.String({ format: 'date', description: 'Start date for this report' }),
                    ),
                    to: Type.Optional(
                      Type.String({ format: 'date', description: 'End date for this report' }),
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
          description: '**HTTP Status Code:** `200`<br>\nClient Feedback details returned.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List Zoom meetings client feedback',
      tags: ['Dashboards'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report' }),
                      ),
                    }),
                    Type.Object(
                      {
                        next_page_token: Type.Optional(
                          Type.String({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          }),
                        ),
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The amount of records returns within a single API call. ',
                            default: 30,
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      client_feedback_details: Type.Optional(
                        Type.Array(
                          Type.Object({
                            email: Type.Optional(
                              Type.String({ description: 'Email address of the participant.' }),
                            ),
                            meeting_id: Type.Optional(Type.String({ description: 'Meeting ID' })),
                            participant_name: Type.Optional(
                              Type.String({ description: 'Participant Name' }),
                            ),
                            time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'Time at which the feedback was submitted by the participant.',
                              }),
                            ),
                          }),
                        ),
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
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report' }),
                      ),
                    }),
                    Type.Object(
                      {
                        next_page_token: Type.Optional(
                          Type.String({
                            description:
                              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                          }),
                        ),
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The amount of records returns within a single API call. ',
                            default: 30,
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      client_feedback_details: Type.Optional(
                        Type.Array(
                          Type.Object({
                            email: Type.Optional(
                              Type.String({ description: 'Email address of the participant.' }),
                            ),
                            meeting_id: Type.Optional(Type.String({ description: 'Meeting ID' })),
                            participant_name: Type.Optional(
                              Type.String({ description: 'Participant Name' }),
                            ),
                            time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'Time at which the feedback was submitted by the participant.',
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ feedbackId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(Type.String({ format: 'date' })),
          to: Type.Optional(Type.String({ format: 'date' })),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    client_satisfaction: Type.Optional(
                      Type.Array(
                        Type.Object({
                          date: Type.Optional(
                            Type.String({ format: 'date', description: 'Date of the report.' }),
                          ),
                          good_count: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of "thumbs up" received for this meeting.',
                            }),
                          ),
                          none_count: Type.Optional(
                            Type.Integer({
                              description:
                                "The total number of attendees who didn't submit any response (neither thumbs up nor thumbs down).",
                            }),
                          ),
                          not_good_count: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of "thumbs down" received for this meeting.',
                            }),
                          ),
                          satisfaction_percent: Type.Optional(
                            Type.Integer({
                              description:
                                'Satisfaction Percentage.\nThe satisfaction percentage is calculated as `(good_count + none_count)` / `total_count`.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    from: Type.Optional(
                      Type.String({
                        format: 'date',
                        description: "Start date for this report in 'yyyy-mm-dd' format.",
                      }),
                    ),
                    to: Type.Optional(
                      Type.String({
                        format: 'date',
                        description: "End date for this report in 'yyyy-mm-dd' format.",
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records available across all pages.',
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
                    client_satisfaction: Type.Optional(
                      Type.Array(
                        Type.Object({
                          date: Type.Optional(
                            Type.String({ format: 'date', description: 'Date of the report.' }),
                          ),
                          good_count: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of "thumbs up" received for this meeting.',
                            }),
                          ),
                          none_count: Type.Optional(
                            Type.Integer({
                              description:
                                "The total number of attendees who didn't submit any response (neither thumbs up nor thumbs down).",
                            }),
                          ),
                          not_good_count: Type.Optional(
                            Type.Integer({
                              description:
                                'The total number of "thumbs down" received for this meeting.',
                            }),
                          ),
                          satisfaction_percent: Type.Optional(
                            Type.Integer({
                              description:
                                'Satisfaction Percentage.\nThe satisfaction percentage is calculated as `(good_count + none_count)` / `total_count`.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    from: Type.Optional(
                      Type.String({
                        format: 'date',
                        description: "Start date for this report in 'yyyy-mm-dd' format.",
                      }),
                    ),
                    to: Type.Optional(
                      Type.String({
                        format: 'date',
                        description: "End date for this report in 'yyyy-mm-dd' format.",
                      }),
                    ),
                    total_records: Type.Optional(
                      Type.Integer({
                        description: 'The total number of records available across all pages.',
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(Type.String({ format: 'date' })),
          to: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report.' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report.' }),
                      ),
                    }),
                    Type.Object({
                      crc_ports_usage: Type.Optional(
                        Type.Array(
                          Type.Object({
                            crc_ports_hour_usage: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  hour: Type.Optional(
                                    Type.String({
                                      description:
                                        'Hour in the day, during which the CRC was used. For example if the CRC was used at 11 pm, the value of this field will be 23.',
                                    }),
                                  ),
                                  max_usage: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The maximum number of concurrent ports that are being used in that hour.',
                                    }),
                                  ),
                                  total_usage: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The total number of H.323/SIP connections in that hour.',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                            date_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The date and time of the port usage.',
                              }),
                            ),
                          }),
                        ),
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
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report.' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report.' }),
                      ),
                    }),
                    Type.Object({
                      crc_ports_usage: Type.Optional(
                        Type.Array(
                          Type.Object({
                            crc_ports_hour_usage: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  hour: Type.Optional(
                                    Type.String({
                                      description:
                                        'Hour in the day, during which the CRC was used. For example if the CRC was used at 11 pm, the value of this field will be 23.',
                                    }),
                                  ),
                                  max_usage: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The maximum number of concurrent ports that are being used in that hour.',
                                    }),
                                  ),
                                  total_usage: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The total number of H.323/SIP connections in that hour.',
                                    }),
                                  ),
                                }),
                              ),
                            ),
                            date_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The date and time of the port usage.',
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report.' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report.' }),
                      ),
                    }),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      users: Type.Optional(
                        Type.Array(
                          Type.Object({
                            calls_receive: Type.Optional(
                              Type.Integer({
                                description:
                                  'Total number of instant meeting calls received by the user.',
                              }),
                            ),
                            calls_send: Type.Optional(
                              Type.Integer({
                                description:
                                  'Total number of instant meeting calls made by the user.',
                              }),
                            ),
                            email: Type.Optional(
                              Type.String({ format: 'email', description: 'User email.' }),
                            ),
                            emoji_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of emojis received by the user.',
                              }),
                            ),
                            emoji_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of emojis sent by the user.',
                              }),
                            ),
                            files_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of files received by the user.',
                              }),
                            ),
                            files_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of files sent by the user.',
                              }),
                            ),
                            group_receive: Type.Optional(
                              Type.Integer({
                                description:
                                  'Total number of messages received by the user in channels.',
                              }),
                            ),
                            group_send: Type.Optional(
                              Type.Integer({
                                description:
                                  'Total number of messages sent by the user in channels.',
                              }),
                            ),
                            images_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of images received by the user.',
                              }),
                            ),
                            images_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of images sent by the user.',
                              }),
                            ),
                            total_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of messages received by the user.',
                              }),
                            ),
                            total_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of messages sent by the user.',
                              }),
                            ),
                            user_id: Type.Optional(Type.String({ description: 'User ID.' })),
                            user_name: Type.Optional(
                              Type.String({ description: 'User display name.' }),
                            ),
                            videos_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of video files received by the user. ',
                              }),
                            ),
                            videos_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of video files sent by the user.',
                              }),
                            ),
                            voice_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of voice files received by the user.',
                              }),
                            ),
                            voice_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of voice files sent by the user.',
                              }),
                            ),
                          }),
                        ),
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
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report.' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report.' }),
                      ),
                    }),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      users: Type.Optional(
                        Type.Array(
                          Type.Object({
                            calls_receive: Type.Optional(
                              Type.Integer({
                                description:
                                  'Total number of instant meeting calls received by the user.',
                              }),
                            ),
                            calls_send: Type.Optional(
                              Type.Integer({
                                description:
                                  'Total number of instant meeting calls made by the user.',
                              }),
                            ),
                            email: Type.Optional(
                              Type.String({ format: 'email', description: 'User email.' }),
                            ),
                            emoji_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of emojis received by the user.',
                              }),
                            ),
                            emoji_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of emojis sent by the user.',
                              }),
                            ),
                            files_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of files received by the user.',
                              }),
                            ),
                            files_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of files sent by the user.',
                              }),
                            ),
                            group_receive: Type.Optional(
                              Type.Integer({
                                description:
                                  'Total number of messages received by the user in channels.',
                              }),
                            ),
                            group_send: Type.Optional(
                              Type.Integer({
                                description:
                                  'Total number of messages sent by the user in channels.',
                              }),
                            ),
                            images_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of images received by the user.',
                              }),
                            ),
                            images_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of images sent by the user.',
                              }),
                            ),
                            total_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of messages received by the user.',
                              }),
                            ),
                            total_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of messages sent by the user.',
                              }),
                            ),
                            user_id: Type.Optional(Type.String({ description: 'User ID.' })),
                            user_name: Type.Optional(
                              Type.String({ description: 'User display name.' }),
                            ),
                            videos_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of video files received by the user. ',
                              }),
                            ),
                            videos_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of video files sent by the user.',
                              }),
                            ),
                            voice_receive: Type.Optional(
                              Type.Integer({
                                description: 'Total number of voice files received by the user.',
                              }),
                            ),
                            voice_send: Type.Optional(
                              Type.Integer({
                                description: 'Total number of voice files sent by the user.',
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          from: Type.String({ format: 'date' }),
          to: Type.String({ format: 'date' }),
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
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report' }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({
                          description: 'The number of all records available across pages',
                        }),
                      ),
                    }),
                    Type.Object({
                      zoom_rooms: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(Type.String({ description: 'Zoom Room ID' })),
                            issues_count: Type.Optional(
                              Type.Integer({ description: 'Issue Count of Zoom Room' }),
                            ),
                            room_name: Type.Optional(
                              Type.String({ description: 'Zoom Room Name' }),
                            ),
                          }),
                        ),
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
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report' }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({
                          description: 'The number of all records available across pages',
                        }),
                      ),
                    }),
                    Type.Object({
                      zoom_rooms: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(Type.String({ description: 'Zoom Room ID' })),
                            issues_count: Type.Optional(
                              Type.Integer({ description: 'Issue Count of Zoom Room' }),
                            ),
                            room_name: Type.Optional(
                              Type.String({ description: 'Zoom Room Name' }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report' }),
                      ),
                    }),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      issue_details: Type.Optional(
                        Type.Array(
                          Type.Object({
                            issue: Type.Optional(
                              Type.String({
                                description:
                                  'Zoom Room Issue Detail.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                              }),
                            ),
                            time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Time at which the issue was encountered.',
                              }),
                            ),
                          }),
                        ),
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
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report' }),
                      ),
                    }),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      issue_details: Type.Optional(
                        Type.Array(
                          Type.Object({
                            issue: Type.Optional(
                              Type.String({
                                description:
                                  'Zoom Room Issue Detail.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                              }),
                            ),
                            time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Time at which the issue was encountered.',
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ zoomroomId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.String({ format: 'date' }),
          to: Type.String({ format: 'date' }),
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
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      from: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: "Start date for this report in 'yyyy-mm-dd' format.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: "End date for this report in 'yyyy-mm-dd' format.",
                        }),
                      ),
                    }),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      meetings: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              custom_keys: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    key: Type.Optional(
                                      Type.String({
                                        maxLength: 64,
                                        description: 'Custom key associated with the meeting.',
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.String({
                                        maxLength: 256,
                                        description:
                                          'Value of the custom key associated with the meeting.',
                                      }),
                                    ),
                                  }),
                                  {
                                    maxItems: 10,
                                    description: 'Custom keys and values assigned to the meeting.',
                                  },
                                ),
                              ),
                              dept: Type.Optional(
                                Type.String({ description: 'Department of the host.' }),
                              ),
                              duration: Type.Optional(
                                Type.String({
                                  description:
                                    'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
                                }),
                              ),
                              email: Type.Optional(
                                Type.String({ description: 'Email address of the host.' }),
                              ),
                              end_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Meeting end time.',
                                }),
                              ),
                              has_3rd_party_audio: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                                }),
                              ),
                              has_pstn: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not the PSTN was used in the meeting.',
                                }),
                              ),
                              has_recording: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not the recording feature was used in the meeting. ',
                                }),
                              ),
                              has_screen_share: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not screenshare feature was used in the meeting.',
                                }),
                              ),
                              has_sip: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not someone joined the meeting using SIP.',
                                }),
                              ),
                              has_video: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not video was used in the meeting.',
                                }),
                              ),
                              has_voip: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not VoIP was used in the meeting.',
                                }),
                              ),
                              host: Type.Optional(
                                Type.String({ description: 'Host display name.' }),
                              ),
                              id: Type.Optional(
                                Type.Integer({
                                  description:
                                    '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                                }),
                              ),
                              in_room_participants: Type.Optional(
                                Type.Integer({
                                  description:
                                    'The number of Zoom Room participants in the meeting.',
                                }),
                              ),
                              participants: Type.Optional(
                                Type.Integer({ description: 'Meeting participant count.' }),
                              ),
                              start_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Meeting start time.',
                                }),
                              ),
                              topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                              tracking_fields: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    field: Type.Optional(
                                      Type.String({
                                        maxLength: 64,
                                        description: 'Label of the tracking field.',
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.String({
                                        maxLength: 256,
                                        description: 'Value of the tracking field.',
                                      }),
                                    ),
                                  }),
                                  {
                                    description:
                                      'Tracking fields and values assigned to the meeting.',
                                  },
                                ),
                              ),
                              user_type: Type.Optional(
                                Type.String({ description: 'License type of the user.' }),
                              ),
                              uuid: Type.Optional(
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                                }),
                              ),
                            },
                            { description: 'Meeting metric details.' },
                          ),
                          { description: 'Array of meeting objects.' },
                        ),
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
                    Type.Object({
                      from: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: "Start date for this report in 'yyyy-mm-dd' format.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: "End date for this report in 'yyyy-mm-dd' format.",
                        }),
                      ),
                    }),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      meetings: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              custom_keys: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    key: Type.Optional(
                                      Type.String({
                                        maxLength: 64,
                                        description: 'Custom key associated with the meeting.',
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.String({
                                        maxLength: 256,
                                        description:
                                          'Value of the custom key associated with the meeting.',
                                      }),
                                    ),
                                  }),
                                  {
                                    maxItems: 10,
                                    description: 'Custom keys and values assigned to the meeting.',
                                  },
                                ),
                              ),
                              dept: Type.Optional(
                                Type.String({ description: 'Department of the host.' }),
                              ),
                              duration: Type.Optional(
                                Type.String({
                                  description:
                                    'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
                                }),
                              ),
                              email: Type.Optional(
                                Type.String({ description: 'Email address of the host.' }),
                              ),
                              end_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Meeting end time.',
                                }),
                              ),
                              has_3rd_party_audio: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                                }),
                              ),
                              has_pstn: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not the PSTN was used in the meeting.',
                                }),
                              ),
                              has_recording: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not the recording feature was used in the meeting. ',
                                }),
                              ),
                              has_screen_share: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not screenshare feature was used in the meeting.',
                                }),
                              ),
                              has_sip: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not someone joined the meeting using SIP.',
                                }),
                              ),
                              has_video: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not video was used in the meeting.',
                                }),
                              ),
                              has_voip: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not VoIP was used in the meeting.',
                                }),
                              ),
                              host: Type.Optional(
                                Type.String({ description: 'Host display name.' }),
                              ),
                              id: Type.Optional(
                                Type.Integer({
                                  description:
                                    '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                                }),
                              ),
                              in_room_participants: Type.Optional(
                                Type.Integer({
                                  description:
                                    'The number of Zoom Room participants in the meeting.',
                                }),
                              ),
                              participants: Type.Optional(
                                Type.Integer({ description: 'Meeting participant count.' }),
                              ),
                              start_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Meeting start time.',
                                }),
                              ),
                              topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                              tracking_fields: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    field: Type.Optional(
                                      Type.String({
                                        maxLength: 64,
                                        description: 'Label of the tracking field.',
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.String({
                                        maxLength: 256,
                                        description: 'Value of the tracking field.',
                                      }),
                                    ),
                                  }),
                                  {
                                    description:
                                      'Tracking fields and values assigned to the meeting.',
                                  },
                                ),
                              ),
                              user_type: Type.Optional(
                                Type.String({ description: 'License type of the user.' }),
                              ),
                              uuid: Type.Optional(
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                                }),
                              ),
                            },
                            { description: 'Meeting metric details.' },
                          ),
                          { description: 'Array of meeting objects.' },
                        ),
                      ),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
              default: 'live',
            }),
          ),
          from: Type.String({ format: 'date' }),
          to: Type.String({ format: 'date' }),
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
          next_page_token: Type.Optional(Type.String()),
          include_fields: Type.Optional(Type.Literal('tracking_fields')),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      custom_keys: Type.Optional(
                        Type.Array(
                          Type.Object({
                            key: Type.Optional(
                              Type.String({
                                maxLength: 64,
                                description: 'Custom key associated with the meetinh.',
                              }),
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 256,
                                description: 'Value of the custom key associated with the meeting.',
                              }),
                            ),
                          }),
                          {
                            maxItems: 10,
                            description: 'Custom keys and values assigned to the meeting.',
                          },
                        ),
                      ),
                      dept: Type.Optional(Type.String({ description: 'Department of the host.' })),
                      duration: Type.Optional(Type.String({ description: 'Meeting duration.' })),
                      email: Type.Optional(
                        Type.String({ description: 'Email address of the host.' }),
                      ),
                      end_time: Type.Optional(
                        Type.String({ format: 'date-time', description: 'Meeting end time.' }),
                      ),
                      has_3rd_party_audio: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                        }),
                      ),
                      has_pstn: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not the PSTN was used in the meeting.',
                        }),
                      ),
                      has_recording: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not the recording feature was used in the meeting. ',
                        }),
                      ),
                      has_screen_share: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not screenshare feature was used in the meeting.',
                        }),
                      ),
                      has_sip: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not someone joined the meeting using SIP.',
                        }),
                      ),
                      has_video: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not video was used in the meeting.',
                        }),
                      ),
                      has_voip: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not VoIP was used in the meeting.',
                        }),
                      ),
                      host: Type.Optional(Type.String({ description: 'Host display name.' })),
                      id: Type.Optional(
                        Type.Integer({
                          description:
                            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                        }),
                      ),
                      in_room_participants: Type.Optional(
                        Type.Integer({
                          description: 'The number of Zoom Room participants in the meeting.',
                        }),
                      ),
                      participants: Type.Optional(
                        Type.Integer({ description: 'Meeting participant count.' }),
                      ),
                      start_time: Type.Optional(
                        Type.String({ format: 'date-time', description: 'Meeting start time.' }),
                      ),
                      topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                      user_type: Type.Optional(
                        Type.String({ description: 'License type of the user.' }),
                      ),
                      uuid: Type.Optional(
                        Type.String({
                          format: 'uuid',
                          description:
                            "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                        }),
                      ),
                    },
                    { description: 'Meeting metric details.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      custom_keys: Type.Optional(
                        Type.Array(
                          Type.Object({
                            key: Type.Optional(
                              Type.String({
                                maxLength: 64,
                                description: 'Custom key associated with the meetinh.',
                              }),
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 256,
                                description: 'Value of the custom key associated with the meeting.',
                              }),
                            ),
                          }),
                          {
                            maxItems: 10,
                            description: 'Custom keys and values assigned to the meeting.',
                          },
                        ),
                      ),
                      dept: Type.Optional(Type.String({ description: 'Department of the host.' })),
                      duration: Type.Optional(Type.String({ description: 'Meeting duration.' })),
                      email: Type.Optional(
                        Type.String({ description: 'Email address of the host.' }),
                      ),
                      end_time: Type.Optional(
                        Type.String({ format: 'date-time', description: 'Meeting end time.' }),
                      ),
                      has_3rd_party_audio: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                        }),
                      ),
                      has_pstn: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not the PSTN was used in the meeting.',
                        }),
                      ),
                      has_recording: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not the recording feature was used in the meeting. ',
                        }),
                      ),
                      has_screen_share: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not screenshare feature was used in the meeting.',
                        }),
                      ),
                      has_sip: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not someone joined the meeting using SIP.',
                        }),
                      ),
                      has_video: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not video was used in the meeting.',
                        }),
                      ),
                      has_voip: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not VoIP was used in the meeting.',
                        }),
                      ),
                      host: Type.Optional(Type.String({ description: 'Host display name.' })),
                      id: Type.Optional(
                        Type.Integer({
                          description:
                            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                        }),
                      ),
                      in_room_participants: Type.Optional(
                        Type.Integer({
                          description: 'The number of Zoom Room participants in the meeting.',
                        }),
                      ),
                      participants: Type.Optional(
                        Type.Integer({ description: 'Meeting participant count.' }),
                      ),
                      start_time: Type.Optional(
                        Type.String({ format: 'date-time', description: 'Meeting start time.' }),
                      ),
                      topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                      user_type: Type.Optional(
                        Type.String({ description: 'License type of the user.' }),
                      ),
                      uuid: Type.Optional(
                        Type.String({
                          format: 'uuid',
                          description:
                            "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                        }),
                      ),
                    },
                    { description: 'Meeting metric details.' },
                  ),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
              default: 'live',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      participants: Type.Optional(
                        Type.Array(
                          Type.Object({
                            audio_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Audio quality of the participant.' },
                              ),
                            ),
                            camera: Type.Optional(
                              Type.String({
                                description:
                                  'The type of camera used by participant during the meeting.',
                              }),
                            ),
                            connection_type: Type.Optional(
                              Type.String({ description: 'Participant connection type.' }),
                            ),
                            customer_key: Type.Optional(
                              Type.String({
                                maxLength: 15,
                                description:
                                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                              }),
                            ),
                            data_center: Type.Optional(
                              Type.String({
                                description:
                                  "Data Center where participant's meeting data is stored.",
                              }),
                            ),
                            device: Type.Optional(
                              Type.String({
                                description:
                                  'The type of device using which the participant joined the meeting. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                              }),
                            ),
                            domain: Type.Optional(
                              Type.String({ description: "Participant's PC domain." }),
                            ),
                            email: Type.Optional(
                              Type.String({
                                format: 'email',
                                description: 'Email address of the participant.',
                              }),
                            ),
                            harddisk_id: Type.Optional(
                              Type.String({ description: "Participant's hard disk ID." }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            in_room_participants: Type.Optional(
                              Type.Integer({
                                description: 'The number of participants who joined via Zoom Room.',
                              }),
                            ),
                            ip_address: Type.Optional(
                              Type.String({ description: "Participant's IP address." }),
                            ),
                            join_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The time at which participant joined the meeting.',
                              }),
                            ),
                            leave_reason: Type.Optional(
                              Type.String({
                                description:
                                  'Possible reasons for why participant left the meeting.',
                              }),
                            ),
                            leave_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'The time at which a participant left the meeting. For live meetings, this field will only be returned if a participant has left the ongoing meeting.',
                              }),
                            ),
                            location: Type.Optional(
                              Type.String({ description: "Participant's location." }),
                            ),
                            mac_addr: Type.Optional(
                              Type.String({ description: "Participant's MAC address." }),
                            ),
                            microphone: Type.Optional(
                              Type.String({
                                description:
                                  'The type of Microphone that participant used during the meeting.',
                              }),
                            ),
                            network_type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Wired'),
                                  Type.Literal('Wifi'),
                                  Type.Literal('PPP'),
                                  Type.Literal('Cellular (3G and 4G)'),
                                  Type.Literal('Others'),
                                ],
                                { description: "Participant's network type." },
                              ),
                            ),
                            pc_name: Type.Optional(
                              Type.String({ description: "Name of Participant's PC." }),
                            ),
                            recording: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not recording was used during the meeting.',
                              }),
                            ),
                            registrant_id: Type.Optional(
                              Type.String({
                                description:
                                  'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter. This is not supported for `live` meeting types.',
                              }),
                            ),
                            screen_share_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Screen share quality of the participant.' },
                              ),
                            ),
                            share_application: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not a user selected to share an iPhone/iPad app during the screenshare. ',
                              }),
                            ),
                            share_desktop: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not a user selected to share their desktop during the screenshare. ',
                              }),
                            ),
                            share_whiteboard: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not a user selected to share their whiteboard during the screenshare. ',
                              }),
                            ),
                            speaker: Type.Optional(
                              Type.String({
                                description:
                                  'The type of speaker participant used during the meeting.',
                              }),
                            ),
                            status: Type.Optional(
                              Type.Union(
                                [Type.Literal('in_meeting'), Type.Literal('in_waiting_room')],
                                {
                                  description:
                                    'Indicates whether the participant is in the waiting room or in the meeting. \n\nThe value of this field can be `in_meeting` or `in_waiting_room`.',
                                },
                              ),
                            ),
                            user_id: Type.Optional(
                              Type.String({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                            user_name: Type.Optional(
                              Type.String({ description: 'Participant display name.' }),
                            ),
                            version: Type.Optional(
                              Type.String({ description: "Participant's Zoom Client version." }),
                            ),
                            video_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Video quality of the participant.' },
                              ),
                            ),
                          }),
                          {
                            description:
                              'Array of participant session objects. If a participant left a meeting and rejoined the same meeting, their information will appear multiple times (as many times as they joined the meeting).',
                          },
                        ),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      participants: Type.Optional(
                        Type.Array(
                          Type.Object({
                            audio_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Audio quality of the participant.' },
                              ),
                            ),
                            camera: Type.Optional(
                              Type.String({
                                description:
                                  'The type of camera used by participant during the meeting.',
                              }),
                            ),
                            connection_type: Type.Optional(
                              Type.String({ description: 'Participant connection type.' }),
                            ),
                            customer_key: Type.Optional(
                              Type.String({
                                maxLength: 15,
                                description:
                                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                              }),
                            ),
                            data_center: Type.Optional(
                              Type.String({
                                description:
                                  "Data Center where participant's meeting data is stored.",
                              }),
                            ),
                            device: Type.Optional(
                              Type.String({
                                description:
                                  'The type of device using which the participant joined the meeting. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                              }),
                            ),
                            domain: Type.Optional(
                              Type.String({ description: "Participant's PC domain." }),
                            ),
                            email: Type.Optional(
                              Type.String({
                                format: 'email',
                                description: 'Email address of the participant.',
                              }),
                            ),
                            harddisk_id: Type.Optional(
                              Type.String({ description: "Participant's hard disk ID." }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            in_room_participants: Type.Optional(
                              Type.Integer({
                                description: 'The number of participants who joined via Zoom Room.',
                              }),
                            ),
                            ip_address: Type.Optional(
                              Type.String({ description: "Participant's IP address." }),
                            ),
                            join_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'The time at which participant joined the meeting.',
                              }),
                            ),
                            leave_reason: Type.Optional(
                              Type.String({
                                description:
                                  'Possible reasons for why participant left the meeting.',
                              }),
                            ),
                            leave_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description:
                                  'The time at which a participant left the meeting. For live meetings, this field will only be returned if a participant has left the ongoing meeting.',
                              }),
                            ),
                            location: Type.Optional(
                              Type.String({ description: "Participant's location." }),
                            ),
                            mac_addr: Type.Optional(
                              Type.String({ description: "Participant's MAC address." }),
                            ),
                            microphone: Type.Optional(
                              Type.String({
                                description:
                                  'The type of Microphone that participant used during the meeting.',
                              }),
                            ),
                            network_type: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Wired'),
                                  Type.Literal('Wifi'),
                                  Type.Literal('PPP'),
                                  Type.Literal('Cellular (3G and 4G)'),
                                  Type.Literal('Others'),
                                ],
                                { description: "Participant's network type." },
                              ),
                            ),
                            pc_name: Type.Optional(
                              Type.String({ description: "Name of Participant's PC." }),
                            ),
                            recording: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not recording was used during the meeting.',
                              }),
                            ),
                            registrant_id: Type.Optional(
                              Type.String({
                                description:
                                  'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter. This is not supported for `live` meeting types.',
                              }),
                            ),
                            screen_share_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Screen share quality of the participant.' },
                              ),
                            ),
                            share_application: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not a user selected to share an iPhone/iPad app during the screenshare. ',
                              }),
                            ),
                            share_desktop: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not a user selected to share their desktop during the screenshare. ',
                              }),
                            ),
                            share_whiteboard: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not a user selected to share their whiteboard during the screenshare. ',
                              }),
                            ),
                            speaker: Type.Optional(
                              Type.String({
                                description:
                                  'The type of speaker participant used during the meeting.',
                              }),
                            ),
                            status: Type.Optional(
                              Type.Union(
                                [Type.Literal('in_meeting'), Type.Literal('in_waiting_room')],
                                {
                                  description:
                                    'Indicates whether the participant is in the waiting room or in the meeting. \n\nThe value of this field can be `in_meeting` or `in_waiting_room`.',
                                },
                              ),
                            ),
                            user_id: Type.Optional(
                              Type.String({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                            user_name: Type.Optional(
                              Type.String({ description: 'Participant display name.' }),
                            ),
                            version: Type.Optional(
                              Type.String({ description: "Participant's Zoom Client version." }),
                            ),
                            video_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Video quality of the participant.' },
                              ),
                            ),
                          }),
                          {
                            description:
                              'Array of participant session objects. If a participant left a meeting and rejoined the same meeting, their information will appear multiple times (as many times as they joined the meeting).',
                          },
                        ),
                      ),
                    }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
              default: 'live',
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
          next_page_token: Type.Optional(Type.String()),
          include_fields: Type.Optional(Type.Literal('registrant_id')),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 10,
                              description: 'The number of items per page.',
                              default: 1,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description: 'The number of all records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination object.' },
                      ),
                      Type.Object({
                        participants: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                device: Type.Optional(
                                  Type.String({
                                    description:
                                      'The type of device using which the participant joined the meeting.',
                                  }),
                                ),
                                domain: Type.Optional(
                                  Type.String({ description: "Participant's PC domain." }),
                                ),
                                harddisk_id: Type.Optional(
                                  Type.String({ description: "Participant's hard disk ID." }),
                                ),
                                ip_address: Type.Optional(
                                  Type.String({ description: "Participant's IP address." }),
                                ),
                                join_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      'The time at which participant joined the meeting.',
                                  }),
                                ),
                                leave_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'The time at which participant left the meeting.',
                                  }),
                                ),
                                location: Type.Optional(
                                  Type.String({ description: "Participant's location." }),
                                ),
                                mac_addr: Type.Optional(
                                  Type.String({ description: "Participant's MAC address." }),
                                ),
                                pc_name: Type.Optional(
                                  Type.String({ description: "Participant's PC name." }),
                                ),
                                user_id: Type.Optional(
                                  Type.String({ format: 'uuid', description: 'Participant ID.' }),
                                ),
                                user_name: Type.Optional(
                                  Type.String({ description: 'Participant display name.' }),
                                ),
                                user_qos: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      as_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      as_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      as_input: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      as_output: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      audio_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      audio_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      audio_input: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          { description: 'Quality of Service object.' },
                                        ),
                                      ),
                                      audio_output: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          { description: 'Quality of Service object.' },
                                        ),
                                      ),
                                      cpu_usage: Type.Optional(
                                        Type.Object({
                                          system_max_cpu_usage: Type.Optional(
                                            Type.String({
                                              description: 'System Maximum CPU Usage',
                                            }),
                                          ),
                                          zoom_avg_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Average CPU Usage' }),
                                          ),
                                          zoom_max_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Maximum CPU Usage' }),
                                          ),
                                          zoom_min_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Minimum CPU Usage' }),
                                          ),
                                        }),
                                      ),
                                      date_time: Type.Optional(
                                        Type.String({
                                          format: 'date-time',
                                          description: 'Date-time of QOS',
                                        }),
                                      ),
                                      video_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                          },
                                        ),
                                      ),
                                      video_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      video_input: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      video_output: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                    }),
                                    { description: 'Quality of service provided to the user.' },
                                  ),
                                ),
                                version: Type.Optional(
                                  Type.String({
                                    description: "Participant's Zoom Client version.",
                                  }),
                                ),
                              },
                              { description: 'Participant QOS.' },
                            ),
                            { description: 'Array of user objects.' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'Participant QOS list.' },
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
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 10,
                              description: 'The number of items per page.',
                              default: 1,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description: 'The number of all records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination object.' },
                      ),
                      Type.Object({
                        participants: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                device: Type.Optional(
                                  Type.String({
                                    description:
                                      'The type of device using which the participant joined the meeting.',
                                  }),
                                ),
                                domain: Type.Optional(
                                  Type.String({ description: "Participant's PC domain." }),
                                ),
                                harddisk_id: Type.Optional(
                                  Type.String({ description: "Participant's hard disk ID." }),
                                ),
                                ip_address: Type.Optional(
                                  Type.String({ description: "Participant's IP address." }),
                                ),
                                join_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      'The time at which participant joined the meeting.',
                                  }),
                                ),
                                leave_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'The time at which participant left the meeting.',
                                  }),
                                ),
                                location: Type.Optional(
                                  Type.String({ description: "Participant's location." }),
                                ),
                                mac_addr: Type.Optional(
                                  Type.String({ description: "Participant's MAC address." }),
                                ),
                                pc_name: Type.Optional(
                                  Type.String({ description: "Participant's PC name." }),
                                ),
                                user_id: Type.Optional(
                                  Type.String({ format: 'uuid', description: 'Participant ID.' }),
                                ),
                                user_name: Type.Optional(
                                  Type.String({ description: 'Participant display name.' }),
                                ),
                                user_qos: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      as_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      as_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      as_input: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      as_output: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      audio_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      audio_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      audio_input: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          { description: 'Quality of Service object.' },
                                        ),
                                      ),
                                      audio_output: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          { description: 'Quality of Service object.' },
                                        ),
                                      ),
                                      cpu_usage: Type.Optional(
                                        Type.Object({
                                          system_max_cpu_usage: Type.Optional(
                                            Type.String({
                                              description: 'System Maximum CPU Usage',
                                            }),
                                          ),
                                          zoom_avg_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Average CPU Usage' }),
                                          ),
                                          zoom_max_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Maximum CPU Usage' }),
                                          ),
                                          zoom_min_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Minimum CPU Usage' }),
                                          ),
                                        }),
                                      ),
                                      date_time: Type.Optional(
                                        Type.String({
                                          format: 'date-time',
                                          description: 'Date-time of QOS',
                                        }),
                                      ),
                                      video_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                          },
                                        ),
                                      ),
                                      video_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      video_input: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      video_output: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                    }),
                                    { description: 'Quality of service provided to the user.' },
                                  ),
                                ),
                                version: Type.Optional(
                                  Type.String({
                                    description: "Participant's Zoom Client version.",
                                  }),
                                ),
                              },
                              { description: 'Participant QOS.' },
                            ),
                            { description: 'Array of user objects.' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'Participant QOS list.' },
                  ),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
              default: 'live',
            }),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 10,
                () => 'must be <= 10',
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
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    participants: Type.Optional(
                      Type.Array(
                        Type.Object({
                          date_time: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Date and time at which the feedback was submitted.',
                            }),
                          ),
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the participant.',
                            }),
                          ),
                          quality: Type.Optional(
                            Type.Union([Type.Literal('GOOD'), Type.Literal('NOT GOOD')], {
                              description:
                                'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                            }),
                          ),
                          user_id: Type.Optional(
                            Type.String({ description: 'User ID of the participant.' }),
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
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    participants: Type.Optional(
                      Type.Array(
                        Type.Object({
                          date_time: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Date and time at which the feedback was submitted.',
                            }),
                          ),
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the participant.',
                            }),
                          ),
                          quality: Type.Optional(
                            Type.Union([Type.Literal('GOOD'), Type.Literal('NOT GOOD')], {
                              description:
                                'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                            }),
                          ),
                          user_id: Type.Optional(
                            Type.String({ description: 'User ID of the participant.' }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
              default: 'live',
            }),
          ),
          next_page_token: Type.Optional(Type.String()),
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
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      participants: Type.Optional(
                        Type.Array(
                          Type.Object({
                            details: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  content: Type.Optional(
                                    Type.String({ description: 'Type of content shared.' }),
                                  ),
                                  end_time: Type.Optional(
                                    Type.String({ description: 'End time of sharing.' }),
                                  ),
                                  start_time: Type.Optional(
                                    Type.String({ description: 'Start time of sharing.' }),
                                  ),
                                }),
                                { description: 'Array of sharing and recording details.' },
                              ),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            user_id: Type.Optional(
                              Type.String({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                            user_name: Type.Optional(
                              Type.String({ description: 'Participant display name.' }),
                            ),
                          }),
                          { description: 'Array of participants.' },
                        ),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      participants: Type.Optional(
                        Type.Array(
                          Type.Object({
                            details: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  content: Type.Optional(
                                    Type.String({ description: 'Type of content shared.' }),
                                  ),
                                  end_time: Type.Optional(
                                    Type.String({ description: 'End time of sharing.' }),
                                  ),
                                  start_time: Type.Optional(
                                    Type.String({ description: 'Start time of sharing.' }),
                                  ),
                                }),
                                { description: 'Array of sharing and recording details.' },
                              ),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            user_id: Type.Optional(
                              Type.String({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                            user_name: Type.Optional(
                              Type.String({ description: 'Participant display name.' }),
                            ),
                          }),
                          { description: 'Array of participants.' },
                        ),
                      ),
                    }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ meetingId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
              default: 'live',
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
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      device: Type.Optional(
                        Type.String({
                          description:
                            'The type of device using which the participant joined the meeting.',
                        }),
                      ),
                      domain: Type.Optional(
                        Type.String({ description: "Participant's PC domain." }),
                      ),
                      harddisk_id: Type.Optional(
                        Type.String({ description: "Participant's hard disk ID." }),
                      ),
                      ip_address: Type.Optional(
                        Type.String({ description: "Participant's IP address." }),
                      ),
                      join_time: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The time at which participant joined the meeting.',
                        }),
                      ),
                      leave_time: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The time at which participant left the meeting.',
                        }),
                      ),
                      location: Type.Optional(
                        Type.String({ description: "Participant's location." }),
                      ),
                      mac_addr: Type.Optional(
                        Type.String({ description: "Participant's MAC address." }),
                      ),
                      pc_name: Type.Optional(
                        Type.String({ description: "Participant's PC name." }),
                      ),
                      user_id: Type.Optional(
                        Type.String({ format: 'uuid', description: 'Participant ID.' }),
                      ),
                      user_name: Type.Optional(
                        Type.String({ description: 'Participant display name.' }),
                      ),
                      user_qos: Type.Optional(
                        Type.Array(
                          Type.Object({
                            as_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            as_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            as_input: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            as_output: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            audio_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            audio_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            audio_input: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                { description: 'Quality of Service object.' },
                              ),
                            ),
                            audio_output: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                { description: 'Quality of Service object.' },
                              ),
                            ),
                            cpu_usage: Type.Optional(
                              Type.Object({
                                system_max_cpu_usage: Type.Optional(
                                  Type.String({ description: 'System Maximum CPU Usage' }),
                                ),
                                zoom_avg_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Average CPU Usage' }),
                                ),
                                zoom_max_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Maximum CPU Usage' }),
                                ),
                                zoom_min_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Minimum CPU Usage' }),
                                ),
                              }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ format: 'date-time', description: 'Date-time of QOS' }),
                            ),
                            video_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                },
                              ),
                            ),
                            video_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            video_input: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            video_output: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                          }),
                          { description: 'Quality of service provided to the user.' },
                        ),
                      ),
                      version: Type.Optional(
                        Type.String({ description: "Participant's Zoom Client version." }),
                      ),
                    },
                    { description: 'Participant QOS.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      device: Type.Optional(
                        Type.String({
                          description:
                            'The type of device using which the participant joined the meeting.',
                        }),
                      ),
                      domain: Type.Optional(
                        Type.String({ description: "Participant's PC domain." }),
                      ),
                      harddisk_id: Type.Optional(
                        Type.String({ description: "Participant's hard disk ID." }),
                      ),
                      ip_address: Type.Optional(
                        Type.String({ description: "Participant's IP address." }),
                      ),
                      join_time: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The time at which participant joined the meeting.',
                        }),
                      ),
                      leave_time: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The time at which participant left the meeting.',
                        }),
                      ),
                      location: Type.Optional(
                        Type.String({ description: "Participant's location." }),
                      ),
                      mac_addr: Type.Optional(
                        Type.String({ description: "Participant's MAC address." }),
                      ),
                      pc_name: Type.Optional(
                        Type.String({ description: "Participant's PC name." }),
                      ),
                      user_id: Type.Optional(
                        Type.String({ format: 'uuid', description: 'Participant ID.' }),
                      ),
                      user_name: Type.Optional(
                        Type.String({ description: 'Participant display name.' }),
                      ),
                      user_qos: Type.Optional(
                        Type.Array(
                          Type.Object({
                            as_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            as_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            as_input: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            as_output: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            audio_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            audio_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            audio_input: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                { description: 'Quality of Service object.' },
                              ),
                            ),
                            audio_output: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                { description: 'Quality of Service object.' },
                              ),
                            ),
                            cpu_usage: Type.Optional(
                              Type.Object({
                                system_max_cpu_usage: Type.Optional(
                                  Type.String({ description: 'System Maximum CPU Usage' }),
                                ),
                                zoom_avg_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Average CPU Usage' }),
                                ),
                                zoom_max_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Maximum CPU Usage' }),
                                ),
                                zoom_min_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Minimum CPU Usage' }),
                                ),
                              }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ format: 'date-time', description: 'Date-time of QOS' }),
                            ),
                            video_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                },
                              ),
                            ),
                            video_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            video_input: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            video_output: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                          }),
                          { description: 'Quality of service provided to the user.' },
                        ),
                      ),
                      version: Type.Optional(
                        Type.String({ description: "Participant's Zoom Client version." }),
                      ),
                    },
                    { description: 'Participant QOS.' },
                  ),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ meetingId: Type.String(), participantId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
              default: 'live',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      from: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: "Start date for this report in 'yyyy-mm-dd' format.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: "End date for this report in 'yyyy-mm-dd' format.",
                        }),
                      ),
                    }),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      webinars: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              custom_keys: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    key: Type.Optional(
                                      Type.String({
                                        maxLength: 64,
                                        description: 'Custom key associated with the Webinar.',
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.String({
                                        maxLength: 256,
                                        description:
                                          'Value of the custom key associated with the Webinar.',
                                      }),
                                    ),
                                  }),
                                  {
                                    maxItems: 10,
                                    description: 'Custom keys and values assigned to the Webinar.',
                                  },
                                ),
                              ),
                              dept: Type.Optional(
                                Type.String({ description: 'Department of the host.' }),
                              ),
                              duration: Type.Optional(
                                Type.String({
                                  description:
                                    'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                                }),
                              ),
                              email: Type.Optional(Type.String({ description: 'User email.' })),
                              end_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Webinar end time.',
                                }),
                              ),
                              has_3rd_party_audio: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not TSP was used for the Webinar.',
                                }),
                              ),
                              has_pstn: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not PSTN was used for the Webinar.',
                                }),
                              ),
                              has_recording: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not recording was used for the Webinar.',
                                }),
                              ),
                              has_screen_share: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not screen sharing was used for the Webinar.',
                                }),
                              ),
                              has_sip: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not SIP was used for the Webinar.',
                                }),
                              ),
                              has_video: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not video was used for the Webinar.',
                                }),
                              ),
                              has_voip: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not VoIP was used for the Webinar.',
                                }),
                              ),
                              host: Type.Optional(
                                Type.String({ description: 'User display name.' }),
                              ),
                              id: Type.Optional(
                                Type.Integer({
                                  description:
                                    'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                                }),
                              ),
                              participants: Type.Optional(
                                Type.Integer({ description: 'Webinar participant count.' }),
                              ),
                              start_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Webinar start time.',
                                }),
                              ),
                              topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
                              user_type: Type.Optional(Type.String({ description: 'User type.' })),
                              uuid: Type.Optional(
                                Type.String({ format: 'uuid', description: 'Webinar UUID.' }),
                              ),
                            },
                            { description: 'Webinar metric details.' },
                          ),
                          { description: 'Array of webinar objects.' },
                        ),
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
                    Type.Object({
                      from: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: "Start date for this report in 'yyyy-mm-dd' format.",
                        }),
                      ),
                      to: Type.Optional(
                        Type.String({
                          format: 'date',
                          description: "End date for this report in 'yyyy-mm-dd' format.",
                        }),
                      ),
                    }),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      webinars: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              custom_keys: Type.Optional(
                                Type.Array(
                                  Type.Object({
                                    key: Type.Optional(
                                      Type.String({
                                        maxLength: 64,
                                        description: 'Custom key associated with the Webinar.',
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.String({
                                        maxLength: 256,
                                        description:
                                          'Value of the custom key associated with the Webinar.',
                                      }),
                                    ),
                                  }),
                                  {
                                    maxItems: 10,
                                    description: 'Custom keys and values assigned to the Webinar.',
                                  },
                                ),
                              ),
                              dept: Type.Optional(
                                Type.String({ description: 'Department of the host.' }),
                              ),
                              duration: Type.Optional(
                                Type.String({
                                  description:
                                    'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                                }),
                              ),
                              email: Type.Optional(Type.String({ description: 'User email.' })),
                              end_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Webinar end time.',
                                }),
                              ),
                              has_3rd_party_audio: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not TSP was used for the Webinar.',
                                }),
                              ),
                              has_pstn: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not PSTN was used for the Webinar.',
                                }),
                              ),
                              has_recording: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not recording was used for the Webinar.',
                                }),
                              ),
                              has_screen_share: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not screen sharing was used for the Webinar.',
                                }),
                              ),
                              has_sip: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not SIP was used for the Webinar.',
                                }),
                              ),
                              has_video: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not video was used for the Webinar.',
                                }),
                              ),
                              has_voip: Type.Optional(
                                Type.Boolean({
                                  description:
                                    'Indicates whether or not VoIP was used for the Webinar.',
                                }),
                              ),
                              host: Type.Optional(
                                Type.String({ description: 'User display name.' }),
                              ),
                              id: Type.Optional(
                                Type.Integer({
                                  description:
                                    'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                                }),
                              ),
                              participants: Type.Optional(
                                Type.Integer({ description: 'Webinar participant count.' }),
                              ),
                              start_time: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description: 'Webinar start time.',
                                }),
                              ),
                              topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
                              user_type: Type.Optional(Type.String({ description: 'User type.' })),
                              uuid: Type.Optional(
                                Type.String({ format: 'uuid', description: 'Webinar UUID.' }),
                              ),
                            },
                            { description: 'Webinar metric details.' },
                          ),
                          { description: 'Array of webinar objects.' },
                        ),
                      ),
                    }),
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('live')], { default: 'live' }),
          ),
          from: Type.String({ format: 'date' }),
          to: Type.String({ format: 'date' }),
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
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      custom_keys: Type.Optional(
                        Type.Array(
                          Type.Object({
                            key: Type.Optional(
                              Type.String({
                                maxLength: 64,
                                description: 'Custom key associated with the Webinar.',
                              }),
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 256,
                                description: 'Value of the custom key associated with the Webinar.',
                              }),
                            ),
                          }),
                          {
                            maxItems: 10,
                            description: 'Custom keys and values assigned to the Webinar.',
                          },
                        ),
                      ),
                      dept: Type.Optional(Type.String({ description: 'Department of the host.' })),
                      duration: Type.Optional(
                        Type.String({
                          description:
                            'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                        }),
                      ),
                      email: Type.Optional(Type.String({ description: 'User email.' })),
                      end_time: Type.Optional(
                        Type.String({ format: 'date-time', description: 'Webinar end time.' }),
                      ),
                      has_3rd_party_audio: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not TSP was used for the Webinar.',
                        }),
                      ),
                      has_pstn: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not PSTN was used for the Webinar.',
                        }),
                      ),
                      has_recording: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not recording was used for the Webinar.',
                        }),
                      ),
                      has_screen_share: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not screen sharing was used for the Webinar.',
                        }),
                      ),
                      has_sip: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not SIP was used for the Webinar.',
                        }),
                      ),
                      has_video: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not video was used for the Webinar.',
                        }),
                      ),
                      has_voip: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not VoIP was used for the Webinar.',
                        }),
                      ),
                      host: Type.Optional(Type.String({ description: 'User display name.' })),
                      id: Type.Optional(
                        Type.Integer({
                          description:
                            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                        }),
                      ),
                      participants: Type.Optional(
                        Type.Integer({ description: 'Webinar participant count.' }),
                      ),
                      start_time: Type.Optional(
                        Type.String({ format: 'date-time', description: 'Webinar start time.' }),
                      ),
                      topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
                      user_type: Type.Optional(Type.String({ description: 'User type.' })),
                      uuid: Type.Optional(
                        Type.String({ format: 'uuid', description: 'Webinar UUID.' }),
                      ),
                    },
                    { description: 'Webinar metric details.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      custom_keys: Type.Optional(
                        Type.Array(
                          Type.Object({
                            key: Type.Optional(
                              Type.String({
                                maxLength: 64,
                                description: 'Custom key associated with the Webinar.',
                              }),
                            ),
                            value: Type.Optional(
                              Type.String({
                                maxLength: 256,
                                description: 'Value of the custom key associated with the Webinar.',
                              }),
                            ),
                          }),
                          {
                            maxItems: 10,
                            description: 'Custom keys and values assigned to the Webinar.',
                          },
                        ),
                      ),
                      dept: Type.Optional(Type.String({ description: 'Department of the host.' })),
                      duration: Type.Optional(
                        Type.String({
                          description:
                            'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                        }),
                      ),
                      email: Type.Optional(Type.String({ description: 'User email.' })),
                      end_time: Type.Optional(
                        Type.String({ format: 'date-time', description: 'Webinar end time.' }),
                      ),
                      has_3rd_party_audio: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not TSP was used for the Webinar.',
                        }),
                      ),
                      has_pstn: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not PSTN was used for the Webinar.',
                        }),
                      ),
                      has_recording: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not recording was used for the Webinar.',
                        }),
                      ),
                      has_screen_share: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not screen sharing was used for the Webinar.',
                        }),
                      ),
                      has_sip: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not SIP was used for the Webinar.',
                        }),
                      ),
                      has_video: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not video was used for the Webinar.',
                        }),
                      ),
                      has_voip: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether or not VoIP was used for the Webinar.',
                        }),
                      ),
                      host: Type.Optional(Type.String({ description: 'User display name.' })),
                      id: Type.Optional(
                        Type.Integer({
                          description:
                            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                        }),
                      ),
                      participants: Type.Optional(
                        Type.Integer({ description: 'Webinar participant count.' }),
                      ),
                      start_time: Type.Optional(
                        Type.String({ format: 'date-time', description: 'Webinar start time.' }),
                      ),
                      topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
                      user_type: Type.Optional(Type.String({ description: 'User type.' })),
                      uuid: Type.Optional(
                        Type.String({ format: 'uuid', description: 'Webinar UUID.' }),
                      ),
                    },
                    { description: 'Webinar metric details.' },
                  ),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('live')], { default: 'live' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      participants: Type.Optional(
                        Type.Array(
                          Type.Object({
                            audio_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Audio quality of the participant.' },
                              ),
                            ),
                            connection_type: Type.Optional(
                              Type.String({ description: 'Participant connection type.' }),
                            ),
                            customer_key: Type.Optional(
                              Type.String({
                                maxLength: 15,
                                description:
                                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                              }),
                            ),
                            data_center: Type.Optional(
                              Type.String({ description: 'Participant data center.' }),
                            ),
                            device: Type.Optional(
                              Type.String({
                                description:
                                  '\n\nThe type of device using which the participant joined the webinar. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                              }),
                            ),
                            domain: Type.Optional(
                              Type.String({ description: 'Participant domain.' }),
                            ),
                            email: Type.Optional(
                              Type.String({ description: 'Email address of the participant.' }),
                            ),
                            harddisk_id: Type.Optional(
                              Type.String({ description: 'Participant hard disk ID.' }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            ip_address: Type.Optional(
                              Type.String({ description: 'Participant IP address.' }),
                            ),
                            join_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Participant join time.',
                              }),
                            ),
                            leave_reason: Type.Optional(
                              Type.String({
                                description:
                                  'Possible reasons for why a participant left the Webinar.\n',
                              }),
                            ),
                            leave_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Participant leave time.',
                              }),
                            ),
                            location: Type.Optional(
                              Type.String({ description: 'Participant location.' }),
                            ),
                            mac_addr: Type.Optional(
                              Type.String({ description: 'Participant MAC address.' }),
                            ),
                            microphone: Type.Optional(
                              Type.String({ description: 'Participant microphone.' }),
                            ),
                            network_type: Type.Optional(
                              Type.String({ description: 'Participant network type.' }),
                            ),
                            pc_name: Type.Optional(
                              Type.String({ description: 'Participant PC name.' }),
                            ),
                            recording: Type.Optional(
                              Type.Boolean({ description: 'Participant record?' }),
                            ),
                            registrant_id: Type.Optional(
                              Type.String({
                                description:
                                  'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                              }),
                            ),
                            screen_share_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Screen share quality of the participant.' },
                              ),
                            ),
                            share_application: Type.Optional(
                              Type.Boolean({
                                description: 'Did the participant share an application?',
                              }),
                            ),
                            share_desktop: Type.Optional(
                              Type.Boolean({
                                description: 'Did the participant share their desktop?',
                              }),
                            ),
                            share_whiteboard: Type.Optional(
                              Type.Boolean({
                                description: 'Did the participant share their whiteboard?',
                              }),
                            ),
                            speaker: Type.Optional(
                              Type.String({ description: 'Participant speaker.' }),
                            ),
                            user_id: Type.Optional(
                              Type.String({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                            user_name: Type.Optional(
                              Type.String({ description: 'Participant display name.' }),
                            ),
                            version: Type.Optional(
                              Type.String({ description: 'Participant version.' }),
                            ),
                            video_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Video quality of the participant.' },
                              ),
                            ),
                          }),
                          { description: 'Array of user objects.' },
                        ),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      participants: Type.Optional(
                        Type.Array(
                          Type.Object({
                            audio_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Audio quality of the participant.' },
                              ),
                            ),
                            connection_type: Type.Optional(
                              Type.String({ description: 'Participant connection type.' }),
                            ),
                            customer_key: Type.Optional(
                              Type.String({
                                maxLength: 15,
                                description:
                                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                              }),
                            ),
                            data_center: Type.Optional(
                              Type.String({ description: 'Participant data center.' }),
                            ),
                            device: Type.Optional(
                              Type.String({
                                description:
                                  '\n\nThe type of device using which the participant joined the webinar. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
                              }),
                            ),
                            domain: Type.Optional(
                              Type.String({ description: 'Participant domain.' }),
                            ),
                            email: Type.Optional(
                              Type.String({ description: 'Email address of the participant.' }),
                            ),
                            harddisk_id: Type.Optional(
                              Type.String({ description: 'Participant hard disk ID.' }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            ip_address: Type.Optional(
                              Type.String({ description: 'Participant IP address.' }),
                            ),
                            join_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Participant join time.',
                              }),
                            ),
                            leave_reason: Type.Optional(
                              Type.String({
                                description:
                                  'Possible reasons for why a participant left the Webinar.\n',
                              }),
                            ),
                            leave_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Participant leave time.',
                              }),
                            ),
                            location: Type.Optional(
                              Type.String({ description: 'Participant location.' }),
                            ),
                            mac_addr: Type.Optional(
                              Type.String({ description: 'Participant MAC address.' }),
                            ),
                            microphone: Type.Optional(
                              Type.String({ description: 'Participant microphone.' }),
                            ),
                            network_type: Type.Optional(
                              Type.String({ description: 'Participant network type.' }),
                            ),
                            pc_name: Type.Optional(
                              Type.String({ description: 'Participant PC name.' }),
                            ),
                            recording: Type.Optional(
                              Type.Boolean({ description: 'Participant record?' }),
                            ),
                            registrant_id: Type.Optional(
                              Type.String({
                                description:
                                  'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                              }),
                            ),
                            screen_share_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Screen share quality of the participant.' },
                              ),
                            ),
                            share_application: Type.Optional(
                              Type.Boolean({
                                description: 'Did the participant share an application?',
                              }),
                            ),
                            share_desktop: Type.Optional(
                              Type.Boolean({
                                description: 'Did the participant share their desktop?',
                              }),
                            ),
                            share_whiteboard: Type.Optional(
                              Type.Boolean({
                                description: 'Did the participant share their whiteboard?',
                              }),
                            ),
                            speaker: Type.Optional(
                              Type.String({ description: 'Participant speaker.' }),
                            ),
                            user_id: Type.Optional(
                              Type.String({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                            user_name: Type.Optional(
                              Type.String({ description: 'Participant display name.' }),
                            ),
                            version: Type.Optional(
                              Type.String({ description: 'Participant version.' }),
                            ),
                            video_quality: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal(' '),
                                  Type.Literal('good'),
                                  Type.Literal('fair'),
                                  Type.Literal('poor'),
                                  Type.Literal('bad'),
                                ],
                                { description: 'Video quality of the participant.' },
                              ),
                            ),
                          }),
                          { description: 'Array of user objects.' },
                        ),
                      ),
                    }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('live')], { default: 'live' }),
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
          next_page_token: Type.Optional(Type.String()),
          include_fields: Type.Optional(Type.Literal('registrant_id')),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(
                            Type.String({
                              description:
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 10,
                              description: 'The number of items per page.',
                              default: 1,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description: 'The number of all records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination object.' },
                      ),
                      Type.Object({
                        participants: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                device: Type.Optional(
                                  Type.String({
                                    description:
                                      'The type of device using which the participant joined the meeting.',
                                  }),
                                ),
                                domain: Type.Optional(
                                  Type.String({ description: "Participant's PC domain." }),
                                ),
                                harddisk_id: Type.Optional(
                                  Type.String({ description: "Participant's hard disk ID." }),
                                ),
                                ip_address: Type.Optional(
                                  Type.String({ description: "Participant's IP address." }),
                                ),
                                join_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      'The time at which participant joined the meeting.',
                                  }),
                                ),
                                leave_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'The time at which participant left the meeting.',
                                  }),
                                ),
                                location: Type.Optional(
                                  Type.String({ description: "Participant's location." }),
                                ),
                                mac_addr: Type.Optional(
                                  Type.String({ description: "Participant's MAC address." }),
                                ),
                                pc_name: Type.Optional(
                                  Type.String({ description: "Participant's PC name." }),
                                ),
                                user_id: Type.Optional(
                                  Type.String({ format: 'uuid', description: 'Participant ID.' }),
                                ),
                                user_name: Type.Optional(
                                  Type.String({ description: 'Participant display name.' }),
                                ),
                                user_qos: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      as_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      as_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      as_input: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      as_output: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      audio_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      audio_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      audio_input: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          { description: 'Quality of Service object.' },
                                        ),
                                      ),
                                      audio_output: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          { description: 'Quality of Service object.' },
                                        ),
                                      ),
                                      cpu_usage: Type.Optional(
                                        Type.Object({
                                          system_max_cpu_usage: Type.Optional(
                                            Type.String({
                                              description: 'System Maximum CPU Usage',
                                            }),
                                          ),
                                          zoom_avg_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Average CPU Usage' }),
                                          ),
                                          zoom_max_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Maximum CPU Usage' }),
                                          ),
                                          zoom_min_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Minimum CPU Usage' }),
                                          ),
                                        }),
                                      ),
                                      date_time: Type.Optional(
                                        Type.String({
                                          format: 'date-time',
                                          description: 'Date-time of QOS',
                                        }),
                                      ),
                                      video_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                          },
                                        ),
                                      ),
                                      video_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      video_input: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      video_output: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                    }),
                                    { description: 'Quality of service provided to the user.' },
                                  ),
                                ),
                                version: Type.Optional(
                                  Type.String({
                                    description: "Participant's Zoom Client version.",
                                  }),
                                ),
                              },
                              { description: 'Participant QOS.' },
                            ),
                            { description: 'Array of user objects.' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'Participant QOS list.' },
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
                                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
                            }),
                          ),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_size: Type.Optional(
                            Type.Integer({
                              maximum: 10,
                              description: 'The number of items per page.',
                              default: 1,
                            }),
                          ),
                          total_records: Type.Optional(
                            Type.Integer({
                              description: 'The number of all records available across pages.',
                            }),
                          ),
                        },
                        { description: 'Pagination object.' },
                      ),
                      Type.Object({
                        participants: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                device: Type.Optional(
                                  Type.String({
                                    description:
                                      'The type of device using which the participant joined the meeting.',
                                  }),
                                ),
                                domain: Type.Optional(
                                  Type.String({ description: "Participant's PC domain." }),
                                ),
                                harddisk_id: Type.Optional(
                                  Type.String({ description: "Participant's hard disk ID." }),
                                ),
                                ip_address: Type.Optional(
                                  Type.String({ description: "Participant's IP address." }),
                                ),
                                join_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description:
                                      'The time at which participant joined the meeting.',
                                  }),
                                ),
                                leave_time: Type.Optional(
                                  Type.String({
                                    format: 'date-time',
                                    description: 'The time at which participant left the meeting.',
                                  }),
                                ),
                                location: Type.Optional(
                                  Type.String({ description: "Participant's location." }),
                                ),
                                mac_addr: Type.Optional(
                                  Type.String({ description: "Participant's MAC address." }),
                                ),
                                pc_name: Type.Optional(
                                  Type.String({ description: "Participant's PC name." }),
                                ),
                                user_id: Type.Optional(
                                  Type.String({ format: 'uuid', description: 'Participant ID.' }),
                                ),
                                user_name: Type.Optional(
                                  Type.String({ description: 'Participant display name.' }),
                                ),
                                user_qos: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      as_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      as_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      as_input: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      as_output: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      audio_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      audio_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      audio_input: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          { description: 'Quality of Service object.' },
                                        ),
                                      ),
                                      audio_output: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          { description: 'Quality of Service object.' },
                                        ),
                                      ),
                                      cpu_usage: Type.Optional(
                                        Type.Object({
                                          system_max_cpu_usage: Type.Optional(
                                            Type.String({
                                              description: 'System Maximum CPU Usage',
                                            }),
                                          ),
                                          zoom_avg_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Average CPU Usage' }),
                                          ),
                                          zoom_max_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Maximum CPU Usage' }),
                                          ),
                                          zoom_min_cpu_usage: Type.Optional(
                                            Type.String({ description: 'Zoom Minimum CPU Usage' }),
                                          ),
                                        }),
                                      ),
                                      date_time: Type.Optional(
                                        Type.String({
                                          format: 'date-time',
                                          description: 'Date-time of QOS',
                                        }),
                                      ),
                                      video_device_from_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                          },
                                        ),
                                      ),
                                      video_device_to_crc: Type.Optional(
                                        Type.Object(
                                          {
                                            avg_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                              }),
                                            ),
                                            bitrate: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                              }),
                                            ),
                                            jitter: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            latency: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                              }),
                                            ),
                                            max_loss: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                          },
                                        ),
                                      ),
                                      video_input: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                      video_output: Type.Optional(
                                        Type.Intersect(
                                          [
                                            Type.Object(
                                              {
                                                avg_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                                  }),
                                                ),
                                                bitrate: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                                  }),
                                                ),
                                                jitter: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                latency: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                                  }),
                                                ),
                                                max_loss: Type.Optional(
                                                  Type.String({
                                                    description:
                                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                                  }),
                                                ),
                                              },
                                              { description: 'Quality of Service object.' },
                                            ),
                                            Type.Object({
                                              frame_rate: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                                }),
                                              ),
                                              resolution: Type.Optional(
                                                Type.String({
                                                  description:
                                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                                }),
                                              ),
                                            }),
                                          ],
                                          { description: 'Quality of service object.' },
                                        ),
                                      ),
                                    }),
                                    { description: 'Quality of service provided to the user.' },
                                  ),
                                ),
                                version: Type.Optional(
                                  Type.String({
                                    description: "Participant's Zoom Client version.",
                                  }),
                                ),
                              },
                              { description: 'Participant QOS.' },
                            ),
                            { description: 'Array of user objects.' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'Participant QOS list.' },
                  ),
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
            "**HTTP Status Code:** `404`<br>\n**Error Code:** `3001`<br>\nThis webinar's detail is not available or the Webinar ID is not valid.<br>\nThis webinar has not ended yet.",
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List webinar participant QoS',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('live')], { default: 'live' }),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 10,
                () => 'must be <= 10',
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
                toStandardSchemaV1(
                  Type.Object({
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    participants: Type.Optional(
                      Type.Array(
                        Type.Object({
                          date_time: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Date and time at which the feedback was submitted.',
                            }),
                          ),
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the participant.',
                            }),
                          ),
                          quality: Type.Optional(
                            Type.Union([Type.Literal('GOOD'), Type.Literal('NOT GOOD')], {
                              description:
                                'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                            }),
                          ),
                          user_id: Type.Optional(
                            Type.String({ description: 'User ID of the participant.' }),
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
                    next_page_token: Type.Optional(
                      Type.String({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Type.Optional(
                      Type.Integer({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    participants: Type.Optional(
                      Type.Array(
                        Type.Object({
                          date_time: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Date and time at which the feedback was submitted.',
                            }),
                          ),
                          email: Type.Optional(
                            Type.String({
                              format: 'email',
                              description: 'Email address of the participant.',
                            }),
                          ),
                          quality: Type.Optional(
                            Type.Union([Type.Literal('GOOD'), Type.Literal('NOT GOOD')], {
                              description:
                                'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
                            }),
                          ),
                          user_id: Type.Optional(
                            Type.String({ description: 'User ID of the participant.' }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
              default: 'live',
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
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      participants: Type.Optional(
                        Type.Array(
                          Type.Object({
                            details: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  content: Type.Optional(
                                    Type.String({ description: 'Type of content shared.' }),
                                  ),
                                  end_time: Type.Optional(
                                    Type.String({ description: 'End time of sharing.' }),
                                  ),
                                  start_time: Type.Optional(
                                    Type.String({ description: 'Start time of sharing.' }),
                                  ),
                                }),
                                { description: 'Array of sharing and recording details.' },
                              ),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            user_id: Type.Optional(
                              Type.String({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                            user_name: Type.Optional(
                              Type.String({ description: 'Participant display name.' }),
                            ),
                          }),
                          { description: 'Array of participants.' },
                        ),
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
                        page_size: Type.Optional(
                          Type.Integer({
                            maximum: 300,
                            description: 'The number of records returned within a single API call.',
                            default: 30,
                          }),
                        ),
                        total_records: Type.Optional(
                          Type.Integer({
                            description: 'The number of all records available across pages.',
                          }),
                        ),
                      },
                      { description: 'Pagination object.' },
                    ),
                    Type.Object({
                      participants: Type.Optional(
                        Type.Array(
                          Type.Object({
                            details: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  content: Type.Optional(
                                    Type.String({ description: 'Type of content shared.' }),
                                  ),
                                  end_time: Type.Optional(
                                    Type.String({ description: 'End time of sharing.' }),
                                  ),
                                  start_time: Type.Optional(
                                    Type.String({ description: 'Start time of sharing.' }),
                                  ),
                                }),
                                { description: 'Array of sharing and recording details.' },
                              ),
                            ),
                            id: Type.Optional(
                              Type.String({
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            user_id: Type.Optional(
                              Type.String({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                            user_name: Type.Optional(
                              Type.String({ description: 'Participant display name.' }),
                            ),
                          }),
                          { description: 'Array of participants.' },
                        ),
                      ),
                    }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ webinarId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('live')], { default: 'live' }),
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
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      device: Type.Optional(
                        Type.String({
                          description:
                            'The type of device using which the participant joined the meeting.',
                        }),
                      ),
                      domain: Type.Optional(
                        Type.String({ description: "Participant's PC domain." }),
                      ),
                      harddisk_id: Type.Optional(
                        Type.String({ description: "Participant's hard disk ID." }),
                      ),
                      ip_address: Type.Optional(
                        Type.String({ description: "Participant's IP address." }),
                      ),
                      join_time: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The time at which participant joined the meeting.',
                        }),
                      ),
                      leave_time: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The time at which participant left the meeting.',
                        }),
                      ),
                      location: Type.Optional(
                        Type.String({ description: "Participant's location." }),
                      ),
                      mac_addr: Type.Optional(
                        Type.String({ description: "Participant's MAC address." }),
                      ),
                      pc_name: Type.Optional(
                        Type.String({ description: "Participant's PC name." }),
                      ),
                      user_id: Type.Optional(
                        Type.String({ format: 'uuid', description: 'Participant ID.' }),
                      ),
                      user_name: Type.Optional(
                        Type.String({ description: 'Participant display name.' }),
                      ),
                      user_qos: Type.Optional(
                        Type.Array(
                          Type.Object({
                            as_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            as_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            as_input: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            as_output: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            audio_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            audio_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            audio_input: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                { description: 'Quality of Service object.' },
                              ),
                            ),
                            audio_output: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                { description: 'Quality of Service object.' },
                              ),
                            ),
                            cpu_usage: Type.Optional(
                              Type.Object({
                                system_max_cpu_usage: Type.Optional(
                                  Type.String({ description: 'System Maximum CPU Usage' }),
                                ),
                                zoom_avg_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Average CPU Usage' }),
                                ),
                                zoom_max_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Maximum CPU Usage' }),
                                ),
                                zoom_min_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Minimum CPU Usage' }),
                                ),
                              }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ format: 'date-time', description: 'Date-time of QOS' }),
                            ),
                            video_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                },
                              ),
                            ),
                            video_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            video_input: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            video_output: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                          }),
                          { description: 'Quality of service provided to the user.' },
                        ),
                      ),
                      version: Type.Optional(
                        Type.String({ description: "Participant's Zoom Client version." }),
                      ),
                    },
                    { description: 'Participant QOS.' },
                  ),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      device: Type.Optional(
                        Type.String({
                          description:
                            'The type of device using which the participant joined the meeting.',
                        }),
                      ),
                      domain: Type.Optional(
                        Type.String({ description: "Participant's PC domain." }),
                      ),
                      harddisk_id: Type.Optional(
                        Type.String({ description: "Participant's hard disk ID." }),
                      ),
                      ip_address: Type.Optional(
                        Type.String({ description: "Participant's IP address." }),
                      ),
                      join_time: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The time at which participant joined the meeting.',
                        }),
                      ),
                      leave_time: Type.Optional(
                        Type.String({
                          format: 'date-time',
                          description: 'The time at which participant left the meeting.',
                        }),
                      ),
                      location: Type.Optional(
                        Type.String({ description: "Participant's location." }),
                      ),
                      mac_addr: Type.Optional(
                        Type.String({ description: "Participant's MAC address." }),
                      ),
                      pc_name: Type.Optional(
                        Type.String({ description: "Participant's PC name." }),
                      ),
                      user_id: Type.Optional(
                        Type.String({ format: 'uuid', description: 'Participant ID.' }),
                      ),
                      user_name: Type.Optional(
                        Type.String({ description: 'Participant display name.' }),
                      ),
                      user_qos: Type.Optional(
                        Type.Array(
                          Type.Object({
                            as_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            as_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            as_input: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            as_output: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            audio_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            audio_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            audio_input: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                { description: 'Quality of Service object.' },
                              ),
                            ),
                            audio_output: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                { description: 'Quality of Service object.' },
                              ),
                            ),
                            cpu_usage: Type.Optional(
                              Type.Object({
                                system_max_cpu_usage: Type.Optional(
                                  Type.String({ description: 'System Maximum CPU Usage' }),
                                ),
                                zoom_avg_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Average CPU Usage' }),
                                ),
                                zoom_max_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Maximum CPU Usage' }),
                                ),
                                zoom_min_cpu_usage: Type.Optional(
                                  Type.String({ description: 'Zoom Minimum CPU Usage' }),
                                ),
                              }),
                            ),
                            date_time: Type.Optional(
                              Type.String({ format: 'date-time', description: 'Date-time of QOS' }),
                            ),
                            video_device_from_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                                },
                              ),
                            ),
                            video_device_to_crc: Type.Optional(
                              Type.Object(
                                {
                                  avg_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                    }),
                                  ),
                                  bitrate: Type.Optional(
                                    Type.String({
                                      description:
                                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                    }),
                                  ),
                                  jitter: Type.Optional(
                                    Type.String({
                                      description:
                                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  latency: Type.Optional(
                                    Type.String({
                                      description:
                                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                    }),
                                  ),
                                  max_loss: Type.Optional(
                                    Type.String({
                                      description:
                                        'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                                },
                              ),
                            ),
                            video_input: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                            video_output: Type.Optional(
                              Type.Intersect(
                                [
                                  Type.Object(
                                    {
                                      avg_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                        }),
                                      ),
                                      bitrate: Type.Optional(
                                        Type.String({
                                          description:
                                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                        }),
                                      ),
                                      jitter: Type.Optional(
                                        Type.String({
                                          description:
                                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      latency: Type.Optional(
                                        Type.String({
                                          description:
                                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                        }),
                                      ),
                                      max_loss: Type.Optional(
                                        Type.String({
                                          description:
                                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                        }),
                                      ),
                                    },
                                    { description: 'Quality of Service object.' },
                                  ),
                                  Type.Object({
                                    frame_rate: Type.Optional(
                                      Type.String({
                                        description:
                                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                      }),
                                    ),
                                    resolution: Type.Optional(
                                      Type.String({
                                        description:
                                          'The number of pixels in each dimension that can be displayed by your video camera.',
                                      }),
                                    ),
                                  }),
                                ],
                                { description: 'Quality of service object.' },
                              ),
                            ),
                          }),
                          { description: 'Quality of service provided to the user.' },
                        ),
                      ),
                      version: Type.Optional(
                        Type.String({ description: "Participant's Zoom Client version." }),
                      ),
                    },
                    { description: 'Participant QOS.' },
                  ),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ webinarId: Type.String(), participantId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('past'), Type.Literal('live')], { default: 'live' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect(
                    [
                      Type.Object(
                        {
                          next_page_token: Type.Optional(Type.String()),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description: 'The page number of the current results.',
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
                        zoom_rooms: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                account_type: Type.Optional(
                                  Type.String({ description: 'Zoom room email type.' }),
                                ),
                                calender_name: Type.Optional(
                                  Type.String({ description: 'Zoom calendar name.' }),
                                ),
                                camera: Type.Optional(
                                  Type.String({ description: 'Zoom room camera.' }),
                                ),
                                device_ip: Type.Optional(
                                  Type.String({ description: 'Zoom room device IP.' }),
                                ),
                                email: Type.Optional(
                                  Type.String({ description: 'Zoom room email.' }),
                                ),
                                health: Type.Optional(Type.String()),
                                id: Type.Optional(Type.String({ description: 'Zoom room ID.' })),
                                issues: Type.Optional(
                                  Type.Array(Type.String(), { description: 'Zoom Room issues.' }),
                                ),
                                last_start_time: Type.Optional(
                                  Type.String({ description: 'Zoom room last start time.' }),
                                ),
                                location: Type.Optional(
                                  Type.String({ description: 'Zoom room location.' }),
                                ),
                                microphone: Type.Optional(
                                  Type.String({ description: 'Zoom room microphone.' }),
                                ),
                                room_name: Type.Optional(
                                  Type.String({ description: 'Zoom room name.' }),
                                ),
                                speaker: Type.Optional(
                                  Type.String({ description: 'Zoom room speaker.' }),
                                ),
                                status: Type.Optional(
                                  Type.String({ description: 'Zoom room status.' }),
                                ),
                              },
                              { description: 'Zoom room.' },
                            ),
                            { description: 'Array of Zoom Rooms' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'Zoom Room List' },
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
                          next_page_token: Type.Optional(Type.String()),
                          page_count: Type.Optional(
                            Type.Integer({
                              description: 'The number of pages returned for the request made.',
                            }),
                          ),
                          page_number: Type.Optional(
                            Type.Integer({
                              description: 'The page number of the current results.',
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
                        zoom_rooms: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                account_type: Type.Optional(
                                  Type.String({ description: 'Zoom room email type.' }),
                                ),
                                calender_name: Type.Optional(
                                  Type.String({ description: 'Zoom calendar name.' }),
                                ),
                                camera: Type.Optional(
                                  Type.String({ description: 'Zoom room camera.' }),
                                ),
                                device_ip: Type.Optional(
                                  Type.String({ description: 'Zoom room device IP.' }),
                                ),
                                email: Type.Optional(
                                  Type.String({ description: 'Zoom room email.' }),
                                ),
                                health: Type.Optional(Type.String()),
                                id: Type.Optional(Type.String({ description: 'Zoom room ID.' })),
                                issues: Type.Optional(
                                  Type.Array(Type.String(), { description: 'Zoom Room issues.' }),
                                ),
                                last_start_time: Type.Optional(
                                  Type.String({ description: 'Zoom room last start time.' }),
                                ),
                                location: Type.Optional(
                                  Type.String({ description: 'Zoom room location.' }),
                                ),
                                microphone: Type.Optional(
                                  Type.String({ description: 'Zoom room microphone.' }),
                                ),
                                room_name: Type.Optional(
                                  Type.String({ description: 'Zoom room name.' }),
                                ),
                                speaker: Type.Optional(
                                  Type.String({ description: 'Zoom room speaker.' }),
                                ),
                                status: Type.Optional(
                                  Type.String({ description: 'Zoom room status.' }),
                                ),
                              },
                              { description: 'Zoom room.' },
                            ),
                            { description: 'Array of Zoom Rooms' },
                          ),
                        ),
                      }),
                    ],
                    { description: 'Zoom Room List' },
                  ),
                ),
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
      toStandardSchemaV1(
        Type.Object({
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report' }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({
                          description: 'The number of all records available across pages',
                        }),
                      ),
                    }),
                    Type.Object({
                      issues: Type.Optional(
                        Type.Array(
                          Type.Object({
                            issue_name: Type.Optional(
                              Type.String({
                                description:
                                  'Issue Name.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                              }),
                            ),
                            zoom_rooms_count: Type.Optional(
                              Type.Integer({ description: 'Zoom Room Count of Issue' }),
                            ),
                          }),
                        ),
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
                    Type.Object({
                      from: Type.Optional(
                        Type.String({ format: 'date', description: 'Start date for this report' }),
                      ),
                      to: Type.Optional(
                        Type.String({ format: 'date', description: 'End date for this report' }),
                      ),
                      total_records: Type.Optional(
                        Type.Integer({
                          description: 'The number of all records available across pages',
                        }),
                      ),
                    }),
                    Type.Object({
                      issues: Type.Optional(
                        Type.Array(
                          Type.Object({
                            issue_name: Type.Optional(
                              Type.String({
                                description:
                                  'Issue Name.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
                              }),
                            ),
                            zoom_rooms_count: Type.Optional(
                              Type.Integer({ description: 'Zoom Room Count of Issue' }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ from: Type.String({ format: 'date' }), to: Type.String({ format: 'date' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        account_type: Type.Optional(
                          Type.String({ description: 'Zoom room email type.' }),
                        ),
                        calender_name: Type.Optional(
                          Type.String({ description: 'Zoom calendar name.' }),
                        ),
                        camera: Type.Optional(Type.String({ description: 'Zoom room camera.' })),
                        device_ip: Type.Optional(
                          Type.String({ description: 'Zoom room device IP.' }),
                        ),
                        email: Type.Optional(Type.String({ description: 'Zoom room email.' })),
                        health: Type.Optional(
                          Type.String({ description: 'Health of the Zoom Room.' }),
                        ),
                        id: Type.Optional(Type.String({ description: 'Zoom room ID.' })),
                        issues: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Issues encountered by the Zoom Room.',
                          }),
                        ),
                        last_start_time: Type.Optional(
                          Type.String({ description: 'Zoom room last start time.' }),
                        ),
                        location: Type.Optional(
                          Type.String({ description: 'Zoom room location.' }),
                        ),
                        microphone: Type.Optional(
                          Type.String({ description: 'Zoom room microphone.' }),
                        ),
                        room_name: Type.Optional(Type.String({ description: 'Zoom room name.' })),
                        speaker: Type.Optional(Type.String({ description: 'Zoom room speaker.' })),
                        status: Type.Optional(Type.String({ description: 'Zoom room status.' })),
                      },
                      { description: 'Zoom room.' },
                    ),
                    Type.Object({
                      live_meeting: Type.Optional(
                        Type.Object(
                          {
                            custom_keys: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  key: Type.Optional(
                                    Type.String({
                                      maxLength: 64,
                                      description: 'Custom key associated with the meetinh.',
                                    }),
                                  ),
                                  value: Type.Optional(
                                    Type.String({
                                      maxLength: 256,
                                      description:
                                        'Value of the custom key associated with the meeting.',
                                    }),
                                  ),
                                }),
                                {
                                  maxItems: 10,
                                  description: 'Custom keys and values assigned to the meeting.',
                                },
                              ),
                            ),
                            dept: Type.Optional(
                              Type.String({ description: 'Department of the host.' }),
                            ),
                            duration: Type.Optional(
                              Type.String({ description: 'Meeting duration.' }),
                            ),
                            email: Type.Optional(
                              Type.String({ description: 'Email address of the host.' }),
                            ),
                            end_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Meeting end time.',
                              }),
                            ),
                            has_3rd_party_audio: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                              }),
                            ),
                            has_pstn: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not the PSTN was used in the meeting.',
                              }),
                            ),
                            has_recording: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not the recording feature was used in the meeting. ',
                              }),
                            ),
                            has_screen_share: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not screenshare feature was used in the meeting.',
                              }),
                            ),
                            has_sip: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not someone joined the meeting using SIP.',
                              }),
                            ),
                            has_video: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not video was used in the meeting.',
                              }),
                            ),
                            has_voip: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not VoIP was used in the meeting.',
                              }),
                            ),
                            host: Type.Optional(Type.String({ description: 'Host display name.' })),
                            id: Type.Optional(
                              Type.Integer({
                                description:
                                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                              }),
                            ),
                            in_room_participants: Type.Optional(
                              Type.Integer({
                                description: 'The number of Zoom Room participants in the meeting.',
                              }),
                            ),
                            participants: Type.Optional(
                              Type.Integer({ description: 'Meeting participant count.' }),
                            ),
                            start_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Meeting start time.',
                              }),
                            ),
                            topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                            user_type: Type.Optional(
                              Type.String({ description: 'License type of the user.' }),
                            ),
                            uuid: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                description:
                                  "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                              }),
                            ),
                          },
                          { description: 'Meeting metric details.' },
                        ),
                      ),
                      past_meetings: Type.Optional(
                        Type.Intersect([
                          Type.Object({
                            from: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: "Start date for this report in 'yyyy-mm-dd' format.",
                              }),
                            ),
                            to: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: "End date for this report in 'yyyy-mm-dd' format.",
                              }),
                            ),
                          }),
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
                              page_size: Type.Optional(
                                Type.Integer({
                                  maximum: 300,
                                  description:
                                    'The number of records returned within a single API call.',
                                  default: 30,
                                }),
                              ),
                              total_records: Type.Optional(
                                Type.Integer({
                                  description: 'The number of all records available across pages.',
                                }),
                              ),
                            },
                            { description: 'Pagination object.' },
                          ),
                          Type.Object({
                            meetings: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    custom_keys: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          key: Type.Optional(
                                            Type.String({
                                              maxLength: 64,
                                              description:
                                                'Custom key associated with the meetinh.',
                                            }),
                                          ),
                                          value: Type.Optional(
                                            Type.String({
                                              maxLength: 256,
                                              description:
                                                'Value of the custom key associated with the meeting.',
                                            }),
                                          ),
                                        }),
                                        {
                                          maxItems: 10,
                                          description:
                                            'Custom keys and values assigned to the meeting.',
                                        },
                                      ),
                                    ),
                                    dept: Type.Optional(
                                      Type.String({ description: 'Department of the host.' }),
                                    ),
                                    duration: Type.Optional(
                                      Type.String({ description: 'Meeting duration.' }),
                                    ),
                                    email: Type.Optional(
                                      Type.String({ description: 'Email address of the host.' }),
                                    ),
                                    end_time: Type.Optional(
                                      Type.String({
                                        format: 'date-time',
                                        description: 'Meeting end time.',
                                      }),
                                    ),
                                    has_3rd_party_audio: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                                      }),
                                    ),
                                    has_pstn: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not the PSTN was used in the meeting.',
                                      }),
                                    ),
                                    has_recording: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not the recording feature was used in the meeting. ',
                                      }),
                                    ),
                                    has_screen_share: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not screenshare feature was used in the meeting.',
                                      }),
                                    ),
                                    has_sip: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not someone joined the meeting using SIP.',
                                      }),
                                    ),
                                    has_video: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not video was used in the meeting.',
                                      }),
                                    ),
                                    has_voip: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not VoIP was used in the meeting.',
                                      }),
                                    ),
                                    host: Type.Optional(
                                      Type.String({ description: 'Host display name.' }),
                                    ),
                                    id: Type.Optional(
                                      Type.Integer({
                                        description:
                                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                                      }),
                                    ),
                                    in_room_participants: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'The number of Zoom Room participants in the meeting.',
                                      }),
                                    ),
                                    participants: Type.Optional(
                                      Type.Integer({ description: 'Meeting participant count.' }),
                                    ),
                                    start_time: Type.Optional(
                                      Type.String({
                                        format: 'date-time',
                                        description: 'Meeting start time.',
                                      }),
                                    ),
                                    topic: Type.Optional(
                                      Type.String({ description: 'Meeting topic.' }),
                                    ),
                                    user_type: Type.Optional(
                                      Type.String({ description: 'License type of the user.' }),
                                    ),
                                    uuid: Type.Optional(
                                      Type.String({
                                        format: 'uuid',
                                        description:
                                          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                                      }),
                                    ),
                                  },
                                  { description: 'Meeting metric details.' },
                                ),
                                { description: 'Array of meeting objects.' },
                              ),
                            ),
                          }),
                        ]),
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
                    Type.Object(
                      {
                        account_type: Type.Optional(
                          Type.String({ description: 'Zoom room email type.' }),
                        ),
                        calender_name: Type.Optional(
                          Type.String({ description: 'Zoom calendar name.' }),
                        ),
                        camera: Type.Optional(Type.String({ description: 'Zoom room camera.' })),
                        device_ip: Type.Optional(
                          Type.String({ description: 'Zoom room device IP.' }),
                        ),
                        email: Type.Optional(Type.String({ description: 'Zoom room email.' })),
                        health: Type.Optional(
                          Type.String({ description: 'Health of the Zoom Room.' }),
                        ),
                        id: Type.Optional(Type.String({ description: 'Zoom room ID.' })),
                        issues: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Issues encountered by the Zoom Room.',
                          }),
                        ),
                        last_start_time: Type.Optional(
                          Type.String({ description: 'Zoom room last start time.' }),
                        ),
                        location: Type.Optional(
                          Type.String({ description: 'Zoom room location.' }),
                        ),
                        microphone: Type.Optional(
                          Type.String({ description: 'Zoom room microphone.' }),
                        ),
                        room_name: Type.Optional(Type.String({ description: 'Zoom room name.' })),
                        speaker: Type.Optional(Type.String({ description: 'Zoom room speaker.' })),
                        status: Type.Optional(Type.String({ description: 'Zoom room status.' })),
                      },
                      { description: 'Zoom room.' },
                    ),
                    Type.Object({
                      live_meeting: Type.Optional(
                        Type.Object(
                          {
                            custom_keys: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  key: Type.Optional(
                                    Type.String({
                                      maxLength: 64,
                                      description: 'Custom key associated with the meetinh.',
                                    }),
                                  ),
                                  value: Type.Optional(
                                    Type.String({
                                      maxLength: 256,
                                      description:
                                        'Value of the custom key associated with the meeting.',
                                    }),
                                  ),
                                }),
                                {
                                  maxItems: 10,
                                  description: 'Custom keys and values assigned to the meeting.',
                                },
                              ),
                            ),
                            dept: Type.Optional(
                              Type.String({ description: 'Department of the host.' }),
                            ),
                            duration: Type.Optional(
                              Type.String({ description: 'Meeting duration.' }),
                            ),
                            email: Type.Optional(
                              Type.String({ description: 'Email address of the host.' }),
                            ),
                            end_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Meeting end time.',
                              }),
                            ),
                            has_3rd_party_audio: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                              }),
                            ),
                            has_pstn: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not the PSTN was used in the meeting.',
                              }),
                            ),
                            has_recording: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not the recording feature was used in the meeting. ',
                              }),
                            ),
                            has_screen_share: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not screenshare feature was used in the meeting.',
                              }),
                            ),
                            has_sip: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not someone joined the meeting using SIP.',
                              }),
                            ),
                            has_video: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not video was used in the meeting.',
                              }),
                            ),
                            has_voip: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether or not VoIP was used in the meeting.',
                              }),
                            ),
                            host: Type.Optional(Type.String({ description: 'Host display name.' })),
                            id: Type.Optional(
                              Type.Integer({
                                description:
                                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                              }),
                            ),
                            in_room_participants: Type.Optional(
                              Type.Integer({
                                description: 'The number of Zoom Room participants in the meeting.',
                              }),
                            ),
                            participants: Type.Optional(
                              Type.Integer({ description: 'Meeting participant count.' }),
                            ),
                            start_time: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Meeting start time.',
                              }),
                            ),
                            topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                            user_type: Type.Optional(
                              Type.String({ description: 'License type of the user.' }),
                            ),
                            uuid: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                description:
                                  "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                              }),
                            ),
                          },
                          { description: 'Meeting metric details.' },
                        ),
                      ),
                      past_meetings: Type.Optional(
                        Type.Intersect([
                          Type.Object({
                            from: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: "Start date for this report in 'yyyy-mm-dd' format.",
                              }),
                            ),
                            to: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: "End date for this report in 'yyyy-mm-dd' format.",
                              }),
                            ),
                          }),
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
                              page_size: Type.Optional(
                                Type.Integer({
                                  maximum: 300,
                                  description:
                                    'The number of records returned within a single API call.',
                                  default: 30,
                                }),
                              ),
                              total_records: Type.Optional(
                                Type.Integer({
                                  description: 'The number of all records available across pages.',
                                }),
                              ),
                            },
                            { description: 'Pagination object.' },
                          ),
                          Type.Object({
                            meetings: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    custom_keys: Type.Optional(
                                      Type.Array(
                                        Type.Object({
                                          key: Type.Optional(
                                            Type.String({
                                              maxLength: 64,
                                              description:
                                                'Custom key associated with the meetinh.',
                                            }),
                                          ),
                                          value: Type.Optional(
                                            Type.String({
                                              maxLength: 256,
                                              description:
                                                'Value of the custom key associated with the meeting.',
                                            }),
                                          ),
                                        }),
                                        {
                                          maxItems: 10,
                                          description:
                                            'Custom keys and values assigned to the meeting.',
                                        },
                                      ),
                                    ),
                                    dept: Type.Optional(
                                      Type.String({ description: 'Department of the host.' }),
                                    ),
                                    duration: Type.Optional(
                                      Type.String({ description: 'Meeting duration.' }),
                                    ),
                                    email: Type.Optional(
                                      Type.String({ description: 'Email address of the host.' }),
                                    ),
                                    end_time: Type.Optional(
                                      Type.String({
                                        format: 'date-time',
                                        description: 'Meeting end time.',
                                      }),
                                    ),
                                    has_3rd_party_audio: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                                      }),
                                    ),
                                    has_pstn: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not the PSTN was used in the meeting.',
                                      }),
                                    ),
                                    has_recording: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not the recording feature was used in the meeting. ',
                                      }),
                                    ),
                                    has_screen_share: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not screenshare feature was used in the meeting.',
                                      }),
                                    ),
                                    has_sip: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not someone joined the meeting using SIP.',
                                      }),
                                    ),
                                    has_video: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not video was used in the meeting.',
                                      }),
                                    ),
                                    has_voip: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'Indicates whether or not VoIP was used in the meeting.',
                                      }),
                                    ),
                                    host: Type.Optional(
                                      Type.String({ description: 'Host display name.' }),
                                    ),
                                    id: Type.Optional(
                                      Type.Integer({
                                        description:
                                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                                      }),
                                    ),
                                    in_room_participants: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'The number of Zoom Room participants in the meeting.',
                                      }),
                                    ),
                                    participants: Type.Optional(
                                      Type.Integer({ description: 'Meeting participant count.' }),
                                    ),
                                    start_time: Type.Optional(
                                      Type.String({
                                        format: 'date-time',
                                        description: 'Meeting start time.',
                                      }),
                                    ),
                                    topic: Type.Optional(
                                      Type.String({ description: 'Meeting topic.' }),
                                    ),
                                    user_type: Type.Optional(
                                      Type.String({ description: 'License type of the user.' }),
                                    ),
                                    uuid: Type.Optional(
                                      Type.String({
                                        format: 'uuid',
                                        description:
                                          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                                      }),
                                    ),
                                  },
                                  { description: 'Meeting metric details.' },
                                ),
                                { description: 'Array of meeting objects.' },
                              ),
                            ),
                          }),
                        ]),
                      ),
                    }),
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ zoomroomId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.String({ format: 'date' }),
          to: Type.String({ format: 'date' }),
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
          next_page_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
