import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    sValidator(
      'query',
      z.object({
        status: z.enum(['Offline', 'Available', 'InMeeting', 'UnderConstruction']).exactOptional(),
        type: z.enum(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly']).exactOptional(),
        unassigned_rooms: z.stringbool().default(false).exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
        location_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms',
    sValidator(
      'json',
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the Zoom Room.' }),
        type: z
          .enum(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly'])
          .meta({ description: 'Type of the Zoom Room. ' }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the Zoom Room.' }),
        type: z
          .enum(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly'])
          .meta({ description: 'Type of the Zoom Room. ' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/account_profile', (c) => { throw new Error('Not implemented') })
  .patch(
    '/rooms/account_profile',
    sValidator(
      'json',
      z.object({
        basic: z
          .object({
            required_code_to_ext: z
              .boolean()
              .meta({
                description:
                  'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
              })
              .exactOptional(),
            room_passcode: z
              .string()
              .min(1)
              .max(16)
              .meta({
                description:
                  '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
              })
              .exactOptional(),
            support_email: z
              .email()
              .meta({ description: 'The email address used for reporting Zoom Room issues.' })
              .exactOptional(),
            support_phone: z
              .string()
              .meta({ description: 'The phone number used for reporting Zoom room issues.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        basic: z
          .object({
            required_code_to_ext: z
              .stringbool()
              .meta({
                description:
                  'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
              })
              .exactOptional(),
            room_passcode: z
              .string()
              .min(1)
              .max(16)
              .meta({
                description:
                  '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
              })
              .exactOptional(),
            support_email: z
              .email()
              .meta({ description: 'The email address used for reporting Zoom Room issues.' })
              .exactOptional(),
            support_phone: z
              .string()
              .meta({ description: 'The phone number used for reporting Zoom room issues.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/account_settings',
    sValidator(
      'query',
      z.object({ setting_type: z.enum(['meeting', 'alert']).default('meeting') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/account_settings',
    sValidator('query', z.object({ setting_type: z.string().default('meeting') })),
    sValidator(
      'json',
      z.xor([
        z.object({
          zoom_rooms: z
            .object({
              allow_multiple_content_sharing: z
                .boolean()
                .meta({
                  description:
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                })
                .exactOptional(),
              audio_device_daily_auto_test: z
                .boolean()
                .meta({
                  description:
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                })
                .exactOptional(),
              auto_direct_sharing: z
                .boolean()
                .meta({
                  description:
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                })
                .exactOptional(),
              auto_start_scheduled_meeting: z
                .boolean()
                .meta({
                  description:
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                })
                .exactOptional(),
              auto_stop_scheduled_meeting: z
                .boolean()
                .meta({
                  description:
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                })
                .exactOptional(),
              count_attendees_number_in_room: z
                .boolean()
                .meta({
                  description:
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                })
                .exactOptional(),
              display_feedback_survey: z
                .boolean()
                .meta({
                  description:
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                })
                .exactOptional(),
              display_meeting_list: z
                .boolean()
                .meta({
                  description:
                    ' Show the same information on the TV that is shown on the controller.',
                })
                .exactOptional(),
              display_top_banner: z
                .boolean()
                .meta({
                  description:
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                })
                .exactOptional(),
              email_address_prompt_before_recording: z
                .boolean()
                .meta({
                  description:
                    'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
                })
                .exactOptional(),
              encrypt_shared_screen_content: z
                .boolean()
                .meta({ description: 'Encrypt screen and content shared in meetings.' })
                .exactOptional(),
              hide_id_for_private_meeting: z
                .boolean()
                .meta({
                  description:
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                })
                .exactOptional(),
              make_room_alternative_host: z
                .boolean()
                .meta({
                  description:
                    'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
                })
                .exactOptional(),
              secure_connection_channel: z
                .boolean()
                .meta({
                  description:
                    'Enable secure connection between Zoom Rooms computer and controller.',
                })
                .exactOptional(),
              send_whiteboard_to_internal_contact_only: z
                .boolean()
                .meta({
                  description:
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                })
                .exactOptional(),
              show_alert_before_meeting: z
                .boolean()
                .meta({
                  description:
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                })
                .exactOptional(),
              show_call_history_in_room: z
                .boolean()
                .meta({
                  description:
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                })
                .exactOptional(),
              show_contact_list_on_controller: z
                .boolean()
                .meta({
                  description:
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                })
                .exactOptional(),
              show_non_video_participants: z
                .boolean()
                .meta({
                  description:
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                })
                .exactOptional(),
              start_airplay_manually: z
                .boolean()
                .meta({
                  description:
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                })
                .exactOptional(),
              support_join_3rd_party_meeting: z
                .boolean()
                .meta({
                  description:
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                })
                .exactOptional(),
              transform_meeting_to_private: z
                .boolean()
                .meta({
                  description:
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                })
                .exactOptional(),
              upcoming_meeting_alert: z
                .boolean()
                .meta({
                  description:
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                })
                .exactOptional(),
              weekly_system_restart: z
                .boolean()
                .meta({
                  description:
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          client_alert: z
            .object({
              detect_bluetooth_microphone_error_alert: z
                .boolean()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth microphone.',
                })
                .exactOptional(),
              detect_bluetooth_speaker_error_alert: z
                .boolean()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth speaker.',
                })
                .exactOptional(),
              detect_camera_error_alert: z
                .boolean()
                .meta({
                  description: 'Display an alert message when an issue is detected with a camera.',
                })
                .exactOptional(),
              detect_microphone_error_alert: z
                .boolean()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with microphone.',
                })
                .exactOptional(),
              detect_speaker_error_alert: z
                .boolean()
                .meta({
                  description: 'Display an alert message when an issue is detected with a speaker.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
            })
            .exactOptional(),
          digital_signage: z
            .object({
              banner: z
                .object({
                  banner_room_name: z.boolean().exactOptional(),
                  banner_sharing_key: z.boolean().exactOptional(),
                  banner_time: z.boolean().exactOptional(),
                })
                .exactOptional(),
              display_period: z
                .object({
                  start_displaying_content: z
                    .int()
                    .meta({
                      description:
                        'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                    })
                    .exactOptional(),
                  stop_displaying_content: z
                    .int()
                    .meta({
                      description:
                        'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                })
                .exactOptional(),
              enable_digital_signage: z
                .boolean()
                .meta({
                  description:
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                })
                .exactOptional(),
              layout: z
                .string()
                .meta({
                  description:
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                })
                .exactOptional(),
              mute: z
                .boolean()
                .meta({
                  description:
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                })
                .exactOptional(),
              play_list: z
                .array(
                  z.object({
                    action: z
                      .enum(['add', 'update', 'delete'])
                      .meta({
                        description:
                          'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                      })
                      .exactOptional(),
                    contents: z
                      .array(
                        z
                          .object({
                            action: z
                              .string()
                              .meta({
                                description:
                                  "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                              })
                              .exactOptional(),
                            content_id: z
                              .string()
                              .meta({ description: 'Content Id.' })
                              .exactOptional(),
                            duration: z
                              .int()
                              .meta({
                                description:
                                  'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                              })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({
                                description:
                                  'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Name of the content.' })
                              .exactOptional(),
                            order: z
                              .int()
                              .meta({ description: 'Order of the content in the display.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Content list.' }),
                      )
                      .max(3)
                      .exactOptional(),
                    end_time: z
                      .string()
                      .meta({
                        description: 'Specify the display end time for the content list in GMT.',
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the content list.' })
                      .exactOptional(),
                    start_time: z
                      .string()
                      .meta({
                        description: 'Specify the display start time for the content list in GMT.',
                      })
                      .exactOptional(),
                  }),
                )
                .max(2)
                .meta({ description: 'Content list.' })
                .exactOptional(),
            })
            .exactOptional(),
          notification: z
            .object({
              audio_meet_usability_threshold: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the audio echo test result meets usability threshold.',
                })
                .exactOptional(),
              audio_not_meet_usability_threshold: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the audio echo test result does not meet usability threshold.',
                })
                .exactOptional(),
              battery_is_charging: z
                .boolean()
                .meta({ description: 'Send an alert when the battery starts charging.' })
                .exactOptional(),
              battery_low_and_not_charging: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                })
                .exactOptional(),
              battery_percentage: z
                .string()
                .meta({
                  description:
                    'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                })
                .exactOptional(),
              controller_scheduling_disconnected: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                })
                .exactOptional(),
              controller_scheduling_reconnected: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the Controller or Scheduling Display can be detected again.',
                })
                .exactOptional(),
              cpu_usage_high_detected: z
                .boolean()
                .meta({ description: 'Send an alert when CPU usage is above 90%.' })
                .exactOptional(),
              mic_speaker_camera_disconnected: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                })
                .exactOptional(),
              mic_speaker_camera_reconnected: z
                .boolean()
                .meta({
                  description: 'Send an alert when the mic, speaker or camera is reconnected.',
                })
                .exactOptional(),
              network_stable_detected: z
                .boolean()
                .meta({ description: 'Send an alert when the network is stable.' })
                .exactOptional(),
              network_unstable_detected: z
                .boolean()
                .meta({ description: 'Send an alert when low bandwidth network is detected' })
                .exactOptional(),
              sip_registration_failed: z
                .boolean()
                .meta({ description: 'Send an alert when SIP registration stops working. ' })
                .exactOptional(),
              sip_registration_re_enabled: z
                .boolean()
                .meta({ description: 'Send an alert after the SIP registration is re-enabled.' })
                .exactOptional(),
              zoom_room_come_back_online: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the Zoom Room is online after previously being offline.',
                })
                .exactOptional(),
              zoom_room_display_disconnected: z
                .boolean()
                .meta({ description: 'Send an alert when the TV display is disconnected' })
                .exactOptional(),
              zoom_room_offline: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
            })
            .exactOptional(),
        }),
      ]),
    ),
    sValidator(
      'form',
      z.union([
        z.object({
          zoom_rooms: z
            .object({
              allow_multiple_content_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                })
                .exactOptional(),
              audio_device_daily_auto_test: z
                .stringbool()
                .meta({
                  description:
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                })
                .exactOptional(),
              auto_direct_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                })
                .exactOptional(),
              auto_start_scheduled_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                })
                .exactOptional(),
              auto_stop_scheduled_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                })
                .exactOptional(),
              count_attendees_number_in_room: z
                .stringbool()
                .meta({
                  description:
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                })
                .exactOptional(),
              display_feedback_survey: z
                .stringbool()
                .meta({
                  description:
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                })
                .exactOptional(),
              display_meeting_list: z
                .stringbool()
                .meta({
                  description:
                    ' Show the same information on the TV that is shown on the controller.',
                })
                .exactOptional(),
              display_top_banner: z
                .stringbool()
                .meta({
                  description:
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                })
                .exactOptional(),
              email_address_prompt_before_recording: z
                .stringbool()
                .meta({
                  description:
                    'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
                })
                .exactOptional(),
              encrypt_shared_screen_content: z
                .stringbool()
                .meta({ description: 'Encrypt screen and content shared in meetings.' })
                .exactOptional(),
              hide_id_for_private_meeting: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                })
                .exactOptional(),
              make_room_alternative_host: z
                .stringbool()
                .meta({
                  description:
                    'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
                })
                .exactOptional(),
              secure_connection_channel: z
                .stringbool()
                .meta({
                  description:
                    'Enable secure connection between Zoom Rooms computer and controller.',
                })
                .exactOptional(),
              send_whiteboard_to_internal_contact_only: z
                .stringbool()
                .meta({
                  description:
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                })
                .exactOptional(),
              show_alert_before_meeting: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                })
                .exactOptional(),
              show_call_history_in_room: z
                .stringbool()
                .meta({
                  description:
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                })
                .exactOptional(),
              show_contact_list_on_controller: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                })
                .exactOptional(),
              show_non_video_participants: z
                .stringbool()
                .meta({
                  description:
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                })
                .exactOptional(),
              start_airplay_manually: z
                .stringbool()
                .meta({
                  description:
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                })
                .exactOptional(),
              support_join_3rd_party_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                })
                .exactOptional(),
              transform_meeting_to_private: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                })
                .exactOptional(),
              upcoming_meeting_alert: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                })
                .exactOptional(),
              weekly_system_restart: z
                .stringbool()
                .meta({
                  description:
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          client_alert: z
            .object({
              detect_bluetooth_microphone_error_alert: z
                .stringbool()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth microphone.',
                })
                .exactOptional(),
              detect_bluetooth_speaker_error_alert: z
                .stringbool()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth speaker.',
                })
                .exactOptional(),
              detect_camera_error_alert: z
                .stringbool()
                .meta({
                  description: 'Display an alert message when an issue is detected with a camera.',
                })
                .exactOptional(),
              detect_microphone_error_alert: z
                .stringbool()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with microphone.',
                })
                .exactOptional(),
              detect_speaker_error_alert: z
                .stringbool()
                .meta({
                  description: 'Display an alert message when an issue is detected with a speaker.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
            })
            .exactOptional(),
          digital_signage: z
            .object({
              banner: z
                .object({
                  banner_room_name: z.stringbool().exactOptional(),
                  banner_sharing_key: z.stringbool().exactOptional(),
                  banner_time: z.stringbool().exactOptional(),
                })
                .exactOptional(),
              display_period: z
                .object({
                  start_displaying_content: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                    })
                    .exactOptional(),
                  stop_displaying_content: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                })
                .exactOptional(),
              enable_digital_signage: z
                .stringbool()
                .meta({
                  description:
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                })
                .exactOptional(),
              layout: z
                .string()
                .meta({
                  description:
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                })
                .exactOptional(),
              mute: z
                .stringbool()
                .meta({
                  description:
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                })
                .exactOptional(),
              play_list: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.object({
                        action: z
                          .enum(['add', 'update', 'delete'])
                          .meta({
                            description:
                              'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                          })
                          .exactOptional(),
                        contents: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z
                              .array(
                                z
                                  .object({
                                    action: z
                                      .string()
                                      .meta({
                                        description:
                                          "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      })
                                      .exactOptional(),
                                    content_id: z
                                      .string()
                                      .meta({ description: 'Content Id.' })
                                      .exactOptional(),
                                    duration: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      )
                                      .meta({
                                        description:
                                          'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                      })
                                      .exactOptional(),
                                    id: z
                                      .string()
                                      .meta({
                                        description:
                                          'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .meta({ description: 'Name of the content.' })
                                      .exactOptional(),
                                    order: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      )
                                      .meta({ description: 'Order of the content in the display.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Content list.' }),
                              )
                              .max(3),
                          )
                          .exactOptional(),
                        end_time: z
                          .string()
                          .meta({
                            description:
                              'Specify the display end time for the content list in GMT.',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the content list.' })
                          .exactOptional(),
                        start_time: z
                          .string()
                          .meta({
                            description:
                              'Specify the display start time for the content list in GMT.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .max(2),
                )
                .meta({ description: 'Content list.' })
                .exactOptional(),
            })
            .exactOptional(),
          notification: z
            .object({
              audio_meet_usability_threshold: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the audio echo test result meets usability threshold.',
                })
                .exactOptional(),
              audio_not_meet_usability_threshold: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the audio echo test result does not meet usability threshold.',
                })
                .exactOptional(),
              battery_is_charging: z
                .stringbool()
                .meta({ description: 'Send an alert when the battery starts charging.' })
                .exactOptional(),
              battery_low_and_not_charging: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                })
                .exactOptional(),
              battery_percentage: z
                .string()
                .meta({
                  description:
                    'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                })
                .exactOptional(),
              controller_scheduling_disconnected: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                })
                .exactOptional(),
              controller_scheduling_reconnected: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the Controller or Scheduling Display can be detected again.',
                })
                .exactOptional(),
              cpu_usage_high_detected: z
                .stringbool()
                .meta({ description: 'Send an alert when CPU usage is above 90%.' })
                .exactOptional(),
              mic_speaker_camera_disconnected: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                })
                .exactOptional(),
              mic_speaker_camera_reconnected: z
                .stringbool()
                .meta({
                  description: 'Send an alert when the mic, speaker or camera is reconnected.',
                })
                .exactOptional(),
              network_stable_detected: z
                .stringbool()
                .meta({ description: 'Send an alert when the network is stable.' })
                .exactOptional(),
              network_unstable_detected: z
                .stringbool()
                .meta({ description: 'Send an alert when low bandwidth network is detected' })
                .exactOptional(),
              sip_registration_failed: z
                .stringbool()
                .meta({ description: 'Send an alert when SIP registration stops working. ' })
                .exactOptional(),
              sip_registration_re_enabled: z
                .stringbool()
                .meta({ description: 'Send an alert after the SIP registration is re-enabled.' })
                .exactOptional(),
              zoom_room_come_back_online: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the Zoom Room is online after previously being offline.',
                })
                .exactOptional(),
              zoom_room_display_disconnected: z
                .stringbool()
                .meta({ description: 'Send an alert when the TV display is disconnected' })
                .exactOptional(),
              zoom_room_offline: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
            })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/digital_signage',
    sValidator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        folder_id: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/events',
    sValidator(
      'json',
      z.xor([
        z
          .object({
            method: z
              .literal('zoomroom.emergency_alert_displayed')
              .meta({
                description:
                  'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
              })
              .exactOptional(),
            params: z
              .object({
                content: z
                  .string()
                  .meta({ description: 'Provide the content to be displayed. ' })
                  .exactOptional(),
                target_ids: z
                  .array(z.string())
                  .min(1)
                  .max(10)
                  .meta({
                    description:
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
                  })
                  .exactOptional(),
                target_type: z
                  .enum(['account', 'location', 'room'])
                  .meta({
                    description:
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Provide this request body to set and display the emergency alert content. ',
          }),
        z
          .object({
            method: z
              .literal('zoomroom.emergency_alert_removed')
              .meta({
                description:
                  'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
              })
              .exactOptional(),
            params: z
              .object({
                event_id: z
                  .string()
                  .meta({ description: 'Unique identifier of the event. ' })
                  .exactOptional(),
                target_ids: z
                  .array(z.string())
                  .min(1)
                  .max(10)
                  .meta({
                    description:
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
                  })
                  .exactOptional(),
                target_type: z
                  .enum(['account', 'location', 'room'])
                  .meta({
                    description:
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
          }),
      ]),
    ),
    sValidator(
      'form',
      z.union([
        z
          .object({
            method: z
              .literal('zoomroom.emergency_alert_displayed')
              .meta({
                description:
                  'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
              })
              .exactOptional(),
            params: z
              .object({
                content: z
                  .string()
                  .meta({ description: 'Provide the content to be displayed. ' })
                  .exactOptional(),
                target_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()).min(1).max(10),
                  )
                  .meta({
                    description:
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
                  })
                  .exactOptional(),
                target_type: z
                  .enum(['account', 'location', 'room'])
                  .meta({
                    description:
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Provide this request body to set and display the emergency alert content. ',
          }),
        z
          .object({
            method: z
              .literal('zoomroom.emergency_alert_removed')
              .meta({
                description:
                  'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
              })
              .exactOptional(),
            params: z
              .object({
                event_id: z
                  .string()
                  .meta({ description: 'Unique identifier of the event. ' })
                  .exactOptional(),
                target_ids: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()).min(1).max(10),
                  )
                  .meta({
                    description:
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
                  })
                  .exactOptional(),
                target_type: z
                  .enum(['account', 'location', 'room'])
                  .meta({
                    description:
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
          }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations',
    sValidator(
      'query',
      z.object({
        parent_location_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/locations',
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
          })
          .exactOptional(),
        parent_location_id: z
          .string()
          .meta({
            description:
              'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        name: z
          .string()
          .meta({
            description:
              "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
          })
          .exactOptional(),
        parent_location_id: z
          .string()
          .meta({
            description:
              'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/locations/structure', (c) => { throw new Error('Not implemented') })
  .patch(
    '/rooms/locations/structure',
    sValidator(
      'json',
      z.object({
        structures: z
          .array(z.string())
          .meta({
            description:
              'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        structures: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations/:locationId',
    sValidator('param', z.object({ locationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/locations/:locationId',
    sValidator('param', z.object({ locationId: z.string() })),
    sValidator(
      'json',
      z.object({
        basic: z
          .object({
            address: z
              .string()
              .meta({ description: 'Address. Can only be updated for Campus and Building.' })
              .exactOptional(),
            'description ': z
              .string()
              .meta({ description: 'Description about the location.' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the location type.' }).exactOptional(),
            required_code_to_ext: z
              .boolean()
              .meta({
                description:
                  'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
              })
              .exactOptional(),
            room_passcode: z
              .string()
              .min(1)
              .max(16)
              .meta({
                description:
                  '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
              })
              .exactOptional(),
            support_email: z
              .email()
              .meta({
                description: 'The email address to be used for reporting Zoom Room issues.\n',
              })
              .exactOptional(),
            support_phone: z
              .string()
              .meta({
                description: 'The phone number to be used for reporting Zoom Room issues.\n',
              })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ description: 'Timezone (can only be updated for location type - city).' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        basic: z
          .object({
            address: z
              .string()
              .meta({ description: 'Address. Can only be updated for Campus and Building.' })
              .exactOptional(),
            'description ': z
              .string()
              .meta({ description: 'Description about the location.' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the location type.' }).exactOptional(),
            required_code_to_ext: z
              .stringbool()
              .meta({
                description:
                  'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
              })
              .exactOptional(),
            room_passcode: z
              .string()
              .min(1)
              .max(16)
              .meta({
                description:
                  '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
              })
              .exactOptional(),
            support_email: z
              .email()
              .meta({
                description: 'The email address to be used for reporting Zoom Room issues.\n',
              })
              .exactOptional(),
            support_phone: z
              .string()
              .meta({
                description: 'The phone number to be used for reporting Zoom Room issues.\n',
              })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ description: 'Timezone (can only be updated for location type - city).' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rooms/locations/:locationId/location',
    sValidator('param', z.object({ locationId: z.string() })),
    sValidator(
      'json',
      z.object({
        parent_location_id: z
          .string()
          .meta({
            description:
              'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        parent_location_id: z
          .string()
          .meta({
            description:
              'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations/:locationId/settings',
    sValidator('param', z.object({ locationId: z.string() })),
    sValidator('query', z.object({ setting_type: z.string().default('meeting') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/locations/:locationId/settings',
    sValidator('param', z.object({ locationId: z.string() })),
    sValidator('query', z.object({ setting_type: z.string().default('meeting') })),
    sValidator(
      'json',
      z.xor([
        z.object({
          meeting_security: z
            .object({
              encryption_type: z
                .enum(['enhanced_encryption', 'e2ee'])
                .meta({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                })
                .exactOptional(),
              end_to_end_encrypted_meetings: z
                .boolean()
                .meta({
                  description:
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          zoom_rooms: z
            .object({
              allow_multiple_content_sharing: z
                .boolean()
                .meta({
                  description:
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                })
                .exactOptional(),
              audio_device_daily_auto_test: z
                .boolean()
                .meta({
                  description:
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                })
                .exactOptional(),
              auto_accept_incoming_call_and_fecc: z
                .boolean()
                .meta({
                  description:
                    'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
                })
                .exactOptional(),
              auto_direct_sharing: z
                .boolean()
                .meta({
                  description:
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                })
                .exactOptional(),
              auto_start_scheduled_meeting: z
                .boolean()
                .meta({
                  description:
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                })
                .exactOptional(),
              auto_stop_scheduled_meeting: z
                .boolean()
                .meta({
                  description:
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                })
                .exactOptional(),
              count_attendees_number_in_room: z
                .boolean()
                .meta({
                  description:
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                })
                .exactOptional(),
              display_feedback_survey: z
                .boolean()
                .meta({
                  description:
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                })
                .exactOptional(),
              display_meeting_list: z
                .boolean()
                .meta({
                  description:
                    ' Show the same information on the TV that is shown on the controller.',
                })
                .exactOptional(),
              display_top_banner: z
                .boolean()
                .meta({
                  description:
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                })
                .exactOptional(),
              encrypt_shared_screen_content: z
                .boolean()
                .meta({ description: 'Encrypt screen and content shared in meetings.' })
                .exactOptional(),
              hide_id_for_private_meeting: z
                .boolean()
                .meta({
                  description:
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                })
                .exactOptional(),
              hide_self_view: z
                .boolean()
                .meta({
                  description:
                    'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
                })
                .exactOptional(),
              lock_speaker_volume_control: z
                .boolean()
                .meta({
                  description:
                    'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
                })
                .exactOptional(),
              send_whiteboard_to_internal_contact_only: z
                .boolean()
                .meta({
                  description:
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                })
                .exactOptional(),
              show_alert_before_meeting: z
                .boolean()
                .meta({
                  description:
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                })
                .exactOptional(),
              show_call_history_in_room: z
                .boolean()
                .meta({
                  description:
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                })
                .exactOptional(),
              show_contact_list_on_controller: z
                .boolean()
                .meta({
                  description:
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                })
                .exactOptional(),
              show_non_video_participants: z
                .boolean()
                .meta({
                  description:
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                })
                .exactOptional(),
              start_airplay_manually: z
                .boolean()
                .meta({
                  description:
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                })
                .exactOptional(),
              start_airplay_mirroring: z
                .boolean()
                .meta({
                  description:
                    'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                })
                .exactOptional(),
              start_hdmi_content_share_manualy: z
                .boolean()
                .meta({
                  description:
                    'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
                })
                .exactOptional(),
              support_join_3rd_party_meeting: z
                .boolean()
                .meta({
                  description:
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                })
                .exactOptional(),
              transform_meeting_to_private: z
                .boolean()
                .meta({
                  description:
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                })
                .exactOptional(),
              upcoming_meeting_alert: z
                .boolean()
                .meta({
                  description:
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                })
                .exactOptional(),
              voice_commands: z
                .boolean()
                .meta({
                  description:
                    'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
                })
                .exactOptional(),
              weekly_system_restart: z
                .boolean()
                .meta({
                  description:
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          client_alert: z
            .object({
              detect_bluetooth_microphone_error_alert: z
                .boolean()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth microphone.',
                })
                .exactOptional(),
              detect_bluetooth_speaker_error_alert: z
                .boolean()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth speaker.',
                })
                .exactOptional(),
              detect_camera_error_alert: z
                .boolean()
                .meta({
                  description: 'Display an alert message when an issue is detected with a camera.',
                })
                .exactOptional(),
              detect_microphone_error_alert: z
                .boolean()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with microphone.',
                })
                .exactOptional(),
              detect_speaker_error_alert: z
                .boolean()
                .meta({
                  description: 'Display an alert message when an issue is detected with a speaker.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
            })
            .exactOptional(),
          digital_signage: z
            .object({
              banner: z
                .object({
                  banner_room_name: z.boolean().exactOptional(),
                  banner_sharing_key: z.boolean().exactOptional(),
                  banner_time: z.boolean().exactOptional(),
                })
                .exactOptional(),
              display_period: z
                .object({
                  start_displaying_content: z
                    .int()
                    .meta({
                      description:
                        'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                    })
                    .exactOptional(),
                  stop_displaying_content: z
                    .int()
                    .meta({
                      description:
                        'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                })
                .exactOptional(),
              enable_digital_signage: z
                .boolean()
                .meta({
                  description:
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                })
                .exactOptional(),
              layout: z
                .string()
                .meta({
                  description:
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                })
                .exactOptional(),
              mute: z
                .boolean()
                .meta({
                  description:
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                })
                .exactOptional(),
              play_list: z
                .array(
                  z.object({
                    action: z
                      .enum(['add', 'update', 'delete'])
                      .meta({
                        description:
                          'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                      })
                      .exactOptional(),
                    contents: z
                      .array(
                        z
                          .object({
                            action: z
                              .string()
                              .meta({
                                description:
                                  "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                              })
                              .exactOptional(),
                            content_id: z
                              .string()
                              .meta({ description: 'Content Id.' })
                              .exactOptional(),
                            duration: z
                              .int()
                              .meta({
                                description:
                                  'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                              })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({
                                description:
                                  'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Name of the content.' })
                              .exactOptional(),
                            order: z
                              .int()
                              .meta({ description: 'Order of the content in the display.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Content list.' }),
                      )
                      .max(3)
                      .exactOptional(),
                    end_time: z
                      .string()
                      .meta({
                        description: 'Specify the display end time for the content list in GMT.',
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the content list.' })
                      .exactOptional(),
                    start_time: z
                      .string()
                      .meta({
                        description: 'Specify the display start time for the content list in GMT.',
                      })
                      .exactOptional(),
                  }),
                )
                .max(2)
                .meta({ description: 'Content list.' })
                .exactOptional(),
            })
            .exactOptional(),
          notification: z
            .object({
              audio_meet_usability_threshold: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the audio echo test result meets usability threshold.',
                })
                .exactOptional(),
              audio_not_meet_usability_threshold: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the audio echo test result does not meet usability threshold.',
                })
                .exactOptional(),
              battery_is_charging: z
                .boolean()
                .meta({ description: 'Send an alert when the battery starts charging.' })
                .exactOptional(),
              battery_low_and_not_charging: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                })
                .exactOptional(),
              battery_percentage: z
                .string()
                .meta({
                  description:
                    'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                })
                .exactOptional(),
              controller_scheduling_disconnected: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                })
                .exactOptional(),
              controller_scheduling_reconnected: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the Controller or Scheduling Display can be detected again.',
                })
                .exactOptional(),
              cpu_usage_high_detected: z
                .boolean()
                .meta({ description: 'Send an alert when CPU usage is above 90%.' })
                .exactOptional(),
              mic_speaker_camera_disconnected: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                })
                .exactOptional(),
              mic_speaker_camera_reconnected: z
                .boolean()
                .meta({
                  description: 'Send an alert when the mic, speaker or camera is reconnected.',
                })
                .exactOptional(),
              network_unstable_detected: z
                .boolean()
                .meta({ description: 'Send an alert when low bandwidth network is detected' })
                .exactOptional(),
              sip_registration_failed: z
                .boolean()
                .meta({ description: 'Send an alert when SIP registration stops working. ' })
                .exactOptional(),
              sip_registration_re_enabled: z
                .boolean()
                .meta({ description: 'Send an alert after the SIP registration is re-enabled.' })
                .exactOptional(),
              zoom_room_come_back_online: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the Zoom Room is online after previously being offline.',
                })
                .exactOptional(),
              zoom_room_display_disconnected: z
                .boolean()
                .meta({ description: 'Send an alert when the TV display is disconnected' })
                .exactOptional(),
              zoom_room_offline: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
            })
            .exactOptional(),
        }),
      ]),
    ),
    sValidator(
      'form',
      z.union([
        z.object({
          meeting_security: z
            .object({
              encryption_type: z
                .enum(['enhanced_encryption', 'e2ee'])
                .meta({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                })
                .exactOptional(),
              end_to_end_encrypted_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          zoom_rooms: z
            .object({
              allow_multiple_content_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                })
                .exactOptional(),
              audio_device_daily_auto_test: z
                .stringbool()
                .meta({
                  description:
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                })
                .exactOptional(),
              auto_accept_incoming_call_and_fecc: z
                .stringbool()
                .meta({
                  description:
                    'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
                })
                .exactOptional(),
              auto_direct_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                })
                .exactOptional(),
              auto_start_scheduled_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                })
                .exactOptional(),
              auto_stop_scheduled_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                })
                .exactOptional(),
              count_attendees_number_in_room: z
                .stringbool()
                .meta({
                  description:
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                })
                .exactOptional(),
              display_feedback_survey: z
                .stringbool()
                .meta({
                  description:
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                })
                .exactOptional(),
              display_meeting_list: z
                .stringbool()
                .meta({
                  description:
                    ' Show the same information on the TV that is shown on the controller.',
                })
                .exactOptional(),
              display_top_banner: z
                .stringbool()
                .meta({
                  description:
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                })
                .exactOptional(),
              encrypt_shared_screen_content: z
                .stringbool()
                .meta({ description: 'Encrypt screen and content shared in meetings.' })
                .exactOptional(),
              hide_id_for_private_meeting: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                })
                .exactOptional(),
              hide_self_view: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
                })
                .exactOptional(),
              lock_speaker_volume_control: z
                .stringbool()
                .meta({
                  description:
                    'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
                })
                .exactOptional(),
              send_whiteboard_to_internal_contact_only: z
                .stringbool()
                .meta({
                  description:
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                })
                .exactOptional(),
              show_alert_before_meeting: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                })
                .exactOptional(),
              show_call_history_in_room: z
                .stringbool()
                .meta({
                  description:
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                })
                .exactOptional(),
              show_contact_list_on_controller: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                })
                .exactOptional(),
              show_non_video_participants: z
                .stringbool()
                .meta({
                  description:
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                })
                .exactOptional(),
              start_airplay_manually: z
                .stringbool()
                .meta({
                  description:
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                })
                .exactOptional(),
              start_airplay_mirroring: z
                .stringbool()
                .meta({
                  description:
                    'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                })
                .exactOptional(),
              start_hdmi_content_share_manualy: z
                .stringbool()
                .meta({
                  description:
                    'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
                })
                .exactOptional(),
              support_join_3rd_party_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                })
                .exactOptional(),
              transform_meeting_to_private: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                })
                .exactOptional(),
              upcoming_meeting_alert: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                })
                .exactOptional(),
              voice_commands: z
                .stringbool()
                .meta({
                  description:
                    'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
                })
                .exactOptional(),
              weekly_system_restart: z
                .stringbool()
                .meta({
                  description:
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          client_alert: z
            .object({
              detect_bluetooth_microphone_error_alert: z
                .stringbool()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth microphone.',
                })
                .exactOptional(),
              detect_bluetooth_speaker_error_alert: z
                .stringbool()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth speaker.',
                })
                .exactOptional(),
              detect_camera_error_alert: z
                .stringbool()
                .meta({
                  description: 'Display an alert message when an issue is detected with a camera.',
                })
                .exactOptional(),
              detect_microphone_error_alert: z
                .stringbool()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with microphone.',
                })
                .exactOptional(),
              detect_speaker_error_alert: z
                .stringbool()
                .meta({
                  description: 'Display an alert message when an issue is detected with a speaker.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
            })
            .exactOptional(),
          digital_signage: z
            .object({
              banner: z
                .object({
                  banner_room_name: z.stringbool().exactOptional(),
                  banner_sharing_key: z.stringbool().exactOptional(),
                  banner_time: z.stringbool().exactOptional(),
                })
                .exactOptional(),
              display_period: z
                .object({
                  start_displaying_content: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                    })
                    .exactOptional(),
                  stop_displaying_content: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                })
                .exactOptional(),
              enable_digital_signage: z
                .stringbool()
                .meta({
                  description:
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                })
                .exactOptional(),
              layout: z
                .string()
                .meta({
                  description:
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                })
                .exactOptional(),
              mute: z
                .stringbool()
                .meta({
                  description:
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                })
                .exactOptional(),
              play_list: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.object({
                        action: z
                          .enum(['add', 'update', 'delete'])
                          .meta({
                            description:
                              'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                          })
                          .exactOptional(),
                        contents: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z
                              .array(
                                z
                                  .object({
                                    action: z
                                      .string()
                                      .meta({
                                        description:
                                          "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      })
                                      .exactOptional(),
                                    content_id: z
                                      .string()
                                      .meta({ description: 'Content Id.' })
                                      .exactOptional(),
                                    duration: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      )
                                      .meta({
                                        description:
                                          'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                      })
                                      .exactOptional(),
                                    id: z
                                      .string()
                                      .meta({
                                        description:
                                          'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .meta({ description: 'Name of the content.' })
                                      .exactOptional(),
                                    order: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      )
                                      .meta({ description: 'Order of the content in the display.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Content list.' }),
                              )
                              .max(3),
                          )
                          .exactOptional(),
                        end_time: z
                          .string()
                          .meta({
                            description:
                              'Specify the display end time for the content list in GMT.',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the content list.' })
                          .exactOptional(),
                        start_time: z
                          .string()
                          .meta({
                            description:
                              'Specify the display start time for the content list in GMT.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .max(2),
                )
                .meta({ description: 'Content list.' })
                .exactOptional(),
            })
            .exactOptional(),
          notification: z
            .object({
              audio_meet_usability_threshold: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the audio echo test result meets usability threshold.',
                })
                .exactOptional(),
              audio_not_meet_usability_threshold: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the audio echo test result does not meet usability threshold.',
                })
                .exactOptional(),
              battery_is_charging: z
                .stringbool()
                .meta({ description: 'Send an alert when the battery starts charging.' })
                .exactOptional(),
              battery_low_and_not_charging: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                })
                .exactOptional(),
              battery_percentage: z
                .string()
                .meta({
                  description:
                    'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                })
                .exactOptional(),
              controller_scheduling_disconnected: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                })
                .exactOptional(),
              controller_scheduling_reconnected: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the Controller or Scheduling Display can be detected again.',
                })
                .exactOptional(),
              cpu_usage_high_detected: z
                .stringbool()
                .meta({ description: 'Send an alert when CPU usage is above 90%.' })
                .exactOptional(),
              mic_speaker_camera_disconnected: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                })
                .exactOptional(),
              mic_speaker_camera_reconnected: z
                .stringbool()
                .meta({
                  description: 'Send an alert when the mic, speaker or camera is reconnected.',
                })
                .exactOptional(),
              network_unstable_detected: z
                .stringbool()
                .meta({ description: 'Send an alert when low bandwidth network is detected' })
                .exactOptional(),
              sip_registration_failed: z
                .stringbool()
                .meta({ description: 'Send an alert when SIP registration stops working. ' })
                .exactOptional(),
              sip_registration_re_enabled: z
                .stringbool()
                .meta({ description: 'Send an alert after the SIP registration is re-enabled.' })
                .exactOptional(),
              zoom_room_come_back_online: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the Zoom Room is online after previously being offline.',
                })
                .exactOptional(),
              zoom_room_display_disconnected: z
                .stringbool()
                .meta({ description: 'Send an alert when the TV display is disconnected' })
                .exactOptional(),
              zoom_room_offline: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
            })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/:id/events',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        method: z
          .string()
          .meta({
            description:
              'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
          })
          .exactOptional(),
        params: z
          .object({
            calendar_id: z
              .string()
              .meta({
                description:
                  'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
              })
              .exactOptional(),
            change_key: z
              .string()
              .meta({
                description:
                  "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
              })
              .exactOptional(),
            event_id: z
              .string()
              .meta({
                description:
                  'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
              }),
            resource_email: z
              .email()
              .meta({
                description:
                  'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        method: z
          .string()
          .meta({
            description:
              'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
          })
          .exactOptional(),
        params: z
          .object({
            calendar_id: z
              .string()
              .meta({
                description:
                  'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
              })
              .exactOptional(),
            change_key: z
              .string()
              .meta({
                description:
                  "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
              })
              .exactOptional(),
            event_id: z
              .string()
              .meta({
                description:
                  'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
              }),
            resource_email: z
              .email()
              .meta({
                description:
                  'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/:roomId', sValidator('param', z.object({ roomId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/rooms/:roomId', sValidator('param', z.object({ roomId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/rooms/:roomId',
    sValidator('param', z.object({ roomId: z.string() })),
    sValidator(
      'json',
      z.object({
        basic: z
          .object({
            hide_room_in_contacts: z
              .boolean()
              .meta({ description: 'Hide this Zoom Room from your Contact List. ' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the Zoom Room.' }).exactOptional(),
            required_code_to_ext: z
              .boolean()
              .meta({
                description:
                  'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
              })
              .exactOptional(),
            room_passcode: z
              .string()
              .min(1)
              .max(16)
              .meta({
                description:
                  '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
              })
              .exactOptional(),
            support_email: z
              .email()
              .meta({ description: 'The email address to be used for reporting Zoom Room issues.' })
              .exactOptional(),
            support_phone: z
              .string()
              .meta({
                description: 'The phone number to be used for reporting Zoom Room issues.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        basic: z
          .object({
            hide_room_in_contacts: z
              .stringbool()
              .meta({ description: 'Hide this Zoom Room from your Contact List. ' })
              .exactOptional(),
            name: z.string().meta({ description: 'Name of the Zoom Room.' }).exactOptional(),
            required_code_to_ext: z
              .stringbool()
              .meta({
                description:
                  'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
              })
              .exactOptional(),
            room_passcode: z
              .string()
              .min(1)
              .max(16)
              .meta({
                description:
                  '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
              })
              .exactOptional(),
            support_email: z
              .email()
              .meta({ description: 'The email address to be used for reporting Zoom Room issues.' })
              .exactOptional(),
            support_phone: z
              .string()
              .meta({
                description: 'The phone number to be used for reporting Zoom Room issues.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/:roomId/devices', sValidator('param', z.object({ roomId: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rooms/:roomId/devices/:deviceId/app_version',
    sValidator('param', z.object({ roomId: z.string(), deviceId: z.string() })),
    sValidator(
      'json',
      z.object({
        action: z
          .enum(['upgrade', 'downgrade', 'cancel'])
          .meta({
            description:
              'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        action: z
          .enum(['upgrade', 'downgrade', 'cancel'])
          .meta({
            description:
              'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rooms/:roomId/location',
    sValidator('param', z.object({ roomId: z.string() })),
    sValidator(
      'json',
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
          })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:roomId/settings',
    sValidator('param', z.object({ roomId: z.string() })),
    sValidator('query', z.object({ setting_type: z.string().default('meeting') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/:roomId/settings',
    sValidator('param', z.object({ roomId: z.string() })),
    sValidator('query', z.object({ setting_type: z.string().exactOptional() })),
    sValidator(
      'json',
      z.xor([
        z.object({
          meeting_security: z
            .object({
              encryption_type: z
                .enum(['enhanced_encryption', 'e2ee'])
                .meta({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                })
                .exactOptional(),
              end_to_end_encrypted_meetings: z
                .boolean()
                .meta({
                  description:
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          zoom_rooms: z
            .object({
              allow_multiple_content_sharing: z
                .boolean()
                .meta({
                  description:
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                })
                .exactOptional(),
              audio_device_daily_auto_test: z
                .boolean()
                .meta({
                  description:
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                })
                .exactOptional(),
              auto_direct_sharing: z
                .boolean()
                .meta({
                  description:
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                })
                .exactOptional(),
              auto_start_scheduled_meeting: z
                .boolean()
                .meta({
                  description:
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                })
                .exactOptional(),
              auto_stop_scheduled_meeting: z
                .boolean()
                .meta({
                  description:
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                })
                .exactOptional(),
              count_attendees_number_in_room: z
                .boolean()
                .meta({
                  description:
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                })
                .exactOptional(),
              display_feedback_survey: z
                .boolean()
                .meta({
                  description:
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                })
                .exactOptional(),
              display_meeting_list: z
                .boolean()
                .meta({
                  description:
                    ' Show the same information on the TV that is shown on the controller.',
                })
                .exactOptional(),
              display_top_banner: z
                .boolean()
                .meta({
                  description:
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                })
                .exactOptional(),
              encrypt_shared_screen_content: z
                .boolean()
                .meta({ description: 'Encrypt screen and content shared in meetings.' })
                .exactOptional(),
              hide_id_for_private_meeting: z
                .boolean()
                .meta({
                  description:
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                })
                .exactOptional(),
              hide_share_instruction: z
                .boolean()
                .meta({ description: 'Hide share instructions from TV.' })
                .exactOptional(),
              send_whiteboard_to_internal_contact_only: z
                .boolean()
                .meta({
                  description:
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                })
                .exactOptional(),
              show_alert_before_meeting: z
                .boolean()
                .meta({
                  description:
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                })
                .exactOptional(),
              show_call_history_in_room: z
                .boolean()
                .meta({
                  description:
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                })
                .exactOptional(),
              show_contact_list_on_controller: z
                .boolean()
                .meta({
                  description:
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                })
                .exactOptional(),
              show_non_video_participants: z
                .boolean()
                .meta({
                  description:
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                })
                .exactOptional(),
              start_airplay_manually: z
                .boolean()
                .meta({
                  description:
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                })
                .exactOptional(),
              start_airplay_mirroring: z
                .boolean()
                .meta({
                  description:
                    'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                })
                .exactOptional(),
              support_join_3rd_party_meeting: z
                .boolean()
                .meta({
                  description:
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                })
                .exactOptional(),
              transform_meeting_to_private: z
                .boolean()
                .meta({
                  description:
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                })
                .exactOptional(),
              upcoming_meeting_alert: z
                .boolean()
                .meta({
                  description:
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                })
                .exactOptional(),
              weekly_system_restart: z
                .boolean()
                .meta({
                  description:
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          client_alert: z
            .object({
              detect_bluetooth_microphone_error_alert: z
                .boolean()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth microphone.',
                })
                .exactOptional(),
              detect_bluetooth_speaker_error_alert: z
                .boolean()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth speaker.',
                })
                .exactOptional(),
              detect_camera_error_alert: z
                .boolean()
                .meta({
                  description: 'Display an alert message when an issue is detected with a camera.',
                })
                .exactOptional(),
              detect_microphone_error_alert: z
                .boolean()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with microphone.',
                })
                .exactOptional(),
              detect_speaker_error_alert: z
                .boolean()
                .meta({
                  description: 'Display an alert message when an issue is detected with a speaker.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
            })
            .exactOptional(),
          digital_signage: z
            .object({
              banner: z
                .object({
                  banner_room_name: z.boolean().exactOptional(),
                  banner_sharing_key: z.boolean().exactOptional(),
                  banner_time: z.boolean().exactOptional(),
                })
                .exactOptional(),
              display_period: z
                .object({
                  start_displaying_content: z
                    .int()
                    .meta({
                      description:
                        'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                    })
                    .exactOptional(),
                  stop_displaying_content: z
                    .int()
                    .meta({
                      description:
                        'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                })
                .exactOptional(),
              enable_digital_signage: z
                .boolean()
                .meta({
                  description:
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                })
                .exactOptional(),
              layout: z
                .string()
                .meta({
                  description:
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                })
                .exactOptional(),
              mute: z
                .boolean()
                .meta({
                  description:
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                })
                .exactOptional(),
              play_list: z
                .array(
                  z.object({
                    action: z
                      .enum(['add', 'update', 'delete'])
                      .meta({
                        description:
                          'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                      })
                      .exactOptional(),
                    contents: z
                      .array(
                        z
                          .object({
                            action: z
                              .string()
                              .meta({
                                description:
                                  "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                              })
                              .exactOptional(),
                            content_id: z
                              .string()
                              .meta({ description: 'Content Id.' })
                              .exactOptional(),
                            duration: z
                              .int()
                              .meta({
                                description:
                                  'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                              })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({
                                description:
                                  'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                              })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Name of the content.' })
                              .exactOptional(),
                            order: z
                              .int()
                              .meta({ description: 'Order of the content in the display.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Content list.' }),
                      )
                      .max(3)
                      .exactOptional(),
                    end_time: z
                      .string()
                      .meta({
                        description: 'Specify the display end time for the content list in GMT.',
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({
                        description:
                          'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                      })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the content list.' })
                      .exactOptional(),
                    start_time: z
                      .string()
                      .meta({
                        description: 'Specify the display start time for the content list in GMT.',
                      })
                      .exactOptional(),
                  }),
                )
                .max(2)
                .meta({ description: 'Content list.' })
                .exactOptional(),
            })
            .exactOptional(),
          notification: z
            .object({
              audio_meet_usability_threshold: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the audio echo test result meets usability threshold.',
                })
                .exactOptional(),
              audio_not_meet_usability_threshold: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the audio echo test result does not meet usability threshold.',
                })
                .exactOptional(),
              battery_is_charging: z
                .boolean()
                .meta({ description: 'Send an alert when the battery starts charging.' })
                .exactOptional(),
              battery_low_and_not_charging: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                })
                .exactOptional(),
              battery_percentage: z
                .string()
                .meta({
                  description:
                    'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                })
                .exactOptional(),
              controller_scheduling_disconnected: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                })
                .exactOptional(),
              controller_scheduling_reconnected: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the Controller or Scheduling Display can be detected again.',
                })
                .exactOptional(),
              cpu_usage_high_detected: z
                .boolean()
                .meta({ description: 'Send an alert when CPU usage is above 90%.' })
                .exactOptional(),
              mic_speaker_camera_disconnected: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                })
                .exactOptional(),
              mic_speaker_camera_reconnected: z
                .boolean()
                .meta({
                  description: 'Send an alert when the mic, speaker or camera is reconnected.',
                })
                .exactOptional(),
              network_unstable_detected: z
                .boolean()
                .meta({ description: 'Send an alert when low bandwidth network is detected' })
                .exactOptional(),
              sip_registration_failed: z
                .boolean()
                .meta({ description: 'Send an alert when SIP registration stops working. ' })
                .exactOptional(),
              sip_registration_re_enabled: z
                .boolean()
                .meta({ description: 'Send an alert after the SIP registration is re-enabled.' })
                .exactOptional(),
              zoom_room_come_back_online: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the Zoom Room is online after previously being offline.',
                })
                .exactOptional(),
              zoom_room_display_disconnected: z
                .boolean()
                .meta({ description: 'Send an alert when the TV display is disconnected' })
                .exactOptional(),
              zoom_room_offline: z
                .boolean()
                .meta({
                  description:
                    'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
            })
            .exactOptional(),
        }),
      ]),
    ),
    sValidator(
      'form',
      z.union([
        z.object({
          meeting_security: z
            .object({
              encryption_type: z
                .enum(['enhanced_encryption', 'e2ee'])
                .meta({
                  description:
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                })
                .exactOptional(),
              end_to_end_encrypted_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          zoom_rooms: z
            .object({
              allow_multiple_content_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                })
                .exactOptional(),
              audio_device_daily_auto_test: z
                .stringbool()
                .meta({
                  description:
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                })
                .exactOptional(),
              auto_direct_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                })
                .exactOptional(),
              auto_start_scheduled_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                })
                .exactOptional(),
              auto_stop_scheduled_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                })
                .exactOptional(),
              count_attendees_number_in_room: z
                .stringbool()
                .meta({
                  description:
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                })
                .exactOptional(),
              display_feedback_survey: z
                .stringbool()
                .meta({
                  description:
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                })
                .exactOptional(),
              display_meeting_list: z
                .stringbool()
                .meta({
                  description:
                    ' Show the same information on the TV that is shown on the controller.',
                })
                .exactOptional(),
              display_top_banner: z
                .stringbool()
                .meta({
                  description:
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                })
                .exactOptional(),
              encrypt_shared_screen_content: z
                .stringbool()
                .meta({ description: 'Encrypt screen and content shared in meetings.' })
                .exactOptional(),
              hide_id_for_private_meeting: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                })
                .exactOptional(),
              hide_share_instruction: z
                .stringbool()
                .meta({ description: 'Hide share instructions from TV.' })
                .exactOptional(),
              send_whiteboard_to_internal_contact_only: z
                .stringbool()
                .meta({
                  description:
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                })
                .exactOptional(),
              show_alert_before_meeting: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                })
                .exactOptional(),
              show_call_history_in_room: z
                .stringbool()
                .meta({
                  description:
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                })
                .exactOptional(),
              show_contact_list_on_controller: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                })
                .exactOptional(),
              show_non_video_participants: z
                .stringbool()
                .meta({
                  description:
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                })
                .exactOptional(),
              start_airplay_manually: z
                .stringbool()
                .meta({
                  description:
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                })
                .exactOptional(),
              start_airplay_mirroring: z
                .stringbool()
                .meta({
                  description:
                    'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                })
                .exactOptional(),
              support_join_3rd_party_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                })
                .exactOptional(),
              transform_meeting_to_private: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                })
                .exactOptional(),
              upcoming_meeting_alert: z
                .stringbool()
                .meta({
                  description:
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                })
                .exactOptional(),
              weekly_system_restart: z
                .stringbool()
                .meta({
                  description:
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          client_alert: z
            .object({
              detect_bluetooth_microphone_error_alert: z
                .stringbool()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth microphone.',
                })
                .exactOptional(),
              detect_bluetooth_speaker_error_alert: z
                .stringbool()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with a bluetooth speaker.',
                })
                .exactOptional(),
              detect_camera_error_alert: z
                .stringbool()
                .meta({
                  description: 'Display an alert message when an issue is detected with a camera.',
                })
                .exactOptional(),
              detect_microphone_error_alert: z
                .stringbool()
                .meta({
                  description:
                    'Display an alert message when an issue is detected with microphone.',
                })
                .exactOptional(),
              detect_speaker_error_alert: z
                .stringbool()
                .meta({
                  description: 'Display an alert message when an issue is detected with a speaker.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
            })
            .exactOptional(),
          digital_signage: z
            .object({
              banner: z
                .object({
                  banner_room_name: z.stringbool().exactOptional(),
                  banner_sharing_key: z.stringbool().exactOptional(),
                  banner_time: z.stringbool().exactOptional(),
                })
                .exactOptional(),
              display_period: z
                .object({
                  start_displaying_content: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                    })
                    .exactOptional(),
                  stop_displaying_content: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                })
                .exactOptional(),
              enable_digital_signage: z
                .stringbool()
                .meta({
                  description:
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                })
                .exactOptional(),
              layout: z
                .string()
                .meta({
                  description:
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                })
                .exactOptional(),
              mute: z
                .stringbool()
                .meta({
                  description:
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                })
                .exactOptional(),
              play_list: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z
                    .array(
                      z.object({
                        action: z
                          .enum(['add', 'update', 'delete'])
                          .meta({
                            description:
                              'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                          })
                          .exactOptional(),
                        contents: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z
                              .array(
                                z
                                  .object({
                                    action: z
                                      .string()
                                      .meta({
                                        description:
                                          "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      })
                                      .exactOptional(),
                                    content_id: z
                                      .string()
                                      .meta({ description: 'Content Id.' })
                                      .exactOptional(),
                                    duration: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      )
                                      .meta({
                                        description:
                                          'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                      })
                                      .exactOptional(),
                                    id: z
                                      .string()
                                      .meta({
                                        description:
                                          'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      })
                                      .exactOptional(),
                                    name: z
                                      .string()
                                      .meta({ description: 'Name of the content.' })
                                      .exactOptional(),
                                    order: z
                                      .preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      )
                                      .meta({ description: 'Order of the content in the display.' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Content list.' }),
                              )
                              .max(3),
                          )
                          .exactOptional(),
                        end_time: z
                          .string()
                          .meta({
                            description:
                              'Specify the display end time for the content list in GMT.',
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({
                            description:
                              'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the content list.' })
                          .exactOptional(),
                        start_time: z
                          .string()
                          .meta({
                            description:
                              'Specify the display start time for the content list in GMT.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .max(2),
                )
                .meta({ description: 'Content list.' })
                .exactOptional(),
            })
            .exactOptional(),
          notification: z
            .object({
              audio_meet_usability_threshold: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the audio echo test result meets usability threshold.',
                })
                .exactOptional(),
              audio_not_meet_usability_threshold: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the audio echo test result does not meet usability threshold.',
                })
                .exactOptional(),
              battery_is_charging: z
                .stringbool()
                .meta({ description: 'Send an alert when the battery starts charging.' })
                .exactOptional(),
              battery_low_and_not_charging: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                })
                .exactOptional(),
              battery_percentage: z
                .string()
                .meta({
                  description:
                    'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                })
                .exactOptional(),
              controller_scheduling_disconnected: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                })
                .exactOptional(),
              controller_scheduling_reconnected: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the Controller or Scheduling Display can be detected again.',
                })
                .exactOptional(),
              cpu_usage_high_detected: z
                .stringbool()
                .meta({ description: 'Send an alert when CPU usage is above 90%.' })
                .exactOptional(),
              mic_speaker_camera_disconnected: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                })
                .exactOptional(),
              mic_speaker_camera_reconnected: z
                .stringbool()
                .meta({
                  description: 'Send an alert when the mic, speaker or camera is reconnected.',
                })
                .exactOptional(),
              network_unstable_detected: z
                .stringbool()
                .meta({ description: 'Send an alert when low bandwidth network is detected' })
                .exactOptional(),
              sip_registration_failed: z
                .stringbool()
                .meta({ description: 'Send an alert when SIP registration stops working. ' })
                .exactOptional(),
              sip_registration_re_enabled: z
                .stringbool()
                .meta({ description: 'Send an alert after the SIP registration is re-enabled.' })
                .exactOptional(),
              zoom_room_come_back_online: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the Zoom Room is online after previously being offline.',
                })
                .exactOptional(),
              zoom_room_display_disconnected: z
                .stringbool()
                .meta({ description: 'Send an alert when the TV display is disconnected' })
                .exactOptional(),
              zoom_room_offline: z
                .stringbool()
                .meta({
                  description:
                    'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
            })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
