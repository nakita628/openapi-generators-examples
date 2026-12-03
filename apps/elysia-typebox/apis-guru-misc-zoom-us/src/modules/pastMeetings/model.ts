import { t, type UnwrapSchema } from 'elysia'

export const PastMeetingsModel = {
  listPastMeetingFilesParams: t.Object({
    meetingUUID: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  listPastMeetingFilesResponse200: t.Object({
    in_meeting_files: t.Optional(
      t.Array(
        t.Object({
          download_url: t.Optional(t.String({ description: 'URL to download the file.' })),
          file_name: t.Optional(t.String({ description: 'Name of the file.' })),
          file_size: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Size of the file in bytes.' }),
          ),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The total number of files found.' }),
    ),
  }),
  pastMeetingsParams: t.Object({
    meetingUUID: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  pastMeetingsResponse200: t.Object({
    meetings: t.Optional(
      t.Array(
        t.Object({
          start_time: t.Optional(t.Date({ description: 'Start time' })),
          uuid: t.Optional(
            t.String({
              description:
                "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
            }),
          ),
        }),
        { description: 'List of ended meeting instances.' },
      ),
    ),
  }),
  listPastMeetingPollsParams: t.Object({ meetingUUID: t.String() }),
  listPastMeetingPollsResponse200: t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
    ),
    questions: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({
              description: 'Email address of the user who submitted answers to the poll.',
            }),
          ),
          name: t.Optional(
            t.String({
              description:
                'Name of the user who submitted answers to the poll. If "anonymous" option is enabled for a poll, the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
            }),
          ),
          question_details: t.Optional(
            t.Array(
              t.Object({
                answer: t.Optional(t.String({ description: 'Answer submitted by the user.' })),
                date_time: t.Optional(
                  t.Date({
                    description: 'Date and time at which the answer to the poll was submitted.',
                  }),
                ),
                polling_id: t.Optional(t.String({ description: 'Unique identifier of the poll.' })),
                question: t.Optional(t.String({ description: 'Question asked during the poll.' })),
              }),
            ),
          ),
        }),
      ),
    ),
    start_time: t.Optional(t.Date({ description: 'The start time of the meeting.' })),
    uuid: t.Optional(t.String({ description: 'Meeting UUID.' })),
  }),
  pastMeetingDetailsParams: t.Object({ meetingUUID: t.String() }),
  pastMeetingDetailsResponse200: t.Object({
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
    ),
    end_time: t.Optional(t.Date({ description: 'Meeting end time (GMT).' })),
    host_id: t.Optional(t.String({ description: 'Host ID.' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
    ),
    participants_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of meeting participants.' }),
    ),
    start_time: t.Optional(t.Date({ description: 'Meeting start time (GMT).' })),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    total_minutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Sum of meeting minutes from all participants in the meeting.',
      }),
    ),
    type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Meeting type.' })),
    user_email: t.Optional(t.String({ description: 'User email.' })),
    user_name: t.Optional(t.String({ description: 'User display name.' })),
    uuid: t.Optional(t.String({ format: 'uuid', description: 'Meeting UUID.' })),
  }),
  pastMeetingParticipantsParams: t.Object({ meetingUUID: t.String() }),
  pastMeetingParticipantsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  pastMeetingParticipantsResponse200: t.Intersect([
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned within a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of all records available across pages.',
          }),
        ),
      },
      { description: 'Pagination object.' },
    ),
    t.Object({
      participants: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(
              t.String({
                format: 'uuid',
                description:
                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
              }),
            ),
            name: t.Optional(t.String({ description: 'Participant display name.' })),
            user_email: t.Optional(
              t.String({
                description:
                  'Email address of the user. This field will be returned if the user logged into Zoom to join the meeting.',
              }),
            ),
          }),
          { description: 'Array of meeting participant objects.' },
        ),
      ),
    }),
  ]),
} as const

export type PastMeetingsModel = {
  [k in keyof typeof PastMeetingsModel]: UnwrapSchema<(typeof PastMeetingsModel)[k]>
}
