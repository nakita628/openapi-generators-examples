import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const pastMeetingsHandler = new Hono()
  .get(
    '/past_meetings/:meetingId/files',
    describeRoute({
      description:
        '**Note: This API has been deprecated and is no longer supported due to GCM encryption updates for security purposes.** To learn about saving the in-meeting chat files via Zoom Client, refer to the [Saving in-meeting chat](https://support.zoom.us/hc/en-us/articles/115004792763-Saving-in-meeting-chat) guide.\n\nList files sent via in-meeting chat during a meeting. The in-meeting files are deleted after 24 hours of the meeting completion time. \n<br><br>\n**Scope:** `meeting:read`, `meeting:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ',
      operationId: 'listPastMeetingFiles',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    in_meeting_files: [
                      {
                        download_url: 'somefile.txt/randomurl',
                        file_name: 'somefile.txt',
                        file_size: 300,
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                type({
                  'in_meeting_files?': type(
                    type({
                      'download_url?': type('string').describe('URL to download the file.'),
                      'file_name?': type('string').describe('Name of the file.'),
                      'file_size?': type('number.integer').describe('Size of the file in bytes.'),
                    }),
                  ).array(),
                  'total_records?': type('number.integer').describe(
                    'The total number of files found.',
                  ),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'in_meeting_files?': type(
                    type({
                      'download_url?': type('string').describe('URL to download the file.'),
                      'file_name?': type('string').describe('Name of the file.'),
                      'file_size?': type('number.integer').describe('Size of the file in bytes.'),
                    }),
                  ).array(),
                  'total_records?': type('number.integer').describe(
                    'The total number of files found.',
                  ),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nFiles retrieved successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser does not belong to this account: {accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `3001`<br>\nMeeting ID is invalid or not end.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "List past meeting's files",
      tags: ['Deprecated API Endpoints'],
    }),
    validator(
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
    '/past_meetings/:meetingId/instances',
    describeRoute({
      description:
        'Get a list of ended meeting instances<br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` ',
      operationId: 'pastMeetings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'meetings?': type(
                    type({
                      'start_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Start time'),
                      'uuid?': type('string').describe(
                        "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                      ),
                    }),
                  )
                    .array()
                    .describe('List of ended meeting instances.'),
                }).describe('List of Meetings'),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'meetings?': type(
                    type({
                      'start_time?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Start time'),
                      'uuid?': type('string').describe(
                        "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
                      ),
                    }),
                  )
                    .array()
                    .describe('List of ended meeting instances.'),
                }).describe('List of Meetings'),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nList of ended meeting instances returned.',
        },
        '404': { description: '**HTTP Status Code:** `404`<br>\nMeeting not found.' },
      },
      security: [{ OAuth: [] }],
      summary: 'List ended meeting instances',
      tags: ['Meetings'],
    }),
    validator(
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
    '/past_meetings/:meetingId/polls',
    describeRoute({
      description:
        '[Polls](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meetings) allow the meeting host to survey attendees. Use this API to list poll results of a meeting.<br><br>\n\n**Scopes**: `meeting:read:admin`, `meeting:read`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` <br>\n**Prerequisites**:<br>\n* Host user type must be **Pro**.\n* Meeting must be a scheduled meeting. Instant meetings do not have polling features enabled.',
      operationId: 'listPastMeetingPolls',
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
                    title: 'Learn something new',
                    uuid: 'gsdjfhsdfkhjdsf',
                  },
                },
              },
              schema: resolver(
                type({
                  'id?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                    ),
                  'questions?': type(
                    type({
                      'email?': type('string').describe(
                        'Email address of the user who submitted answers to the poll.',
                      ),
                      'name?': type('string').describe(
                        'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                      ),
                      'question_details?': type(
                        type({
                          'answer?': type('string').describe('Answer submitted by the user.'),
                          'date_time?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'Date and time at which the answer to the poll was submitted.',
                          ),
                          'polling_id?': type('string').describe('Unique identifier of the poll.'),
                          'question?': type('string').describe('Question asked during the poll.'),
                        }),
                      ).array(),
                    }),
                  ).array(),
                  'start_time?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The start time of the meeting.'),
                  'uuid?': type('string').describe('Meeting UUID.'),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'id?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                    ),
                  'questions?': type(
                    type({
                      'email?': type('string').describe(
                        'Email address of the user who submitted answers to the poll.',
                      ),
                      'name?': type('string').describe(
                        'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
                      ),
                      'question_details?': type(
                        type({
                          'answer?': type('string').describe('Answer submitted by the user.'),
                          'date_time?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'Date and time at which the answer to the poll was submitted.',
                          ),
                          'polling_id?': type('string').describe('Unique identifier of the poll.'),
                          'question?': type('string').describe('Question asked during the poll.'),
                        }),
                      ).array(),
                    }),
                  ).array(),
                  'start_time?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The start time of the meeting.'),
                  'uuid?': type('string').describe('Meeting UUID.'),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nPolls returned successfully.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "List past meeting's poll results",
      tags: ['Meetings'],
    }),
    validator('param', type({ meetingId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_meetings/:meetingUUID',
    describeRoute({
      description:
        "Get details on a past meeting. <br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n> **Note**: Please double encode your UUID when using this API if the UUID begins with a '/'or contains '//' in it.",
      operationId: 'pastMeetingDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    duration: 'integer',
                    end_time: 'string [date-time]',
                    host_id: 'integer',
                    id: 'integer',
                    participants_count: 'integer',
                    start_time: 'string [date-time]',
                    topic: 'string',
                    total_minutes: 'integer',
                    type: 'integer',
                    user_email: 'string',
                    user_name: 'string',
                    uuid: 'string [uuid]',
                  },
                },
              },
              schema: resolver(
                type({
                  'duration?': type('number.integer').describe('Meeting duration.'),
                  'end_time?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Meeting end time (GMT).'),
                  'host_id?': type('string').describe('Host ID.'),
                  'id?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                    ),
                  'participants_count?': type('number.integer').describe(
                    'Number of meeting participants.',
                  ),
                  'start_time?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Meeting start time (GMT).'),
                  'topic?': type('string').describe('Meeting topic.'),
                  'total_minutes?': type('number.integer').describe(
                    'Sum of meeting minutes from all participants in the meeting.',
                  ),
                  'type?': type('number.integer').describe('Meeting type.'),
                  'user_email?': type('string').describe('User email.'),
                  'user_name?': type('string').describe('User display name.'),
                  'uuid?': type('string.uuid').describe('Meeting UUID.'),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                type({
                  'duration?': type('number.integer').describe('Meeting duration.'),
                  'end_time?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Meeting end time (GMT).'),
                  'host_id?': type('string').describe('Host ID.'),
                  'id?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                    ),
                  'participants_count?': type('number.integer').describe(
                    'Number of meeting participants.',
                  ),
                  'start_time?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('Meeting start time (GMT).'),
                  'topic?': type('string').describe('Meeting topic.'),
                  'total_minutes?': type('number.integer').describe(
                    'Sum of meeting minutes from all participants in the meeting.',
                  ),
                  'type?': type('number.integer').describe('Meeting type.'),
                  'user_email?': type('string').describe('User email.'),
                  'user_name?': type('string').describe('User display name.'),
                  'uuid?': type('string.uuid').describe('Meeting UUID.'),
                }),
              ),
            },
          },
          description: '**HTTP Status Code:** `200`<br>\nMeeting details returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\nMeeting not found<br><br>\n**Error Code:** `1010`<br>\nUser not exist: {userId}<br><br>\nUser {userId} not exist or not belong to this account.<br><br>\n**Error Code:** `300`<br>\nCannot access meeting info.<br><br>\n**Error Code:** `200`<br>\nOnly available for paid account: {accountId}\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting not found<br><br>\n**Error Code:** `3001`<br>\nThis meeting is not available or ID is not valid.<br>\nMeeting ID is invalid or not end.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get past meeting details',
      tags: ['Meetings'],
    }),
    validator('param', type({ meetingUUID: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/past_meetings/:meetingUUID/participants',
    describeRoute({
      description:
        "Retrieve information on participants from a past meeting. <br><br>\n**Scopes:** `meeting:read:admin` `meeting:read`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n**Prerequisites:**<br>\n* Paid account on a Pro or higher plan.\n\n<br> <br>  **Note**: Please double encode your UUID when using this API if the UUID begins with a '/'or contains '//' in it.\n",
      operationId: 'pastMeetingParticipants',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    next_page_token: 'aliqua',
                    page_count: 1,
                    page_size: 30,
                    participants: [
                      {
                        id: '8b29rgg4bb',
                        name: 'Ram Shekhar',
                        user_email: 'ram.shekhar.123@fkdngfjg.fdghdfgj',
                      },
                    ],
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                type(
                  type({
                    'next_page_token?': type('string').describe(
                      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    ),
                    'page_count?': type('number.integer').describe(
                      'The number of pages returned for the request made.',
                    ),
                    'page_size?': type('number.integer <= 300').describe(
                      'The number of records returned within a single API call.',
                    ),
                    'total_records?': type('number.integer').describe(
                      'The number of all records available across pages.',
                    ),
                  }).describe('Pagination object.'),
                ).and(
                  type({
                    'participants?': type(
                      type({
                        'id?': type('string.uuid').describe(
                          'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                        ),
                        'name?': type('string').describe('Participant display name.'),
                        'user_email?': type('string').describe(
                          'Email address of the user. This field will be returned if the user logged into Zoom to join the meeting.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array of meeting participant objects.'),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                type(
                  type({
                    'next_page_token?': type('string').describe(
                      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    ),
                    'page_count?': type('number.integer').describe(
                      'The number of pages returned for the request made.',
                    ),
                    'page_size?': type('number.integer <= 300').describe(
                      'The number of records returned within a single API call.',
                    ),
                    'total_records?': type('number.integer').describe(
                      'The number of all records available across pages.',
                    ),
                  }).describe('Pagination object.'),
                ).and(
                  type({
                    'participants?': type(
                      type({
                        'id?': type('string.uuid').describe(
                          'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
                        ),
                        'name?': type('string').describe('Participant display name.'),
                        'user_email?': type('string').describe(
                          'Email address of the user. This field will be returned if the user logged into Zoom to join the meeting.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array of meeting participant objects.'),
                  }),
                ),
              ),
            },
          },
          description: "**HTTP Status Code:** `200`<br>\nMeeting participants' report returned.",
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nUser {userId} not exist or not belong to this account.<br><br>\n**Error Code:** `300`<br>\nCannot access meeting information.<br><br>\n**Error Code:** `200`<br>\nOnly available for paid account: {accountId}\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nMeeting not found<br>\n**Error Code:** `1001`<br>\nUser {userId} not exist or not belong to this account.<br>\nUser not exist: {userId}<br><br>\n**Error Code:** `3001`<br>\nThis meeting is not available or ID is not valid.<br>\nMeeting ID is invalid or not end.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get past meeting participants',
      tags: ['Meetings'],
    }),
    validator('param', type({ meetingUUID: 'string' })),
    validator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
