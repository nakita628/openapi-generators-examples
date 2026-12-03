import { t, type UnwrapSchema } from 'elysia'

export const RoomsModel = {
  listZoomRoomsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['Offline', 'Available', 'InMeeting', 'UnderConstruction'], {
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly'], {
        default: undefined,
      }),
    ),
    unassigned_rooms: t.Optional(t.Boolean({ default: false })),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    location_id: t.Optional(t.String()),
  }),
  listZoomRoomsResponse200: t.Object({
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
    rooms: t.Optional(
      t.Array(
        t.Object({
          activation_code: t.Optional(
            t.String({
              description:
                'Activation Code is the code that is used to complete the setup of the Zoom Room.',
            }),
          ),
          id: t.Optional(t.String({ description: 'Unique Identifier of the Zoom Room.' })),
          location_id: t.Optional(
            t.String({
              description:
                'Unique Identifier of the [location](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) of the room.',
            }),
          ),
          name: t.Optional(t.String({ description: 'Name of the Zoom Room.' })),
          room_id: t.Optional(
            t.String({
              description:
                'Globally unique identifier of the Zoom Room. Use this ID for the **Dashboard Zoom Room APIs**.',
            }),
          ),
          status: t.Optional(
            t.UnionEnum(['Offline', 'Available', 'InMeeting', 'UnderConstruction'], {
              description: 'Status of the Zoom Room.',
              default: undefined,
            }),
          ),
        }),
        { description: 'List of existing Zoom Rooms.' },
      ),
    ),
  }),
  addARoomBody: t.Object({
    location_id: t.Optional(
      t.String({
        description:
          '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
      }),
    ),
    name: t.String({ description: 'Name of the Zoom Room.' }),
    type: t.UnionEnum(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly'], {
      description: 'Type of the Zoom Room. ',
      default: undefined,
    }),
  }),
  addARoomResponse201: t.Object({
    id: t.Optional(t.String({ description: 'Unique Identifier of the Zoom Room.' })),
    location_id: t.Optional(
      t.String({ description: 'Location ID of the location where the Zoom Room was added.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the Zoom Room.' })),
    room_id: t.Optional(
      t.String({
        description:
          'Globally unique identifier of the Zoom Room. Use this ID for the **Dashboard Zoom Room APIs**.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly'], {
        description: 'Type of the Zoom Room.',
        default: undefined,
      }),
    ),
  }),
  getZRAccountProfileResponse200: t.Object({
    basic: t.Optional(
      t.Object({
        required_code_to_ext: t.Optional(
          t.Boolean({
            description:
              'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
          }),
        ),
        room_passcode: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 16,
            description:
              '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
          }),
        ),
        support_email: t.Optional(
          t.String({
            format: 'email',
            description: 'The email address used for reporting Zoom Room issues.',
          }),
        ),
        support_phone: t.Optional(
          t.String({ description: 'The phone number used for reporting Zoom room issues.' }),
        ),
      }),
    ),
  }),
  updateZRAccProfileBody: t.Object({
    basic: t.Optional(
      t.Object({
        required_code_to_ext: t.Optional(
          t.Boolean({
            description:
              'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
          }),
        ),
        room_passcode: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 16,
            description:
              '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
          }),
        ),
        support_email: t.Optional(
          t.String({
            format: 'email',
            description: 'The email address used for reporting Zoom Room issues.',
          }),
        ),
        support_phone: t.Optional(
          t.String({ description: 'The phone number used for reporting Zoom room issues.' }),
        ),
      }),
    ),
  }),
  updateZRAccProfileResponse204: t.Object({}),
  getZRAccountSettingsQuery: t.Object({
    setting_type: t.UnionEnum(['meeting', 'alert'], { default: 'meeting' }),
  }),
  getZRAccountSettingsResponse200: t.Union([
    t.Object({
      zoom_rooms: t.Optional(
        t.Object({
          allow_multiple_content_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
            }),
          ),
          audio_device_daily_auto_test: t.Optional(
            t.Boolean({
              description:
                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
            }),
          ),
          auto_direct_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
            }),
          ),
          auto_start_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
            }),
          ),
          auto_stop_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
            }),
          ),
          count_attendees_number_in_room: t.Optional(
            t.Boolean({
              description:
                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
            }),
          ),
          display_feedback_survey: t.Optional(
            t.Boolean({
              description:
                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
            }),
          ),
          display_meeting_list: t.Optional(
            t.Boolean({
              description: ' Show the same information on the TV that is shown on the controller.',
            }),
          ),
          display_top_banner: t.Optional(
            t.Boolean({
              description:
                'Allow to display room name, time and sharing key on the top portion of TV.',
            }),
          ),
          email_address_prompt_before_recording: t.Optional(
            t.Boolean({
              description:
                'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
            }),
          ),
          encrypt_shared_screen_content: t.Optional(
            t.Boolean({ description: 'Encrypt screen and content shared in meetings.' }),
          ),
          hide_id_for_private_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
            }),
          ),
          make_room_alternative_host: t.Optional(
            t.Boolean({
              description:
                'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
            }),
          ),
          secure_connection_channel: t.Optional(
            t.Boolean({
              description: 'Enable secure connection between Zoom Rooms computer and controller.',
            }),
          ),
          send_whiteboard_to_internal_contact_only: t.Optional(
            t.Boolean({
              description:
                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
            }),
          ),
          show_alert_before_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
            }),
          ),
          show_call_history_in_room: t.Optional(
            t.Boolean({
              description:
                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
            }),
          ),
          show_contact_list_on_controller: t.Optional(
            t.Boolean({
              description:
                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
            }),
          ),
          show_non_video_participants: t.Optional(
            t.Boolean({
              description:
                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
            }),
          ),
          start_airplay_manually: t.Optional(
            t.Boolean({
              description:
                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
            }),
          ),
          start_airplay_mirroring: t.Optional(
            t.Boolean({
              description:
                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
            }),
          ),
          support_join_3rd_party_meeting: t.Optional(
            t.Boolean({
              description:
                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
            }),
          ),
          transform_meeting_to_private: t.Optional(
            t.Boolean({
              description:
                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
            }),
          ),
          upcoming_meeting_alert: t.Optional(
            t.Boolean({
              description:
                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
            }),
          ),
          weekly_system_restart: t.Optional(
            t.Boolean({
              description:
                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
            }),
          ),
        }),
      ),
    }),
    t.Object({
      client_alert: t.Optional(
        t.Object(
          {
            detect_bluetooth_microphone_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
              }),
            ),
            detect_bluetooth_speaker_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
              }),
            ),
            detect_camera_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a camera.',
              }),
            ),
            detect_microphone_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with microphone.',
              }),
            ),
            detect_speaker_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a speaker.',
              }),
            ),
          },
          {
            description:
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          },
        ),
      ),
      digital_signage: t.Optional(
        t.Object({
          banner: t.Optional(
            t.Object(
              {
                banner_room_name: t.Optional(
                  t.Boolean({ description: 'Display or hide banner room name.' }),
                ),
                banner_sharing_key: t.Optional(
                  t.Boolean({ description: 'Display or hide banner sharing key.' }),
                ),
                banner_time: t.Optional(
                  t.Boolean({ description: 'Display or hide time in the banner.' }),
                ),
              },
              { description: 'Specifies the elements that you want to display in the top banner.' },
            ),
          ),
          display_period: t.Optional(
            t.Object(
              {
                start_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                  }),
                ),
                stop_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                  }),
                ),
              },
              {
                description:
                  'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              },
            ),
          ),
          enable_digital_signage: t.Optional(
            t.Boolean({
              description:
                '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
            }),
          ),
          layout: t.Optional(
            t.String({
              description:
                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
            }),
          ),
          mute: t.Optional(
            t.Boolean({
              description:
                'Sound of all contents will be muted if the value of this field is set to `true`.',
            }),
          ),
          play_list: t.Optional(
            t.Array(
              t.Object({
                action: t.Optional(
                  t.UnionEnum(['add', 'update', 'delete'], {
                    description:
                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                    default: undefined,
                  }),
                ),
                contents: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        content_id: t.Optional(t.String({ description: 'Content Id.' })),
                        duration: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Duration for how long the content will be displayed.',
                          }),
                        ),
                        id: t.Optional(t.String()),
                        name: t.Optional(t.String({ description: 'Name of the content.' })),
                        order: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Order of the content in the display.',
                          }),
                        ),
                      },
                      { description: 'Content list.' },
                    ),
                    { maxItems: 3 },
                  ),
                ),
                end_time: t.Optional(
                  t.String({
                    description: 'Specify the display end time for the content list in GMT.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    description:
                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Name of the content list.' })),
                start_time: t.Optional(
                  t.String({
                    description: 'Specify the display start time for the content list in GMT.',
                  }),
                ),
              }),
              { maxItems: 2, description: 'Content list.' },
            ),
          ),
        }),
      ),
      notification: t.Optional(
        t.Object(
          {
            audio_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result meets usability threshold.',
              }),
            ),
            audio_not_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result does not meet usability threshold.',
              }),
            ),
            battery_is_charging: t.Optional(
              t.Boolean({ description: 'Send an alert when the battery starts charging.' }),
            ),
            battery_low_and_not_charging: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
              }),
            ),
            battery_percentage: t.Optional(
              t.String({
                description:
                  'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              }),
            ),
            controller_scheduling_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
              }),
            ),
            controller_scheduling_reconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
              }),
            ),
            cpu_usage_high_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when CPU usage is above 90%.' }),
            ),
            mic_speaker_camera_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
              }),
            ),
            mic_speaker_camera_reconnected: t.Optional(
              t.Boolean({
                description: 'Send an alert when the mic, speaker or camera is reconnected.',
              }),
            ),
            network_unstable_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when low bandwidth network is detected' }),
            ),
            sip_registration_failed: t.Optional(
              t.Boolean({ description: 'Send an alert when SIP registration stops working. ' }),
            ),
            sip_registration_re_enabled: t.Optional(
              t.Boolean({ description: 'Send an alert after the SIP registration is re-enabled.' }),
            ),
            zoom_room_come_back_online: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Zoom Room is online after previously being offline.',
              }),
            ),
            zoom_room_display_disconnected: t.Optional(
              t.Boolean({ description: 'Send an alert when the TV display is disconnected' }),
            ),
            zoom_room_offline: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
              }),
            ),
          },
          {
            description:
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          },
        ),
      ),
    }),
  ]),
  updateZoomRoomAccSettingsQuery: t.Object({ setting_type: t.String({ default: 'meeting' }) }),
  updateZoomRoomAccSettingsBody: t.Union([
    t.Object({
      zoom_rooms: t.Optional(
        t.Object({
          allow_multiple_content_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
            }),
          ),
          audio_device_daily_auto_test: t.Optional(
            t.Boolean({
              description:
                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
            }),
          ),
          auto_direct_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
            }),
          ),
          auto_start_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
            }),
          ),
          auto_stop_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
            }),
          ),
          count_attendees_number_in_room: t.Optional(
            t.Boolean({
              description:
                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
            }),
          ),
          display_feedback_survey: t.Optional(
            t.Boolean({
              description:
                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
            }),
          ),
          display_meeting_list: t.Optional(
            t.Boolean({
              description: ' Show the same information on the TV that is shown on the controller.',
            }),
          ),
          display_top_banner: t.Optional(
            t.Boolean({
              description:
                'Allow to display room name, time and sharing key on the top portion of TV.',
            }),
          ),
          email_address_prompt_before_recording: t.Optional(
            t.Boolean({
              description:
                'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
            }),
          ),
          encrypt_shared_screen_content: t.Optional(
            t.Boolean({ description: 'Encrypt screen and content shared in meetings.' }),
          ),
          hide_id_for_private_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
            }),
          ),
          make_room_alternative_host: t.Optional(
            t.Boolean({
              description:
                'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
            }),
          ),
          secure_connection_channel: t.Optional(
            t.Boolean({
              description: 'Enable secure connection between Zoom Rooms computer and controller.',
            }),
          ),
          send_whiteboard_to_internal_contact_only: t.Optional(
            t.Boolean({
              description:
                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
            }),
          ),
          show_alert_before_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
            }),
          ),
          show_call_history_in_room: t.Optional(
            t.Boolean({
              description:
                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
            }),
          ),
          show_contact_list_on_controller: t.Optional(
            t.Boolean({
              description:
                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
            }),
          ),
          show_non_video_participants: t.Optional(
            t.Boolean({
              description:
                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
            }),
          ),
          start_airplay_manually: t.Optional(
            t.Boolean({
              description:
                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
            }),
          ),
          support_join_3rd_party_meeting: t.Optional(
            t.Boolean({
              description:
                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
            }),
          ),
          transform_meeting_to_private: t.Optional(
            t.Boolean({
              description:
                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
            }),
          ),
          upcoming_meeting_alert: t.Optional(
            t.Boolean({
              description:
                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
            }),
          ),
          weekly_system_restart: t.Optional(
            t.Boolean({
              description:
                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
            }),
          ),
        }),
      ),
    }),
    t.Object({
      client_alert: t.Optional(
        t.Object(
          {
            detect_bluetooth_microphone_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
              }),
            ),
            detect_bluetooth_speaker_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
              }),
            ),
            detect_camera_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a camera.',
              }),
            ),
            detect_microphone_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with microphone.',
              }),
            ),
            detect_speaker_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a speaker.',
              }),
            ),
          },
          {
            description:
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          },
        ),
      ),
      digital_signage: t.Optional(
        t.Object({
          banner: t.Optional(
            t.Object({
              banner_room_name: t.Optional(t.Boolean()),
              banner_sharing_key: t.Optional(t.Boolean()),
              banner_time: t.Optional(t.Boolean()),
            }),
          ),
          display_period: t.Optional(
            t.Object(
              {
                start_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                  }),
                ),
                stop_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                  }),
                ),
              },
              {
                description:
                  'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              },
            ),
          ),
          enable_digital_signage: t.Optional(
            t.Boolean({
              description:
                '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
            }),
          ),
          layout: t.Optional(
            t.String({
              description:
                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
            }),
          ),
          mute: t.Optional(
            t.Boolean({
              description:
                'Sound of all contents will be muted if the value of this field is set to `true`.',
            }),
          ),
          play_list: t.Optional(
            t.Array(
              t.Object({
                action: t.Optional(
                  t.UnionEnum(['add', 'update', 'delete'], {
                    description:
                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                    default: undefined,
                  }),
                ),
                contents: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        action: t.Optional(
                          t.String({
                            description:
                              "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                          }),
                        ),
                        content_id: t.Optional(t.String({ description: 'Content Id.' })),
                        duration: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                          }),
                        ),
                        id: t.Optional(
                          t.String({
                            description:
                              'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                          }),
                        ),
                        name: t.Optional(t.String({ description: 'Name of the content.' })),
                        order: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Order of the content in the display.',
                          }),
                        ),
                      },
                      { description: 'Content list.' },
                    ),
                    { maxItems: 3 },
                  ),
                ),
                end_time: t.Optional(
                  t.String({
                    description: 'Specify the display end time for the content list in GMT.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    description:
                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Name of the content list.' })),
                start_time: t.Optional(
                  t.String({
                    description: 'Specify the display start time for the content list in GMT.',
                  }),
                ),
              }),
              { maxItems: 2, description: 'Content list.' },
            ),
          ),
        }),
      ),
      notification: t.Optional(
        t.Object(
          {
            audio_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result meets usability threshold.',
              }),
            ),
            audio_not_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result does not meet usability threshold.',
              }),
            ),
            battery_is_charging: t.Optional(
              t.Boolean({ description: 'Send an alert when the battery starts charging.' }),
            ),
            battery_low_and_not_charging: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
              }),
            ),
            battery_percentage: t.Optional(
              t.String({
                description:
                  'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              }),
            ),
            controller_scheduling_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
              }),
            ),
            controller_scheduling_reconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
              }),
            ),
            cpu_usage_high_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when CPU usage is above 90%.' }),
            ),
            mic_speaker_camera_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
              }),
            ),
            mic_speaker_camera_reconnected: t.Optional(
              t.Boolean({
                description: 'Send an alert when the mic, speaker or camera is reconnected.',
              }),
            ),
            network_stable_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when the network is stable.' }),
            ),
            network_unstable_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when low bandwidth network is detected' }),
            ),
            sip_registration_failed: t.Optional(
              t.Boolean({ description: 'Send an alert when SIP registration stops working. ' }),
            ),
            sip_registration_re_enabled: t.Optional(
              t.Boolean({ description: 'Send an alert after the SIP registration is re-enabled.' }),
            ),
            zoom_room_come_back_online: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Zoom Room is online after previously being offline.',
              }),
            ),
            zoom_room_display_disconnected: t.Optional(
              t.Boolean({ description: 'Send an alert when the TV display is disconnected' }),
            ),
            zoom_room_offline: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
              }),
            ),
          },
          {
            description:
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          },
        ),
      ),
    }),
  ]),
  updateZoomRoomAccSettingsResponse204: t.Object({}),
  listDigitalSignageContentQuery: t.Object({
    type: t.Optional(t.String()),
    folder_id: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listDigitalSignageContentResponse200: t.Object({
    contents: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({ description: 'Unique identifier of the content or the folder. ' }),
          ),
          name: t.Optional(t.String({ description: 'Name of the content file or the folder.' })),
        }),
      ),
    ),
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
  }),
  manageE911signageBody: t.Union([
    t.Object(
      {
        method: t.Optional(
          t.Literal('zoomroom.emergency_alert_displayed', {
            description:
              'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
          }),
        ),
        params: t.Optional(
          t.Object({
            content: t.Optional(t.String({ description: 'Provide the content to be displayed. ' })),
            target_ids: t.Optional(
              t.Array(t.String(), {
                minItems: 1,
                maxItems: 10,
                description:
                  "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
              }),
            ),
            target_type: t.Optional(
              t.UnionEnum(['account', 'location', 'room'], {
                description:
                  'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                default: undefined,
              }),
            ),
          }),
        ),
      },
      { description: 'Provide this request body to set and display the emergency alert content. ' },
    ),
    t.Object(
      {
        method: t.Optional(
          t.Literal('zoomroom.emergency_alert_removed', {
            description:
              'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
          }),
        ),
        params: t.Optional(
          t.Object({
            event_id: t.Optional(t.String({ description: 'Unique identifier of the event. ' })),
            target_ids: t.Optional(
              t.Array(t.String(), {
                minItems: 1,
                maxItems: 10,
                description:
                  "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
              }),
            ),
            target_type: t.Optional(
              t.UnionEnum(['account', 'location', 'room'], {
                description:
                  'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                default: undefined,
              }),
            ),
          }),
        ),
      },
      {
        description:
          "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
      },
    ),
  ]),
  manageE911signageResponse202: t.Object({
    event_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the event related to the content being displayed. This field is only returned if you provided `zoomroom.emergency_alert_displayed` as the value of the `method` parameter.\n\nSave this response value and provide it as the value of the `event_id` request parameter when you need to remove the alert content using `zoomroom.emergency_alert_removed` method.',
      }),
    ),
  }),
  listZRLocationsQuery: t.Object({
    parent_location_id: t.Optional(t.String()),
    type: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listZRLocationsResponse200: t.Object({
    locations: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ description: 'Unique Identifier of the location.' })),
          name: t.Optional(t.String({ description: 'Name of the location.' })),
          parent_location_id: t.Optional(
            t.String({
              description:
                'ID (Unique Identifier) of the parent location. For instance, if a Zoom Room is located in Floor 1 of Building A, the location of Building A will be the parent location of Floor 1 and the parent_location_id of Floor 1 will be the ID of Building A.<br>\nThe value of parent_location_id of the top-level location (country) is the Account ID of the Zoom account.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['country', 'states', 'city', 'campus', 'building', 'floor'], {
              description:
                'The type of location. The value can be one of the following:\n`country`, `states`, `city`, `campus`, `building`, `floor`. ',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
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
  }),
  addAZRLocationBody: t.Object({
    name: t.Optional(
      t.String({
        description:
          "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
      }),
    ),
    parent_location_id: t.Optional(
      t.String({
        description:
          'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
      }),
    ),
  }),
  addAZRLocationResponse200: t.Object({
    id: t.Optional(
      t.String({ description: 'Location ID: Unique Identifier of the location that was added.' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the location.' })),
    parent_location_id: t.Optional(
      t.String({ description: 'Unique Identifier of the parent location.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['country', 'states', 'city', 'campus', 'building', 'floor'], {
        description:
          'Type of location. The value should be one of the following:<br>\n`country`, `states`, `city`, `campus`, `building`, `floor`.',
        default: undefined,
      }),
    ),
  }),
  getZRLocationStructureResponse200: t.Object({
    structures: t.Optional(
      t.Array(t.String(), {
        description: 'Hierarchial structure array of the Zoom Rooms location.',
      }),
    ),
  }),
  updateZoomRoomsLocationStructureBody: t.Object({
    structures: t.Optional(
      t.Array(t.String(), {
        description:
          'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
      }),
    ),
  }),
  updateZoomRoomsLocationStructureResponse204: t.Unknown(),
  getZRLocationProfileParams: t.Object({ locationId: t.String() }),
  getZRLocationProfileResponse200: t.Object({
    basic: t.Optional(
      t.Object({
        address: t.Optional(t.String({ description: 'Address' })),
        'description ': t.Optional(t.String({ description: 'Description about the location.' })),
        name: t.Optional(t.String({ description: 'Name of the location type.' })),
        required_code_to_ext: t.Optional(
          t.Boolean({
            description:
              'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
          }),
        ),
        room_passcode: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 16,
            description:
              '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
          }),
        ),
        support_email: t.Optional(
          t.String({
            format: 'email',
            description: 'The email address to be used for reporting Zoom Room issues.\n',
          }),
        ),
        support_phone: t.Optional(
          t.String({
            description: 'The phone number to be used for reporting Zoom Room issues.\n',
          }),
        ),
        timezone: t.Optional(
          t.String({ description: 'Timezone (only returned for location type - city).' }),
        ),
      }),
    ),
  }),
  updateZRLocationProfileParams: t.Object({ locationId: t.String() }),
  updateZRLocationProfileBody: t.Object({
    basic: t.Optional(
      t.Object({
        address: t.Optional(
          t.String({ description: 'Address. Can only be updated for Campus and Building.' }),
        ),
        'description ': t.Optional(t.String({ description: 'Description about the location.' })),
        name: t.Optional(t.String({ description: 'Name of the location type.' })),
        required_code_to_ext: t.Optional(
          t.Boolean({
            description:
              'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
          }),
        ),
        room_passcode: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 16,
            description:
              '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
          }),
        ),
        support_email: t.Optional(
          t.String({
            format: 'email',
            description: 'The email address to be used for reporting Zoom Room issues.\n',
          }),
        ),
        support_phone: t.Optional(
          t.String({
            description: 'The phone number to be used for reporting Zoom Room issues.\n',
          }),
        ),
        timezone: t.Optional(
          t.String({ description: 'Timezone (can only be updated for location type - city).' }),
        ),
      }),
    ),
  }),
  updateZRLocationProfileResponse200: t.Unknown(),
  changeParentLocationParams: t.Object({ locationId: t.String() }),
  changeParentLocationBody: t.Object({
    parent_location_id: t.Optional(
      t.String({
        description:
          'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
      }),
    ),
  }),
  changeParentLocationResponse204: t.Unknown(),
  getZRLocationSettingsParams: t.Object({ locationId: t.String() }),
  getZRLocationSettingsQuery: t.Object({ setting_type: t.String({ default: 'meeting' }) }),
  getZRLocationSettingsResponse200: t.Union([
    t.Object({
      meeting_security: t.Optional(
        t.Object({
          encryption_type: t.Optional(
            t.UnionEnum(['enhanced_encryption', 'e2ee'], {
              description:
                'Specifies whether enhanced encryption or [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) is being used when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              default: undefined,
            }),
          ),
          end_to_end_encrypted_meetings: t.Optional(
            t.Boolean({
              description:
                'Allows use of end-to-end encryption for meetings. If set to `true`, the encryption type is specified in `encryption_type` field.',
            }),
          ),
        }),
      ),
      zoom_rooms: t.Optional(
        t.Object({
          allow_multiple_content_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
            }),
          ),
          audio_device_daily_auto_test: t.Optional(
            t.Boolean({
              description:
                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
            }),
          ),
          auto_accept_incoming_call_and_fecc: t.Optional(
            t.Boolean({
              description:
                'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
            }),
          ),
          auto_direct_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
            }),
          ),
          auto_start_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
            }),
          ),
          auto_stop_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
            }),
          ),
          count_attendees_number_in_room: t.Optional(
            t.Boolean({
              description:
                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
            }),
          ),
          display_feedback_survey: t.Optional(
            t.Boolean({
              description:
                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
            }),
          ),
          display_meeting_list: t.Optional(
            t.Boolean({
              description: ' Show the same information on the TV that is shown on the controller.',
            }),
          ),
          display_top_banner: t.Optional(
            t.Boolean({
              description:
                'Allow to display room name, time and sharing key on the top portion of TV.',
            }),
          ),
          encrypt_shared_screen_content: t.Optional(
            t.Boolean({ description: 'Encrypt screen and content shared in meetings.' }),
          ),
          hide_id_for_private_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
            }),
          ),
          hide_self_view: t.Optional(
            t.Boolean({
              description:
                'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
            }),
          ),
          lock_speaker_volume_control: t.Optional(
            t.Boolean({
              description:
                'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
            }),
          ),
          send_whiteboard_to_internal_contact_only: t.Optional(
            t.Boolean({
              description:
                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
            }),
          ),
          show_alert_before_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
            }),
          ),
          show_call_history_in_room: t.Optional(
            t.Boolean({
              description:
                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
            }),
          ),
          show_contact_list_on_controller: t.Optional(
            t.Boolean({
              description:
                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
            }),
          ),
          show_non_video_participants: t.Optional(
            t.Boolean({
              description:
                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
            }),
          ),
          start_airplay_manually: t.Optional(
            t.Boolean({
              description:
                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
            }),
          ),
          start_airplay_mirroring: t.Optional(
            t.Boolean({
              description:
                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
            }),
          ),
          start_hdmi_content_share_manualy: t.Optional(
            t.Boolean({
              description:
                'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
            }),
          ),
          support_join_3rd_party_meeting: t.Optional(
            t.Boolean({
              description:
                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
            }),
          ),
          transform_meeting_to_private: t.Optional(
            t.Boolean({
              description:
                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
            }),
          ),
          upcoming_meeting_alert: t.Optional(
            t.Boolean({
              description:
                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
            }),
          ),
          voice_commands: t.Optional(
            t.Boolean({
              description:
                'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
            }),
          ),
          weekly_system_restart: t.Optional(
            t.Boolean({
              description:
                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
            }),
          ),
        }),
      ),
    }),
    t.Object({
      client_alert: t.Optional(
        t.Object(
          {
            detect_bluetooth_microphone_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
              }),
            ),
            detect_bluetooth_speaker_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
              }),
            ),
            detect_camera_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a camera.',
              }),
            ),
            detect_microphone_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with microphone.',
              }),
            ),
            detect_speaker_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a speaker.',
              }),
            ),
          },
          {
            description:
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          },
        ),
      ),
      digital_signage: t.Optional(
        t.Object({
          banner: t.Optional(
            t.Object(
              {
                banner_room_name: t.Optional(
                  t.Boolean({ description: 'Display or hide banner room name.' }),
                ),
                banner_sharing_key: t.Optional(
                  t.Boolean({ description: 'Display or hide banner sharing key.' }),
                ),
                banner_time: t.Optional(
                  t.Boolean({ description: 'Display or hide time in the banner.' }),
                ),
              },
              { description: 'Specifies the elements that you want to display in the top banner.' },
            ),
          ),
          display_period: t.Optional(
            t.Object(
              {
                start_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                  }),
                ),
                stop_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                  }),
                ),
              },
              {
                description:
                  'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              },
            ),
          ),
          enable_digital_signage: t.Optional(
            t.Boolean({
              description:
                '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
            }),
          ),
          layout: t.Optional(
            t.String({
              description:
                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
            }),
          ),
          mute: t.Optional(
            t.Boolean({
              description:
                'Sound of all contents will be muted if the value of this field is set to `true`.',
            }),
          ),
          play_list: t.Optional(
            t.Array(
              t.Object({
                action: t.Optional(
                  t.UnionEnum(['add', 'update', 'delete'], {
                    description:
                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                    default: undefined,
                  }),
                ),
                contents: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        content_id: t.Optional(t.String({ description: 'Content Id.' })),
                        duration: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Duration for how long the content will be displayed.',
                          }),
                        ),
                        id: t.Optional(t.String()),
                        name: t.Optional(t.String({ description: 'Name of the content.' })),
                        order: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Order of the content in the display.',
                          }),
                        ),
                      },
                      { description: 'Content list.' },
                    ),
                    { maxItems: 3 },
                  ),
                ),
                end_time: t.Optional(
                  t.String({
                    description: 'Specify the display end time for the content list in GMT.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    description:
                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Name of the content list.' })),
                start_time: t.Optional(
                  t.String({
                    description: 'Specify the display start time for the content list in GMT.',
                  }),
                ),
              }),
              { maxItems: 2, description: 'Content list.' },
            ),
          ),
        }),
      ),
      notification: t.Optional(
        t.Object(
          {
            audio_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result meets usability threshold.',
              }),
            ),
            audio_not_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result does not meet usability threshold.',
              }),
            ),
            battery_is_charging: t.Optional(
              t.Boolean({ description: 'Send an alert when the battery starts charging.' }),
            ),
            battery_low_and_not_charging: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
              }),
            ),
            battery_percentage: t.Optional(
              t.String({
                description:
                  'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              }),
            ),
            controller_scheduling_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
              }),
            ),
            controller_scheduling_reconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
              }),
            ),
            cpu_usage_high_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when CPU usage is above 90%.' }),
            ),
            mic_speaker_camera_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
              }),
            ),
            mic_speaker_camera_reconnected: t.Optional(
              t.Boolean({
                description: 'Send an alert when the mic, speaker or camera is reconnected.',
              }),
            ),
            network_unstable_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when low bandwidth network is detected' }),
            ),
            sip_registration_failed: t.Optional(
              t.Boolean({ description: 'Send an alert when SIP registration stops working. ' }),
            ),
            sip_registration_re_enabled: t.Optional(
              t.Boolean({ description: 'Send an alert after the SIP registration is re-enabled.' }),
            ),
            zoom_room_come_back_online: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Zoom Room is online after previously being offline.',
              }),
            ),
            zoom_room_display_disconnected: t.Optional(
              t.Boolean({ description: 'Send an alert when the TV display is disconnected' }),
            ),
            zoom_room_offline: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
              }),
            ),
          },
          {
            description:
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          },
        ),
      ),
    }),
  ]),
  updateZRLocationSettingsParams: t.Object({ locationId: t.String() }),
  updateZRLocationSettingsQuery: t.Object({ setting_type: t.String({ default: 'meeting' }) }),
  updateZRLocationSettingsBody: t.Union([
    t.Object({
      meeting_security: t.Optional(
        t.Object({
          encryption_type: t.Optional(
            t.UnionEnum(['enhanced_encryption', 'e2ee'], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              default: undefined,
            }),
          ),
          end_to_end_encrypted_meetings: t.Optional(
            t.Boolean({
              description:
                'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
            }),
          ),
        }),
      ),
      zoom_rooms: t.Optional(
        t.Object({
          allow_multiple_content_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
            }),
          ),
          audio_device_daily_auto_test: t.Optional(
            t.Boolean({
              description:
                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
            }),
          ),
          auto_accept_incoming_call_and_fecc: t.Optional(
            t.Boolean({
              description:
                'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
            }),
          ),
          auto_direct_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
            }),
          ),
          auto_start_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
            }),
          ),
          auto_stop_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
            }),
          ),
          count_attendees_number_in_room: t.Optional(
            t.Boolean({
              description:
                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
            }),
          ),
          display_feedback_survey: t.Optional(
            t.Boolean({
              description:
                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
            }),
          ),
          display_meeting_list: t.Optional(
            t.Boolean({
              description: ' Show the same information on the TV that is shown on the controller.',
            }),
          ),
          display_top_banner: t.Optional(
            t.Boolean({
              description:
                'Allow to display room name, time and sharing key on the top portion of TV.',
            }),
          ),
          encrypt_shared_screen_content: t.Optional(
            t.Boolean({ description: 'Encrypt screen and content shared in meetings.' }),
          ),
          hide_id_for_private_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
            }),
          ),
          hide_self_view: t.Optional(
            t.Boolean({
              description:
                'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
            }),
          ),
          lock_speaker_volume_control: t.Optional(
            t.Boolean({
              description:
                'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
            }),
          ),
          send_whiteboard_to_internal_contact_only: t.Optional(
            t.Boolean({
              description:
                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
            }),
          ),
          show_alert_before_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
            }),
          ),
          show_call_history_in_room: t.Optional(
            t.Boolean({
              description:
                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
            }),
          ),
          show_contact_list_on_controller: t.Optional(
            t.Boolean({
              description:
                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
            }),
          ),
          show_non_video_participants: t.Optional(
            t.Boolean({
              description:
                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
            }),
          ),
          start_airplay_manually: t.Optional(
            t.Boolean({
              description:
                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
            }),
          ),
          start_airplay_mirroring: t.Optional(
            t.Boolean({
              description:
                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
            }),
          ),
          start_hdmi_content_share_manualy: t.Optional(
            t.Boolean({
              description:
                'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
            }),
          ),
          support_join_3rd_party_meeting: t.Optional(
            t.Boolean({
              description:
                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
            }),
          ),
          transform_meeting_to_private: t.Optional(
            t.Boolean({
              description:
                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
            }),
          ),
          upcoming_meeting_alert: t.Optional(
            t.Boolean({
              description:
                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
            }),
          ),
          voice_commands: t.Optional(
            t.Boolean({
              description:
                'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
            }),
          ),
          weekly_system_restart: t.Optional(
            t.Boolean({
              description:
                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
            }),
          ),
        }),
      ),
    }),
    t.Object({
      client_alert: t.Optional(
        t.Object(
          {
            detect_bluetooth_microphone_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
              }),
            ),
            detect_bluetooth_speaker_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
              }),
            ),
            detect_camera_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a camera.',
              }),
            ),
            detect_microphone_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with microphone.',
              }),
            ),
            detect_speaker_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a speaker.',
              }),
            ),
          },
          {
            description:
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          },
        ),
      ),
      digital_signage: t.Optional(
        t.Object({
          banner: t.Optional(
            t.Object({
              banner_room_name: t.Optional(t.Boolean()),
              banner_sharing_key: t.Optional(t.Boolean()),
              banner_time: t.Optional(t.Boolean()),
            }),
          ),
          display_period: t.Optional(
            t.Object(
              {
                start_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                  }),
                ),
                stop_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                  }),
                ),
              },
              {
                description:
                  'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              },
            ),
          ),
          enable_digital_signage: t.Optional(
            t.Boolean({
              description:
                '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
            }),
          ),
          layout: t.Optional(
            t.String({
              description:
                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
            }),
          ),
          mute: t.Optional(
            t.Boolean({
              description:
                'Sound of all contents will be muted if the value of this field is set to `true`.',
            }),
          ),
          play_list: t.Optional(
            t.Array(
              t.Object({
                action: t.Optional(
                  t.UnionEnum(['add', 'update', 'delete'], {
                    description:
                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                    default: undefined,
                  }),
                ),
                contents: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        action: t.Optional(
                          t.String({
                            description:
                              "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                          }),
                        ),
                        content_id: t.Optional(t.String({ description: 'Content Id.' })),
                        duration: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                          }),
                        ),
                        id: t.Optional(
                          t.String({
                            description:
                              'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                          }),
                        ),
                        name: t.Optional(t.String({ description: 'Name of the content.' })),
                        order: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Order of the content in the display.',
                          }),
                        ),
                      },
                      { description: 'Content list.' },
                    ),
                    { maxItems: 3 },
                  ),
                ),
                end_time: t.Optional(
                  t.String({
                    description: 'Specify the display end time for the content list in GMT.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    description:
                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Name of the content list.' })),
                start_time: t.Optional(
                  t.String({
                    description: 'Specify the display start time for the content list in GMT.',
                  }),
                ),
              }),
              { maxItems: 2, description: 'Content list.' },
            ),
          ),
        }),
      ),
      notification: t.Optional(
        t.Object(
          {
            audio_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result meets usability threshold.',
              }),
            ),
            audio_not_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result does not meet usability threshold.',
              }),
            ),
            battery_is_charging: t.Optional(
              t.Boolean({ description: 'Send an alert when the battery starts charging.' }),
            ),
            battery_low_and_not_charging: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
              }),
            ),
            battery_percentage: t.Optional(
              t.String({
                description:
                  'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              }),
            ),
            controller_scheduling_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
              }),
            ),
            controller_scheduling_reconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
              }),
            ),
            cpu_usage_high_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when CPU usage is above 90%.' }),
            ),
            mic_speaker_camera_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
              }),
            ),
            mic_speaker_camera_reconnected: t.Optional(
              t.Boolean({
                description: 'Send an alert when the mic, speaker or camera is reconnected.',
              }),
            ),
            network_unstable_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when low bandwidth network is detected' }),
            ),
            sip_registration_failed: t.Optional(
              t.Boolean({ description: 'Send an alert when SIP registration stops working. ' }),
            ),
            sip_registration_re_enabled: t.Optional(
              t.Boolean({ description: 'Send an alert after the SIP registration is re-enabled.' }),
            ),
            zoom_room_come_back_online: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Zoom Room is online after previously being offline.',
              }),
            ),
            zoom_room_display_disconnected: t.Optional(
              t.Boolean({ description: 'Send an alert when the TV display is disconnected' }),
            ),
            zoom_room_offline: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
              }),
            ),
          },
          {
            description:
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          },
        ),
      ),
    }),
  ]),
  updateZRLocationSettingsResponse204: t.Unknown(),
  checkInRoomsParams: t.Object({ roomId: t.String() }),
  checkInRoomsBody: t.Object({
    method: t.Optional(
      t.String({
        description:
          'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
      }),
    ),
    params: t.Optional(
      t.Object({
        calendar_id: t.Optional(
          t.String({
            description:
              'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
          }),
        ),
        change_key: t.Optional(
          t.String({
            description:
              "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
          }),
        ),
        event_id: t.String({
          description:
            'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
        }),
        resource_email: t.Optional(
          t.String({
            format: 'email',
            description:
              'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
          }),
        ),
      }),
    ),
  }),
  checkInRoomsResponse202: t.Unknown(),
  getZRProfileParams: t.Object({ roomId: t.String() }),
  getZRProfileResponse200: t.Object({
    basic: t.Optional(
      t.Object({
        activation_code: t.Optional(
          t.String({
            description:
              'Activation Code is the code that is used to complete the setup of the Zoom Room.',
          }),
        ),
        hide_room_in_contacts: t.Optional(
          t.Boolean({ description: 'Hide this Zoom Room from your Contact List. ' }),
        ),
        name: t.Optional(t.String({ description: 'Name of the Zoom Room.' })),
        required_code_to_ext: t.Optional(
          t.Boolean({
            description:
              'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
          }),
        ),
        room_passcode: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 16,
            description:
              '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
          }),
        ),
        support_email: t.Optional(
          t.String({
            format: 'email',
            description: 'The email address to be used for reporting Zoom Room issues.',
          }),
        ),
        support_phone: t.Optional(
          t.String({
            description: 'The phone number to be used for reporting Zoom Room issues.\n',
          }),
        ),
      }),
    ),
  }),
  deleteAZoomRoomParams: t.Object({ roomId: t.String() }),
  deleteAZoomRoomResponse204: t.Object({}),
  updateRoomProfileParams: t.Object({ roomId: t.String() }),
  updateRoomProfileBody: t.Object({
    basic: t.Optional(
      t.Object({
        hide_room_in_contacts: t.Optional(
          t.Boolean({ description: 'Hide this Zoom Room from your Contact List. ' }),
        ),
        name: t.Optional(t.String({ description: 'Name of the Zoom Room.' })),
        required_code_to_ext: t.Optional(
          t.Boolean({
            description:
              'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
          }),
        ),
        room_passcode: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 16,
            description:
              '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
          }),
        ),
        support_email: t.Optional(
          t.String({
            format: 'email',
            description: 'The email address to be used for reporting Zoom Room issues.',
          }),
        ),
        support_phone: t.Optional(
          t.String({
            description: 'The phone number to be used for reporting Zoom Room issues.\n',
          }),
        ),
      }),
    ),
  }),
  updateRoomProfileResponse204: t.Object({}),
  listZRDevicesParams: t.Object({ roomId: t.String() }),
  listZRDevicesResponse200: t.Object({
    devices: t.Optional(
      t.Array(
        t.Object({
          app_version: t.Optional(t.String({ description: 'App version of Zoom Rooms.' })),
          device_system: t.Optional(t.String({ description: 'Operating system of the device.' })),
          device_type: t.Optional(
            t.UnionEnum(
              [
                'Zoom Rooms Computer',
                'Controller',
                'Scheduling Display',
                'Zoom Rooms Control System',
                'Companion Whiteboard',
              ],
              {
                description:
                  'Type of the device. The value of this field can be one of the following:<br>`Zoom Rooms Computer`,<br> `Controller`, `Scheduling Display`, `Zoom Rooms Control System`, `Companion Whiteboard`',
                default: undefined,
              },
            ),
          ),
          id: t.Optional(t.String({ description: 'Unique identifier of the device.' })),
          room_name: t.Optional(t.String({ description: 'Name of the Zoom Room.' })),
          status: t.Optional(
            t.UnionEnum(['Online', 'Offline'], {
              description: 'Status of the device. The value can be either `Online` or `Offline`.',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
  }),
  changeZoomRoomsAppVersionParams: t.Object({ roomId: t.String(), deviceId: t.String() }),
  changeZoomRoomsAppVersionBody: t.Object({
    action: t.Optional(
      t.UnionEnum(['upgrade', 'downgrade', 'cancel'], {
        description:
          'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
        default: undefined,
      }),
    ),
  }),
  changeZoomRoomsAppVersionResponse204: t.Unknown(),
  changeZRLocationParams: t.Object({ roomId: t.String() }),
  changeZRLocationBody: t.Object({
    location_id: t.Optional(
      t.String({
        description:
          'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
      }),
    ),
  }),
  changeZRLocationResponse204: t.Unknown(),
  getZRSettingsParams: t.Object({ roomId: t.String() }),
  getZRSettingsQuery: t.Object({ setting_type: t.String({ default: 'meeting' }) }),
  getZRSettingsResponse200: t.Union([
    t.Object({
      meeting_security: t.Optional(
        t.Object({
          encryption_type: t.Optional(
            t.UnionEnum(['enhanced_encryption', 'e2ee'], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              default: undefined,
            }),
          ),
          end_to_end_encrypted_meetings: t.Optional(
            t.Boolean({
              description:
                'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
            }),
          ),
        }),
      ),
      zoom_rooms: t.Optional(
        t.Object({
          allow_multiple_content_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
            }),
          ),
          audio_device_daily_auto_test: t.Optional(
            t.Boolean({
              description:
                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
            }),
          ),
          auto_direct_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
            }),
          ),
          auto_start_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
            }),
          ),
          auto_stop_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
            }),
          ),
          count_attendees_number_in_room: t.Optional(
            t.Boolean({
              description:
                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
            }),
          ),
          display_feedback_survey: t.Optional(
            t.Boolean({
              description:
                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
            }),
          ),
          display_meeting_list: t.Optional(
            t.Boolean({
              description: ' Show the same information on the TV that is shown on the controller.',
            }),
          ),
          display_top_banner: t.Optional(
            t.Boolean({
              description:
                'Allow to display room name, time and sharing key on the top portion of TV.',
            }),
          ),
          encrypt_shared_screen_content: t.Optional(
            t.Boolean({ description: 'Encrypt screen and content shared in meetings.' }),
          ),
          hide_id_for_private_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
            }),
          ),
          hide_share_instruction: t.Optional(
            t.Boolean({ description: 'Hide share instructions from TV.' }),
          ),
          send_whiteboard_to_internal_contact_only: t.Optional(
            t.Boolean({
              description:
                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
            }),
          ),
          show_alert_before_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
            }),
          ),
          show_call_history_in_room: t.Optional(
            t.Boolean({
              description:
                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
            }),
          ),
          show_contact_list_on_controller: t.Optional(
            t.Boolean({
              description:
                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
            }),
          ),
          show_non_video_participants: t.Optional(
            t.Boolean({
              description:
                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
            }),
          ),
          start_airplay_manually: t.Optional(
            t.Boolean({
              description:
                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
            }),
          ),
          start_airplay_mirroring: t.Optional(
            t.Boolean({
              description:
                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
            }),
          ),
          support_join_3rd_party_meeting: t.Optional(
            t.Boolean({
              description:
                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
            }),
          ),
          transform_meeting_to_private: t.Optional(
            t.Boolean({
              description:
                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
            }),
          ),
          upcoming_meeting_alert: t.Optional(
            t.Boolean({
              description:
                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
            }),
          ),
          weekly_system_restart: t.Optional(
            t.Boolean({
              description:
                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
            }),
          ),
        }),
      ),
    }),
    t.Object({
      client_alert: t.Optional(
        t.Object(
          {
            detect_bluetooth_microphone_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
              }),
            ),
            detect_bluetooth_speaker_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
              }),
            ),
            detect_camera_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a camera.',
              }),
            ),
            detect_microphone_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with microphone.',
              }),
            ),
            detect_speaker_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a speaker.',
              }),
            ),
          },
          {
            description:
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          },
        ),
      ),
      digital_signage: t.Optional(
        t.Object({
          banner: t.Optional(
            t.Object(
              {
                banner_room_name: t.Optional(
                  t.Boolean({ description: 'Display or hide banner room name.' }),
                ),
                banner_sharing_key: t.Optional(
                  t.Boolean({ description: 'Display or hide banner sharing key.' }),
                ),
                banner_time: t.Optional(
                  t.Boolean({ description: 'Display or hide time in the banner.' }),
                ),
              },
              { description: 'Specifies the elements that you want to display in the top banner.' },
            ),
          ),
          display_period: t.Optional(
            t.Object(
              {
                start_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                  }),
                ),
                stop_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                  }),
                ),
              },
              {
                description:
                  'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              },
            ),
          ),
          enable_digital_signage: t.Optional(
            t.Boolean({
              description:
                '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
            }),
          ),
          layout: t.Optional(
            t.String({
              description:
                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
            }),
          ),
          mute: t.Optional(
            t.Boolean({
              description:
                'Sound of all contents will be muted if the value of this field is set to `true`.',
            }),
          ),
          play_list: t.Optional(
            t.Array(
              t.Object({
                action: t.Optional(
                  t.UnionEnum(['add', 'update', 'delete'], {
                    description:
                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                    default: undefined,
                  }),
                ),
                contents: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        content_id: t.Optional(t.String({ description: 'Content Id.' })),
                        duration: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Duration for how long the content will be displayed.',
                          }),
                        ),
                        id: t.Optional(t.String()),
                        name: t.Optional(t.String({ description: 'Name of the content.' })),
                        order: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Order of the content in the display.',
                          }),
                        ),
                      },
                      { description: 'Content list.' },
                    ),
                    { maxItems: 3 },
                  ),
                ),
                end_time: t.Optional(
                  t.String({
                    description: 'Specify the display end time for the content list in GMT.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    description:
                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Name of the content list.' })),
                start_time: t.Optional(
                  t.String({
                    description: 'Specify the display start time for the content list in GMT.',
                  }),
                ),
              }),
              { maxItems: 2, description: 'Content list.' },
            ),
          ),
        }),
      ),
      notification: t.Optional(
        t.Object(
          {
            audio_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result meets usability threshold.',
              }),
            ),
            audio_not_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result does not meet usability threshold.',
              }),
            ),
            battery_is_charging: t.Optional(
              t.Boolean({ description: 'Send an alert when the battery starts charging.' }),
            ),
            battery_low_and_not_charging: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
              }),
            ),
            battery_percentage: t.Optional(
              t.String({
                description:
                  'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              }),
            ),
            controller_scheduling_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
              }),
            ),
            controller_scheduling_reconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
              }),
            ),
            cpu_usage_high_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when CPU usage is above 90%.' }),
            ),
            mic_speaker_camera_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
              }),
            ),
            mic_speaker_camera_reconnected: t.Optional(
              t.Boolean({
                description: 'Send an alert when the mic, speaker or camera is reconnected.',
              }),
            ),
            network_unstable_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when low bandwidth network is detected' }),
            ),
            sip_registration_failed: t.Optional(
              t.Boolean({ description: 'Send an alert when SIP registration stops working. ' }),
            ),
            sip_registration_re_enabled: t.Optional(
              t.Boolean({ description: 'Send an alert after the SIP registration is re-enabled.' }),
            ),
            zoom_room_come_back_online: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Zoom Room is online after previously being offline.',
              }),
            ),
            zoom_room_display_disconnected: t.Optional(
              t.Boolean({ description: 'Send an alert when the TV display is disconnected' }),
            ),
            zoom_room_offline: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
              }),
            ),
          },
          {
            description:
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          },
        ),
      ),
    }),
  ]),
  updateZRSettingsParams: t.Object({ roomId: t.String() }),
  updateZRSettingsQuery: t.Object({ setting_type: t.Optional(t.String()) }),
  updateZRSettingsBody: t.Union([
    t.Object({
      meeting_security: t.Optional(
        t.Object({
          encryption_type: t.Optional(
            t.UnionEnum(['enhanced_encryption', 'e2ee'], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              default: undefined,
            }),
          ),
          end_to_end_encrypted_meetings: t.Optional(
            t.Boolean({
              description:
                'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
            }),
          ),
        }),
      ),
      zoom_rooms: t.Optional(
        t.Object({
          allow_multiple_content_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
            }),
          ),
          audio_device_daily_auto_test: t.Optional(
            t.Boolean({
              description:
                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
            }),
          ),
          auto_direct_sharing: t.Optional(
            t.Boolean({
              description:
                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
            }),
          ),
          auto_start_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
            }),
          ),
          auto_stop_scheduled_meeting: t.Optional(
            t.Boolean({
              description:
                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
            }),
          ),
          count_attendees_number_in_room: t.Optional(
            t.Boolean({
              description:
                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
            }),
          ),
          display_feedback_survey: t.Optional(
            t.Boolean({
              description:
                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
            }),
          ),
          display_meeting_list: t.Optional(
            t.Boolean({
              description: ' Show the same information on the TV that is shown on the controller.',
            }),
          ),
          display_top_banner: t.Optional(
            t.Boolean({
              description:
                'Allow to display room name, time and sharing key on the top portion of TV.',
            }),
          ),
          encrypt_shared_screen_content: t.Optional(
            t.Boolean({ description: 'Encrypt screen and content shared in meetings.' }),
          ),
          hide_id_for_private_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
            }),
          ),
          hide_share_instruction: t.Optional(
            t.Boolean({ description: 'Hide share instructions from TV.' }),
          ),
          send_whiteboard_to_internal_contact_only: t.Optional(
            t.Boolean({
              description:
                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
            }),
          ),
          show_alert_before_meeting: t.Optional(
            t.Boolean({
              description:
                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
            }),
          ),
          show_call_history_in_room: t.Optional(
            t.Boolean({
              description:
                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
            }),
          ),
          show_contact_list_on_controller: t.Optional(
            t.Boolean({
              description:
                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
            }),
          ),
          show_non_video_participants: t.Optional(
            t.Boolean({
              description:
                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
            }),
          ),
          start_airplay_manually: t.Optional(
            t.Boolean({
              description:
                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
            }),
          ),
          start_airplay_mirroring: t.Optional(
            t.Boolean({
              description:
                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
            }),
          ),
          support_join_3rd_party_meeting: t.Optional(
            t.Boolean({
              description:
                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
            }),
          ),
          transform_meeting_to_private: t.Optional(
            t.Boolean({
              description:
                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
            }),
          ),
          upcoming_meeting_alert: t.Optional(
            t.Boolean({
              description:
                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
            }),
          ),
          weekly_system_restart: t.Optional(
            t.Boolean({
              description:
                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
            }),
          ),
        }),
      ),
    }),
    t.Object({
      client_alert: t.Optional(
        t.Object(
          {
            detect_bluetooth_microphone_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
              }),
            ),
            detect_bluetooth_speaker_error_alert: t.Optional(
              t.Boolean({
                description:
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
              }),
            ),
            detect_camera_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a camera.',
              }),
            ),
            detect_microphone_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with microphone.',
              }),
            ),
            detect_speaker_error_alert: t.Optional(
              t.Boolean({
                description: 'Display an alert message when an issue is detected with a speaker.',
              }),
            ),
          },
          {
            description:
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          },
        ),
      ),
      digital_signage: t.Optional(
        t.Object({
          banner: t.Optional(
            t.Object({
              banner_room_name: t.Optional(t.Boolean()),
              banner_sharing_key: t.Optional(t.Boolean()),
              banner_time: t.Optional(t.Boolean()),
            }),
          ),
          display_period: t.Optional(
            t.Object(
              {
                start_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                  }),
                ),
                stop_displaying_content: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                  }),
                ),
              },
              {
                description:
                  'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              },
            ),
          ),
          enable_digital_signage: t.Optional(
            t.Boolean({
              description:
                '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
            }),
          ),
          layout: t.Optional(
            t.String({
              description:
                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
            }),
          ),
          mute: t.Optional(
            t.Boolean({
              description:
                'Sound of all contents will be muted if the value of this field is set to `true`.',
            }),
          ),
          play_list: t.Optional(
            t.Array(
              t.Object({
                action: t.Optional(
                  t.UnionEnum(['add', 'update', 'delete'], {
                    description:
                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                    default: undefined,
                  }),
                ),
                contents: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        action: t.Optional(
                          t.String({
                            description:
                              "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                          }),
                        ),
                        content_id: t.Optional(t.String({ description: 'Content Id.' })),
                        duration: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description:
                              'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                          }),
                        ),
                        id: t.Optional(
                          t.String({
                            description:
                              'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                          }),
                        ),
                        name: t.Optional(t.String({ description: 'Name of the content.' })),
                        order: t.Optional(
                          t.Integer({
                            maximum: 9007199254740991,
                            description: 'Order of the content in the display.',
                          }),
                        ),
                      },
                      { description: 'Content list.' },
                    ),
                    { maxItems: 3 },
                  ),
                ),
                end_time: t.Optional(
                  t.String({
                    description: 'Specify the display end time for the content list in GMT.',
                  }),
                ),
                id: t.Optional(
                  t.String({
                    description:
                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Name of the content list.' })),
                start_time: t.Optional(
                  t.String({
                    description: 'Specify the display start time for the content list in GMT.',
                  }),
                ),
              }),
              { maxItems: 2, description: 'Content list.' },
            ),
          ),
        }),
      ),
      notification: t.Optional(
        t.Object(
          {
            audio_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result meets usability threshold.',
              }),
            ),
            audio_not_meet_usability_threshold: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the audio echo test result does not meet usability threshold.',
              }),
            ),
            battery_is_charging: t.Optional(
              t.Boolean({ description: 'Send an alert when the battery starts charging.' }),
            ),
            battery_low_and_not_charging: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
              }),
            ),
            battery_percentage: t.Optional(
              t.String({
                description:
                  'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              }),
            ),
            controller_scheduling_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
              }),
            ),
            controller_scheduling_reconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
              }),
            ),
            cpu_usage_high_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when CPU usage is above 90%.' }),
            ),
            mic_speaker_camera_disconnected: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
              }),
            ),
            mic_speaker_camera_reconnected: t.Optional(
              t.Boolean({
                description: 'Send an alert when the mic, speaker or camera is reconnected.',
              }),
            ),
            network_unstable_detected: t.Optional(
              t.Boolean({ description: 'Send an alert when low bandwidth network is detected' }),
            ),
            sip_registration_failed: t.Optional(
              t.Boolean({ description: 'Send an alert when SIP registration stops working. ' }),
            ),
            sip_registration_re_enabled: t.Optional(
              t.Boolean({ description: 'Send an alert after the SIP registration is re-enabled.' }),
            ),
            zoom_room_come_back_online: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the Zoom Room is online after previously being offline.',
              }),
            ),
            zoom_room_display_disconnected: t.Optional(
              t.Boolean({ description: 'Send an alert when the TV display is disconnected' }),
            ),
            zoom_room_offline: t.Optional(
              t.Boolean({
                description:
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
              }),
            ),
          },
          {
            description:
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          },
        ),
      ),
    }),
  ]),
  updateZRSettingsResponse204: t.Unknown(),
} as const

export type RoomsModel = { [k in keyof typeof RoomsModel]: UnwrapSchema<(typeof RoomsModel)[k]> }
