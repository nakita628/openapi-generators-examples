import { t, type UnwrapSchema } from 'elysia'

export const ReportModel = {
  reportSignInSignOutActivitiesQuery: t.Object({
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_page_token: t.Optional(t.String()),
  }),
  reportSignInSignOutActivitiesResponse200: t.Object(
    {
      activity_logs: t.Optional(
        t.Array(
          t.Object({
            client_type: t.Optional(
              t.String({
                description: 'The client interface type using which the activity was performed.',
              }),
            ),
            email: t.Optional(
              t.String({ description: 'Email address of the user used for the activity. ' }),
            ),
            ip_address: t.Optional(
              t.String({ description: "The IP address of the user's device." }),
            ),
            time: t.Optional(t.Date({ description: 'Time during which the activity occurred. ' })),
            type: t.Optional(
              t.String({
                description:
                  'The type of activity: <br>`Sign in`: Sign in activity by user.<br>`Sign out`: Sign out activity by user.',
              }),
            ),
            version: t.Optional(t.String({ description: 'Zoom client version of the user.' })),
          }),
          { description: 'Array of activity logs.' },
        ),
      ),
      from: t.Optional(
        t.String({
          description: 'Start date from which you want the activity logs report to be generated.',
        }),
      ),
      next_page_token: t.Optional(
        t.String({ description: 'Next page token is used to paginate through large result sets.' }),
      ),
      page_size: t.Optional(
        t.String({ description: 'The number of records returned within a single API call.' }),
      ),
      to: t.Optional(
        t.String({
          description: 'End date until which you want the activity logs report to be generated',
        }),
      ),
    },
    { description: 'Report object' },
  ),
  reportCloudRecordingQuery: t.Object({ from: t.Date(), to: t.Date() }),
  reportCloudRecordingResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report' })),
      to: t.Optional(t.Date({ description: 'End date for this report' })),
    }),
    t.Object({
      cloud_recording_storage: t.Optional(
        t.Array(
          t.Object({
            date: t.Optional(t.Date({ description: 'Date of the usage' })),
            free_usage: t.Optional(t.String({ description: 'Free storage' })),
            plan_usage: t.Optional(t.String({ description: 'Paid storage' })),
            usage: t.Optional(t.String({ description: 'Storage used on the date' })),
          }),
          { description: 'Array of cloud usage objects' },
        ),
      ),
    }),
  ]),
  reportDailyQuery: t.Object({
    year: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    month: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  reportDailyResponse200: t.Object({
    dates: t.Optional(
      t.Array(
        t.Object({
          date: t.Optional(t.Date({ description: 'Date for this object.' })),
          meeting_minutes: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of meeting minutes on this date.',
            }),
          ),
          meetings: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of meetings on this date.',
            }),
          ),
          new_users: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of new users on this date.',
            }),
          ),
          participants: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of participants on this date.',
            }),
          ),
        }),
        { description: 'Array of date objects.' },
      ),
    ),
    month: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month for this report.' }),
    ),
    year: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year for this report.' }),
    ),
  }),
  reportMeetingDetailsParams: t.Object({ meetingId: t.String() }),
  reportMeetingDetailsResponse200: t.Object({
    custom_keys: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(
            t.String({ maxLength: 64, description: 'Custom key associated with the user.' }),
          ),
          value: t.Optional(
            t.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the user.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
      ),
    ),
    dept: t.Optional(t.String({ description: 'Department of the host.' })),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
    ),
    end_time: t.Optional(t.Date({ description: 'Meeting end time.' })),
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
    start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    total_minutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of meeting minutes. This represents the total amount of meeting minutes attended by each participant including the host, for meetings hosted by the user. For instance if there were one host(named A) and one participant(named B) in a meeting, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Meeting Attendance Minutes of A + Total Meeting Attendance Minutes of B',
      }),
    ),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type.' })),
          value: t.Optional(t.String({ description: 'Tracking fields value.' })),
        }),
        { description: 'Tracking fields.' },
      ),
    ),
    type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Meeting type.' })),
    user_email: t.Optional(t.String({ description: 'User email.' })),
    user_name: t.Optional(t.String({ description: 'User display name.' })),
    uuid: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
      }),
    ),
  }),
  reportMeetingParticipantsParams: t.Object({ meetingId: t.String() }),
  reportMeetingParticipantsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    include_fields: t.Optional(t.Literal('registrant_id')),
  }),
  reportMeetingParticipantsResponse200: t.Intersect([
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
            customer_key: t.Optional(
              t.String({
                maxLength: 15,
                description:
                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
              }),
            ),
            duration: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Participant duration.' }),
            ),
            failover: t.Optional(
              t.Boolean({ description: 'Indicates if failover happened during the meeting.' }),
            ),
            id: t.Optional(
              t.String({
                format: 'uuid',
                description:
                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank..',
              }),
            ),
            join_time: t.Optional(t.Date({ description: 'Participant join time.' })),
            leave_time: t.Optional(t.Date({ description: 'Participant leave time.' })),
            name: t.Optional(t.String({ description: 'Participant display name.' })),
            registrant_id: t.Optional(
              t.String({
                description:
                  'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
              }),
            ),
            user_email: t.Optional(t.String({ description: 'Participant email.' })),
            user_id: t.Optional(
              t.String({
                description:
                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
              }),
            ),
          }),
          { description: 'Array of meeting participant objects.' },
        ),
      ),
    }),
  ]),
  reportMeetingPollsParams: t.Object({ meetingId: t.String() }),
  reportMeetingPollsResponse200: t.Object({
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
          email: t.Optional(t.String({ description: 'Participant email.' })),
          name: t.Optional(
            t.String({
              description:
                'Participant display name.<br> If "anonymous" option is enabled for a [poll](https://support.zoom.us/hc/en-us/articles/213756303-Polling-for-Meet), the participant\'s polling information will be kept anonymous and the value of `name` field will be "Anonymous Attendee".',
            }),
          ),
          question_details: t.Optional(
            t.Array(
              t.Object({
                answer: t.Optional(t.String({ description: 'Given answer.' })),
                date_time: t.Optional(
                  t.Date({
                    description: 'Date and time at which the answer to the poll was submitted.',
                  }),
                ),
                polling_id: t.Optional(t.String({ description: 'Unique identifier of the poll.' })),
                question: t.Optional(t.String({ description: 'Asked question.' })),
              }),
              { description: 'Array of questions from user.' },
            ),
          ),
        }),
        { description: 'Array of meeting question objects.' },
      ),
    ),
    start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
    uuid: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
      }),
    ),
  }),
  reportOperationLogsQuery: t.Object({
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    category_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  }),
  reportOperationLogsResponse200: t.Intersect([
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The amount of records returns within a single API call. ',
            default: 30,
          }),
        ),
      },
      { description: 'Pagination object.' },
    ),
    t.Object({
      operation_logs: t.Optional(
        t.Array(
          t.Object({
            action: t.Optional(t.String({ description: 'Action' })),
            category_type: t.Optional(t.String({ description: 'Category type' })),
            operation_detail: t.Optional(t.String({ description: 'Operation detail' })),
            operator: t.Optional(
              t.String({ description: 'The user who performed the operation.' }),
            ),
            time: t.Optional(
              t.Date({ description: 'The time at which the operation was performed.' }),
            ),
          }),
          { description: 'Array of operation log objects' },
        ),
      ),
    }),
  ]),
  reportTelephoneQuery: t.Object({
    type: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('3')]),
            t.UnionEnum([1, 3], { default: '1' }),
          ]),
        )
        .Decode((v): 1 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  reportTelephoneResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report.' })),
      next_page_token: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The page number of the current results.',
          default: 1,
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
          description: 'The number of records returned with a single API call.',
          default: 30,
        }),
      ),
      to: t.Optional(t.Date({ description: 'End date for this report.' })),
      total_records: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The total number of all the records available across pages.',
        }),
      ),
    }),
    t.Object({
      telephony_usage: t.Optional(
        t.Array(
          t.Object({
            call_in_number: t.Optional(t.String({ description: "Caller's call-in number." })),
            country_name: t.Optional(t.String({ description: 'Country name.' })),
            dept: t.Optional(t.String({ description: 'User department.' })),
            duration: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Call leg duration' }),
            ),
            end_time: t.Optional(t.Date({ description: 'Call leg end time' })),
            host_email: t.Optional(t.String({ description: 'User email.' })),
            host_id: t.Optional(t.String({ description: 'The user ID of the meeting host.' })),
            host_name: t.Optional(t.String({ description: 'User display name.' })),
            meeting_id: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
              }),
            ),
            meeting_type: t.Optional(t.String({ description: 'Meeting type.' })),
            phone_number: t.Optional(t.String({ description: 'Toll-free telephone number. ' })),
            rate: t.Optional(t.Number({ description: 'Calling rate for the telephone call.' })),
            signaled_number: t.Optional(
              t.String({ description: 'The number that is signaled to Zoom. ' }),
            ),
            start_time: t.Optional(t.Date({ description: 'Call leg start time' })),
            total: t.Optional(
              t.Number({
                description: 'Total cost (USD) for Call Out. Calculated as plan rate by duration.',
              }),
            ),
            type: t.Optional(
              t.UnionEnum(
                [
                  'toll-free',
                  'call-out',
                  'call-in',
                  'US toll-number',
                  'global toll-number',
                  'premium',
                  'premium call-in',
                ],
                { description: 'Call type.', default: undefined },
              ),
            ),
            uuid: t.Optional(t.String({ description: 'Meeting UUID.' })),
          }),
          { description: 'Array of telephony objects.' },
        ),
      ),
    }),
  ]),
  reportUsersQuery: t.Object({
    type: t.Optional(t.UnionEnum(['active', 'inactive'], { default: undefined })),
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  reportUsersResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report.' })),
      next_page_token: t.Optional(t.String()),
      page_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of pages returned for the request made.',
        }),
      ),
      page_number: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The page number of the current results.',
          default: 1,
        }),
      ),
      page_size: t.Optional(
        t.Integer({
          maximum: 300,
          description: 'The number of records returned with a single API call.',
          default: 30,
        }),
      ),
      to: t.Optional(t.Date({ description: 'End date for this report.' })),
      total_records: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The total number of all the records available across pages.',
        }),
      ),
    }),
    t.Object({
      total_meeting_minutes: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of meeting minutes for this range.',
        }),
      ),
      total_meetings: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Number of meetings for this range.' }),
      ),
      total_participants: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of participants for this range.',
        }),
      ),
      users: t.Optional(
        t.Array(
          t.Object({
            custom_attributes: t.Optional(
              t.Object(
                {
                  key: t.Optional(
                    t.String({ description: 'Identifier for the custom attribute.' }),
                  ),
                  name: t.Optional(t.String({ description: 'Name of the custom attribute.' })),
                  value: t.Optional(t.String({ description: 'Value of the custom attribute.' })),
                },
                { description: 'Custom attribute(s) that have been assigned to the user.' },
              ),
            ),
            dept: t.Optional(t.String({ description: 'User department.' })),
            email: t.Optional(t.String({ description: 'User email.' })),
            id: t.Optional(t.String({ format: 'uuid', description: 'User ID.' })),
            meeting_minutes: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of meeting minutes for user.',
              }),
            ),
            meetings: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of meetings for user.' }),
            ),
            participants: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of participants in meetings for user.',
              }),
            ),
            type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'User type.' })),
            user_name: t.Optional(t.String({ description: 'User display name.' })),
          }),
          { description: 'Array of user objects.' },
        ),
      ),
    }),
  ]),
  reportMeetingsParams: t.Object({ userId: t.String() }),
  reportMeetingsQuery: t.Object({
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['past', 'pastOne'], { default: 'past' })),
  }),
  reportMeetingsResponse200: t.Intersect([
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
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report.' })),
      meetings: t.Optional(
        t.Array(
          t.Object({
            custom_keys: t.Optional(
              t.Array(
                t.Object({
                  key: t.Optional(
                    t.String({
                      maxLength: 64,
                      description: 'Custom key associated with the user.',
                    }),
                  ),
                  value: t.Optional(
                    t.String({
                      maxLength: 256,
                      description: 'Value of the custom key associated with the user.',
                    }),
                  ),
                }),
                { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
              ),
            ),
            duration: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
            ),
            end_time: t.Optional(t.Date({ description: 'Meeting end time.' })),
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-):            Unique identifier of the meeting in "**long**" format(represented as int64\ndata type in JSON), also known as the meeting number.\n',
              }),
            ),
            participants_count: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of meeting participants.',
              }),
            ),
            source: t.Optional(
              t.String({
                description:
                  'Indicates whether the meeting was created directly through Zoom or through an API request.',
              }),
            ),
            start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
            topic: t.Optional(t.String({ description: 'Meeting topic.' })),
            total_minutes: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Sum of meeting minutes from all participants in the meeting.',
              }),
            ),
            type: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '\nMeeting Type:<br> `1` - Instant Meeting<br> `2` - Scheduled Meeting<br> `3` - Recurring Meeting with no fixed time.<br>\n`4` - This value is returned if the meeting was started using a Personal Meeting ID. <br>\n`8` - Recurring Meeting with a fixed time. ',
              }),
            ),
            user_email: t.Optional(t.String({ description: 'User email.' })),
            user_name: t.Optional(t.String({ description: 'User display name.' })),
            uuid: t.Optional(
              t.String({
                format: 'uuid',
                description:
                  "Meeting UUID. Each meeting instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
              }),
            ),
          }),
          { description: 'Array of meeting objects.' },
        ),
      ),
      next_page_token: t.Optional(
        t.String({
          description:
            'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
        }),
      ),
      to: t.Optional(t.Date({ description: 'End date for this report.' })),
    }),
  ]),
  reportWebinarDetailsParams: t.Object({ webinarId: t.String() }),
  reportWebinarDetailsResponse200: t.Object({
    custom_keys: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(
            t.String({ maxLength: 64, description: 'Custom key associated with the user.' }),
          ),
          value: t.Optional(
            t.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the user.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
      ),
    ),
    dept: t.Optional(t.String({ description: 'Department of the host.' })),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
    ),
    end_time: t.Optional(t.Date({ description: 'Meeting end time.' })),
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
    start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    total_minutes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of Webinar minutes. This represents the total amount of Webinar minutes attended by each participant including the host, for a Webinar hosted by the user. For instance if there were one host(named A) and one participant(named B) in a Webinar, the value of total_minutes would be calculated as below:\n\n**total_minutes** = Total Webinar Attendance Minutes of A + Total Webinar Attendance Minutes of B',
      }),
    ),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type.' })),
          value: t.Optional(t.String({ description: 'Tracking fields value.' })),
        }),
        { description: 'Tracking fields.' },
      ),
    ),
    type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Meeting type.' })),
    user_email: t.Optional(t.String({ description: 'User email.' })),
    user_name: t.Optional(t.String({ description: 'User display name.' })),
    uuid: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a meeting ends, a new UUID will be generated when the next instance of the webinar starts). Double encode the UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
      }),
    ),
  }),
  reportWebinarParticipantsParams: t.Object({ webinarId: t.String() }),
  reportWebinarParticipantsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    include_fields: t.Optional(t.Literal('registrant_id')),
  }),
  reportWebinarParticipantsResponse200: t.Intersect([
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
            customer_key: t.Optional(
              t.String({
                maxLength: 15,
                description:
                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
              }),
            ),
            duration: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Participant duration.' }),
            ),
            failover: t.Optional(
              t.Boolean({ description: 'Indicates if failover happened during the webinar.' }),
            ),
            id: t.Optional(
              t.String({
                format: 'uuid',
                description:
                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
              }),
            ),
            join_time: t.Optional(t.Date({ description: 'Participant join time.' })),
            leave_time: t.Optional(t.Date({ description: 'Participant leave time.' })),
            name: t.Optional(t.String({ description: 'Participant display name.' })),
            user_email: t.Optional(t.String({ description: 'Participant email.' })),
            user_id: t.Optional(
              t.String({
                description:
                  'Participant ID. This is a unique ID assigned to the participant joining the webinar and is valid for that webinar only.',
              }),
            ),
          }),
          { description: 'Array of webinar participant objects.' },
        ),
      ),
    }),
  ]),
  reportWebinarPollsParams: t.Object({ webinarId: t.String() }),
  reportWebinarPollsResponse200: t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
      }),
    ),
    questions: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(t.String({ description: 'Participant email.' })),
          name: t.Optional(
            t.String({
              description:
                'Participant display name.<br><br> If the poll was created as an anonymous poll, participant\'s information will remain anonymous and the value of the `name` field will be "Anonymous Attendee".',
            }),
          ),
          question_details: t.Optional(
            t.Array(
              t.Object({
                answer: t.Optional(t.String({ description: 'Given answer.' })),
                date_time: t.Optional(
                  t.Date({
                    description: 'Date and time at which the answer to the poll was submitted.',
                  }),
                ),
                polling_id: t.Optional(t.String({ description: 'Unique identifier of the poll.' })),
                question: t.Optional(t.String({ description: 'Asked question.' })),
              }),
              { description: 'Array of questions from user.' },
            ),
          ),
        }),
        { description: 'Array of webinar question objects.' },
      ),
    ),
    start_time: t.Optional(t.Date({ description: 'Webinar start time.' })),
    uuid: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Webinar UUID. Each webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
      }),
    ),
  }),
  reportWebinarQAParams: t.Object({ webinarId: t.String() }),
  reportWebinarQAResponse200: t.Object({
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
      }),
    ),
    questions: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(t.String({ description: 'Participant email.' })),
          name: t.Optional(
            t.String({
              description:
                'Participant display name.<br> \n\nIf anonymous [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Getting-Started-with-Question-Answer) option is enabled and if a participant submits the Q&A without providing their name, the value of the `name` field will be "Anonymous Attendee".',
            }),
          ),
          question_details: t.Optional(
            t.Array(
              t.Object({
                answer: t.Optional(t.String({ description: 'Given answer.' })),
                question: t.Optional(t.String({ description: 'Asked question.' })),
              }),
              { description: 'Array of questions from user.' },
            ),
          ),
        }),
        { description: 'Array of webinar question objects.' },
      ),
    ),
    start_time: t.Optional(t.Date({ description: 'Webinar start time.' })),
    uuid: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Webinar UUID. Each Webinar instance will generate its own UUID(i.e., after a Webinar ends, a new UUID will be generated for the next instance of the Webinar). Please double encode your UUID when using it for API calls if the UUID begins with a '/' or contains '//' in it.",
      }),
    ),
  }),
} as const

export type ReportModel = { [k in keyof typeof ReportModel]: UnwrapSchema<(typeof ReportModel)[k]> }
