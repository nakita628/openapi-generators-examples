import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    sValidator(
      'query',
      type({
        'status?': "'Offline' | 'Available' | 'InMeeting' | 'UnderConstruction'",
        'type?': "'ZoomRoom' | 'SchedulingDisplayOnly' | 'DigitalSignageOnly'",
        'unassigned_rooms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
        'location_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms',
    sValidator(
      'json',
      type({
        'location_id?': type('string').describe(
          '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        ),
        name: type('string').describe('Name of the Zoom Room.'),
        type: type("'ZoomRoom' | 'SchedulingDisplayOnly' | 'DigitalSignageOnly'").describe(
          'Type of the Zoom Room. ',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'location_id?': type('string').describe(
          '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        ),
        name: type('string').describe('Name of the Zoom Room.'),
        type: type("'ZoomRoom' | 'SchedulingDisplayOnly' | 'DigitalSignageOnly'").describe(
          'Type of the Zoom Room. ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/account_profile', (c) => { throw new Error('Not implemented') })
  .patch(
    '/rooms/account_profile',
    sValidator(
      'json',
      type({
        'basic?': type({
          'required_code_to_ext?': type('boolean').describe(
            'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
          ),
          'room_passcode?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
            .describe(
              '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
            ),
          'support_email?': type('string.email').describe(
            'The email address used for reporting Zoom Room issues.',
          ),
          'support_phone?': type('string').describe(
            'The phone number used for reporting Zoom room issues.',
          ),
        }),
      }),
    ),
    sValidator(
      'form',
      type({
        'basic?': type({
          'required_code_to_ext?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
            ),
          'room_passcode?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
            .describe(
              '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
            ),
          'support_email?': type('string.email').describe(
            'The email address used for reporting Zoom Room issues.',
          ),
          'support_phone?': type('string').describe(
            'The phone number used for reporting Zoom room issues.',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/account_settings',
    sValidator('query', type({ setting_type: "'meeting' | 'alert'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/account_settings',
    sValidator('query', type({ setting_type: 'string' })),
    sValidator(
      'json',
      type(
        type({
          'zoom_rooms?': type({
            'allow_multiple_content_sharing?': type('boolean').describe(
              'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
            ),
            'audio_device_daily_auto_test?': type('boolean').describe(
              'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
            ),
            'auto_direct_sharing?': type('boolean').describe(
              'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
            ),
            'auto_start_scheduled_meeting?': type('boolean').describe(
              'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
            ),
            'auto_stop_scheduled_meeting?': type('boolean').describe(
              'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
            ),
            'count_attendees_number_in_room?': type('boolean').describe(
              'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
            ),
            'display_feedback_survey?': type('boolean').describe(
              'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
            ),
            'display_meeting_list?': type('boolean').describe(
              ' Show the same information on the TV that is shown on the controller.',
            ),
            'display_top_banner?': type('boolean').describe(
              'Allow to display room name, time and sharing key on the top portion of TV.',
            ),
            'email_address_prompt_before_recording?': type('boolean').describe(
              'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
            ),
            'encrypt_shared_screen_content?': type('boolean').describe(
              'Encrypt screen and content shared in meetings.',
            ),
            'hide_id_for_private_meeting?': type('boolean').describe(
              'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
            ),
            'make_room_alternative_host?': type('boolean').describe(
              'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
            ),
            'secure_connection_channel?': type('boolean').describe(
              'Enable secure connection between Zoom Rooms computer and controller.',
            ),
            'send_whiteboard_to_internal_contact_only?': type('boolean').describe(
              'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
            ),
            'show_alert_before_meeting?': type('boolean').describe(
              'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
            ),
            'show_call_history_in_room?': type('boolean').describe(
              'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
            ),
            'show_contact_list_on_controller?': type('boolean').describe(
              'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
            ),
            'show_non_video_participants?': type('boolean').describe(
              'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
            ),
            'start_airplay_manually?': type('boolean').describe(
              'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
            ),
            'support_join_3rd_party_meeting?': type('boolean').describe(
              'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
            ),
            'transform_meeting_to_private?': type('boolean').describe(
              'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
            ),
            'upcoming_meeting_alert?': type('boolean').describe(
              'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
            ),
            'weekly_system_restart?': type('boolean').describe(
              '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
            ),
          }),
        }),
      ).or(
        type({
          'client_alert?': type({
            'detect_bluetooth_microphone_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a bluetooth microphone.',
            ),
            'detect_bluetooth_speaker_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a bluetooth speaker.',
            ),
            'detect_camera_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a camera.',
            ),
            'detect_microphone_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with microphone.',
            ),
            'detect_speaker_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a speaker.',
            ),
          }).describe(
            'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          ),
          'digital_signage?': type({
            'banner?': type({
              'banner_room_name?': 'boolean',
              'banner_sharing_key?': 'boolean',
              'banner_time?': 'boolean',
            }),
            'display_period?': type({
              'start_displaying_content?': type('number.integer').describe(
                'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
              ),
              'stop_displaying_content?': type('number.integer').describe(
                'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
              ),
            }).describe(
              'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
            ),
            'enable_digital_signage?': type('boolean').describe(
              '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
            ),
            'layout?': type('string').describe(
              'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
            ),
            'mute?': type('boolean').describe(
              'Sound of all contents will be muted if the value of this field is set to `true`.',
            ),
            'play_list?': type(
              type(
                type({
                  'action?': type("'add' | 'update' | 'delete'").describe(
                    'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                  ),
                  'contents?': type(
                    type(
                      type({
                        'action?': type('string').describe(
                          "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                        ),
                        'content_id?': type('string').describe('Content Id.'),
                        'duration?': type('number.integer').describe(
                          'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                        ),
                        'id?': type('string').describe(
                          'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                        ),
                        'name?': type('string').describe('Name of the content.'),
                        'order?': type('number.integer').describe(
                          'Order of the content in the display.',
                        ),
                      }).describe('Content list.'),
                    ).array(),
                  ).and(type('unknown[] <= 3')),
                  'end_time?': type('string').describe(
                    'Specify the display end time for the content list in GMT.',
                  ),
                  'id?': type('string').describe(
                    'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                  ),
                  'name?': type('string').describe('Name of the content list.'),
                  'start_time?': type('string').describe(
                    'Specify the display start time for the content list in GMT.',
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] <= 2'))
              .describe('Content list.'),
          }),
          'notification?': type({
            'audio_meet_usability_threshold?': type('boolean').describe(
              'Send an alert when the audio echo test result meets usability threshold.',
            ),
            'audio_not_meet_usability_threshold?': type('boolean').describe(
              'Send an alert when the audio echo test result does not meet usability threshold.',
            ),
            'battery_is_charging?': type('boolean').describe(
              'Send an alert when the battery starts charging.',
            ),
            'battery_low_and_not_charging?': type('boolean').describe(
              'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
            ),
            'battery_percentage?': type('string').describe(
              'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
            ),
            'controller_scheduling_disconnected?': type('boolean').describe(
              'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
            ),
            'controller_scheduling_reconnected?': type('boolean').describe(
              'Send an alert when the Controller or Scheduling Display can be detected again.',
            ),
            'cpu_usage_high_detected?': type('boolean').describe(
              'Send an alert when CPU usage is above 90%.',
            ),
            'mic_speaker_camera_disconnected?': type('boolean').describe(
              'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
            ),
            'mic_speaker_camera_reconnected?': type('boolean').describe(
              'Send an alert when the mic, speaker or camera is reconnected.',
            ),
            'network_stable_detected?': type('boolean').describe(
              'Send an alert when the network is stable.',
            ),
            'network_unstable_detected?': type('boolean').describe(
              'Send an alert when low bandwidth network is detected',
            ),
            'sip_registration_failed?': type('boolean').describe(
              'Send an alert when SIP registration stops working. ',
            ),
            'sip_registration_re_enabled?': type('boolean').describe(
              'Send an alert after the SIP registration is re-enabled.',
            ),
            'zoom_room_come_back_online?': type('boolean').describe(
              'Send an alert when the Zoom Room is online after previously being offline.',
            ),
            'zoom_room_display_disconnected?': type('boolean').describe(
              'Send an alert when the TV display is disconnected',
            ),
            'zoom_room_offline?': type('boolean').describe(
              'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
            ),
          }).describe(
            '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'zoom_rooms?': type({
              'allow_multiple_content_sharing?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                ),
              'audio_device_daily_auto_test?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                ),
              'auto_direct_sharing?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                ),
              'auto_start_scheduled_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                ),
              'auto_stop_scheduled_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                ),
              'count_attendees_number_in_room?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                ),
              'display_feedback_survey?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                ),
              'display_meeting_list?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(' Show the same information on the TV that is shown on the controller.'),
              'display_top_banner?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow to display room name, time and sharing key on the top portion of TV.',
                ),
              'email_address_prompt_before_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
                ),
              'encrypt_shared_screen_content?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Encrypt screen and content shared in meetings.'),
              'hide_id_for_private_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                ),
              'make_room_alternative_host?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
                ),
              'secure_connection_channel?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable secure connection between Zoom Rooms computer and controller.'),
              'send_whiteboard_to_internal_contact_only?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                ),
              'show_alert_before_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                ),
              'show_call_history_in_room?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                ),
              'show_contact_list_on_controller?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                ),
              'show_non_video_participants?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                ),
              'start_airplay_manually?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                ),
              'support_join_3rd_party_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                ),
              'transform_meeting_to_private?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                ),
              'upcoming_meeting_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                ),
              'weekly_system_restart?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                ),
            }),
          }),
          type({
            'client_alert?': type({
              'detect_bluetooth_microphone_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
                ),
              'detect_bluetooth_speaker_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
                ),
              'detect_camera_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display an alert message when an issue is detected with a camera.'),
              'detect_microphone_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display an alert message when an issue is detected with microphone.'),
              'detect_speaker_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display an alert message when an issue is detected with a speaker.'),
            }).describe(
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
            ),
            'digital_signage?': type({
              'banner?': type({
                'banner_room_name?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'banner_sharing_key?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'banner_time?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              }),
              'display_period?': type({
                'start_displaying_content?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                  ),
                'stop_displaying_content?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                  ),
              }).describe(
                'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              ),
              'enable_digital_signage?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                ),
              'layout?': type('string').describe(
                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
              ),
              'mute?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Sound of all contents will be muted if the value of this field is set to `true`.',
                ),
              'play_list?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'action?': type("'add' | 'update' | 'delete'").describe(
                          'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                        ),
                        'contents?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type(
                              type({
                                'action?': type('string').describe(
                                  "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                ),
                                'content_id?': type('string').describe('Content Id.'),
                                'duration?': type('string')
                                  .pipe((data, ctx) => {
                                    const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                    return Number.isSafeInteger(value)
                                      ? value
                                      : ctx.error('an integer')
                                  })
                                  .describe(
                                    'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                  ),
                                'id?': type('string').describe(
                                  'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                ),
                                'name?': type('string').describe('Name of the content.'),
                                'order?': type('string')
                                  .pipe((data, ctx) => {
                                    const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                    return Number.isSafeInteger(value)
                                      ? value
                                      : ctx.error('an integer')
                                  })
                                  .describe('Order of the content in the display.'),
                              }).describe('Content list.'),
                            ).array(),
                          ).and(type('unknown[] <= 3')),
                        ),
                        'end_time?': type('string').describe(
                          'Specify the display end time for the content list in GMT.',
                        ),
                        'id?': type('string').describe(
                          'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                        ),
                        'name?': type('string').describe('Name of the content list.'),
                        'start_time?': type('string').describe(
                          'Specify the display start time for the content list in GMT.',
                        ),
                      }),
                    ).array(),
                  ).and(type('unknown[] <= 2')),
                )
                .describe('Content list.'),
            }),
            'notification?': type({
              'audio_meet_usability_threshold?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the audio echo test result meets usability threshold.',
                ),
              'audio_not_meet_usability_threshold?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the audio echo test result does not meet usability threshold.',
                ),
              'battery_is_charging?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the battery starts charging.'),
              'battery_low_and_not_charging?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                ),
              'battery_percentage?': type('string').describe(
                'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              ),
              'controller_scheduling_disconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                ),
              'controller_scheduling_reconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
                ),
              'cpu_usage_high_detected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when CPU usage is above 90%.'),
              'mic_speaker_camera_disconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                ),
              'mic_speaker_camera_reconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the mic, speaker or camera is reconnected.'),
              'network_stable_detected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the network is stable.'),
              'network_unstable_detected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when low bandwidth network is detected'),
              'sip_registration_failed?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when SIP registration stops working. '),
              'sip_registration_re_enabled?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert after the SIP registration is re-enabled.'),
              'zoom_room_come_back_online?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the Zoom Room is online after previously being offline.',
                ),
              'zoom_room_display_disconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the TV display is disconnected'),
              'zoom_room_offline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                ),
            }).describe(
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
            ),
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/digital_signage',
    sValidator(
      'query',
      type({
        'type?': 'string',
        'folder_id?': 'string',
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
  .patch(
    '/rooms/events',
    sValidator(
      'json',
      type(
        type({
          'method?': type("'zoomroom.emergency_alert_displayed'").describe(
            'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
          ),
          'params?': type({
            'content?': type('string').describe('Provide the content to be displayed. '),
            'target_ids?': type('string[]')
              .and(type('1 <= unknown[] <= 10'))
              .describe(
                "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
              ),
            'target_type?': type("'account' | 'location' | 'room'").describe(
              'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
            ),
          }),
        }).describe('Provide this request body to set and display the emergency alert content. '),
      ).or(
        type({
          'method?': type("'zoomroom.emergency_alert_removed'").describe(
            'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
          ),
          'params?': type({
            'event_id?': type('string').describe('Unique identifier of the event. '),
            'target_ids?': type('string[]')
              .and(type('1 <= unknown[] <= 10'))
              .describe(
                "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
              ),
            'target_type?': type("'account' | 'location' | 'room'").describe(
              'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
            ),
          }),
        }).describe(
          "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
        ),
      ),
    ),
    sValidator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'method?': type("'zoomroom.emergency_alert_displayed'").describe(
              'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
            ),
            'params?': type({
              'content?': type('string').describe('Provide the content to be displayed. '),
              'target_ids?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type('string[]').and(type('1 <= unknown[] <= 10')),
                )
                .describe(
                  "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
                ),
              'target_type?': type("'account' | 'location' | 'room'").describe(
                'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
              ),
            }),
          }).describe('Provide this request body to set and display the emergency alert content. '),
          type({
            'method?': type("'zoomroom.emergency_alert_removed'").describe(
              'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
            ),
            'params?': type({
              'event_id?': type('string').describe('Unique identifier of the event. '),
              'target_ids?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type('string[]').and(type('1 <= unknown[] <= 10')),
                )
                .describe(
                  "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
                ),
              'target_type?': type("'account' | 'location' | 'room'").describe(
                'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
              ),
            }),
          }).describe(
            "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations',
    sValidator(
      'query',
      type({
        'parent_location_id?': 'string',
        'type?': 'string',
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
  .post(
    '/rooms/locations',
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
        ),
        'parent_location_id?': type('string').describe(
          'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'name?': type('string').describe(
          "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
        ),
        'parent_location_id?': type('string').describe(
          'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/locations/structure', (c) => { throw new Error('Not implemented') })
  .patch(
    '/rooms/locations/structure',
    sValidator(
      'json',
      type({
        'structures?': type('string[]').describe(
          'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'structures?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations/:locationId',
    sValidator('param', type({ locationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/locations/:locationId',
    sValidator('param', type({ locationId: 'string' })),
    sValidator(
      'json',
      type({
        'basic?': type({
          'address?': type('string').describe(
            'Address. Can only be updated for Campus and Building.',
          ),
          'description ?': type('string').describe('Description about the location.'),
          'name?': type('string').describe('Name of the location type.'),
          'required_code_to_ext?': type('boolean').describe(
            'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
          ),
          'room_passcode?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
            .describe(
              '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
            ),
          'support_email?': type('string.email').describe(
            'The email address to be used for reporting Zoom Room issues.\n',
          ),
          'support_phone?': type('string').describe(
            'The phone number to be used for reporting Zoom Room issues.\n',
          ),
          'timezone?': type('string').describe(
            'Timezone (can only be updated for location type - city).',
          ),
        }),
      }),
    ),
    sValidator(
      'form',
      type({
        'basic?': type({
          'address?': type('string').describe(
            'Address. Can only be updated for Campus and Building.',
          ),
          'description ?': type('string').describe('Description about the location.'),
          'name?': type('string').describe('Name of the location type.'),
          'required_code_to_ext?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
            ),
          'room_passcode?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
            .describe(
              '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
            ),
          'support_email?': type('string.email').describe(
            'The email address to be used for reporting Zoom Room issues.\n',
          ),
          'support_phone?': type('string').describe(
            'The phone number to be used for reporting Zoom Room issues.\n',
          ),
          'timezone?': type('string').describe(
            'Timezone (can only be updated for location type - city).',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rooms/locations/:locationId/location',
    sValidator('param', type({ locationId: 'string' })),
    sValidator(
      'json',
      type({
        'parent_location_id?': type('string').describe(
          'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'parent_location_id?': type('string').describe(
          'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations/:locationId/settings',
    sValidator('param', type({ locationId: 'string' })),
    sValidator('query', type({ setting_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/locations/:locationId/settings',
    sValidator('param', type({ locationId: 'string' })),
    sValidator('query', type({ setting_type: 'string' })),
    sValidator(
      'json',
      type(
        type({
          'meeting_security?': type({
            'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            ),
            'end_to_end_encrypted_meetings?': type('boolean').describe(
              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
            ),
          }),
          'zoom_rooms?': type({
            'allow_multiple_content_sharing?': type('boolean').describe(
              'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
            ),
            'audio_device_daily_auto_test?': type('boolean').describe(
              'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
            ),
            'auto_accept_incoming_call_and_fecc?': type('boolean').describe(
              'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
            ),
            'auto_direct_sharing?': type('boolean').describe(
              'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
            ),
            'auto_start_scheduled_meeting?': type('boolean').describe(
              'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
            ),
            'auto_stop_scheduled_meeting?': type('boolean').describe(
              'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
            ),
            'count_attendees_number_in_room?': type('boolean').describe(
              'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
            ),
            'display_feedback_survey?': type('boolean').describe(
              'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
            ),
            'display_meeting_list?': type('boolean').describe(
              ' Show the same information on the TV that is shown on the controller.',
            ),
            'display_top_banner?': type('boolean').describe(
              'Allow to display room name, time and sharing key on the top portion of TV.',
            ),
            'encrypt_shared_screen_content?': type('boolean').describe(
              'Encrypt screen and content shared in meetings.',
            ),
            'hide_id_for_private_meeting?': type('boolean').describe(
              'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
            ),
            'hide_self_view?': type('boolean').describe(
              'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
            ),
            'lock_speaker_volume_control?': type('boolean').describe(
              'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
            ),
            'send_whiteboard_to_internal_contact_only?': type('boolean').describe(
              'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
            ),
            'show_alert_before_meeting?': type('boolean').describe(
              'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
            ),
            'show_call_history_in_room?': type('boolean').describe(
              'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
            ),
            'show_contact_list_on_controller?': type('boolean').describe(
              'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
            ),
            'show_non_video_participants?': type('boolean').describe(
              'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
            ),
            'start_airplay_manually?': type('boolean').describe(
              'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
            ),
            'start_airplay_mirroring?': type('boolean').describe(
              'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
            ),
            'start_hdmi_content_share_manualy?': type('boolean').describe(
              'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
            ),
            'support_join_3rd_party_meeting?': type('boolean').describe(
              'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
            ),
            'transform_meeting_to_private?': type('boolean').describe(
              'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
            ),
            'upcoming_meeting_alert?': type('boolean').describe(
              'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
            ),
            'voice_commands?': type('boolean').describe(
              'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
            ),
            'weekly_system_restart?': type('boolean').describe(
              '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
            ),
          }),
        }),
      ).or(
        type({
          'client_alert?': type({
            'detect_bluetooth_microphone_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a bluetooth microphone.',
            ),
            'detect_bluetooth_speaker_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a bluetooth speaker.',
            ),
            'detect_camera_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a camera.',
            ),
            'detect_microphone_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with microphone.',
            ),
            'detect_speaker_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a speaker.',
            ),
          }).describe(
            'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          ),
          'digital_signage?': type({
            'banner?': type({
              'banner_room_name?': 'boolean',
              'banner_sharing_key?': 'boolean',
              'banner_time?': 'boolean',
            }),
            'display_period?': type({
              'start_displaying_content?': type('number.integer').describe(
                'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
              ),
              'stop_displaying_content?': type('number.integer').describe(
                'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
              ),
            }).describe(
              'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
            ),
            'enable_digital_signage?': type('boolean').describe(
              '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
            ),
            'layout?': type('string').describe(
              'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
            ),
            'mute?': type('boolean').describe(
              'Sound of all contents will be muted if the value of this field is set to `true`.',
            ),
            'play_list?': type(
              type(
                type({
                  'action?': type("'add' | 'update' | 'delete'").describe(
                    'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                  ),
                  'contents?': type(
                    type(
                      type({
                        'action?': type('string').describe(
                          "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                        ),
                        'content_id?': type('string').describe('Content Id.'),
                        'duration?': type('number.integer').describe(
                          'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                        ),
                        'id?': type('string').describe(
                          'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                        ),
                        'name?': type('string').describe('Name of the content.'),
                        'order?': type('number.integer').describe(
                          'Order of the content in the display.',
                        ),
                      }).describe('Content list.'),
                    ).array(),
                  ).and(type('unknown[] <= 3')),
                  'end_time?': type('string').describe(
                    'Specify the display end time for the content list in GMT.',
                  ),
                  'id?': type('string').describe(
                    'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                  ),
                  'name?': type('string').describe('Name of the content list.'),
                  'start_time?': type('string').describe(
                    'Specify the display start time for the content list in GMT.',
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] <= 2'))
              .describe('Content list.'),
          }),
          'notification?': type({
            'audio_meet_usability_threshold?': type('boolean').describe(
              'Send an alert when the audio echo test result meets usability threshold.',
            ),
            'audio_not_meet_usability_threshold?': type('boolean').describe(
              'Send an alert when the audio echo test result does not meet usability threshold.',
            ),
            'battery_is_charging?': type('boolean').describe(
              'Send an alert when the battery starts charging.',
            ),
            'battery_low_and_not_charging?': type('boolean').describe(
              'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
            ),
            'battery_percentage?': type('string').describe(
              'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
            ),
            'controller_scheduling_disconnected?': type('boolean').describe(
              'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
            ),
            'controller_scheduling_reconnected?': type('boolean').describe(
              'Send an alert when the Controller or Scheduling Display can be detected again.',
            ),
            'cpu_usage_high_detected?': type('boolean').describe(
              'Send an alert when CPU usage is above 90%.',
            ),
            'mic_speaker_camera_disconnected?': type('boolean').describe(
              'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
            ),
            'mic_speaker_camera_reconnected?': type('boolean').describe(
              'Send an alert when the mic, speaker or camera is reconnected.',
            ),
            'network_unstable_detected?': type('boolean').describe(
              'Send an alert when low bandwidth network is detected',
            ),
            'sip_registration_failed?': type('boolean').describe(
              'Send an alert when SIP registration stops working. ',
            ),
            'sip_registration_re_enabled?': type('boolean').describe(
              'Send an alert after the SIP registration is re-enabled.',
            ),
            'zoom_room_come_back_online?': type('boolean').describe(
              'Send an alert when the Zoom Room is online after previously being offline.',
            ),
            'zoom_room_display_disconnected?': type('boolean').describe(
              'Send an alert when the TV display is disconnected',
            ),
            'zoom_room_offline?': type('boolean').describe(
              'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
            ),
          }).describe(
            '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'meeting_security?': type({
              'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              ),
              'end_to_end_encrypted_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                ),
            }),
            'zoom_rooms?': type({
              'allow_multiple_content_sharing?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                ),
              'audio_device_daily_auto_test?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                ),
              'auto_accept_incoming_call_and_fecc?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
                ),
              'auto_direct_sharing?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                ),
              'auto_start_scheduled_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                ),
              'auto_stop_scheduled_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                ),
              'count_attendees_number_in_room?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                ),
              'display_feedback_survey?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                ),
              'display_meeting_list?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(' Show the same information on the TV that is shown on the controller.'),
              'display_top_banner?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow to display room name, time and sharing key on the top portion of TV.',
                ),
              'encrypt_shared_screen_content?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Encrypt screen and content shared in meetings.'),
              'hide_id_for_private_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                ),
              'hide_self_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
                ),
              'lock_speaker_volume_control?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
                ),
              'send_whiteboard_to_internal_contact_only?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                ),
              'show_alert_before_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                ),
              'show_call_history_in_room?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                ),
              'show_contact_list_on_controller?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                ),
              'show_non_video_participants?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                ),
              'start_airplay_manually?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                ),
              'start_airplay_mirroring?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                ),
              'start_hdmi_content_share_manualy?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
                ),
              'support_join_3rd_party_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                ),
              'transform_meeting_to_private?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                ),
              'upcoming_meeting_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                ),
              'voice_commands?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
                ),
              'weekly_system_restart?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                ),
            }),
          }),
          type({
            'client_alert?': type({
              'detect_bluetooth_microphone_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
                ),
              'detect_bluetooth_speaker_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
                ),
              'detect_camera_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display an alert message when an issue is detected with a camera.'),
              'detect_microphone_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display an alert message when an issue is detected with microphone.'),
              'detect_speaker_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display an alert message when an issue is detected with a speaker.'),
            }).describe(
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
            ),
            'digital_signage?': type({
              'banner?': type({
                'banner_room_name?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'banner_sharing_key?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'banner_time?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              }),
              'display_period?': type({
                'start_displaying_content?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                  ),
                'stop_displaying_content?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                  ),
              }).describe(
                'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              ),
              'enable_digital_signage?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                ),
              'layout?': type('string').describe(
                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
              ),
              'mute?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Sound of all contents will be muted if the value of this field is set to `true`.',
                ),
              'play_list?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'action?': type("'add' | 'update' | 'delete'").describe(
                          'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                        ),
                        'contents?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type(
                              type({
                                'action?': type('string').describe(
                                  "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                ),
                                'content_id?': type('string').describe('Content Id.'),
                                'duration?': type('string')
                                  .pipe((data, ctx) => {
                                    const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                    return Number.isSafeInteger(value)
                                      ? value
                                      : ctx.error('an integer')
                                  })
                                  .describe(
                                    'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                  ),
                                'id?': type('string').describe(
                                  'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                ),
                                'name?': type('string').describe('Name of the content.'),
                                'order?': type('string')
                                  .pipe((data, ctx) => {
                                    const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                    return Number.isSafeInteger(value)
                                      ? value
                                      : ctx.error('an integer')
                                  })
                                  .describe('Order of the content in the display.'),
                              }).describe('Content list.'),
                            ).array(),
                          ).and(type('unknown[] <= 3')),
                        ),
                        'end_time?': type('string').describe(
                          'Specify the display end time for the content list in GMT.',
                        ),
                        'id?': type('string').describe(
                          'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                        ),
                        'name?': type('string').describe('Name of the content list.'),
                        'start_time?': type('string').describe(
                          'Specify the display start time for the content list in GMT.',
                        ),
                      }),
                    ).array(),
                  ).and(type('unknown[] <= 2')),
                )
                .describe('Content list.'),
            }),
            'notification?': type({
              'audio_meet_usability_threshold?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the audio echo test result meets usability threshold.',
                ),
              'audio_not_meet_usability_threshold?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the audio echo test result does not meet usability threshold.',
                ),
              'battery_is_charging?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the battery starts charging.'),
              'battery_low_and_not_charging?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                ),
              'battery_percentage?': type('string').describe(
                'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              ),
              'controller_scheduling_disconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                ),
              'controller_scheduling_reconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
                ),
              'cpu_usage_high_detected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when CPU usage is above 90%.'),
              'mic_speaker_camera_disconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                ),
              'mic_speaker_camera_reconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the mic, speaker or camera is reconnected.'),
              'network_unstable_detected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when low bandwidth network is detected'),
              'sip_registration_failed?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when SIP registration stops working. '),
              'sip_registration_re_enabled?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert after the SIP registration is re-enabled.'),
              'zoom_room_come_back_online?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the Zoom Room is online after previously being offline.',
                ),
              'zoom_room_display_disconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the TV display is disconnected'),
              'zoom_room_offline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                ),
            }).describe(
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
            ),
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/:id/events',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'method?': type('string').describe(
          'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
        ),
        'params?': type({
          'calendar_id?': type('string').describe(
            'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
          ),
          'change_key?': type('string').describe(
            "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
          ),
          event_id: type('string').describe(
            'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
          ),
          'resource_email?': type('string.email').describe(
            'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
          ),
        }),
      }),
    ),
    sValidator(
      'form',
      type({
        'method?': type('string').describe(
          'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
        ),
        'params?': type({
          'calendar_id?': type('string').describe(
            'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
          ),
          'change_key?': type('string').describe(
            "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
          ),
          event_id: type('string').describe(
            'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
          ),
          'resource_email?': type('string.email').describe(
            'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/:roomId', sValidator('param', type({ roomId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/rooms/:roomId', sValidator('param', type({ roomId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/rooms/:roomId',
    sValidator('param', type({ roomId: 'string' })),
    sValidator(
      'json',
      type({
        'basic?': type({
          'hide_room_in_contacts?': type('boolean').describe(
            'Hide this Zoom Room from your Contact List. ',
          ),
          'name?': type('string').describe('Name of the Zoom Room.'),
          'required_code_to_ext?': type('boolean').describe(
            'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
          ),
          'room_passcode?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
            .describe(
              '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
            ),
          'support_email?': type('string.email').describe(
            'The email address to be used for reporting Zoom Room issues.',
          ),
          'support_phone?': type('string').describe(
            'The phone number to be used for reporting Zoom Room issues.\n',
          ),
        }),
      }),
    ),
    sValidator(
      'form',
      type({
        'basic?': type({
          'hide_room_in_contacts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Hide this Zoom Room from your Contact List. '),
          'name?': type('string').describe('Name of the Zoom Room.'),
          'required_code_to_ext?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
            ),
          'room_passcode?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
            .describe(
              '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
            ),
          'support_email?': type('string.email').describe(
            'The email address to be used for reporting Zoom Room issues.',
          ),
          'support_phone?': type('string').describe(
            'The phone number to be used for reporting Zoom Room issues.\n',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/:roomId/devices', sValidator('param', type({ roomId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rooms/:roomId/devices/:deviceId/app_version',
    sValidator('param', type({ roomId: 'string', deviceId: 'string' })),
    sValidator(
      'json',
      type({
        'action?': type("'upgrade' | 'downgrade' | 'cancel'").describe(
          'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'action?': type("'upgrade' | 'downgrade' | 'cancel'").describe(
          'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rooms/:roomId/location',
    sValidator('param', type({ roomId: 'string' })),
    sValidator(
      'json',
      type({
        'location_id?': type('string').describe(
          'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'location_id?': type('string').describe(
          'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:roomId/settings',
    sValidator('param', type({ roomId: 'string' })),
    sValidator('query', type({ setting_type: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/:roomId/settings',
    sValidator('param', type({ roomId: 'string' })),
    sValidator('query', type({ 'setting_type?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          'meeting_security?': type({
            'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            ),
            'end_to_end_encrypted_meetings?': type('boolean').describe(
              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
            ),
          }),
          'zoom_rooms?': type({
            'allow_multiple_content_sharing?': type('boolean').describe(
              'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
            ),
            'audio_device_daily_auto_test?': type('boolean').describe(
              'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
            ),
            'auto_direct_sharing?': type('boolean').describe(
              'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
            ),
            'auto_start_scheduled_meeting?': type('boolean').describe(
              'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
            ),
            'auto_stop_scheduled_meeting?': type('boolean').describe(
              'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
            ),
            'count_attendees_number_in_room?': type('boolean').describe(
              'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
            ),
            'display_feedback_survey?': type('boolean').describe(
              'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
            ),
            'display_meeting_list?': type('boolean').describe(
              ' Show the same information on the TV that is shown on the controller.',
            ),
            'display_top_banner?': type('boolean').describe(
              'Allow to display room name, time and sharing key on the top portion of TV.',
            ),
            'encrypt_shared_screen_content?': type('boolean').describe(
              'Encrypt screen and content shared in meetings.',
            ),
            'hide_id_for_private_meeting?': type('boolean').describe(
              'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
            ),
            'hide_share_instruction?': type('boolean').describe('Hide share instructions from TV.'),
            'send_whiteboard_to_internal_contact_only?': type('boolean').describe(
              'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
            ),
            'show_alert_before_meeting?': type('boolean').describe(
              'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
            ),
            'show_call_history_in_room?': type('boolean').describe(
              'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
            ),
            'show_contact_list_on_controller?': type('boolean').describe(
              'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
            ),
            'show_non_video_participants?': type('boolean').describe(
              'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
            ),
            'start_airplay_manually?': type('boolean').describe(
              'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
            ),
            'start_airplay_mirroring?': type('boolean').describe(
              'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
            ),
            'support_join_3rd_party_meeting?': type('boolean').describe(
              'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
            ),
            'transform_meeting_to_private?': type('boolean').describe(
              'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
            ),
            'upcoming_meeting_alert?': type('boolean').describe(
              'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
            ),
            'weekly_system_restart?': type('boolean').describe(
              '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
            ),
          }),
        }),
      ).or(
        type({
          'client_alert?': type({
            'detect_bluetooth_microphone_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a bluetooth microphone.',
            ),
            'detect_bluetooth_speaker_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a bluetooth speaker.',
            ),
            'detect_camera_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a camera.',
            ),
            'detect_microphone_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with microphone.',
            ),
            'detect_speaker_error_alert?': type('boolean').describe(
              'Display an alert message when an issue is detected with a speaker.',
            ),
          }).describe(
            'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
          ),
          'digital_signage?': type({
            'banner?': type({
              'banner_room_name?': 'boolean',
              'banner_sharing_key?': 'boolean',
              'banner_time?': 'boolean',
            }),
            'display_period?': type({
              'start_displaying_content?': type('number.integer').describe(
                'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
              ),
              'stop_displaying_content?': type('number.integer').describe(
                'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
              ),
            }).describe(
              'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
            ),
            'enable_digital_signage?': type('boolean').describe(
              '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
            ),
            'layout?': type('string').describe(
              'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
            ),
            'mute?': type('boolean').describe(
              'Sound of all contents will be muted if the value of this field is set to `true`.',
            ),
            'play_list?': type(
              type(
                type({
                  'action?': type("'add' | 'update' | 'delete'").describe(
                    'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                  ),
                  'contents?': type(
                    type(
                      type({
                        'action?': type('string').describe(
                          "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                        ),
                        'content_id?': type('string').describe('Content Id.'),
                        'duration?': type('number.integer').describe(
                          'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                        ),
                        'id?': type('string').describe(
                          'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                        ),
                        'name?': type('string').describe('Name of the content.'),
                        'order?': type('number.integer').describe(
                          'Order of the content in the display.',
                        ),
                      }).describe('Content list.'),
                    ).array(),
                  ).and(type('unknown[] <= 3')),
                  'end_time?': type('string').describe(
                    'Specify the display end time for the content list in GMT.',
                  ),
                  'id?': type('string').describe(
                    'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                  ),
                  'name?': type('string').describe('Name of the content list.'),
                  'start_time?': type('string').describe(
                    'Specify the display start time for the content list in GMT.',
                  ),
                }),
              ).array(),
            )
              .and(type('unknown[] <= 2'))
              .describe('Content list.'),
          }),
          'notification?': type({
            'audio_meet_usability_threshold?': type('boolean').describe(
              'Send an alert when the audio echo test result meets usability threshold.',
            ),
            'audio_not_meet_usability_threshold?': type('boolean').describe(
              'Send an alert when the audio echo test result does not meet usability threshold.',
            ),
            'battery_is_charging?': type('boolean').describe(
              'Send an alert when the battery starts charging.',
            ),
            'battery_low_and_not_charging?': type('boolean').describe(
              'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
            ),
            'battery_percentage?': type('string').describe(
              'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
            ),
            'controller_scheduling_disconnected?': type('boolean').describe(
              'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
            ),
            'controller_scheduling_reconnected?': type('boolean').describe(
              'Send an alert when the Controller or Scheduling Display can be detected again.',
            ),
            'cpu_usage_high_detected?': type('boolean').describe(
              'Send an alert when CPU usage is above 90%.',
            ),
            'mic_speaker_camera_disconnected?': type('boolean').describe(
              'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
            ),
            'mic_speaker_camera_reconnected?': type('boolean').describe(
              'Send an alert when the mic, speaker or camera is reconnected.',
            ),
            'network_unstable_detected?': type('boolean').describe(
              'Send an alert when low bandwidth network is detected',
            ),
            'sip_registration_failed?': type('boolean').describe(
              'Send an alert when SIP registration stops working. ',
            ),
            'sip_registration_re_enabled?': type('boolean').describe(
              'Send an alert after the SIP registration is re-enabled.',
            ),
            'zoom_room_come_back_online?': type('boolean').describe(
              'Send an alert when the Zoom Room is online after previously being offline.',
            ),
            'zoom_room_display_disconnected?': type('boolean').describe(
              'Send an alert when the TV display is disconnected',
            ),
            'zoom_room_offline?': type('boolean').describe(
              'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
            ),
          }).describe(
            '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'meeting_security?': type({
              'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              ),
              'end_to_end_encrypted_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                ),
            }),
            'zoom_rooms?': type({
              'allow_multiple_content_sharing?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                ),
              'audio_device_daily_auto_test?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                ),
              'auto_direct_sharing?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                ),
              'auto_start_scheduled_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                ),
              'auto_stop_scheduled_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                ),
              'count_attendees_number_in_room?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                ),
              'display_feedback_survey?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                ),
              'display_meeting_list?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(' Show the same information on the TV that is shown on the controller.'),
              'display_top_banner?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow to display room name, time and sharing key on the top portion of TV.',
                ),
              'encrypt_shared_screen_content?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Encrypt screen and content shared in meetings.'),
              'hide_id_for_private_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                ),
              'hide_share_instruction?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Hide share instructions from TV.'),
              'send_whiteboard_to_internal_contact_only?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                ),
              'show_alert_before_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                ),
              'show_call_history_in_room?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                ),
              'show_contact_list_on_controller?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                ),
              'show_non_video_participants?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                ),
              'start_airplay_manually?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                ),
              'start_airplay_mirroring?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                ),
              'support_join_3rd_party_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                ),
              'transform_meeting_to_private?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                ),
              'upcoming_meeting_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                ),
              'weekly_system_restart?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                ),
            }),
          }),
          type({
            'client_alert?': type({
              'detect_bluetooth_microphone_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Display an alert message when an issue is detected with a bluetooth microphone.',
                ),
              'detect_bluetooth_speaker_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Display an alert message when an issue is detected with a bluetooth speaker.',
                ),
              'detect_camera_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display an alert message when an issue is detected with a camera.'),
              'detect_microphone_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display an alert message when an issue is detected with microphone.'),
              'detect_speaker_error_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display an alert message when an issue is detected with a speaker.'),
            }).describe(
              'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
            ),
            'digital_signage?': type({
              'banner?': type({
                'banner_room_name?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'banner_sharing_key?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                'banner_time?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              }),
              'display_period?': type({
                'start_displaying_content?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                  ),
                'stop_displaying_content?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                  ),
              }).describe(
                'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
              ),
              'enable_digital_signage?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                ),
              'layout?': type('string').describe(
                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
              ),
              'mute?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Sound of all contents will be muted if the value of this field is set to `true`.',
                ),
              'play_list?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(
                      type({
                        'action?': type("'add' | 'update' | 'delete'").describe(
                          'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                        ),
                        'contents?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type(
                              type({
                                'action?': type('string').describe(
                                  "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                ),
                                'content_id?': type('string').describe('Content Id.'),
                                'duration?': type('string')
                                  .pipe((data, ctx) => {
                                    const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                    return Number.isSafeInteger(value)
                                      ? value
                                      : ctx.error('an integer')
                                  })
                                  .describe(
                                    'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                  ),
                                'id?': type('string').describe(
                                  'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                ),
                                'name?': type('string').describe('Name of the content.'),
                                'order?': type('string')
                                  .pipe((data, ctx) => {
                                    const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                    return Number.isSafeInteger(value)
                                      ? value
                                      : ctx.error('an integer')
                                  })
                                  .describe('Order of the content in the display.'),
                              }).describe('Content list.'),
                            ).array(),
                          ).and(type('unknown[] <= 3')),
                        ),
                        'end_time?': type('string').describe(
                          'Specify the display end time for the content list in GMT.',
                        ),
                        'id?': type('string').describe(
                          'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                        ),
                        'name?': type('string').describe('Name of the content list.'),
                        'start_time?': type('string').describe(
                          'Specify the display start time for the content list in GMT.',
                        ),
                      }),
                    ).array(),
                  ).and(type('unknown[] <= 2')),
                )
                .describe('Content list.'),
            }),
            'notification?': type({
              'audio_meet_usability_threshold?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the audio echo test result meets usability threshold.',
                ),
              'audio_not_meet_usability_threshold?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the audio echo test result does not meet usability threshold.',
                ),
              'battery_is_charging?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the battery starts charging.'),
              'battery_low_and_not_charging?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                ),
              'battery_percentage?': type('string').describe(
                'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
              ),
              'controller_scheduling_disconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                ),
              'controller_scheduling_reconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the Controller or Scheduling Display can be detected again.',
                ),
              'cpu_usage_high_detected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when CPU usage is above 90%.'),
              'mic_speaker_camera_disconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                ),
              'mic_speaker_camera_reconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the mic, speaker or camera is reconnected.'),
              'network_unstable_detected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when low bandwidth network is detected'),
              'sip_registration_failed?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when SIP registration stops working. '),
              'sip_registration_re_enabled?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert after the SIP registration is re-enabled.'),
              'zoom_room_come_back_online?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the Zoom Room is online after previously being offline.',
                ),
              'zoom_room_display_disconnected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Send an alert when the TV display is disconnected'),
              'zoom_room_offline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                ),
            }).describe(
              '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
            ),
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
