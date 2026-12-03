import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const reportHandler = new Hono()
  .get(
    '/report/activities',
    describeRoute({
      description:
        'Retrieve a list of sign in / sign out activity logs [report](https://support.zoom.us/hc/en-us/articles/201363213-Getting-Started-with-Reports) of users under a Zoom account.<br>\n**Prerequisites**<br>\n* Pro or higher plan.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'reportSignInSignOutActivities',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n            "email": "sfkjsldfhjdsf@dskjflhdsf.com",\n            "time": "2019-09-15T20:56:09Z",\n            "type": "Sign in",\n            "ip_address": "38.99.100.6",\n            "client_type": "Browser",\n            "version": "-"\n        },\n        {\n            "email": "dfdsfdfdf@gidfdfdl.com",\n            "time": "2019-09-15T19:13:41Z",\n            "type": "Sign in",\n            "ip_address": "38.99.100.6",\n            "client_type": "Browser",\n            "version": "-"\n        },\n        {\n            "email": "fdfdfdf@gfdgfdgdsfg.com",\n            "time": "2019-09-15T18:50:15Z",\n            "type": "Sign out",\n            "ip_address": "38.99.100.6",\n            "client_type": "Browser",\n            "version": "-"\n        }',
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    activity_logs: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          client_type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The client interface type using which the activity was performed.',
                            }),
                          ),
                          email: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Email address of the user used for the activity. ',
                            }),
                          ),
                          ip_address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "The IP address of the user's device.",
                            }),
                          ),
                          time: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Time during which the activity occurred. ',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The type of activity: <br>`Sign in`: Sign in activity by user.<br>`Sign out`: Sign out activity by user.',
                            }),
                          ),
                          version: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Zoom client version of the user.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of activity logs.' }),
                    ),
                    from: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Start date from which you want the activity logs report to be generated.',
                      }),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Next page token is used to paginate through large result sets.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    to: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'End date until which you want the activity logs report to be generated',
                      }),
                    ),
                  }).annotate({ description: 'Report object' }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    activity_logs: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          client_type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The client interface type using which the activity was performed.',
                            }),
                          ),
                          email: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Email address of the user used for the activity. ',
                            }),
                          ),
                          ip_address: Schema.optionalKey(
                            Schema.String.annotate({
                              description: "The IP address of the user's device.",
                            }),
                          ),
                          time: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Time during which the activity occurred. ',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The type of activity: <br>`Sign in`: Sign in activity by user.<br>`Sign out`: Sign out activity by user.',
                            }),
                          ),
                          version: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Zoom client version of the user.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of activity logs.' }),
                    ),
                    from: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Start date from which you want the activity logs report to be generated.',
                      }),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Next page token is used to paginate through large result sets.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    to: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'End date until which you want the activity logs report to be generated',
                      }),
                    ),
                  }).annotate({ description: 'Report object' }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nSuccess',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get sign In / sign out activity report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page_size: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/cloud_recording',
    describeRoute({
      description:
        'Retrieve cloud recording usage report for a specified period. You can only get cloud recording reports that is one day ealier than the current date and for the most recent period of 6 months. The date gap between from and to dates should be smaller or equal to 30 days. <br>\n**Prerequisites**<br>\n* Pro or higher plan.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'reportCloudRecording',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    cloud_recording_storage: [
                      { date: '2019-09-14', free_usage: '1 GB', plan_usage: '0', usage: '29 MB' },
                    ],
                    from: '2019-09-14',
                    to: '2019-09-14',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      from: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'Start date for this report' }),
                      ),
                      to: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'End date for this report' }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      cloud_recording_storage: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            date: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Date of the usage' }),
                            ),
                            free_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Free storage' }),
                            ),
                            plan_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Paid storage' }),
                            ),
                            usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Storage used on the date' }),
                            ),
                          }),
                        ).annotate({ description: 'Array of cloud usage objects' }),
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
                      from: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'Start date for this report' }),
                      ),
                      to: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'End date for this report' }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      cloud_recording_storage: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            date: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Date of the usage' }),
                            ),
                            free_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Free storage' }),
                            ),
                            plan_usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Paid storage' }),
                            ),
                            usage: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Storage used on the date' }),
                            ),
                          }),
                        ).annotate({ description: 'Array of cloud usage objects' }),
                      ),
                    }).fields,
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nCloud Recording Report Returned',
        },
        '300': {
          description: '**HTTP Status Code:** `300`<br>\nOnly provide report in recent 6 months',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get cloud recording usage report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/daily',
    describeRoute({
      description:
        'Retrieve daily report to access the account-wide usage of Zoom services for each day in a given month. It lists the number of new users, meetings, participants, and meeting minutes.<br>\n**Prerequisites**<br>\n* Pro or higher plan.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`',
      operationId: 'reportDaily',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    dates: [
                      {
                        date: '2019-06-01',
                        meeting_minutes: 100,
                        meetings: 10,
                        new_users: 3,
                        participants: 20,
                      },
                      {
                        date: '2019-06-02',
                        meeting_minutes: 200,
                        meetings: 20,
                        new_users: 0,
                        participants: 80,
                      },
                      {
                        date: '2019-06-03',
                        meeting_minutes: 380,
                        meetings: 35,
                        new_users: 10,
                        participants: 100,
                      },
                    ],
                    month: 6,
                    year: 2019,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    dates: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({ description: 'Date for this object.' }),
                          ),
                          meeting_minutes: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of meeting minutes on this date.',
                            }),
                          ),
                          meetings: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of meetings on this date.',
                            }),
                          ),
                          new_users: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of new users on this date.',
                            }),
                          ),
                          participants: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of participants on this date.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of date objects.' }),
                    ),
                    month: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Month for this report.',
                      }),
                    ),
                    year: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Year for this report.',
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
                    dates: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({ description: 'Date for this object.' }),
                          ),
                          meeting_minutes: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of meeting minutes on this date.',
                            }),
                          ),
                          meetings: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of meetings on this date.',
                            }),
                          ),
                          new_users: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of new users on this date.',
                            }),
                          ),
                          participants: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Number of participants on this date.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of date objects.' }),
                    ),
                    month: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Month for this report.',
                      }),
                    ),
                    year: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Year for this report.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nDaily report retrieved.<br>\nThis is only available for paid accounts:{accountId}.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `300`<br> \nDaily report can only be provided for a month that falls within the recent 6 months.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get daily usage report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          month: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/meetings/:meetingId',
    describeRoute({
      description:
        'Get a detailed report for a past meeting. <br>\n**Scopes:** `report:read:admin`<br>\n\\\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan.<br>\n ',
      operationId: 'reportMeetingDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    duration: 11,
                    end_time: '2019-08-14T09:05:19.754Z',
                    id: 1000000,
                    participants_count: 4,
                    start_time: '2019-07-14T09:05:19.754Z',
                    topic: 'Awesome meeting',
                    total_minutes: 11,
                    tracking_fields: [{ field: 'Meeting Purpose', value: 'Sales' }],
                    type: 2,
                    user_email: 'officia@sdhgdfgh.fsdfs',
                    user_name: 'officia',
                    uuid: 'sfsdfsdfc6122222d',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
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
                    dept: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Department of the host.' }),
                    ),
                    duration: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Meeting duration.',
                      }),
                    ),
                    end_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting end time.' }),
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
                    participants_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of meeting participants.',
                      }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting start time.' }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Meeting topic.' }),
                    ),
                    total_minutes: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Number of meeting minutes. This represents the total amount of meeting minutes attended by each participant including the host, for meetings hosted by the user. For instance if there were one host(named A) and one participant(named B) in a meeting, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Meeting Attendance Minutes of A + Total Meeting Attendance Minutes of B',
                      }),
                    ),
                    tracking_fields: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Tracking fields type.' }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Tracking fields value.' }),
                          ),
                        }),
                      ).annotate({ description: 'Tracking fields.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Meeting type.',
                      }),
                    ),
                    user_email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'User email.' }),
                    ),
                    user_name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'User display name.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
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
                    dept: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Department of the host.' }),
                    ),
                    duration: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Meeting duration.',
                      }),
                    ),
                    end_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting end time.' }),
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
                    participants_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of meeting participants.',
                      }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting start time.' }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Meeting topic.' }),
                    ),
                    total_minutes: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Number of meeting minutes. This represents the total amount of meeting minutes attended by each participant including the host, for meetings hosted by the user. For instance if there were one host(named A) and one participant(named B) in a meeting, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Meeting Attendance Minutes of A + Total Meeting Attendance Minutes of B',
                      }),
                    ),
                    tracking_fields: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Tracking fields type.' }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Tracking fields value.' }),
                          ),
                        }),
                      ).annotate({ description: 'Tracking fields.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Meeting type.',
                      }),
                    ),
                    user_email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'User email.' }),
                    ),
                    user_name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'User display name.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeeting details returned.<br>\nThis is only available for paid account.',
        },
        '300': {
          description:
            '**HTTP Status Code:** `300`<br>\nCan not access meeting information:{meetingId}.',
        },
        '400': { description: '**HTTP Status Code:** `400`<br>\nBad request<br>' },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting ID not found.<br>\n**Error Code:** `3001`<br>\nMeeting {meetingId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get meeting detail reports',
      tags: ['Reports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/meetings/:meetingId/participants',
    describeRoute({
      description:
        'Get participant report for a past meeting.<br><br>\n**Scopes:** `report:read:admin`<br>\n\\\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan.<br>\n ',
      operationId: 'reportMeetingParticipants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: '',
                    page_count: '1',
                    page_size: '30',
                    participants: [
                      {
                        duration: '20:00',
                        id: 'dskfjladjskfl',
                        join_time: '2019-02-01T12:34:12.660Z',
                        leave_time: '2019-03-01T12:34:12.660Z',
                        name: 'Riya',
                        user_email: 'riya@jdfghsdfgsd.fdjfhdf',
                        user_id: 'sdfjkldsfdfgdfg',
                      },
                    ],
                    total_records: '1',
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
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned within a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of all records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination object.' }).fields,
                    ...Schema.Struct({
                      participants: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            customer_key: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 15, {
                                  expected: 'a string of at most 15 characters',
                                }),
                              ).annotate({
                                description:
                                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                              }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Participant duration.',
                              }),
                            ),
                            failover: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicates if failover happened during the meeting.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.check(Schema.isUUID()).annotate({
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank..',
                              }),
                            ),
                            join_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Participant join time.' }),
                            ),
                            leave_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Participant leave time.' }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Participant display name.' }),
                            ),
                            registrant_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                              }),
                            ),
                            user_email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Participant email.' }),
                            ),
                            user_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of meeting participant objects.' }),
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
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned within a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of all records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination object.' }).fields,
                    ...Schema.Struct({
                      participants: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            customer_key: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 15, {
                                  expected: 'a string of at most 15 characters',
                                }),
                              ).annotate({
                                description:
                                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                              }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Participant duration.',
                              }),
                            ),
                            failover: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicates if failover happened during the meeting.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.check(Schema.isUUID()).annotate({
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank..',
                              }),
                            ),
                            join_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Participant join time.' }),
                            ),
                            leave_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Participant leave time.' }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Participant display name.' }),
                            ),
                            registrant_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
                              }),
                            ),
                            user_email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Participant email.' }),
                            ),
                            user_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of meeting participant objects.' }),
                      ),
                    }).fields,
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeeting participants report returned.<br>\nThis is only available for paid account.',
        },
        '300': {
          description:
            '**HTTP Status Code:** `300`<br>Cannot access meeting information:{meetingId}.<br>\nThe next page token is either invalid or has expired.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting ID not found.<br>\n**Error Code:** `3001`<br>\nMeeting  {MeetingId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get meeting participant reports',
      tags: ['Reports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          next_page_token: Schema.optionalKey(Schema.String),
          include_fields: Schema.optionalKey(Schema.Literal('registrant_id')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/meetings/:meetingId/polls',
    describeRoute({
      description:
        'Retrieve a report of [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) results for a past meeting. <br><br>\n**Scopes:** `report:read:admin`<br>\n\\\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan.<br>\n ',
      operationId: 'reportMeetingPolls',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 123456,
                    questions: [
                      {
                        email: 'myemail@jksdlfkjdf.djfk',
                        name: 'Sam S',
                        question_details: [{ answer: 'I am wonderful.', question: 'How are you?' }],
                      },
                    ],
                    start_time: '2019-02-01T12:34:12.660Z',
                    status: 'ended',
                    title: 'Learn something new',
                    uuid: 'gsdjfhsdfkhjdsf',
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
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Participant email.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Participant display name.<br> If "anonymous" option is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                answer: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Given answer.' }),
                                ),
                                date_time: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'Date and time at which the answer to the poll was submitted.',
                                  }),
                                ),
                                polling_id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Unique identifier of the poll.',
                                  }),
                                ),
                                question: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Asked question.' }),
                                ),
                              }),
                            ).annotate({ description: 'Array of questions from user.' }),
                          ),
                        }),
                      ).annotate({ description: 'Array of meeting question objects.' }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting start time.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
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
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Participant email.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Participant display name.<br> If "anonymous" option is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                answer: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Given answer.' }),
                                ),
                                date_time: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'Date and time at which the answer to the poll was submitted.',
                                  }),
                                ),
                                polling_id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Unique identifier of the poll.',
                                  }),
                                ),
                                question: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Asked question.' }),
                                ),
                              }),
                            ).annotate({ description: 'Array of questions from user.' }),
                          ),
                        }),
                      ).annotate({ description: 'Array of meeting question objects.' }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting start time.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeeting polls report returned.<br>\nThis is only available for paid account:{accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting ID not found.<br>\n**Error Code:** `3001`<br>\nMeeting  {meetingId} not found or has expired.<br>\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get meeting poll reports',
      tags: ['Reports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ meetingId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/operationlogs',
    describeRoute({
      description:
        'The [Operations Logs](https://support.zoom.us/hc/en-us/articles/360032748331-Operation-Logs) report allows you to audit admin and user activity, such as adding a new user, changing account settings, and deleting recordings.<br>\nUse this API to retrieve operation logs report for a specified period of time.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or higher plan.',
      operationId: 'reportOperationLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2019-08-14',
                    next_page_token: 'czxcxdvxvddc',
                    operation_logs: [
                      {
                        action: 'Update',
                        category_type: 'User',
                        operation_detail: 'Activate User sjkfhdsf@jdfgkhgd.com ',
                        operator: 'someuser@sfksfhksdfsf.com',
                        time: '2019-08-20T19:09:01Z',
                      },
                      {
                        action: 'Update',
                        category_type: 'User',
                        operation_detail: 'Deactivate User mynewemail@jdfkdshfhjdsf.ffasdm ',
                        operator: 'anotheruser@sfhidshfidshufds.com',
                        time: '2019-08-20T18:59:56Z',
                      },
                    ],
                    page_size: 30,
                    to: '2019-09-14',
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
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                        }),
                      ),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The amount of records returns within a single API call. ',
                        }),
                    }).annotate({ description: 'Pagination object.' }).fields,
                    ...Schema.Struct({
                      operation_logs: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            action: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Action' }),
                            ),
                            category_type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Category type' }),
                            ),
                            operation_detail: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Operation detail' }),
                            ),
                            operator: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The user who performed the operation.',
                              }),
                            ),
                            time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description: 'The time at which the operation was performed.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of operation log objects' }),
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
                      next_page_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
                        }),
                      ),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The amount of records returns within a single API call. ',
                        }),
                    }).annotate({ description: 'Pagination object.' }).fields,
                    ...Schema.Struct({
                      operation_logs: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            action: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Action' }),
                            ),
                            category_type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Category type' }),
                            ),
                            operation_detail: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Operation detail' }),
                            ),
                            operator: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The user who performed the operation.',
                              }),
                            ),
                            time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description: 'The time at which the operation was performed.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of operation log objects' }),
                      ),
                    }).fields,
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nOperation Logs Report Returned',
        },
        '300': {
          description: '**HTTP Status Code:** `300`<br>Only provide report in recent 6 months',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get operation logs report',
      tags: ['Reports'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
          next_page_token: Schema.optionalKey(Schema.String),
          category_type: Schema.optionalKey(
            Schema.Literals([
              'all',
              'user',
              'user_settings',
              'account',
              'billing',
              'im',
              'recording',
              'phone_contacts',
              'webinar',
              'sub_account',
              'role',
              'zoom_rooms',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/telephone',
    describeRoute({
      description:
        'The [telephone report](https://support.zoom.us/hc/en-us/articles/206514816-Telephone-reports) allows you to view who dialed into meetings via phone (Audio Conferencing or SIP Connected Audio) and which number they dialed into and other details. Use this API to get telephone report for a specified period of time.\n\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>**Prerequisites:**<br>\n* Pro or higher plan.',
      operationId: 'reportTelephone',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "from": "2019-06-20",\n  "to": "2019-07-20",\n  "page_count": 1,\n  "page_number": 1,\n  "page_size": 30,\n  "total_records": 1,\n  "telephony_usage": [\n    {\n      "meeting_id": 00000,\n      "phone_number": "000002001",\n      "host_name": "minim c",\n      "host_email": "nadhkasdg@jdskfhdsf.hjhj",\n      "dept": "Billing",\n      "start_time": "2019-07-15T23:24:52Z",\n      "end_time": "2019-07-15T23:30:19Z",\n      "duration": 6,\n      "total": 11,\n      "country_name": "nulla laboris cillum",\n      "meeting_type": "voluptate",\n      "call_in_number": "occaecat et reprehenderit"\n    }\n  ]\n}',
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      from: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'Start date for this report.' }),
                      ),
                      next_page_token: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({ description: 'The page number of the current results.' }),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      to: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'End date for this report.' }),
                      ),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      telephony_usage: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            call_in_number: Schema.optionalKey(
                              Schema.String.annotate({ description: "Caller's call-in number." }),
                            ),
                            country_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Country name.' }),
                            ),
                            dept: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User department.' }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Call leg duration',
                              }),
                            ),
                            end_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Call leg end time' }),
                            ),
                            host_email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User email.' }),
                            ),
                            host_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The user ID of the meeting host.',
                              }),
                            ),
                            host_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User display name.' }),
                            ),
                            meeting_id: Schema.optionalKey(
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
                            meeting_type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Meeting type.' }),
                            ),
                            phone_number: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Toll-free telephone number. ',
                              }),
                            ),
                            rate: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'Calling rate for the telephone call.',
                              }),
                            ),
                            signaled_number: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The number that is signaled to Zoom. ',
                              }),
                            ),
                            start_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Call leg start time' }),
                            ),
                            total: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'Total cost (USD) for Call Out. Calculated as plan rate by duration.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literals([
                                'toll-free',
                                'call-out',
                                'call-in',
                                'US toll-number',
                                'global toll-number',
                                'premium',
                                'premium call-in',
                              ]).annotate({ description: 'Call type.' }),
                            ),
                            uuid: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Meeting UUID.' }),
                            ),
                          }),
                        ).annotate({ description: 'Array of telephony objects.' }),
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
                      from: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'Start date for this report.' }),
                      ),
                      next_page_token: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({ description: 'The page number of the current results.' }),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      to: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'End date for this report.' }),
                      ),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      telephony_usage: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            call_in_number: Schema.optionalKey(
                              Schema.String.annotate({ description: "Caller's call-in number." }),
                            ),
                            country_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Country name.' }),
                            ),
                            dept: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User department.' }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Call leg duration',
                              }),
                            ),
                            end_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Call leg end time' }),
                            ),
                            host_email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User email.' }),
                            ),
                            host_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The user ID of the meeting host.',
                              }),
                            ),
                            host_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User display name.' }),
                            ),
                            meeting_id: Schema.optionalKey(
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
                            meeting_type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Meeting type.' }),
                            ),
                            phone_number: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Toll-free telephone number. ',
                              }),
                            ),
                            rate: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'Calling rate for the telephone call.',
                              }),
                            ),
                            signaled_number: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The number that is signaled to Zoom. ',
                              }),
                            ),
                            start_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Call leg start time' }),
                            ),
                            total: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'Total cost (USD) for Call Out. Calculated as plan rate by duration.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Literals([
                                'toll-free',
                                'call-out',
                                'call-in',
                                'US toll-number',
                                'global toll-number',
                                'premium',
                                'premium call-in',
                              ]).annotate({ description: 'Call type.' }),
                            ),
                            uuid: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Meeting UUID.' }),
                            ),
                          }),
                        ).annotate({ description: 'Array of telephony objects.' }),
                      ),
                    }).fields,
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nTelephone report returned.<br>\nThis is only available for paid account:{accountId}.<br>\nThe requested report cannot be generated for this account because this account has not subscribed to toll-free audio conference plan.<br>\nToll Report feature must be enabled to perform this action. Contact the Zoom Support team for help.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get telephone reports',
      tags: ['Reports'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 3]))),
          ),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
  .get(
    '/report/users',
    describeRoute({
      description:
        'A user is considered to be an active host during the month specified in the "from" and "to" range, if the user has hosted at least one meeting during this period. If the user didn\'t host any meetings during this period, the user is considered to be inactive.<br>The Active Hosts report displays a list of meetings, participants, and meeting minutes for a specific time range, up to one month. The month should fall within the last six months.<br>The Inactive Hosts report pulls a list of users who were not active during a specific period of time. \nUse this API to retrieve an active or inactive host report for a specified period of time. The time range for the report is limited to a month and the month should fall under the past six months. <br>You can specify the type of report and date range using the query parameters.<br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or higher plan.',
      operationId: 'reportUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    from: '2019-08-14',
                    page_count: 1,
                    page_number: 1,
                    page_size: 30,
                    to: '2019-09-14',
                    total_meeting_minutes: 10,
                    total_meetings: 2,
                    total_participants: 10,
                    total_records: 3,
                    users: [
                      {
                        create_time: '2019-09-13T16:20:30Z',
                        dept: '',
                        email: 'reag12343@gmail.com',
                        id: 'BzBAAAAAAAfprg',
                        last_client_version: '4.4.1242.0623(win)',
                        last_login_time: '2019-09-13T16:21:40Z',
                        meeting_minutes: 5,
                        meetings: 1,
                        participants: 5,
                        type: 1,
                        user_name: 'cbcvbvcbvbc',
                      },
                      {
                        create_time: '2019-07-23T00:27:34Z',
                        dept: 'Business',
                        email: 'mynewemailgoog@gmail.com',
                        id: '0CAAAAA6jxcA',
                        last_client_version: '4.4.1242.0623(win)',
                        last_login_time: '2019-07-23T00:28:00Z',
                        meeting_minutes: 0,
                        meetings: 0,
                        participants: 0,
                        type: 1,
                        user_name: 'xgdzgdfg',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      from: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'Start date for this report.' }),
                      ),
                      next_page_token: Schema.optionalKey(Schema.String),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({ description: 'The page number of the current results.' }),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      to: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'End date for this report.' }),
                      ),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      total_meeting_minutes: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of meeting minutes for this range.',
                        }),
                      ),
                      total_meetings: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of meetings for this range.',
                        }),
                      ),
                      total_participants: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of participants for this range.',
                        }),
                      ),
                      users: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            custom_attributes: Schema.optionalKey(
                              Schema.Struct({
                                key: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Identifier for the custom attribute.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Name of the custom attribute.',
                                  }),
                                ),
                                value: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Value of the custom attribute.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Custom attribute(s) that have been assigned to the user.',
                              }),
                            ),
                            dept: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User department.' }),
                            ),
                            email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User email.' }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.check(Schema.isUUID()).annotate({
                                description: 'User ID.',
                              }),
                            ),
                            meeting_minutes: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of meeting minutes for user.',
                              }),
                            ),
                            meetings: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of meetings for user.',
                              }),
                            ),
                            participants: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of participants in meetings for user.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'User type.',
                              }),
                            ),
                            user_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User display name.' }),
                            ),
                          }),
                        ).annotate({ description: 'Array of user objects.' }),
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
                      from: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'Start date for this report.' }),
                      ),
                      next_page_token: Schema.optionalKey(Schema.String),
                      page_count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of pages returned for the request made.',
                        }),
                      ),
                      page_number: Schema.Number.check(Schema.isInt())
                        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
                        .annotate({ description: 'The page number of the current results.' }),
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned with a single API call.',
                        }),
                      to: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'End date for this report.' }),
                      ),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The total number of all the records available across pages.',
                        }),
                      ),
                    }).fields,
                    ...Schema.Struct({
                      total_meeting_minutes: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of meeting minutes for this range.',
                        }),
                      ),
                      total_meetings: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of meetings for this range.',
                        }),
                      ),
                      total_participants: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of participants for this range.',
                        }),
                      ),
                      users: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            custom_attributes: Schema.optionalKey(
                              Schema.Struct({
                                key: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Identifier for the custom attribute.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Name of the custom attribute.',
                                  }),
                                ),
                                value: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Value of the custom attribute.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Custom attribute(s) that have been assigned to the user.',
                              }),
                            ),
                            dept: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User department.' }),
                            ),
                            email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User email.' }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.check(Schema.isUUID()).annotate({
                                description: 'User ID.',
                              }),
                            ),
                            meeting_minutes: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of meeting minutes for user.',
                              }),
                            ),
                            meetings: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of meetings for user.',
                              }),
                            ),
                            participants: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of participants in meetings for user.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'User type.',
                              }),
                            ),
                            user_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User display name.' }),
                            ),
                          }),
                        ).annotate({ description: 'Array of user objects.' }),
                      ),
                    }).fields,
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nActive or inactive hosts report returned.<br>\nThis is only available for paid account: {accountId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get active/inactive host reports',
      tags: ['Reports'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
  .get(
    '/report/users/:userId/meetings',
    describeRoute({
      description:
        'Retrieve [report](https://support.zoom.us/hc/en-us/articles/216378603-Meeting-Reporting) on a past meeting for a specified period of time. The time range for the report is limited to a month and the month should fall under the past six months.\n\nMeetings will only be returned in the response if the meeting has two or more unique participants.  <br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or higher plan.',
      operationId: 'reportMeetings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n    "from": "2019-07-14",\n    "to": "2019-08-14",\n    "page_count": 1,\n    "page_size": 30,\n    "total_records": 9,\n    "next_page_token": "",\n    "meetings": [\n        {\n            "uuid": "/lqsAAAA5VBBBw==",\n            "id": 12345,\n            "host_id": "gdfg3434dsssfss",\n            "type": 2,\n            "topic": "MyTestMeetings",\n            "user_name": "Prashant Bhandari",\n            "user_email": "pb@hjdskfhds.fdskhfhds",\n            "start_time": "2019-07-15T23:24:52Z",\n            "end_time": "2019-07-15T23:30:19Z",\n            "duration": 6,\n            "total_minutes": 11,\n            "participants_count": 2\n        },\n        {\n            "uuid": "411bbbbbbcVyw==",\n            "id": 000000,\n            "host_id": "gdfg3434dsssfss",\n            "type": 2,\n            "topic": "My Meeting",\n            "user_name": "Raju Khanal",\n            "user_email": "srhkdjfh@jh.fsadghjm",\n            "start_time": "2019-07-16T17:14:39Z",\n            "end_time": "2019-07-16T17:26:20Z",\n            "duration": 12,\n            "total_minutes": 17,\n            "participants_count": 2\n        }\n    ]\n}',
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
                      from: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'Start date for this report.' }),
                      ),
                      meetings: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            custom_keys: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  key: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 64, {
                                        expected: 'a string of at most 64 characters',
                                      }),
                                    ).annotate({
                                      description: 'Custom key associated with the user.',
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 256, {
                                        expected: 'a string of at most 256 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'Value of the custom key associated with the user.',
                                    }),
                                  ),
                                }),
                              )
                                .check(Schema.isMaxLength(10))
                                .annotate({
                                  description: 'Custom keys and values assigned to the meeting.',
                                }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Meeting duration.',
                              }),
                            ),
                            end_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Meeting end time.' }),
                            ),
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-):            Unique identifier of the meeting in "**long**" format(represented as int64\ndata type in JSON), also known as the meeting number.\n',
                              }),
                            ),
                            participants_count: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of meeting participants.',
                              }),
                            ),
                            source: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Indicates whether the meeting was created directly through Zoom or through an API request.',
                              }),
                            ),
                            start_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Meeting start time.' }),
                            ),
                            topic: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Meeting topic.' }),
                            ),
                            total_minutes: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Sum of meeting minutes from all participants in the meeting.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '\nMeeting Type:<br> `1` - Instant Meeting<br> `2` - Scheduled Meeting<br> `3` - Recurring Meeting with no fixed time.<br>\n`4` - This value is returned if the meeting was started using a Personal Meeting ID. <br>\n`8` - Recurring Meeting with a fixed time. ',
                              }),
                            ),
                            user_email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User email.' }),
                            ),
                            user_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User display name.' }),
                            ),
                            uuid: Schema.optionalKey(
                              Schema.String.check(Schema.isUUID()).annotate({
                                description:
                                  "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of meeting objects.' }),
                      ),
                      next_page_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      to: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'End date for this report.' }),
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
                      from: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'Start date for this report.' }),
                      ),
                      meetings: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            custom_keys: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  key: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 64, {
                                        expected: 'a string of at most 64 characters',
                                      }),
                                    ).annotate({
                                      description: 'Custom key associated with the user.',
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 256, {
                                        expected: 'a string of at most 256 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'Value of the custom key associated with the user.',
                                    }),
                                  ),
                                }),
                              )
                                .check(Schema.isMaxLength(10))
                                .annotate({
                                  description: 'Custom keys and values assigned to the meeting.',
                                }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Meeting duration.',
                              }),
                            ),
                            end_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Meeting end time.' }),
                            ),
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-):            Unique identifier of the meeting in "**long**" format(represented as int64\ndata type in JSON), also known as the meeting number.\n',
                              }),
                            ),
                            participants_count: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of meeting participants.',
                              }),
                            ),
                            source: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Indicates whether the meeting was created directly through Zoom or through an API request.',
                              }),
                            ),
                            start_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Meeting start time.' }),
                            ),
                            topic: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Meeting topic.' }),
                            ),
                            total_minutes: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Sum of meeting minutes from all participants in the meeting.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  '\nMeeting Type:<br> `1` - Instant Meeting<br> `2` - Scheduled Meeting<br> `3` - Recurring Meeting with no fixed time.<br>\n`4` - This value is returned if the meeting was started using a Personal Meeting ID. <br>\n`8` - Recurring Meeting with a fixed time. ',
                              }),
                            ),
                            user_email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User email.' }),
                            ),
                            user_name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'User display name.' }),
                            ),
                            uuid: Schema.optionalKey(
                              Schema.String.check(Schema.isUUID()).annotate({
                                description:
                                  "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of meeting objects.' }),
                      ),
                      next_page_token: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                        }),
                      ),
                      to: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({ description: 'End date for this report.' }),
                      ),
                    }).fields,
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nActive or inactive hosts report returned.<br>\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n\n**Error Code:** `200`<br>\nThis is only available for paid account:{accountId}.<br>\n\n**Error Code:** `300`<br>\nThe next page token is invalid or expired.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**\n<br>**Error Code:** `1001`<br>\nUser {userId} not exist or not belong to this account.',
        },
      },
      summary: 'Get meeting reports',
      tags: ['Reports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
          next_page_token: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['past', 'pastOne']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('past')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/webinars/:webinarId',
    describeRoute({
      description:
        'Retrieve a [report](https://support.zoom.us/hc/en-us/articles/201393719-Webinar-Reporting) containing past webinar details.  <br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or higher plan with Webinar add-on.',
      operationId: 'reportWebinarDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    duration: 20,
                    end_time: '2019-11-18T03:15:20.056Z',
                    id: 51788617,
                    participants_count: 13,
                    start_time: '2019-11-18T03:15:00.056Z',
                    topic: 'My Health Webinar',
                    total_minutes: 10,
                    tracking_fields: [{ field: 'Webinar Purpose', value: 'Health awareness' }],
                    type: 5,
                    user_email: 'fdsjkfhhkd@hkdfhkdf.ghfjd',
                    user_name: 'Utfdfdget',
                    uuid: 'urn4fe6caeb98',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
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
                    dept: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Department of the host.' }),
                    ),
                    duration: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Meeting duration.',
                      }),
                    ),
                    end_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting end time.' }),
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
                    participants_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of meeting participants.',
                      }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting start time.' }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Meeting topic.' }),
                    ),
                    total_minutes: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Number of Webinar minutes. This represents the total amount of Webinar minutes attended by each participant including the host, for a Webinar hosted by the user. For instance if there were one host(named A) and one participant(named B) in a Webinar, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Webinar Attendance Minutes of A + Total Webinar Attendance Minutes of B',
                      }),
                    ),
                    tracking_fields: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Tracking fields type.' }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Tracking fields value.' }),
                          ),
                        }),
                      ).annotate({ description: 'Tracking fields.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Meeting type.',
                      }),
                    ),
                    user_email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'User email.' }),
                    ),
                    user_name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'User display name.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated when the next instance of the webinar starts). Double encode the UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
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
                    dept: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Department of the host.' }),
                    ),
                    duration: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Meeting duration.',
                      }),
                    ),
                    end_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting end time.' }),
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
                    participants_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of meeting participants.',
                      }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Meeting start time.' }),
                    ),
                    topic: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Meeting topic.' }),
                    ),
                    total_minutes: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Number of Webinar minutes. This represents the total amount of Webinar minutes attended by each participant including the host, for a Webinar hosted by the user. For instance if there were one host(named A) and one participant(named B) in a Webinar, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Webinar Attendance Minutes of A + Total Webinar Attendance Minutes of B',
                      }),
                    ),
                    tracking_fields: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Tracking fields type.' }),
                          ),
                          value: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Tracking fields value.' }),
                          ),
                        }),
                      ).annotate({ description: 'Tracking fields.' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Meeting type.',
                      }),
                    ),
                    user_email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'User email.' }),
                    ),
                    user_name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'User display name.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated when the next instance of the webinar starts). Double encode the UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar details returned.<br>\nThis is only available for paid account:{accountId}.',
        },
        '300': {
          description:
            '**HTTP Status Code:** `300`<br>\nCan not access webinar information:{webinarId}.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar ID not found.<br>\n**Error Code:** `3001`<br>\nMeeting  {meetingId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get webinar detail reports',
      tags: ['Reports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webinarId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/webinars/:webinarId/participants',
    describeRoute({
      description:
        'Get detailed report on each attendee of a webinar.<br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with Webinar add-on enabled.',
      operationId: 'reportWebinarParticipants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: '',
                    page_count: '1',
                    page_size: '30',
                    participants: [
                      {
                        duration: '20',
                        id: 'dskfjladjskfl',
                        join_time: '2019-02-01T12:34:12.660Z',
                        leave_time: '2019-03-01T12:34:12.660Z',
                        name: 'Riya',
                        user_email: 'riya@jdfghsdfgsd.fdjfhdf',
                        user_id: 'sdfjkldsfdfgdfg',
                      },
                    ],
                    total_records: '1',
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
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned within a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of all records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination object.' }).fields,
                    ...Schema.Struct({
                      participants: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            customer_key: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 15, {
                                  expected: 'a string of at most 15 characters',
                                }),
                              ).annotate({
                                description:
                                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                              }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Participant duration.',
                              }),
                            ),
                            failover: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicates if failover happened during the webinar.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.check(Schema.isUUID()).annotate({
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            join_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Participant join time.' }),
                            ),
                            leave_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Participant leave time.' }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Participant display name.' }),
                            ),
                            user_email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Participant email.' }),
                            ),
                            user_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining the webinar and is valid for that webinar only.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of webinar participant objects.' }),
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
                      page_size: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isLessThanOrEqualTo(300),
                      )
                        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
                        .annotate({
                          description: 'The number of records returned within a single API call.',
                        }),
                      total_records: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The number of all records available across pages.',
                        }),
                      ),
                    }).annotate({ description: 'Pagination object.' }).fields,
                    ...Schema.Struct({
                      participants: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            customer_key: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 15, {
                                  expected: 'a string of at most 15 characters',
                                }),
                              ).annotate({
                                description:
                                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                              }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Participant duration.',
                              }),
                            ),
                            failover: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Indicates if failover happened during the webinar.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.check(Schema.isUUID()).annotate({
                                description:
                                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                              }),
                            ),
                            join_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Participant join time.' }),
                            ),
                            leave_time: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'Participant leave time.' }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Participant display name.' }),
                            ),
                            user_email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Participant email.' }),
                            ),
                            user_id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Participant ID. This is a unique ID assigned to the participant joining the webinar and is valid for that webinar only.',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'Array of webinar participant objects.' }),
                      ),
                    }).fields,
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nMeeting participants report returned.<br>\nThis is only available for paid account: {accountId}.',
        },
        '300': {
          description:
            '**HTTP Status Code:** `300`<br>\nThe next page token is invalid or has expired.<br>\nCan not access the webinar information, {webinarId}.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar ID not found.<br>\n**Error Code:** `3001`<br>\nWebinar  {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get webinar participant reports',
      tags: ['Reports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webinarId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          next_page_token: Schema.optionalKey(Schema.String),
          include_fields: Schema.optionalKey(Schema.Literal('registrant_id')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/webinars/:webinarId/polls',
    describeRoute({
      description:
        'Retrieve a report on past [webinar polls](https://support.zoom.us/hc/en-us/articles/203749865-Polling-for-Webinars).<br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with Webinar add-on enabled.',
      operationId: 'reportWebinarPolls',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 123456,
                    questions: [
                      {
                        email: 'myemail@jksdlfkjdf.djfk',
                        name: 'Sam S',
                        question_details: [{ answer: 'I am wonderful.', question: 'How are you?' }],
                      },
                    ],
                    start_time: '2019-02-01T12:34:12.660Z',
                    status: 'ended',
                    title: 'Learn something new',
                    uuid: 'gsdjfhsdfkhjdsf',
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
                            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                        }),
                    ),
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Participant email.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Participant display name.<br><br> If the poll was created as an anonymous poll, participant\'s information will remain anonymous and the value of the `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                answer: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Given answer.' }),
                                ),
                                date_time: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'Date and time at which the answer to the poll was submitted.',
                                  }),
                                ),
                                polling_id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Unique identifier of the poll.',
                                  }),
                                ),
                                question: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Asked question.' }),
                                ),
                              }),
                            ).annotate({ description: 'Array of questions from user.' }),
                          ),
                        }),
                      ).annotate({ description: 'Array of webinar question objects.' }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Webinar start time.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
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
                            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                        }),
                    ),
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Participant email.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Participant display name.<br><br> If the poll was created as an anonymous poll, participant\'s information will remain anonymous and the value of the `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                answer: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Given answer.' }),
                                ),
                                date_time: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'Date and time at which the answer to the poll was submitted.',
                                  }),
                                ),
                                polling_id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Unique identifier of the poll.',
                                  }),
                                ),
                                question: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Asked question.' }),
                                ),
                              }),
                            ).annotate({ description: 'Array of questions from user.' }),
                          ),
                        }),
                      ).annotate({ description: 'Array of webinar question objects.' }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Webinar start time.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar polls report returned.<br>\nMissing webinar subscription plan.<br>\nThis is only available for paid account:{accountId}.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nBad request<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account:{accountId}.<br>\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar ID not found.<br>\n**Error Code:** `3001`<br>\nWebinar  {webinarId} not found or has expired.<br>',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get webinar poll reports',
      tags: ['Reports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webinarId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/report/webinars/:webinarId/qa',
    describeRoute({
      description:
        'The Question & Answer (Q&A) feature for webinars allows attendees to ask questions during the webinar and for the panelists, co-hosts and host to answer their questions.\n\nUse this API to retrieve a report on question and answers from past webinars. <br><br>\n**Scopes:** `report:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Heavy`<br>\n**Prerequisites:**<br>\n* Pro or a higher plan with Webinar add-on enabled.',
      operationId: 'reportWebinarQA',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 14321,
                    questions: [
                      {
                        email: 'pidufshdsuf@djdfdsfd.ghk',
                        name: 'Harry S',
                        question_details: [
                          {
                            answer: 'Once a month.',
                            question: 'How often will you hold this webinar?',
                          },
                        ],
                      },
                    ],
                    start_time: '2019-02-01T12:34:12.660Z',
                    uuid: 'urgvhge945',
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
                            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                        }),
                    ),
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Participant email.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Participant display name.<br> \n\nIf anonymous [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) option is enabled and if a participant submits the Q&A without providing their name, the value of the `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                answer: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Given answer.' }),
                                ),
                                question: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Asked question.' }),
                                ),
                              }),
                            ).annotate({ description: 'Array of questions from user.' }),
                          ),
                        }),
                      ).annotate({ description: 'Array of webinar question objects.' }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Webinar start time.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Webinar UUID. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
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
                            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                        }),
                    ),
                    questions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Participant email.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Participant display name.<br> \n\nIf anonymous [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) option is enabled and if a participant submits the Q&A without providing their name, the value of the `name` field will be "Anonymous Attendee".',
                            }),
                          ),
                          question_details: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                answer: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Given answer.' }),
                                ),
                                question: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Asked question.' }),
                                ),
                              }),
                            ).annotate({ description: 'Array of questions from user.' }),
                          ),
                        }),
                      ).annotate({ description: 'Array of webinar question objects.' }),
                    ),
                    start_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'Webinar start time.' }),
                    ),
                    uuid: Schema.optionalKey(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description:
                          "Webinar UUID. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nWebinar Q&A report returned.<br>\nThis is only available for paid account:{accountId}.<br>\nA report cannot be generated for this account because this account has not subscribed to a webinar plan.',
        },
        '400': { description: '**HTTP Status Code:** `400`<br>\nBad request<br>\n' },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nWebinar ID not found.<br>\n**Error Code:** `1001`<br>\nUser does not exist: {userId}.<br>\n**Error Code:** `3001`<br>\nWebinar  {webinarId} not found or has expired.<br>\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get webinar Q&A report',
      tags: ['Reports'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webinarId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
