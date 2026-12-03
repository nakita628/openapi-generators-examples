import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const pastMeetingsRouter = t.router({
  getPastMeetingsMeetingIdFiles: t.procedure
    .input(
      type({
        meetingId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        'in_meeting_files?': type(
          type({
            'download_url?': type('string').describe('URL to download the file.'),
            'file_name?': type('string').describe('Name of the file.'),
            'file_size?': type('number.integer').describe('Size of the file in bytes.'),
          }),
        ).array(),
        'total_records?': type('number.integer').describe('The total number of files found.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingIdInstances: t.procedure
    .input(
      type({
        meetingId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingIdPolls: t.procedure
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
                ).describe('Date and time at which the answer to the poll was submitted.'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingUUID: t.procedure
    .input(type({ meetingUUID: 'string' }))
    .output(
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
        'participants_count?': type('number.integer').describe('Number of meeting participants.'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPastMeetingsMeetingUUIDParticipants: t.procedure
    .input(
      type({
        meetingUUID: 'string',
        'page_size?': 'number.integer <= 300',
        'next_page_token?': 'string',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
