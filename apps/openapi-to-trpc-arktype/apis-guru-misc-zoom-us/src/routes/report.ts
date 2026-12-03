import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportActivities: t.procedure
    .input(
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': 'number.integer',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type({
        'activity_logs?': type(
          type({
            'client_type?': type('string').describe(
              'The client interface type using which the activity was performed.',
            ),
            'email?': type('string').describe('Email address of the user used for the activity. '),
            'ip_address?': type('string').describe("The IP address of the user's device."),
            'time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Time during which the activity occurred. '),
            'type?': type('string').describe(
              'The type of activity: <br>`Sign in`: Sign in activity by user.<br>`Sign out`: Sign out activity by user.',
            ),
            'version?': type('string').describe('Zoom client version of the user.'),
          }),
        )
          .array()
          .describe('Array of activity logs.'),
        'from?': type('string').describe(
          'Start date from which you want the activity logs report to be generated.',
        ),
        'next_page_token?': type('string').describe(
          'Next page token is used to paginate through large result sets.',
        ),
        'page_size?': type('string').describe(
          'The number of records returned within a single API call.',
        ),
        'to?': type('string').describe(
          'End date until which you want the activity logs report to be generated',
        ),
      }).describe('Report object'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCloudRecording: t.procedure
    .input(
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Start date for this report'),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End date for this report'),
        }),
      ).and(
        type({
          'cloud_recording_storage?': type(
            type({
              'date?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date of the usage'),
              'free_usage?': type('string').describe('Free storage'),
              'plan_usage?': type('string').describe('Paid storage'),
              'usage?': type('string').describe('Storage used on the date'),
            }),
          )
            .array()
            .describe('Array of cloud usage objects'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportDaily: t.procedure
    .input(type({ 'year?': 'number.integer', 'month?': 'number.integer' }))
    .output(
      type({
        'dates?': type(
          type({
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date for this object.'),
            'meeting_minutes?': type('number.integer').describe(
              'Number of meeting minutes on this date.',
            ),
            'meetings?': type('number.integer').describe('Number of meetings on this date.'),
            'new_users?': type('number.integer').describe('Number of new users on this date.'),
            'participants?': type('number.integer').describe(
              'Number of participants on this date.',
            ),
          }),
        )
          .array()
          .describe('Array of date objects.'),
        'month?': type('number.integer').describe('Month for this report.'),
        'year?': type('number.integer').describe('Year for this report.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportMeetingsMeetingId: t.procedure
    .input(type({ meetingId: 'string' }))
    .output(
      type({
        'custom_keys?': type(
          type(
            type({
              'key?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe('Custom key associated with the user.'),
              'value?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('Value of the custom key associated with the user.'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('Custom keys and values assigned to the meeting.'),
        'dept?': type('string').describe('Department of the host.'),
        'duration?': type('number.integer').describe('Meeting duration.'),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Meeting end time.'),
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
        'participants_count?': type('number.integer').describe('Number of meeting participants.'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Meeting start time.'),
        'topic?': type('string').describe('Meeting topic.'),
        'total_minutes?': type('number.integer').describe(
          'Number of meeting minutes. This represents the total amount of meeting minutes attended by each participant including the host, for meetings hosted by the user. For instance if there were one host(named A) and one participant(named B) in a meeting, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Meeting Attendance Minutes of A + Total Meeting Attendance Minutes of B',
        ),
        'tracking_fields?': type(
          type({
            'field?': type('string').describe('Tracking fields type.'),
            'value?': type('string').describe('Tracking fields value.'),
          }),
        )
          .array()
          .describe('Tracking fields.'),
        'type?': type('number.integer').describe('Meeting type.'),
        'user_email?': type('string').describe('User email.'),
        'user_name?': type('string').describe('User display name.'),
        'uuid?': type('string.uuid').describe(
          "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportMeetingsMeetingIdParticipants: t.procedure
    .input(
      type({
        meetingId: 'string',
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
        'include_fields?': "'registrant_id'",
      }),
    )
    .output(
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
              'customer_key?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                )
                .describe(
                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                ),
              'duration?': type('number.integer').describe('Participant duration.'),
              'failover?': type('boolean').describe(
                'Indicates if failover happened during the meeting.',
              ),
              'id?': type('string.uuid').describe(
                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank..',
              ),
              'join_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Participant join time.'),
              'leave_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Participant leave time.'),
              'name?': type('string').describe('Participant display name.'),
              'registrant_id?': type('string').describe(
                'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
              ),
              'user_email?': type('string').describe('Participant email.'),
              'user_id?': type('string').describe(
                'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
              ),
            }),
          )
            .array()
            .describe('Array of meeting participant objects.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportMeetingsMeetingIdPolls: t.procedure
    .input(type({ meetingId: 'string' }))
    .output(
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
            'email?': type('string').describe('Participant email.'),
            'name?': type('string').describe(
              'Participant display name.<br> If "anonymous" option is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
            ),
            'question_details?': type(
              type({
                'answer?': type('string').describe('Given answer.'),
                'date_time?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Date and time at which the answer to the poll was submitted.'),
                'polling_id?': type('string').describe('Unique identifier of the poll.'),
                'question?': type('string').describe('Asked question.'),
              }),
            )
              .array()
              .describe('Array of questions from user.'),
          }),
        )
          .array()
          .describe('Array of meeting question objects.'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Meeting start time.'),
        'uuid?': type('string.uuid').describe(
          "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportOperationlogs: t.procedure
    .input(
      type({
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
        'category_type?':
          "'all' | 'user' | 'user_settings' | 'account' | 'billing' | 'im' | 'recording' | 'phone_contacts' | 'webinar' | 'sub_account' | 'role' | 'zoom_rooms'",
      }),
    )
    .output(
      type(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The amount of records returns within a single API call. ',
          ),
        }).describe('Pagination object.'),
      ).and(
        type({
          'operation_logs?': type(
            type({
              'action?': type('string').describe('Action'),
              'category_type?': type('string').describe('Category type'),
              'operation_detail?': type('string').describe('Operation detail'),
              'operator?': type('string').describe('The user who performed the operation.'),
              'time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('The time at which the operation was performed.'),
            }),
          )
            .array()
            .describe('Array of operation log objects'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportTelephone: t.procedure
    .input(
      type({
        'type?': '1 | 3',
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': 'number.integer <= 300',
        'page_number?': 'number.integer',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Start date for this report.'),
          'next_page_token?': type('number.integer').describe(
            'The page number of the current results.',
          ),
          'page_count?': type('number.integer').describe(
            'The number of pages returned for the request made.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The number of records returned with a single API call.',
          ),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End date for this report.'),
          'total_records?': type('number.integer').describe(
            'The total number of all the records available across pages.',
          ),
        }),
      ).and(
        type({
          'telephony_usage?': type(
            type({
              'call_in_number?': type('string').describe("Caller's call-in number."),
              'country_name?': type('string').describe('Country name.'),
              'dept?': type('string').describe('User department.'),
              'duration?': type('number.integer').describe('Call leg duration'),
              'end_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Call leg end time'),
              'host_email?': type('string').describe('User email.'),
              'host_id?': type('string').describe('The user ID of the meeting host.'),
              'host_name?': type('string').describe('User display name.'),
              'meeting_id?': type('bigint | number.integer')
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
              'meeting_type?': type('string').describe('Meeting type.'),
              'phone_number?': type('string').describe('Toll-free telephone number. '),
              'rate?': type('number').describe('Calling rate for the telephone call.'),
              'signaled_number?': type('string').describe('The number that is signaled to Zoom. '),
              'start_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Call leg start time'),
              'total?': type('number').describe(
                'Total cost (USD) for Call Out. Calculated as plan rate by duration.',
              ),
              'type?': type(
                "'toll-free' | 'call-out' | 'call-in' | 'US toll-number' | 'global toll-number' | 'premium' | 'premium call-in'",
              ).describe('Call type.'),
              'uuid?': type('string').describe('Meeting UUID.'),
            }),
          )
            .array()
            .describe('Array of telephony objects.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportUsers: t.procedure
    .input(
      type({
        'type?': "'active' | 'inactive'",
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': 'number.integer <= 300',
        'page_number?': 'number.integer',
        'next_page_token?': 'string',
      }),
    )
    .output(
      type(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Start date for this report.'),
          'next_page_token?': 'string',
          'page_count?': type('number.integer').describe(
            'The number of pages returned for the request made.',
          ),
          'page_number?': type('number.integer').describe(
            'The page number of the current results.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The number of records returned with a single API call.',
          ),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End date for this report.'),
          'total_records?': type('number.integer').describe(
            'The total number of all the records available across pages.',
          ),
        }),
      ).and(
        type({
          'total_meeting_minutes?': type('number.integer').describe(
            'Number of meeting minutes for this range.',
          ),
          'total_meetings?': type('number.integer').describe('Number of meetings for this range.'),
          'total_participants?': type('number.integer').describe(
            'Number of participants for this range.',
          ),
          'users?': type(
            type({
              'custom_attributes?': type({
                'key?': type('string').describe('Identifier for the custom attribute.'),
                'name?': type('string').describe('Name of the custom attribute.'),
                'value?': type('string').describe('Value of the custom attribute.'),
              }).describe('Custom attribute(s) that have been assigned to the user.'),
              'dept?': type('string').describe('User department.'),
              'email?': type('string').describe('User email.'),
              'id?': type('string.uuid').describe('User ID.'),
              'meeting_minutes?': type('number.integer').describe(
                'Number of meeting minutes for user.',
              ),
              'meetings?': type('number.integer').describe('Number of meetings for user.'),
              'participants?': type('number.integer').describe(
                'Number of participants in meetings for user.',
              ),
              'type?': type('number.integer').describe('User type.'),
              'user_name?': type('string').describe('User display name.'),
            }),
          )
            .array()
            .describe('Array of user objects.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportUsersUserIdMeetings: t.procedure
    .input(
      type({
        userId: 'string',
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
        'type?': "'past' | 'pastOne'",
      }),
    )
    .output(
      type(
        type({
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
          'page_count?': type('number.integer').describe(
            'The number of pages returned for the request made.',
          ),
          'page_number?': type('number.integer').describe(
            '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          ),
          'page_size?': type('number.integer <= 300').describe(
            'The number of records returned with a single API call.',
          ),
          'total_records?': type('number.integer').describe(
            'The total number of all the records available across pages.',
          ),
        }).describe('Pagination Object.'),
      ).and(
        type({
          'from?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Start date for this report.'),
          'meetings?': type(
            type({
              'custom_keys?': type(
                type(
                  type({
                    'key?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                      )
                      .describe('Custom key associated with the user.'),
                    'value?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe('Value of the custom key associated with the user.'),
                  }),
                ).array(),
              )
                .and(type('unknown[] <= 10'))
                .describe('Custom keys and values assigned to the meeting.'),
              'duration?': type('number.integer').describe('Meeting duration.'),
              'end_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Meeting end time.'),
              'id?': type('number.integer').describe(
                '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-):            Unique identifier of the meeting in "**long**" format(represented as int64\ndata type in JSON), also known as the meeting number.\n',
              ),
              'participants_count?': type('number.integer').describe(
                'Number of meeting participants.',
              ),
              'source?': type('string').describe(
                'Indicates whether the meeting was created directly through Zoom or through an API request.',
              ),
              'start_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Meeting start time.'),
              'topic?': type('string').describe('Meeting topic.'),
              'total_minutes?': type('number.integer').describe(
                'Sum of meeting minutes from all participants in the meeting.',
              ),
              'type?': type('number.integer').describe(
                '\nMeeting Type:<br> `1` - Instant Meeting<br> `2` - Scheduled Meeting<br> `3` - Recurring Meeting with no fixed time.<br>\n`4` - This value is returned if the meeting was started using a Personal Meeting ID. <br>\n`8` - Recurring Meeting with a fixed time. ',
              ),
              'user_email?': type('string').describe('User email.'),
              'user_name?': type('string').describe('User display name.'),
              'uuid?': type('string.uuid').describe(
                "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
              ),
            }),
          )
            .array()
            .describe('Array of meeting objects.'),
          'next_page_token?': type('string').describe(
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          ),
          'to?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('End date for this report.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarId: t.procedure
    .input(type({ webinarId: 'string' }))
    .output(
      type({
        'custom_keys?': type(
          type(
            type({
              'key?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe('Custom key associated with the user.'),
              'value?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                )
                .describe('Value of the custom key associated with the user.'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 10'))
          .describe('Custom keys and values assigned to the meeting.'),
        'dept?': type('string').describe('Department of the host.'),
        'duration?': type('number.integer').describe('Meeting duration.'),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Meeting end time.'),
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
        'participants_count?': type('number.integer').describe('Number of meeting participants.'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Meeting start time.'),
        'topic?': type('string').describe('Meeting topic.'),
        'total_minutes?': type('number.integer').describe(
          'Number of Webinar minutes. This represents the total amount of Webinar minutes attended by each participant including the host, for a Webinar hosted by the user. For instance if there were one host(named A) and one participant(named B) in a Webinar, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Webinar Attendance Minutes of A + Total Webinar Attendance Minutes of B',
        ),
        'tracking_fields?': type(
          type({
            'field?': type('string').describe('Tracking fields type.'),
            'value?': type('string').describe('Tracking fields value.'),
          }),
        )
          .array()
          .describe('Tracking fields.'),
        'type?': type('number.integer').describe('Meeting type.'),
        'user_email?': type('string').describe('User email.'),
        'user_name?': type('string').describe('User display name.'),
        'uuid?': type('string.uuid').describe(
          "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated when the next instance of the webinar starts). Double encode the UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarIdParticipants: t.procedure
    .input(
      type({
        webinarId: 'string',
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
        'include_fields?': "'registrant_id'",
      }),
    )
    .output(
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
              'customer_key?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
                )
                .describe(
                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
                ),
              'duration?': type('number.integer').describe('Participant duration.'),
              'failover?': type('boolean').describe(
                'Indicates if failover happened during the webinar.',
              ),
              'id?': type('string.uuid').describe(
                'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
              ),
              'join_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Participant join time.'),
              'leave_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Participant leave time.'),
              'name?': type('string').describe('Participant display name.'),
              'user_email?': type('string').describe('Participant email.'),
              'user_id?': type('string').describe(
                'Participant ID. This is a unique ID assigned to the participant joining the webinar and is valid for that webinar only.',
              ),
            }),
          )
            .array()
            .describe('Array of webinar participant objects.'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarIdPolls: t.procedure
    .input(type({ webinarId: 'string' }))
    .output(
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
            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
          ),
        'questions?': type(
          type({
            'email?': type('string').describe('Participant email.'),
            'name?': type('string').describe(
              'Participant display name.<br><br> If the poll was created as an anonymous poll, participant\'s information will remain anonymous and the value of the `name` field will be "Anonymous Attendee".',
            ),
            'question_details?': type(
              type({
                'answer?': type('string').describe('Given answer.'),
                'date_time?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('Date and time at which the answer to the poll was submitted.'),
                'polling_id?': type('string').describe('Unique identifier of the poll.'),
                'question?': type('string').describe('Asked question.'),
              }),
            )
              .array()
              .describe('Array of questions from user.'),
          }),
        )
          .array()
          .describe('Array of webinar question objects.'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Webinar start time.'),
        'uuid?': type('string.uuid').describe(
          "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportWebinarsWebinarIdQa: t.procedure
    .input(type({ webinarId: 'string' }))
    .output(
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
            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
          ),
        'questions?': type(
          type({
            'email?': type('string').describe('Participant email.'),
            'name?': type('string').describe(
              'Participant display name.<br> \n\nIf anonymous [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) option is enabled and if a participant submits the Q&A without providing their name, the value of the `name` field will be "Anonymous Attendee".',
            ),
            'question_details?': type(
              type({
                'answer?': type('string').describe('Given answer.'),
                'question?': type('string').describe('Asked question.'),
              }),
            )
              .array()
              .describe('Array of questions from user.'),
          }),
        )
          .array()
          .describe('Array of webinar question objects.'),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Webinar start time.'),
        'uuid?': type('string.uuid').describe(
          "Webinar UUID. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
