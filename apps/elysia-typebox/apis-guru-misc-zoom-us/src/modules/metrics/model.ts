import { t, type UnwrapSchema } from 'elysia'

export const MetricsModel = {
  dashboardClientFeedbackQuery: t.Object({ from: t.Date(), to: t.Date() }),
  dashboardClientFeedbackResponse200: t.Object({
    client_feedbacks: t.Optional(
      t.Array(
        t.Object({
          feedback_id: t.Optional(t.String({ description: 'Feedback Id' })),
          feedback_name: t.Optional(t.String({ description: 'Feedback Name' })),
          participants_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of participants that upvoted the feedback.',
            }),
          ),
        }),
      ),
    ),
    from: t.Optional(t.Date({ description: 'Start date for this report' })),
    to: t.Optional(t.Date({ description: 'End date for this report' })),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of all records available across pages',
      }),
    ),
  }),
  dashboardClientFeedbackDetailParams: t.Object({ feedbackId: t.String() }),
  dashboardClientFeedbackDetailQuery: t.Object({
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardClientFeedbackDetailResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report' })),
      to: t.Optional(t.Date({ description: 'End date for this report' })),
    }),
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
      client_feedback_details: t.Optional(
        t.Array(
          t.Object({
            email: t.Optional(t.String({ description: 'Email address of the participant.' })),
            meeting_id: t.Optional(t.String({ description: 'Meeting ID' })),
            participant_name: t.Optional(t.String({ description: 'Participant Name' })),
            time: t.Optional(
              t.Date({
                description: 'Time at which the feedback was submitted by the participant.',
              }),
            ),
          }),
        ),
      ),
    }),
  ]),
  listMeetingSatisfactionQuery: t.Object({ from: t.Optional(t.Date()), to: t.Optional(t.Date()) }),
  listMeetingSatisfactionResponse200: t.Object({
    client_satisfaction: t.Optional(
      t.Array(
        t.Object({
          date: t.Optional(t.Date({ description: 'Date of the report.' })),
          good_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of "thumbs up" received for this meeting.',
            }),
          ),
          none_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "The total number of attendees who didn't submit any response (neither thumbs up nor thumbs down).",
            }),
          ),
          not_good_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of "thumbs down" received for this meeting.',
            }),
          ),
          satisfaction_percent: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description:
                'Satisfaction Percentage.\nThe satisfaction percentage is calculated as `(good_count + none_count)` / `total_count`.',
            }),
          ),
        }),
      ),
    ),
    from: t.Optional(t.Date({ description: "Start date for this report in 'yyyy-mm-dd' format." })),
    to: t.Optional(t.Date({ description: "End date for this report in 'yyyy-mm-dd' format." })),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records available across all pages.',
      }),
    ),
  }),
  dashboardCRCQuery: t.Object({ from: t.Date(), to: t.Date() }),
  dashboardCRCResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report.' })),
      to: t.Optional(t.Date({ description: 'End date for this report.' })),
    }),
    t.Object({
      crc_ports_usage: t.Optional(
        t.Array(
          t.Object({
            crc_ports_hour_usage: t.Optional(
              t.Array(
                t.Object({
                  hour: t.Optional(
                    t.String({
                      description:
                        'Hour in the day, during which the CRC was used. For example if the CRC was used at 11 pm, the value of this field will be 23.',
                    }),
                  ),
                  max_usage: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The maximum number of concurrent ports that are being used in that hour.',
                    }),
                  ),
                  total_usage: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'The total number of H.323/SIP connections in that hour.',
                    }),
                  ),
                }),
              ),
            ),
            date_time: t.Optional(t.Date({ description: 'The date and time of the port usage.' })),
          }),
        ),
      ),
    }),
  ]),
  dashboardIMQuery: t.Object({
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardIMResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report.' })),
      to: t.Optional(t.Date({ description: 'End date for this report.' })),
    }),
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
      users: t.Optional(
        t.Array(
          t.Object({
            calls_receive: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of instant meeting calls received by the user.',
              }),
            ),
            calls_send: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of instant meeting calls made by the user.',
              }),
            ),
            email: t.Optional(t.String({ format: 'email', description: 'User email.' })),
            emoji_receive: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of emojis received by the user.',
              }),
            ),
            emoji_send: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of emojis sent by the user.',
              }),
            ),
            files_receive: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of files received by the user.',
              }),
            ),
            files_send: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of files sent by the user.',
              }),
            ),
            group_receive: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of messages received by the user in channels.',
              }),
            ),
            group_send: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of messages sent by the user in channels.',
              }),
            ),
            images_receive: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of images received by the user.',
              }),
            ),
            images_send: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of images sent by the user.',
              }),
            ),
            total_receive: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of messages received by the user.',
              }),
            ),
            total_send: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of messages sent by the user.',
              }),
            ),
            user_id: t.Optional(t.String({ description: 'User ID.' })),
            user_name: t.Optional(t.String({ description: 'User display name.' })),
            videos_receive: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of video files received by the user. ',
              }),
            ),
            videos_send: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of video files sent by the user.',
              }),
            ),
            voice_receive: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of voice files received by the user.',
              }),
            ),
            voice_send: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of voice files sent by the user.',
              }),
            ),
          }),
        ),
      ),
    }),
  ]),
  dashboardIssueZoomRoomQuery: t.Object({ from: t.Date(), to: t.Date() }),
  dashboardIssueZoomRoomResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report' })),
      to: t.Optional(t.Date({ description: 'End date for this report' })),
      total_records: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of all records available across pages',
        }),
      ),
    }),
    t.Object({
      zoom_rooms: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(t.String({ description: 'Zoom Room ID' })),
            issues_count: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Issue Count of Zoom Room' }),
            ),
            room_name: t.Optional(t.String({ description: 'Zoom Room Name' })),
          }),
        ),
      ),
    }),
  ]),
  dashboardIssueDetailZoomRoomParams: t.Object({ zoomroomId: t.String() }),
  dashboardIssueDetailZoomRoomQuery: t.Object({
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardIssueDetailZoomRoomResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report' })),
      to: t.Optional(t.Date({ description: 'End date for this report' })),
    }),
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
      issue_details: t.Optional(
        t.Array(
          t.Object({
            issue: t.Optional(
              t.String({
                description:
                  'Zoom Room Issue Detail.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
              }),
            ),
            time: t.Optional(t.Date({ description: 'Time at which the issue was encountered.' })),
          }),
        ),
      ),
    }),
  ]),
  dashboardMeetingsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'pastOne', 'live'], { default: 'live' })),
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    include_fields: t.Optional(t.Literal('tracking_fields')),
  }),
  dashboardMeetingsResponse200: t.Intersect([
    t.Object({
      from: t.Optional(
        t.Date({ description: "Start date for this report in 'yyyy-mm-dd' format." }),
      ),
      to: t.Optional(t.Date({ description: "End date for this report in 'yyyy-mm-dd' format." })),
    }),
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
      meetings: t.Optional(
        t.Array(
          t.Object(
            {
              custom_keys: t.Optional(
                t.Array(
                  t.Object({
                    key: t.Optional(
                      t.String({
                        maxLength: 64,
                        description: 'Custom key associated with the meeting.',
                      }),
                    ),
                    value: t.Optional(
                      t.String({
                        maxLength: 256,
                        description: 'Value of the custom key associated with the meeting.',
                      }),
                    ),
                  }),
                  { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
                ),
              ),
              dept: t.Optional(t.String({ description: 'Department of the host.' })),
              duration: t.Optional(
                t.String({
                  description:
                    'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
                }),
              ),
              email: t.Optional(t.String({ description: 'Email address of the host.' })),
              end_time: t.Optional(t.Date({ description: 'Meeting end time.' })),
              has_3rd_party_audio: t.Optional(
                t.Boolean({
                  description:
                    'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                }),
              ),
              has_pstn: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not the PSTN was used in the meeting.',
                }),
              ),
              has_recording: t.Optional(
                t.Boolean({
                  description:
                    'Indicates whether or not the recording feature was used in the meeting. ',
                }),
              ),
              has_screen_share: t.Optional(
                t.Boolean({
                  description:
                    'Indicates whether or not screenshare feature was used in the meeting.',
                }),
              ),
              has_sip: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not someone joined the meeting using SIP.',
                }),
              ),
              has_video: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not video was used in the meeting.',
                }),
              ),
              has_voip: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not VoIP was used in the meeting.',
                }),
              ),
              host: t.Optional(t.String({ description: 'Host display name.' })),
              id: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                }),
              ),
              in_room_participants: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of Zoom Room participants in the meeting.',
                }),
              ),
              participants: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Meeting participant count.' }),
              ),
              start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
              topic: t.Optional(t.String({ description: 'Meeting topic.' })),
              tracking_fields: t.Optional(
                t.Array(
                  t.Object({
                    field: t.Optional(
                      t.String({ maxLength: 64, description: 'Label of the tracking field.' }),
                    ),
                    value: t.Optional(
                      t.String({ maxLength: 256, description: 'Value of the tracking field.' }),
                    ),
                  }),
                  { description: 'Tracking fields and values assigned to the meeting.' },
                ),
              ),
              user_type: t.Optional(t.String({ description: 'License type of the user.' })),
              uuid: t.Optional(
                t.String({
                  format: 'uuid',
                  description:
                    "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                }),
              ),
            },
            { title: 'Metrics', description: 'Meeting metric details.' },
          ),
          { description: 'Array of meeting objects.' },
        ),
      ),
    }),
  ]),
  dashboardMeetingDetailParams: t.Object({ meetingId: t.String() }),
  dashboardMeetingDetailQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'pastOne', 'live'], { default: 'live' })),
  }),
  dashboardMeetingDetailResponse200: t.Object(
    {
      custom_keys: t.Optional(
        t.Array(
          t.Object({
            key: t.Optional(
              t.String({ maxLength: 64, description: 'Custom key associated with the meetinh.' }),
            ),
            value: t.Optional(
              t.String({
                maxLength: 256,
                description: 'Value of the custom key associated with the meeting.',
              }),
            ),
          }),
          { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
        ),
      ),
      dept: t.Optional(t.String({ description: 'Department of the host.' })),
      duration: t.Optional(t.String({ description: 'Meeting duration.' })),
      email: t.Optional(t.String({ description: 'Email address of the host.' })),
      end_time: t.Optional(t.Date({ description: 'Meeting end time.' })),
      has_3rd_party_audio: t.Optional(
        t.Boolean({
          description:
            'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
        }),
      ),
      has_pstn: t.Optional(
        t.Boolean({ description: 'Indicates whether or not the PSTN was used in the meeting.' }),
      ),
      has_recording: t.Optional(
        t.Boolean({
          description: 'Indicates whether or not the recording feature was used in the meeting. ',
        }),
      ),
      has_screen_share: t.Optional(
        t.Boolean({
          description: 'Indicates whether or not screenshare feature was used in the meeting.',
        }),
      ),
      has_sip: t.Optional(
        t.Boolean({
          description: 'Indicates whether or not someone joined the meeting using SIP.',
        }),
      ),
      has_video: t.Optional(
        t.Boolean({ description: 'Indicates whether or not video was used in the meeting.' }),
      ),
      has_voip: t.Optional(
        t.Boolean({ description: 'Indicates whether or not VoIP was used in the meeting.' }),
      ),
      host: t.Optional(t.String({ description: 'Host display name.' })),
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
        }),
      ),
      in_room_participants: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of Zoom Room participants in the meeting.',
        }),
      ),
      participants: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Meeting participant count.' }),
      ),
      start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
      topic: t.Optional(t.String({ description: 'Meeting topic.' })),
      user_type: t.Optional(t.String({ description: 'License type of the user.' })),
      uuid: t.Optional(
        t.String({
          format: 'uuid',
          description:
            "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
        }),
      ),
    },
    { title: 'Meeting Metrics', description: 'Meeting metric details.' },
  ),
  dashboardMeetingParticipantsParams: t.Object({ meetingId: t.String() }),
  dashboardMeetingParticipantsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'pastOne', 'live'], { default: 'live' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    include_fields: t.Optional(t.Literal('registrant_id')),
  }),
  dashboardMeetingParticipantsResponse200: t.Intersect([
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
            audio_quality: t.Optional(
              t.UnionEnum([' ', 'good', 'fair', 'poor', 'bad'], {
                description: 'Audio quality of the participant.',
                default: undefined,
              }),
            ),
            camera: t.Optional(
              t.String({
                description: 'The type of camera used by participant during the meeting.',
              }),
            ),
            connection_type: t.Optional(t.String({ description: 'Participant connection type.' })),
            customer_key: t.Optional(
              t.String({
                maxLength: 15,
                description:
                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
              }),
            ),
            data_center: t.Optional(
              t.String({ description: "Data Center where participant's meeting data is stored." }),
            ),
            device: t.Optional(
              t.String({
                description:
                  'The type of device using which the participant joined the meeting. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
              }),
            ),
            domain: t.Optional(t.String({ description: "Participant's PC domain." })),
            email: t.Optional(
              t.String({ format: 'email', description: 'Email address of the participant.' }),
            ),
            harddisk_id: t.Optional(t.String({ description: "Participant's hard disk ID." })),
            id: t.Optional(
              t.String({
                format: 'uuid',
                description:
                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
              }),
            ),
            in_room_participants: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The number of participants who joined via Zoom Room.',
              }),
            ),
            ip_address: t.Optional(t.String({ description: "Participant's IP address." })),
            join_time: t.Optional(
              t.Date({ description: 'The time at which participant joined the meeting.' }),
            ),
            leave_reason: t.Optional(
              t.String({ description: 'Possible reasons for why participant left the meeting.' }),
            ),
            leave_time: t.Optional(
              t.Date({
                description:
                  'The time at which a participant left the meeting. For live meetings, this field will only be returned if a participant has left the ongoing meeting.',
              }),
            ),
            location: t.Optional(t.String({ description: "Participant's location." })),
            mac_addr: t.Optional(t.String({ description: "Participant's MAC address." })),
            microphone: t.Optional(
              t.String({
                description: 'The type of Microphone that participant used during the meeting.',
              }),
            ),
            network_type: t.Optional(
              t.UnionEnum(['Wired', 'Wifi', 'PPP', 'Cellular (3G and 4G)', 'Others'], {
                description: "Participant's network type.",
                default: undefined,
              }),
            ),
            pc_name: t.Optional(t.String({ description: "Name of Participant's PC." })),
            recording: t.Optional(
              t.Boolean({
                description: 'Indicates whether or not recording was used during the meeting.',
              }),
            ),
            registrant_id: t.Optional(
              t.String({
                description:
                  'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter. This is not supported for `live` meeting types.',
              }),
            ),
            screen_share_quality: t.Optional(
              t.UnionEnum([' ', 'good', 'fair', 'poor', 'bad'], {
                description: 'Screen share quality of the participant.',
                default: undefined,
              }),
            ),
            share_application: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not a user selected to share an iPhone/iPad app during the screenshare. ',
              }),
            ),
            share_desktop: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not a user selected to share their desktop during the screenshare. ',
              }),
            ),
            share_whiteboard: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not a user selected to share their whiteboard during the screenshare. ',
              }),
            ),
            speaker: t.Optional(
              t.String({ description: 'The type of speaker participant used during the meeting.' }),
            ),
            status: t.Optional(
              t.UnionEnum(['in_meeting', 'in_waiting_room'], {
                description:
                  'Indicates whether the participant is in the waiting room or in the meeting. \n\nThe value of this field can be `in_meeting` or `in_waiting_room`.',
                default: undefined,
              }),
            ),
            user_id: t.Optional(
              t.String({
                description:
                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
              }),
            ),
            user_name: t.Optional(t.String({ description: 'Participant display name.' })),
            version: t.Optional(t.String({ description: "Participant's Zoom Client version." })),
            video_quality: t.Optional(
              t.UnionEnum([' ', 'good', 'fair', 'poor', 'bad'], {
                description: 'Video quality of the participant.',
                default: undefined,
              }),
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
  dashboardMeetingParticipantsQOSParams: t.Object({ meetingId: t.String() }),
  dashboardMeetingParticipantsQOSQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'pastOne', 'live'], { default: 'live' })),
    page_size: t.Optional(t.Integer({ maximum: 10, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardMeetingParticipantsQOSResponse200: t.Intersect(
    [
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_size: t.Optional(
            t.Integer({ maximum: 10, description: 'The number of items per page.', default: 1 }),
          ),
          total_records: t.Optional(
            t.Integer({
              format: 'int64',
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
            t.Object(
              {
                device: t.Optional(
                  t.String({
                    description:
                      'The type of device using which the participant joined the meeting.',
                  }),
                ),
                domain: t.Optional(t.String({ description: "Participant's PC domain." })),
                harddisk_id: t.Optional(t.String({ description: "Participant's hard disk ID." })),
                ip_address: t.Optional(t.String({ description: "Participant's IP address." })),
                join_time: t.Optional(
                  t.Date({ description: 'The time at which participant joined the meeting.' }),
                ),
                leave_time: t.Optional(
                  t.Date({ description: 'The time at which participant left the meeting.' }),
                ),
                location: t.Optional(t.String({ description: "Participant's location." })),
                mac_addr: t.Optional(t.String({ description: "Participant's MAC address." })),
                pc_name: t.Optional(t.String({ description: "Participant's PC name." })),
                user_id: t.Optional(t.String({ format: 'uuid', description: 'Participant ID.' })),
                user_name: t.Optional(t.String({ description: 'Participant display name.' })),
                user_qos: t.Optional(
                  t.Array(
                    t.Object({
                      as_device_from_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      as_device_to_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      as_input: t.Optional(
                        t.Intersect(
                          [
                            t.Object(
                              {
                                avg_loss: t.Optional(
                                  t.String({
                                    description:
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                  }),
                                ),
                                bitrate: t.Optional(
                                  t.String({
                                    description:
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                  }),
                                ),
                                jitter: t.Optional(
                                  t.String({
                                    description:
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                latency: t.Optional(
                                  t.String({
                                    description:
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                max_loss: t.Optional(
                                  t.String({
                                    description:
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                  }),
                                ),
                              },
                              { title: 'QOS Object', description: 'Quality of Service object.' },
                            ),
                            t.Object({
                              frame_rate: t.Optional(
                                t.String({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: t.Optional(
                                t.String({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }),
                          ],
                          { title: 'QOS Object', description: 'Quality of service object.' },
                        ),
                      ),
                      as_output: t.Optional(
                        t.Intersect(
                          [
                            t.Object(
                              {
                                avg_loss: t.Optional(
                                  t.String({
                                    description:
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                  }),
                                ),
                                bitrate: t.Optional(
                                  t.String({
                                    description:
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                  }),
                                ),
                                jitter: t.Optional(
                                  t.String({
                                    description:
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                latency: t.Optional(
                                  t.String({
                                    description:
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                max_loss: t.Optional(
                                  t.String({
                                    description:
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                  }),
                                ),
                              },
                              { title: 'QOS Object', description: 'Quality of Service object.' },
                            ),
                            t.Object({
                              frame_rate: t.Optional(
                                t.String({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: t.Optional(
                                t.String({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }),
                          ],
                          { title: 'QOS Object', description: 'Quality of service object.' },
                        ),
                      ),
                      audio_device_from_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      audio_device_to_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      audio_input: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          },
                          { title: 'QOS Object', description: 'Quality of Service object.' },
                        ),
                      ),
                      audio_output: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          },
                          { title: 'QOS Object', description: 'Quality of Service object.' },
                        ),
                      ),
                      cpu_usage: t.Optional(
                        t.Object({
                          system_max_cpu_usage: t.Optional(
                            t.String({ description: 'System Maximum CPU Usage' }),
                          ),
                          zoom_avg_cpu_usage: t.Optional(
                            t.String({ description: 'Zoom Average CPU Usage' }),
                          ),
                          zoom_max_cpu_usage: t.Optional(
                            t.String({ description: 'Zoom Maximum CPU Usage' }),
                          ),
                          zoom_min_cpu_usage: t.Optional(
                            t.String({ description: 'Zoom Minimum CPU Usage' }),
                          ),
                        }),
                      ),
                      date_time: t.Optional(t.Date({ description: 'Date-time of QOS' })),
                      video_device_from_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      video_device_to_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      video_input: t.Optional(
                        t.Intersect(
                          [
                            t.Object(
                              {
                                avg_loss: t.Optional(
                                  t.String({
                                    description:
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                  }),
                                ),
                                bitrate: t.Optional(
                                  t.String({
                                    description:
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                  }),
                                ),
                                jitter: t.Optional(
                                  t.String({
                                    description:
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                latency: t.Optional(
                                  t.String({
                                    description:
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                max_loss: t.Optional(
                                  t.String({
                                    description:
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                  }),
                                ),
                              },
                              { title: 'QOS Object', description: 'Quality of Service object.' },
                            ),
                            t.Object({
                              frame_rate: t.Optional(
                                t.String({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: t.Optional(
                                t.String({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }),
                          ],
                          { title: 'QOS Object', description: 'Quality of service object.' },
                        ),
                      ),
                      video_output: t.Optional(
                        t.Intersect(
                          [
                            t.Object(
                              {
                                avg_loss: t.Optional(
                                  t.String({
                                    description:
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                  }),
                                ),
                                bitrate: t.Optional(
                                  t.String({
                                    description:
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                  }),
                                ),
                                jitter: t.Optional(
                                  t.String({
                                    description:
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                latency: t.Optional(
                                  t.String({
                                    description:
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                max_loss: t.Optional(
                                  t.String({
                                    description:
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                  }),
                                ),
                              },
                              { title: 'QOS Object', description: 'Quality of Service object.' },
                            ),
                            t.Object({
                              frame_rate: t.Optional(
                                t.String({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: t.Optional(
                                t.String({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }),
                          ],
                          { title: 'QOS Object', description: 'Quality of service object.' },
                        ),
                      ),
                    }),
                    { description: 'Quality of service provided to the user.' },
                  ),
                ),
                version: t.Optional(
                  t.String({ description: "Participant's Zoom Client version." }),
                ),
              },
              { title: 'Participant QOS', description: 'Participant QOS.' },
            ),
            { description: 'Array of user objects.' },
          ),
        ),
      }),
    ],
    { title: 'Participant QOS List', description: 'Participant QOS list.' },
  ),
  participantFeedbackParams: t.Object({ meetingId: t.String() }),
  participantFeedbackQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'pastOne', 'live'], { default: 'live' })),
    next_page_token: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
  }),
  participantFeedbackResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records returned within a single API call.',
      }),
    ),
    participants: t.Optional(
      t.Array(
        t.Object({
          date_time: t.Optional(
            t.Date({ description: 'Date and time at which the feedback was submitted.' }),
          ),
          email: t.Optional(
            t.String({ format: 'email', description: 'Email address of the participant.' }),
          ),
          quality: t.Optional(
            t.UnionEnum(['GOOD', 'NOT GOOD'], {
              description:
                'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
              default: undefined,
            }),
          ),
          user_id: t.Optional(t.String({ description: 'User ID of the participant.' })),
        }),
      ),
    ),
  }),
  dashboardMeetingParticipantShareParams: t.Object({ meetingId: t.String() }),
  dashboardMeetingParticipantShareQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'pastOne', 'live'], { default: 'live' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardMeetingParticipantShareResponse200: t.Intersect([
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
            details: t.Optional(
              t.Array(
                t.Object({
                  content: t.Optional(t.String({ description: 'Type of content shared.' })),
                  end_time: t.Optional(t.String({ description: 'End time of sharing.' })),
                  start_time: t.Optional(t.String({ description: 'Start time of sharing.' })),
                }),
                { description: 'Array of sharing and recording details.' },
              ),
            ),
            id: t.Optional(
              t.String({
                description:
                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
              }),
            ),
            user_id: t.Optional(
              t.String({
                description:
                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
              }),
            ),
            user_name: t.Optional(t.String({ description: 'Participant display name.' })),
          }),
          { description: 'Array of participants.' },
        ),
      ),
    }),
  ]),
  dashboardMeetingParticipantQOSParams: t.Object({
    meetingId: t.String(),
    participantId: t.String(),
  }),
  dashboardMeetingParticipantQOSQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'pastOne', 'live'], { default: 'live' })),
  }),
  dashboardMeetingParticipantQOSResponse200: t.Object(
    {
      device: t.Optional(
        t.String({
          description: 'The type of device using which the participant joined the meeting.',
        }),
      ),
      domain: t.Optional(t.String({ description: "Participant's PC domain." })),
      harddisk_id: t.Optional(t.String({ description: "Participant's hard disk ID." })),
      ip_address: t.Optional(t.String({ description: "Participant's IP address." })),
      join_time: t.Optional(
        t.Date({ description: 'The time at which participant joined the meeting.' }),
      ),
      leave_time: t.Optional(
        t.Date({ description: 'The time at which participant left the meeting.' }),
      ),
      location: t.Optional(t.String({ description: "Participant's location." })),
      mac_addr: t.Optional(t.String({ description: "Participant's MAC address." })),
      pc_name: t.Optional(t.String({ description: "Participant's PC name." })),
      user_id: t.Optional(t.String({ format: 'uuid', description: 'Participant ID.' })),
      user_name: t.Optional(t.String({ description: 'Participant display name.' })),
      user_qos: t.Optional(
        t.Array(
          t.Object({
            as_device_from_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            as_device_to_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            as_input: t.Optional(
              t.Intersect(
                [
                  t.Object(
                    {
                      avg_loss: t.Optional(
                        t.String({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: t.Optional(
                        t.String({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: t.Optional(
                        t.String({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: t.Optional(
                        t.String({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: t.Optional(
                        t.String({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    },
                    { title: 'QOS Object', description: 'Quality of Service object.' },
                  ),
                  t.Object({
                    frame_rate: t.Optional(
                      t.String({
                        description:
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                      }),
                    ),
                    resolution: t.Optional(
                      t.String({
                        description:
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                      }),
                    ),
                  }),
                ],
                { title: 'QOS Object', description: 'Quality of service object.' },
              ),
            ),
            as_output: t.Optional(
              t.Intersect(
                [
                  t.Object(
                    {
                      avg_loss: t.Optional(
                        t.String({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: t.Optional(
                        t.String({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: t.Optional(
                        t.String({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: t.Optional(
                        t.String({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: t.Optional(
                        t.String({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    },
                    { title: 'QOS Object', description: 'Quality of Service object.' },
                  ),
                  t.Object({
                    frame_rate: t.Optional(
                      t.String({
                        description:
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                      }),
                    ),
                    resolution: t.Optional(
                      t.String({
                        description:
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                      }),
                    ),
                  }),
                ],
                { title: 'QOS Object', description: 'Quality of service object.' },
              ),
            ),
            audio_device_from_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            audio_device_to_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            audio_input: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
                      description:
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    }),
                  ),
                },
                { title: 'QOS Object', description: 'Quality of Service object.' },
              ),
            ),
            audio_output: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
                      description:
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    }),
                  ),
                },
                { title: 'QOS Object', description: 'Quality of Service object.' },
              ),
            ),
            cpu_usage: t.Optional(
              t.Object({
                system_max_cpu_usage: t.Optional(
                  t.String({ description: 'System Maximum CPU Usage' }),
                ),
                zoom_avg_cpu_usage: t.Optional(t.String({ description: 'Zoom Average CPU Usage' })),
                zoom_max_cpu_usage: t.Optional(t.String({ description: 'Zoom Maximum CPU Usage' })),
                zoom_min_cpu_usage: t.Optional(t.String({ description: 'Zoom Minimum CPU Usage' })),
              }),
            ),
            date_time: t.Optional(t.Date({ description: 'Date-time of QOS' })),
            video_device_from_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            video_device_to_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            video_input: t.Optional(
              t.Intersect(
                [
                  t.Object(
                    {
                      avg_loss: t.Optional(
                        t.String({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: t.Optional(
                        t.String({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: t.Optional(
                        t.String({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: t.Optional(
                        t.String({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: t.Optional(
                        t.String({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    },
                    { title: 'QOS Object', description: 'Quality of Service object.' },
                  ),
                  t.Object({
                    frame_rate: t.Optional(
                      t.String({
                        description:
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                      }),
                    ),
                    resolution: t.Optional(
                      t.String({
                        description:
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                      }),
                    ),
                  }),
                ],
                { title: 'QOS Object', description: 'Quality of service object.' },
              ),
            ),
            video_output: t.Optional(
              t.Intersect(
                [
                  t.Object(
                    {
                      avg_loss: t.Optional(
                        t.String({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: t.Optional(
                        t.String({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: t.Optional(
                        t.String({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: t.Optional(
                        t.String({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: t.Optional(
                        t.String({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    },
                    { title: 'QOS Object', description: 'Quality of Service object.' },
                  ),
                  t.Object({
                    frame_rate: t.Optional(
                      t.String({
                        description:
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                      }),
                    ),
                    resolution: t.Optional(
                      t.String({
                        description:
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                      }),
                    ),
                  }),
                ],
                { title: 'QOS Object', description: 'Quality of service object.' },
              ),
            ),
          }),
          { description: 'Quality of service provided to the user.' },
        ),
      ),
      version: t.Optional(t.String({ description: "Participant's Zoom Client version." })),
    },
    { title: 'Participant QOS', description: 'Participant QOS.' },
  ),
  dashboardWebinarsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'live'], { default: 'live' })),
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardWebinarsResponse200: t.Intersect([
    t.Object({
      from: t.Optional(
        t.Date({ description: "Start date for this report in 'yyyy-mm-dd' format." }),
      ),
      to: t.Optional(t.Date({ description: "End date for this report in 'yyyy-mm-dd' format." })),
    }),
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
      webinars: t.Optional(
        t.Array(
          t.Object(
            {
              custom_keys: t.Optional(
                t.Array(
                  t.Object({
                    key: t.Optional(
                      t.String({
                        maxLength: 64,
                        description: 'Custom key associated with the Webinar.',
                      }),
                    ),
                    value: t.Optional(
                      t.String({
                        maxLength: 256,
                        description: 'Value of the custom key associated with the Webinar.',
                      }),
                    ),
                  }),
                  { maxItems: 10, description: 'Custom keys and values assigned to the Webinar.' },
                ),
              ),
              dept: t.Optional(t.String({ description: 'Department of the host.' })),
              duration: t.Optional(
                t.String({
                  description:
                    'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
                }),
              ),
              email: t.Optional(t.String({ description: 'User email.' })),
              end_time: t.Optional(t.Date({ description: 'Webinar end time.' })),
              has_3rd_party_audio: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not TSP was used for the Webinar.',
                }),
              ),
              has_pstn: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not PSTN was used for the Webinar.',
                }),
              ),
              has_recording: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not recording was used for the Webinar.',
                }),
              ),
              has_screen_share: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not screen sharing was used for the Webinar.',
                }),
              ),
              has_sip: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not SIP was used for the Webinar.',
                }),
              ),
              has_video: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not video was used for the Webinar.',
                }),
              ),
              has_voip: t.Optional(
                t.Boolean({
                  description: 'Indicates whether or not VoIP was used for the Webinar.',
                }),
              ),
              host: t.Optional(t.String({ description: 'User display name.' })),
              id: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  description:
                    'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
                }),
              ),
              participants: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Webinar participant count.' }),
              ),
              start_time: t.Optional(t.Date({ description: 'Webinar start time.' })),
              topic: t.Optional(t.String({ description: 'Webinar topic.' })),
              user_type: t.Optional(t.String({ description: 'User type.' })),
              uuid: t.Optional(t.String({ format: 'uuid', description: 'Webinar UUID.' })),
            },
            { title: 'Webinar Metrics', description: 'Webinar metric details.' },
          ),
          { description: 'Array of webinar objects.' },
        ),
      ),
    }),
  ]),
  dashboardWebinarDetailParams: t.Object({ webinarId: t.String() }),
  dashboardWebinarDetailQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'live'], { default: 'live' })),
  }),
  dashboardWebinarDetailResponse200: t.Object(
    {
      custom_keys: t.Optional(
        t.Array(
          t.Object({
            key: t.Optional(
              t.String({ maxLength: 64, description: 'Custom key associated with the Webinar.' }),
            ),
            value: t.Optional(
              t.String({
                maxLength: 256,
                description: 'Value of the custom key associated with the Webinar.',
              }),
            ),
          }),
          { maxItems: 10, description: 'Custom keys and values assigned to the Webinar.' },
        ),
      ),
      dept: t.Optional(t.String({ description: 'Department of the host.' })),
      duration: t.Optional(
        t.String({
          description:
            'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
        }),
      ),
      email: t.Optional(t.String({ description: 'User email.' })),
      end_time: t.Optional(t.Date({ description: 'Webinar end time.' })),
      has_3rd_party_audio: t.Optional(
        t.Boolean({ description: 'Indicates whether or not TSP was used for the Webinar.' }),
      ),
      has_pstn: t.Optional(
        t.Boolean({ description: 'Indicates whether or not PSTN was used for the Webinar.' }),
      ),
      has_recording: t.Optional(
        t.Boolean({ description: 'Indicates whether or not recording was used for the Webinar.' }),
      ),
      has_screen_share: t.Optional(
        t.Boolean({
          description: 'Indicates whether or not screen sharing was used for the Webinar.',
        }),
      ),
      has_sip: t.Optional(
        t.Boolean({ description: 'Indicates whether or not SIP was used for the Webinar.' }),
      ),
      has_video: t.Optional(
        t.Boolean({ description: 'Indicates whether or not video was used for the Webinar.' }),
      ),
      has_voip: t.Optional(
        t.Boolean({ description: 'Indicates whether or not VoIP was used for the Webinar.' }),
      ),
      host: t.Optional(t.String({ description: 'User display name.' })),
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
        }),
      ),
      participants: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Webinar participant count.' }),
      ),
      start_time: t.Optional(t.Date({ description: 'Webinar start time.' })),
      topic: t.Optional(t.String({ description: 'Webinar topic.' })),
      user_type: t.Optional(t.String({ description: 'User type.' })),
      uuid: t.Optional(t.String({ format: 'uuid', description: 'Webinar UUID.' })),
    },
    { title: 'Webinar Metrics', description: 'Webinar metric details.' },
  ),
  dashboardWebinarParticipantsParams: t.Object({ webinarId: t.String() }),
  dashboardWebinarParticipantsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'live'], { default: 'live' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    include_fields: t.Optional(t.Literal('registrant_id')),
  }),
  dashboardWebinarParticipantsResponse200: t.Intersect([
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
            audio_quality: t.Optional(
              t.UnionEnum([' ', 'good', 'fair', 'poor', 'bad'], {
                description: 'Audio quality of the participant.',
                default: undefined,
              }),
            ),
            connection_type: t.Optional(t.String({ description: 'Participant connection type.' })),
            customer_key: t.Optional(
              t.String({
                maxLength: 15,
                description:
                  'Another identifier for the participant. Can be a number or characters, maximum length of 15 characters. ',
              }),
            ),
            data_center: t.Optional(t.String({ description: 'Participant data center.' })),
            device: t.Optional(
              t.String({
                description:
                  '\n\nThe type of device using which the participant joined the webinar. The possible values for this field are:\n* `Phone`: Participant joined via PSTN.\n* `H.323/SIP`: Participant joined via an H.323 or SIP device.\n* `Windows`: Participant joined via VoIP using a Windows device.\n* `Mac`: Participant joined via VoIP using a Mac device.\n* `iOS`: Participant joined via VoIP using an iOS device.\n* `Android`: Participant joined via VoIP using an Android device.',
              }),
            ),
            domain: t.Optional(t.String({ description: 'Participant domain.' })),
            email: t.Optional(t.String({ description: 'Email address of the participant.' })),
            harddisk_id: t.Optional(t.String({ description: 'Participant hard disk ID.' })),
            id: t.Optional(
              t.String({
                format: 'uuid',
                description:
                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
              }),
            ),
            ip_address: t.Optional(t.String({ description: 'Participant IP address.' })),
            join_time: t.Optional(t.Date({ description: 'Participant join time.' })),
            leave_reason: t.Optional(
              t.String({
                description: 'Possible reasons for why a participant left the Webinar.\n',
              }),
            ),
            leave_time: t.Optional(t.Date({ description: 'Participant leave time.' })),
            location: t.Optional(t.String({ description: 'Participant location.' })),
            mac_addr: t.Optional(t.String({ description: 'Participant MAC address.' })),
            microphone: t.Optional(t.String({ description: 'Participant microphone.' })),
            network_type: t.Optional(t.String({ description: 'Participant network type.' })),
            pc_name: t.Optional(t.String({ description: 'Participant PC name.' })),
            recording: t.Optional(t.Boolean({ description: 'Participant record?' })),
            registrant_id: t.Optional(
              t.String({
                description:
                  'Unique identifier of the registrant. This field is only returned if you entered "registrant_id" as the value of `include_fields` query parameter.',
              }),
            ),
            screen_share_quality: t.Optional(
              t.UnionEnum([' ', 'good', 'fair', 'poor', 'bad'], {
                description: 'Screen share quality of the participant.',
                default: undefined,
              }),
            ),
            share_application: t.Optional(
              t.Boolean({ description: 'Did the participant share an application?' }),
            ),
            share_desktop: t.Optional(
              t.Boolean({ description: 'Did the participant share their desktop?' }),
            ),
            share_whiteboard: t.Optional(
              t.Boolean({ description: 'Did the participant share their whiteboard?' }),
            ),
            speaker: t.Optional(t.String({ description: 'Participant speaker.' })),
            user_id: t.Optional(
              t.String({
                description:
                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
              }),
            ),
            user_name: t.Optional(t.String({ description: 'Participant display name.' })),
            version: t.Optional(t.String({ description: 'Participant version.' })),
            video_quality: t.Optional(
              t.UnionEnum([' ', 'good', 'fair', 'poor', 'bad'], {
                description: 'Video quality of the participant.',
                default: undefined,
              }),
            ),
          }),
          { description: 'Array of user objects.' },
        ),
      ),
    }),
  ]),
  dashboardWebinarParticipantsQOSParams: t.Object({ webinarId: t.String() }),
  dashboardWebinarParticipantsQOSQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'live'], { default: 'live' })),
    page_size: t.Optional(t.Integer({ maximum: 10, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardWebinarParticipantsQOSResponse200: t.Intersect(
    [
      t.Object(
        {
          next_page_token: t.Optional(
            t.String({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
            }),
          ),
          page_count: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'The number of pages returned for the request made.',
            }),
          ),
          page_size: t.Optional(
            t.Integer({ maximum: 10, description: 'The number of items per page.', default: 1 }),
          ),
          total_records: t.Optional(
            t.Integer({
              format: 'int64',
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
            t.Object(
              {
                device: t.Optional(
                  t.String({
                    description:
                      'The type of device using which the participant joined the meeting.',
                  }),
                ),
                domain: t.Optional(t.String({ description: "Participant's PC domain." })),
                harddisk_id: t.Optional(t.String({ description: "Participant's hard disk ID." })),
                ip_address: t.Optional(t.String({ description: "Participant's IP address." })),
                join_time: t.Optional(
                  t.Date({ description: 'The time at which participant joined the meeting.' }),
                ),
                leave_time: t.Optional(
                  t.Date({ description: 'The time at which participant left the meeting.' }),
                ),
                location: t.Optional(t.String({ description: "Participant's location." })),
                mac_addr: t.Optional(t.String({ description: "Participant's MAC address." })),
                pc_name: t.Optional(t.String({ description: "Participant's PC name." })),
                user_id: t.Optional(t.String({ format: 'uuid', description: 'Participant ID.' })),
                user_name: t.Optional(t.String({ description: 'Participant display name.' })),
                user_qos: t.Optional(
                  t.Array(
                    t.Object({
                      as_device_from_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      as_device_to_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      as_input: t.Optional(
                        t.Intersect(
                          [
                            t.Object(
                              {
                                avg_loss: t.Optional(
                                  t.String({
                                    description:
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                  }),
                                ),
                                bitrate: t.Optional(
                                  t.String({
                                    description:
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                  }),
                                ),
                                jitter: t.Optional(
                                  t.String({
                                    description:
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                latency: t.Optional(
                                  t.String({
                                    description:
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                max_loss: t.Optional(
                                  t.String({
                                    description:
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                  }),
                                ),
                              },
                              { title: 'QOS Object', description: 'Quality of Service object.' },
                            ),
                            t.Object({
                              frame_rate: t.Optional(
                                t.String({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: t.Optional(
                                t.String({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }),
                          ],
                          { title: 'QOS Object', description: 'Quality of service object.' },
                        ),
                      ),
                      as_output: t.Optional(
                        t.Intersect(
                          [
                            t.Object(
                              {
                                avg_loss: t.Optional(
                                  t.String({
                                    description:
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                  }),
                                ),
                                bitrate: t.Optional(
                                  t.String({
                                    description:
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                  }),
                                ),
                                jitter: t.Optional(
                                  t.String({
                                    description:
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                latency: t.Optional(
                                  t.String({
                                    description:
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                max_loss: t.Optional(
                                  t.String({
                                    description:
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                  }),
                                ),
                              },
                              { title: 'QOS Object', description: 'Quality of Service object.' },
                            ),
                            t.Object({
                              frame_rate: t.Optional(
                                t.String({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: t.Optional(
                                t.String({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }),
                          ],
                          { title: 'QOS Object', description: 'Quality of service object.' },
                        ),
                      ),
                      audio_device_from_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      audio_device_to_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      audio_input: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          },
                          { title: 'QOS Object', description: 'Quality of Service object.' },
                        ),
                      ),
                      audio_output: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              }),
                            ),
                          },
                          { title: 'QOS Object', description: 'Quality of Service object.' },
                        ),
                      ),
                      cpu_usage: t.Optional(
                        t.Object({
                          system_max_cpu_usage: t.Optional(
                            t.String({ description: 'System Maximum CPU Usage' }),
                          ),
                          zoom_avg_cpu_usage: t.Optional(
                            t.String({ description: 'Zoom Average CPU Usage' }),
                          ),
                          zoom_max_cpu_usage: t.Optional(
                            t.String({ description: 'Zoom Maximum CPU Usage' }),
                          ),
                          zoom_min_cpu_usage: t.Optional(
                            t.String({ description: 'Zoom Minimum CPU Usage' }),
                          ),
                        }),
                      ),
                      date_time: t.Optional(t.Date({ description: 'Date-time of QOS' })),
                      video_device_from_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      video_device_to_crc: t.Optional(
                        t.Object(
                          {
                            avg_loss: t.Optional(
                              t.String({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              }),
                            ),
                            bitrate: t.Optional(
                              t.String({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              }),
                            ),
                            jitter: t.Optional(
                              t.String({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            latency: t.Optional(
                              t.String({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              }),
                            ),
                            max_loss: t.Optional(
                              t.String({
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
                      video_input: t.Optional(
                        t.Intersect(
                          [
                            t.Object(
                              {
                                avg_loss: t.Optional(
                                  t.String({
                                    description:
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                  }),
                                ),
                                bitrate: t.Optional(
                                  t.String({
                                    description:
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                  }),
                                ),
                                jitter: t.Optional(
                                  t.String({
                                    description:
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                latency: t.Optional(
                                  t.String({
                                    description:
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                max_loss: t.Optional(
                                  t.String({
                                    description:
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                  }),
                                ),
                              },
                              { title: 'QOS Object', description: 'Quality of Service object.' },
                            ),
                            t.Object({
                              frame_rate: t.Optional(
                                t.String({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: t.Optional(
                                t.String({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }),
                          ],
                          { title: 'QOS Object', description: 'Quality of service object.' },
                        ),
                      ),
                      video_output: t.Optional(
                        t.Intersect(
                          [
                            t.Object(
                              {
                                avg_loss: t.Optional(
                                  t.String({
                                    description:
                                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                  }),
                                ),
                                bitrate: t.Optional(
                                  t.String({
                                    description:
                                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                  }),
                                ),
                                jitter: t.Optional(
                                  t.String({
                                    description:
                                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                latency: t.Optional(
                                  t.String({
                                    description:
                                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                  }),
                                ),
                                max_loss: t.Optional(
                                  t.String({
                                    description:
                                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                  }),
                                ),
                              },
                              { title: 'QOS Object', description: 'Quality of Service object.' },
                            ),
                            t.Object({
                              frame_rate: t.Optional(
                                t.String({
                                  description:
                                    'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                                }),
                              ),
                              resolution: t.Optional(
                                t.String({
                                  description:
                                    'The number of pixels in each dimension that can be displayed by your video camera.',
                                }),
                              ),
                            }),
                          ],
                          { title: 'QOS Object', description: 'Quality of service object.' },
                        ),
                      ),
                    }),
                    { description: 'Quality of service provided to the user.' },
                  ),
                ),
                version: t.Optional(
                  t.String({ description: "Participant's Zoom Client version." }),
                ),
              },
              { title: 'Participant QOS', description: 'Participant QOS.' },
            ),
            { description: 'Array of user objects.' },
          ),
        ),
      }),
    ],
    { title: 'Participant QOS List', description: 'Participant QOS list.' },
  ),
  participantWebinarFeedbackParams: t.Object({ webinarId: t.String() }),
  participantWebinarFeedbackQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'pastOne', 'live'], { default: 'live' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  participantWebinarFeedbackResponse200: t.Object({
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records returned within a single API call.',
      }),
    ),
    participants: t.Optional(
      t.Array(
        t.Object({
          date_time: t.Optional(
            t.Date({ description: 'Date and time at which the feedback was submitted.' }),
          ),
          email: t.Optional(
            t.String({ format: 'email', description: 'Email address of the participant.' }),
          ),
          quality: t.Optional(
            t.UnionEnum(['GOOD', 'NOT GOOD'], {
              description:
                'Feedback submitted by the participant. \n\n* `GOOD`: Thumbs up.\n* `NOT GOOD`: Thumbs down.',
              default: undefined,
            }),
          ),
          user_id: t.Optional(t.String({ description: 'User ID of the participant.' })),
        }),
      ),
    ),
  }),
  dashboardWebinarParticipantShareParams: t.Object({ webinarId: t.String() }),
  dashboardWebinarParticipantShareQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'live'], { default: 'live' })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardWebinarParticipantShareResponse200: t.Intersect([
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
            details: t.Optional(
              t.Array(
                t.Object({
                  content: t.Optional(t.String({ description: 'Type of content shared.' })),
                  end_time: t.Optional(t.String({ description: 'End time of sharing.' })),
                  start_time: t.Optional(t.String({ description: 'Start time of sharing.' })),
                }),
                { description: 'Array of sharing and recording details.' },
              ),
            ),
            id: t.Optional(
              t.String({
                description:
                  'Universally unique identifier of the Participant. It is the same as the User ID of the participant if the participant joins the meeting by logging into Zoom. If the participant joins the meeting without logging in, the value of this field will be blank.',
              }),
            ),
            user_id: t.Optional(
              t.String({
                description:
                  'Participant ID. This is a unique ID assigned to the participant joining a meeting and is valid for that meeting only.',
              }),
            ),
            user_name: t.Optional(t.String({ description: 'Participant display name.' })),
          }),
          { description: 'Array of participants.' },
        ),
      ),
    }),
  ]),
  dashboardWebinarParticipantQOSParams: t.Object({
    webinarId: t.String(),
    participantId: t.String(),
  }),
  dashboardWebinarParticipantQOSQuery: t.Object({
    type: t.Optional(t.UnionEnum(['past', 'live'], { default: 'live' })),
  }),
  dashboardWebinarParticipantQOSResponse200: t.Object(
    {
      device: t.Optional(
        t.String({
          description: 'The type of device using which the participant joined the meeting.',
        }),
      ),
      domain: t.Optional(t.String({ description: "Participant's PC domain." })),
      harddisk_id: t.Optional(t.String({ description: "Participant's hard disk ID." })),
      ip_address: t.Optional(t.String({ description: "Participant's IP address." })),
      join_time: t.Optional(
        t.Date({ description: 'The time at which participant joined the meeting.' }),
      ),
      leave_time: t.Optional(
        t.Date({ description: 'The time at which participant left the meeting.' }),
      ),
      location: t.Optional(t.String({ description: "Participant's location." })),
      mac_addr: t.Optional(t.String({ description: "Participant's MAC address." })),
      pc_name: t.Optional(t.String({ description: "Participant's PC name." })),
      user_id: t.Optional(t.String({ format: 'uuid', description: 'Participant ID.' })),
      user_name: t.Optional(t.String({ description: 'Participant display name.' })),
      user_qos: t.Optional(
        t.Array(
          t.Object({
            as_device_from_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            as_device_to_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            as_input: t.Optional(
              t.Intersect(
                [
                  t.Object(
                    {
                      avg_loss: t.Optional(
                        t.String({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: t.Optional(
                        t.String({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: t.Optional(
                        t.String({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: t.Optional(
                        t.String({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: t.Optional(
                        t.String({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    },
                    { title: 'QOS Object', description: 'Quality of Service object.' },
                  ),
                  t.Object({
                    frame_rate: t.Optional(
                      t.String({
                        description:
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                      }),
                    ),
                    resolution: t.Optional(
                      t.String({
                        description:
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                      }),
                    ),
                  }),
                ],
                { title: 'QOS Object', description: 'Quality of service object.' },
              ),
            ),
            as_output: t.Optional(
              t.Intersect(
                [
                  t.Object(
                    {
                      avg_loss: t.Optional(
                        t.String({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: t.Optional(
                        t.String({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: t.Optional(
                        t.String({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: t.Optional(
                        t.String({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: t.Optional(
                        t.String({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    },
                    { title: 'QOS Object', description: 'Quality of Service object.' },
                  ),
                  t.Object({
                    frame_rate: t.Optional(
                      t.String({
                        description:
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                      }),
                    ),
                    resolution: t.Optional(
                      t.String({
                        description:
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                      }),
                    ),
                  }),
                ],
                { title: 'QOS Object', description: 'Quality of service object.' },
              ),
            ),
            audio_device_from_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            audio_device_to_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            audio_input: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
                      description:
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    }),
                  ),
                },
                { title: 'QOS Object', description: 'Quality of Service object.' },
              ),
            ),
            audio_output: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
                      description:
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    }),
                  ),
                },
                { title: 'QOS Object', description: 'Quality of Service object.' },
              ),
            ),
            cpu_usage: t.Optional(
              t.Object({
                system_max_cpu_usage: t.Optional(
                  t.String({ description: 'System Maximum CPU Usage' }),
                ),
                zoom_avg_cpu_usage: t.Optional(t.String({ description: 'Zoom Average CPU Usage' })),
                zoom_max_cpu_usage: t.Optional(t.String({ description: 'Zoom Maximum CPU Usage' })),
                zoom_min_cpu_usage: t.Optional(t.String({ description: 'Zoom Minimum CPU Usage' })),
              }),
            ),
            date_time: t.Optional(t.Date({ description: 'Date-time of QOS' })),
            video_device_from_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            video_device_to_crc: t.Optional(
              t.Object(
                {
                  avg_loss: t.Optional(
                    t.String({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    }),
                  ),
                  bitrate: t.Optional(
                    t.String({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    }),
                  ),
                  jitter: t.Optional(
                    t.String({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  latency: t.Optional(
                    t.String({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    }),
                  ),
                  max_loss: t.Optional(
                    t.String({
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
            video_input: t.Optional(
              t.Intersect(
                [
                  t.Object(
                    {
                      avg_loss: t.Optional(
                        t.String({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: t.Optional(
                        t.String({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: t.Optional(
                        t.String({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: t.Optional(
                        t.String({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: t.Optional(
                        t.String({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    },
                    { title: 'QOS Object', description: 'Quality of Service object.' },
                  ),
                  t.Object({
                    frame_rate: t.Optional(
                      t.String({
                        description:
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                      }),
                    ),
                    resolution: t.Optional(
                      t.String({
                        description:
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                      }),
                    ),
                  }),
                ],
                { title: 'QOS Object', description: 'Quality of service object.' },
              ),
            ),
            video_output: t.Optional(
              t.Intersect(
                [
                  t.Object(
                    {
                      avg_loss: t.Optional(
                        t.String({
                          description:
                            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                        }),
                      ),
                      bitrate: t.Optional(
                        t.String({
                          description:
                            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                        }),
                      ),
                      jitter: t.Optional(
                        t.String({
                          description:
                            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      latency: t.Optional(
                        t.String({
                          description:
                            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                        }),
                      ),
                      max_loss: t.Optional(
                        t.String({
                          description:
                            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                        }),
                      ),
                    },
                    { title: 'QOS Object', description: 'Quality of Service object.' },
                  ),
                  t.Object({
                    frame_rate: t.Optional(
                      t.String({
                        description:
                          'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                      }),
                    ),
                    resolution: t.Optional(
                      t.String({
                        description:
                          'The number of pixels in each dimension that can be displayed by your video camera.',
                      }),
                    ),
                  }),
                ],
                { title: 'QOS Object', description: 'Quality of service object.' },
              ),
            ),
          }),
          { description: 'Quality of service provided to the user.' },
        ),
      ),
      version: t.Optional(t.String({ description: "Participant's Zoom Client version." })),
    },
    { title: 'Participant QOS', description: 'Participant QOS.' },
  ),
  dashboardZoomRoomsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardZoomRoomsResponse200: t.Intersect(
    [
      t.Object(
        {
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
        zoom_rooms: t.Optional(
          t.Array(
            t.Object(
              {
                account_type: t.Optional(t.String({ description: 'Zoom room email type.' })),
                calender_name: t.Optional(t.String({ description: 'Zoom calendar name.' })),
                camera: t.Optional(t.String({ description: 'Zoom room camera.' })),
                device_ip: t.Optional(t.String({ description: 'Zoom room device IP.' })),
                email: t.Optional(t.String({ description: 'Zoom room email.' })),
                health: t.Optional(t.String()),
                id: t.Optional(t.String({ description: 'Zoom room ID.' })),
                issues: t.Optional(t.Array(t.String(), { description: 'Zoom Room issues.' })),
                last_start_time: t.Optional(
                  t.String({ description: 'Zoom room last start time.' }),
                ),
                location: t.Optional(t.String({ description: 'Zoom room location.' })),
                microphone: t.Optional(t.String({ description: 'Zoom room microphone.' })),
                room_name: t.Optional(t.String({ description: 'Zoom room name.' })),
                speaker: t.Optional(t.String({ description: 'Zoom room speaker.' })),
                status: t.Optional(t.String({ description: 'Zoom room status.' })),
              },
              { title: 'Zoom Room', description: 'Zoom room.' },
            ),
            { description: 'Array of Zoom Rooms' },
          ),
        ),
      }),
    ],
    { title: 'Zoom Room List', description: 'Zoom Room List' },
  ),
  dashboardZoomRoomIssueQuery: t.Object({ from: t.Date(), to: t.Date() }),
  dashboardZoomRoomIssueResponse200: t.Intersect([
    t.Object({
      from: t.Optional(t.Date({ description: 'Start date for this report' })),
      to: t.Optional(t.Date({ description: 'End date for this report' })),
      total_records: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of all records available across pages',
        }),
      ),
    }),
    t.Object({
      issues: t.Optional(
        t.Array(
          t.Object({
            issue_name: t.Optional(
              t.String({
                description:
                  'Issue Name.<br> The value of the this field could be one of the following:<br>\n* `Room Controller disconnected`<br>\n* `Room Controller connected`\n* `Selected camera has disconnected`\n* `Selected camera is reconnected`\n* `Selected microphone has disconnected`\n* `Selected microphone is reconnected`\n* `Selected speaker has disconnected`\n* `Selected speaker is reconnected`\n* `Zoom room is offline`\n* `Zoom room is online`\n* `High CPU usage is detected`\n* `Low bandwidth network is detected`\n* `{name} battery is low`\n* `{name} battery is normal`\n* `{name} disconnected`\n* `{name} connected`\n* `{name} is not charging`\n\nPossible values for {name}: <br>\n* Zoom Rooms Computer \n* Controller\n* Scheduling Display',
              }),
            ),
            zoom_rooms_count: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Zoom Room Count of Issue' }),
            ),
          }),
        ),
      ),
    }),
  ]),
  dashboardZoomRoomParams: t.Object({ zoomroomId: t.String() }),
  dashboardZoomRoomQuery: t.Object({
    from: t.Date(),
    to: t.Date(),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  dashboardZoomRoomResponse200: t.Intersect([
    t.Object(
      {
        account_type: t.Optional(t.String({ description: 'Zoom room email type.' })),
        calender_name: t.Optional(t.String({ description: 'Zoom calendar name.' })),
        camera: t.Optional(t.String({ description: 'Zoom room camera.' })),
        device_ip: t.Optional(t.String({ description: 'Zoom room device IP.' })),
        email: t.Optional(t.String({ description: 'Zoom room email.' })),
        health: t.Optional(t.String({ description: 'Health of the Zoom Room.' })),
        id: t.Optional(t.String({ description: 'Zoom room ID.' })),
        issues: t.Optional(
          t.Array(t.String(), { description: 'Issues encountered by the Zoom Room.' }),
        ),
        last_start_time: t.Optional(t.String({ description: 'Zoom room last start time.' })),
        location: t.Optional(t.String({ description: 'Zoom room location.' })),
        microphone: t.Optional(t.String({ description: 'Zoom room microphone.' })),
        room_name: t.Optional(t.String({ description: 'Zoom room name.' })),
        speaker: t.Optional(t.String({ description: 'Zoom room speaker.' })),
        status: t.Optional(t.String({ description: 'Zoom room status.' })),
      },
      { title: 'Zoom Room', description: 'Zoom room.' },
    ),
    t.Object({
      live_meeting: t.Optional(
        t.Object(
          {
            custom_keys: t.Optional(
              t.Array(
                t.Object({
                  key: t.Optional(
                    t.String({
                      maxLength: 64,
                      description: 'Custom key associated with the meetinh.',
                    }),
                  ),
                  value: t.Optional(
                    t.String({
                      maxLength: 256,
                      description: 'Value of the custom key associated with the meeting.',
                    }),
                  ),
                }),
                { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
              ),
            ),
            dept: t.Optional(t.String({ description: 'Department of the host.' })),
            duration: t.Optional(t.String({ description: 'Meeting duration.' })),
            email: t.Optional(t.String({ description: 'Email address of the host.' })),
            end_time: t.Optional(t.Date({ description: 'Meeting end time.' })),
            has_3rd_party_audio: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
              }),
            ),
            has_pstn: t.Optional(
              t.Boolean({
                description: 'Indicates whether or not the PSTN was used in the meeting.',
              }),
            ),
            has_recording: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not the recording feature was used in the meeting. ',
              }),
            ),
            has_screen_share: t.Optional(
              t.Boolean({
                description:
                  'Indicates whether or not screenshare feature was used in the meeting.',
              }),
            ),
            has_sip: t.Optional(
              t.Boolean({
                description: 'Indicates whether or not someone joined the meeting using SIP.',
              }),
            ),
            has_video: t.Optional(
              t.Boolean({ description: 'Indicates whether or not video was used in the meeting.' }),
            ),
            has_voip: t.Optional(
              t.Boolean({ description: 'Indicates whether or not VoIP was used in the meeting.' }),
            ),
            host: t.Optional(t.String({ description: 'Host display name.' })),
            id: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
              }),
            ),
            in_room_participants: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The number of Zoom Room participants in the meeting.',
              }),
            ),
            participants: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Meeting participant count.' }),
            ),
            start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
            topic: t.Optional(t.String({ description: 'Meeting topic.' })),
            user_type: t.Optional(t.String({ description: 'License type of the user.' })),
            uuid: t.Optional(
              t.String({
                format: 'uuid',
                description:
                  "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
              }),
            ),
          },
          { title: 'Meeting Metrics', description: 'Meeting metric details.' },
        ),
      ),
      past_meetings: t.Optional(
        t.Intersect([
          t.Object({
            from: t.Optional(
              t.Date({ description: "Start date for this report in 'yyyy-mm-dd' format." }),
            ),
            to: t.Optional(
              t.Date({ description: "End date for this report in 'yyyy-mm-dd' format." }),
            ),
          }),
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
            meetings: t.Optional(
              t.Array(
                t.Object(
                  {
                    custom_keys: t.Optional(
                      t.Array(
                        t.Object({
                          key: t.Optional(
                            t.String({
                              maxLength: 64,
                              description: 'Custom key associated with the meetinh.',
                            }),
                          ),
                          value: t.Optional(
                            t.String({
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
                    dept: t.Optional(t.String({ description: 'Department of the host.' })),
                    duration: t.Optional(t.String({ description: 'Meeting duration.' })),
                    email: t.Optional(t.String({ description: 'Email address of the host.' })),
                    end_time: t.Optional(t.Date({ description: 'Meeting end time.' })),
                    has_3rd_party_audio: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
                      }),
                    ),
                    has_pstn: t.Optional(
                      t.Boolean({
                        description: 'Indicates whether or not the PSTN was used in the meeting.',
                      }),
                    ),
                    has_recording: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not the recording feature was used in the meeting. ',
                      }),
                    ),
                    has_screen_share: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not screenshare feature was used in the meeting.',
                      }),
                    ),
                    has_sip: t.Optional(
                      t.Boolean({
                        description:
                          'Indicates whether or not someone joined the meeting using SIP.',
                      }),
                    ),
                    has_video: t.Optional(
                      t.Boolean({
                        description: 'Indicates whether or not video was used in the meeting.',
                      }),
                    ),
                    has_voip: t.Optional(
                      t.Boolean({
                        description: 'Indicates whether or not VoIP was used in the meeting.',
                      }),
                    ),
                    host: t.Optional(t.String({ description: 'Host display name.' })),
                    id: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        description:
                          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
                      }),
                    ),
                    in_room_participants: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'The number of Zoom Room participants in the meeting.',
                      }),
                    ),
                    participants: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Meeting participant count.',
                      }),
                    ),
                    start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
                    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
                    user_type: t.Optional(t.String({ description: 'License type of the user.' })),
                    uuid: t.Optional(
                      t.String({
                        format: 'uuid',
                        description:
                          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
                      }),
                    ),
                  },
                  { title: 'Meeting Metrics', description: 'Meeting metric details.' },
                ),
                { description: 'Array of meeting objects.' },
              ),
            ),
          }),
        ]),
      ),
    }),
  ]),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
