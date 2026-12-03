import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    sValidator(
      'query',
      v.object({
        status: v.optional(v.picklist(['Offline', 'Available', 'InMeeting', 'UnderConstruction'])),
        type: v.optional(v.picklist(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly'])),
        unassigned_rooms: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        next_page_token: v.optional(v.string()),
        location_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms',
    sValidator(
      'json',
      v.object({
        location_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the Zoom Room.')),
        type: v.pipe(
          v.picklist(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly']),
          v.description('Type of the Zoom Room. '),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        location_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the Zoom Room.')),
        type: v.pipe(
          v.picklist(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly']),
          v.description('Type of the Zoom Room. '),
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
      v.partial(
        v.object({
          basic: v.partial(
            v.object({
              required_code_to_ext: v.pipe(
                v.boolean(),
                v.description(
                  'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
                ),
              ),
              room_passcode: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                v.description(
                  '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
                ),
              ),
              support_email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address used for reporting Zoom Room issues.'),
              ),
              support_phone: v.pipe(
                v.string(),
                v.description('The phone number used for reporting Zoom room issues.'),
              ),
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          basic: v.partial(
            v.object({
              required_code_to_ext: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description(
                  'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
                ),
              ),
              room_passcode: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                v.description(
                  '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
                ),
              ),
              support_email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address used for reporting Zoom Room issues.'),
              ),
              support_phone: v.pipe(
                v.string(),
                v.description('The phone number used for reporting Zoom room issues.'),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/account_settings',
    sValidator(
      'query',
      v.object({ setting_type: v.optional(v.picklist(['meeting', 'alert']), 'meeting') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/account_settings',
    sValidator('query', v.object({ setting_type: v.optional(v.string(), 'meeting') })),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({
            zoom_rooms: v.partial(
              v.object({
                allow_multiple_content_sharing: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                  ),
                ),
                audio_device_daily_auto_test: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                  ),
                ),
                auto_direct_sharing: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                  ),
                ),
                auto_start_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                  ),
                ),
                auto_stop_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                  ),
                ),
                count_attendees_number_in_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                  ),
                ),
                display_feedback_survey: v.pipe(
                  v.boolean(),
                  v.description(
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                  ),
                ),
                display_meeting_list: v.pipe(
                  v.boolean(),
                  v.description(
                    ' Show the same information on the TV that is shown on the controller.',
                  ),
                ),
                display_top_banner: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                  ),
                ),
                email_address_prompt_before_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
                  ),
                ),
                encrypt_shared_screen_content: v.pipe(
                  v.boolean(),
                  v.description('Encrypt screen and content shared in meetings.'),
                ),
                hide_id_for_private_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                  ),
                ),
                make_room_alternative_host: v.pipe(
                  v.boolean(),
                  v.description(
                    'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
                  ),
                ),
                secure_connection_channel: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable secure connection between Zoom Rooms computer and controller.',
                  ),
                ),
                send_whiteboard_to_internal_contact_only: v.pipe(
                  v.boolean(),
                  v.description(
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                  ),
                ),
                show_alert_before_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                  ),
                ),
                show_call_history_in_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                  ),
                ),
                show_contact_list_on_controller: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                  ),
                ),
                show_non_video_participants: v.pipe(
                  v.boolean(),
                  v.description(
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                  ),
                ),
                start_airplay_manually: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                  ),
                ),
                support_join_3rd_party_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                  ),
                ),
                transform_meeting_to_private: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                  ),
                ),
                upcoming_meeting_alert: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                  ),
                ),
                weekly_system_restart: v.pipe(
                  v.boolean(),
                  v.description(
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            client_alert: v.pipe(
              v.partial(
                v.object({
                  detect_bluetooth_microphone_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth microphone.',
                    ),
                  ),
                  detect_bluetooth_speaker_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth speaker.',
                    ),
                  ),
                  detect_camera_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a camera.',
                    ),
                  ),
                  detect_microphone_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with microphone.',
                    ),
                  ),
                  detect_speaker_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a speaker.',
                    ),
                  ),
                }),
              ),
              v.description(
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              ),
            ),
            digital_signage: v.partial(
              v.object({
                banner: v.partial(
                  v.object({
                    banner_room_name: v.boolean(),
                    banner_sharing_key: v.boolean(),
                    banner_time: v.boolean(),
                  }),
                ),
                display_period: v.pipe(
                  v.partial(
                    v.object({
                      start_displaying_content: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                        ),
                      ),
                      stop_displaying_content: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  ),
                ),
                enable_digital_signage: v.pipe(
                  v.boolean(),
                  v.description(
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                  ),
                ),
                layout: v.pipe(
                  v.string(),
                  v.description(
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  ),
                ),
                mute: v.pipe(
                  v.boolean(),
                  v.description(
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                  ),
                ),
                play_list: v.pipe(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          action: v.pipe(
                            v.picklist(['add', 'update', 'delete']),
                            v.description(
                              'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                            ),
                          ),
                          contents: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    action: v.pipe(
                                      v.string(),
                                      v.description(
                                        "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      ),
                                    ),
                                    content_id: v.pipe(v.string(), v.description('Content Id.')),
                                    duration: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                      ),
                                    ),
                                    id: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Name of the content.')),
                                    order: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Order of the content in the display.'),
                                    ),
                                  }),
                                ),
                                v.description('Content list.'),
                              ),
                            ),
                            v.maxLength(3),
                          ),
                          end_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display end time for the content list in GMT.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                            ),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the content list.')),
                          start_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display start time for the content list in GMT.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.maxLength(2),
                  ),
                  v.description('Content list.'),
                ),
              }),
            ),
            notification: v.pipe(
              v.partial(
                v.object({
                  audio_meet_usability_threshold: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the audio echo test result meets usability threshold.',
                    ),
                  ),
                  audio_not_meet_usability_threshold: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the audio echo test result does not meet usability threshold.',
                    ),
                  ),
                  battery_is_charging: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the battery starts charging.'),
                  ),
                  battery_low_and_not_charging: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                    ),
                  ),
                  battery_percentage: v.pipe(
                    v.string(),
                    v.description(
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                    ),
                  ),
                  controller_scheduling_disconnected: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                    ),
                  ),
                  controller_scheduling_reconnected: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the Controller or Scheduling Display can be detected again.',
                    ),
                  ),
                  cpu_usage_high_detected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when CPU usage is above 90%.'),
                  ),
                  mic_speaker_camera_disconnected: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                    ),
                  ),
                  mic_speaker_camera_reconnected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the mic, speaker or camera is reconnected.'),
                  ),
                  network_stable_detected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the network is stable.'),
                  ),
                  network_unstable_detected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when low bandwidth network is detected'),
                  ),
                  sip_registration_failed: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when SIP registration stops working. '),
                  ),
                  sip_registration_re_enabled: v.pipe(
                    v.boolean(),
                    v.description('Send an alert after the SIP registration is re-enabled.'),
                  ),
                  zoom_room_come_back_online: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the Zoom Room is online after previously being offline.',
                    ),
                  ),
                  zoom_room_display_disconnected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the TV display is disconnected'),
                  ),
                  zoom_room_offline: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                    ),
                  ),
                }),
              ),
              v.description(
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              ),
            ),
          }),
        ),
      ]),
    ),
    sValidator(
      'form',
      v.union([
        v.partial(
          v.object({
            zoom_rooms: v.partial(
              v.object({
                allow_multiple_content_sharing: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                  ),
                ),
                audio_device_daily_auto_test: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                  ),
                ),
                auto_direct_sharing: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                  ),
                ),
                auto_start_scheduled_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                  ),
                ),
                auto_stop_scheduled_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                  ),
                ),
                count_attendees_number_in_room: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                  ),
                ),
                display_feedback_survey: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                  ),
                ),
                display_meeting_list: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    ' Show the same information on the TV that is shown on the controller.',
                  ),
                ),
                display_top_banner: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                  ),
                ),
                email_address_prompt_before_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
                  ),
                ),
                encrypt_shared_screen_content: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Encrypt screen and content shared in meetings.'),
                ),
                hide_id_for_private_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                  ),
                ),
                make_room_alternative_host: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
                  ),
                ),
                secure_connection_channel: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable secure connection between Zoom Rooms computer and controller.',
                  ),
                ),
                send_whiteboard_to_internal_contact_only: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                  ),
                ),
                show_alert_before_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                  ),
                ),
                show_call_history_in_room: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                  ),
                ),
                show_contact_list_on_controller: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                  ),
                ),
                show_non_video_participants: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                  ),
                ),
                start_airplay_manually: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                  ),
                ),
                support_join_3rd_party_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                  ),
                ),
                transform_meeting_to_private: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                  ),
                ),
                upcoming_meeting_alert: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                  ),
                ),
                weekly_system_restart: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            client_alert: v.pipe(
              v.partial(
                v.object({
                  detect_bluetooth_microphone_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth microphone.',
                    ),
                  ),
                  detect_bluetooth_speaker_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth speaker.',
                    ),
                  ),
                  detect_camera_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a camera.',
                    ),
                  ),
                  detect_microphone_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with microphone.',
                    ),
                  ),
                  detect_speaker_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a speaker.',
                    ),
                  ),
                }),
              ),
              v.description(
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              ),
            ),
            digital_signage: v.partial(
              v.object({
                banner: v.partial(
                  v.object({
                    banner_room_name: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    banner_sharing_key: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    banner_time: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  }),
                ),
                display_period: v.pipe(
                  v.partial(
                    v.object({
                      start_displaying_content: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                        ),
                      ),
                      stop_displaying_content: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  ),
                ),
                enable_digital_signage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                  ),
                ),
                layout: v.pipe(
                  v.string(),
                  v.description(
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  ),
                ),
                mute: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                  ),
                ),
                play_list: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          action: v.pipe(
                            v.picklist(['add', 'update', 'delete']),
                            v.description(
                              'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                            ),
                          ),
                          contents: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    action: v.pipe(
                                      v.string(),
                                      v.description(
                                        "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      ),
                                    ),
                                    content_id: v.pipe(v.string(), v.description('Content Id.')),
                                    duration: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description(
                                        'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                      ),
                                    ),
                                    id: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Name of the content.')),
                                    order: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description('Order of the content in the display.'),
                                    ),
                                  }),
                                ),
                                v.description('Content list.'),
                              ),
                            ),
                            v.maxLength(3),
                          ),
                          end_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display end time for the content list in GMT.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                            ),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the content list.')),
                          start_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display start time for the content list in GMT.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.maxLength(2),
                  ),
                  v.description('Content list.'),
                ),
              }),
            ),
            notification: v.pipe(
              v.partial(
                v.object({
                  audio_meet_usability_threshold: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the audio echo test result meets usability threshold.',
                    ),
                  ),
                  audio_not_meet_usability_threshold: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the audio echo test result does not meet usability threshold.',
                    ),
                  ),
                  battery_is_charging: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the battery starts charging.'),
                  ),
                  battery_low_and_not_charging: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                    ),
                  ),
                  battery_percentage: v.pipe(
                    v.string(),
                    v.description(
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                    ),
                  ),
                  controller_scheduling_disconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                    ),
                  ),
                  controller_scheduling_reconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the Controller or Scheduling Display can be detected again.',
                    ),
                  ),
                  cpu_usage_high_detected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when CPU usage is above 90%.'),
                  ),
                  mic_speaker_camera_disconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                    ),
                  ),
                  mic_speaker_camera_reconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the mic, speaker or camera is reconnected.'),
                  ),
                  network_stable_detected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the network is stable.'),
                  ),
                  network_unstable_detected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when low bandwidth network is detected'),
                  ),
                  sip_registration_failed: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when SIP registration stops working. '),
                  ),
                  sip_registration_re_enabled: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert after the SIP registration is re-enabled.'),
                  ),
                  zoom_room_come_back_online: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the Zoom Room is online after previously being offline.',
                    ),
                  ),
                  zoom_room_display_disconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the TV display is disconnected'),
                  ),
                  zoom_room_offline: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                    ),
                  ),
                }),
              ),
              v.description(
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              ),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/digital_signage',
    sValidator(
      'query',
      v.object({
        type: v.optional(v.string()),
        folder_id: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/events',
    sValidator(
      'json',
      v.union([
        v.pipe(
          v.partial(
            v.object({
              method: v.pipe(
                v.literal('zoomroom.emergency_alert_displayed'),
                v.description(
                  'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
                ),
              ),
              params: v.partial(
                v.object({
                  content: v.pipe(
                    v.string(),
                    v.description('Provide the content to be displayed. '),
                  ),
                  target_ids: v.pipe(
                    v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(10)),
                    v.description(
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
                    ),
                  ),
                  target_type: v.pipe(
                    v.picklist(['account', 'location', 'room']),
                    v.description(
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                    ),
                  ),
                }),
              ),
            }),
          ),
          v.description(
            'Provide this request body to set and display the emergency alert content. ',
          ),
        ),
        v.pipe(
          v.partial(
            v.object({
              method: v.pipe(
                v.literal('zoomroom.emergency_alert_removed'),
                v.description(
                  'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
                ),
              ),
              params: v.partial(
                v.object({
                  event_id: v.pipe(v.string(), v.description('Unique identifier of the event. ')),
                  target_ids: v.pipe(
                    v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(10)),
                    v.description(
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
                    ),
                  ),
                  target_type: v.pipe(
                    v.picklist(['account', 'location', 'room']),
                    v.description(
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                    ),
                  ),
                }),
              ),
            }),
          ),
          v.description(
            "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
          ),
        ),
      ]),
    ),
    sValidator(
      'form',
      v.union([
        v.pipe(
          v.partial(
            v.object({
              method: v.pipe(
                v.literal('zoomroom.emergency_alert_displayed'),
                v.description(
                  'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
                ),
              ),
              params: v.partial(
                v.object({
                  content: v.pipe(
                    v.string(),
                    v.description('Provide the content to be displayed. '),
                  ),
                  target_ids: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                      v.minLength(1),
                      v.maxLength(10),
                    ),
                    v.description(
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
                    ),
                  ),
                  target_type: v.pipe(
                    v.picklist(['account', 'location', 'room']),
                    v.description(
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                    ),
                  ),
                }),
              ),
            }),
          ),
          v.description(
            'Provide this request body to set and display the emergency alert content. ',
          ),
        ),
        v.pipe(
          v.partial(
            v.object({
              method: v.pipe(
                v.literal('zoomroom.emergency_alert_removed'),
                v.description(
                  'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
                ),
              ),
              params: v.partial(
                v.object({
                  event_id: v.pipe(v.string(), v.description('Unique identifier of the event. ')),
                  target_ids: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                      v.minLength(1),
                      v.maxLength(10),
                    ),
                    v.description(
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
                    ),
                  ),
                  target_type: v.pipe(
                    v.picklist(['account', 'location', 'room']),
                    v.description(
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                    ),
                  ),
                }),
              ),
            }),
          ),
          v.description(
            "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
          ),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations',
    sValidator(
      'query',
      v.object({
        parent_location_id: v.optional(v.string()),
        type: v.optional(v.string()),
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 300 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(300),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/locations',
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
            ),
          ),
          parent_location_id: v.pipe(
            v.string(),
            v.description(
              'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
            ),
          ),
          parent_location_id: v.pipe(
            v.string(),
            v.description(
              'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/locations/structure', (c) => { throw new Error('Not implemented') })
  .patch(
    '/rooms/locations/structure',
    sValidator(
      'json',
      v.partial(
        v.object({
          structures: v.pipe(
            v.array(v.string()),
            v.description(
              'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          structures: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations/:locationId',
    sValidator('param', v.object({ locationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/locations/:locationId',
    sValidator('param', v.object({ locationId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          basic: v.partial(
            v.object({
              address: v.pipe(
                v.string(),
                v.description('Address. Can only be updated for Campus and Building.'),
              ),
              'description ': v.pipe(v.string(), v.description('Description about the location.')),
              name: v.pipe(v.string(), v.description('Name of the location type.')),
              required_code_to_ext: v.pipe(
                v.boolean(),
                v.description(
                  'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
                ),
              ),
              room_passcode: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                v.description(
                  '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
                ),
              ),
              support_email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address to be used for reporting Zoom Room issues.\n'),
              ),
              support_phone: v.pipe(
                v.string(),
                v.description('The phone number to be used for reporting Zoom Room issues.\n'),
              ),
              timezone: v.pipe(
                v.string(),
                v.description('Timezone (can only be updated for location type - city).'),
              ),
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          basic: v.partial(
            v.object({
              address: v.pipe(
                v.string(),
                v.description('Address. Can only be updated for Campus and Building.'),
              ),
              'description ': v.pipe(v.string(), v.description('Description about the location.')),
              name: v.pipe(v.string(), v.description('Name of the location type.')),
              required_code_to_ext: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description(
                  'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
                ),
              ),
              room_passcode: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                v.description(
                  '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
                ),
              ),
              support_email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address to be used for reporting Zoom Room issues.\n'),
              ),
              support_phone: v.pipe(
                v.string(),
                v.description('The phone number to be used for reporting Zoom Room issues.\n'),
              ),
              timezone: v.pipe(
                v.string(),
                v.description('Timezone (can only be updated for location type - city).'),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rooms/locations/:locationId/location',
    sValidator('param', v.object({ locationId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          parent_location_id: v.pipe(
            v.string(),
            v.description(
              'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          parent_location_id: v.pipe(
            v.string(),
            v.description(
              'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations/:locationId/settings',
    sValidator('param', v.object({ locationId: v.string() })),
    sValidator('query', v.object({ setting_type: v.optional(v.string(), 'meeting') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/locations/:locationId/settings',
    sValidator('param', v.object({ locationId: v.string() })),
    sValidator('query', v.object({ setting_type: v.optional(v.string(), 'meeting') })),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                encryption_type: v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
                end_to_end_encrypted_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  ),
                ),
              }),
            ),
            zoom_rooms: v.partial(
              v.object({
                allow_multiple_content_sharing: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                  ),
                ),
                audio_device_daily_auto_test: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                  ),
                ),
                auto_accept_incoming_call_and_fecc: v.pipe(
                  v.boolean(),
                  v.description(
                    'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
                  ),
                ),
                auto_direct_sharing: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                  ),
                ),
                auto_start_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                  ),
                ),
                auto_stop_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                  ),
                ),
                count_attendees_number_in_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                  ),
                ),
                display_feedback_survey: v.pipe(
                  v.boolean(),
                  v.description(
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                  ),
                ),
                display_meeting_list: v.pipe(
                  v.boolean(),
                  v.description(
                    ' Show the same information on the TV that is shown on the controller.',
                  ),
                ),
                display_top_banner: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                  ),
                ),
                encrypt_shared_screen_content: v.pipe(
                  v.boolean(),
                  v.description('Encrypt screen and content shared in meetings.'),
                ),
                hide_id_for_private_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                  ),
                ),
                hide_self_view: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
                  ),
                ),
                lock_speaker_volume_control: v.pipe(
                  v.boolean(),
                  v.description(
                    'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
                  ),
                ),
                send_whiteboard_to_internal_contact_only: v.pipe(
                  v.boolean(),
                  v.description(
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                  ),
                ),
                show_alert_before_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                  ),
                ),
                show_call_history_in_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                  ),
                ),
                show_contact_list_on_controller: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                  ),
                ),
                show_non_video_participants: v.pipe(
                  v.boolean(),
                  v.description(
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                  ),
                ),
                start_airplay_manually: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                  ),
                ),
                start_airplay_mirroring: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                  ),
                ),
                start_hdmi_content_share_manualy: v.pipe(
                  v.boolean(),
                  v.description(
                    'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
                  ),
                ),
                support_join_3rd_party_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                  ),
                ),
                transform_meeting_to_private: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                  ),
                ),
                upcoming_meeting_alert: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                  ),
                ),
                voice_commands: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
                  ),
                ),
                weekly_system_restart: v.pipe(
                  v.boolean(),
                  v.description(
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            client_alert: v.pipe(
              v.partial(
                v.object({
                  detect_bluetooth_microphone_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth microphone.',
                    ),
                  ),
                  detect_bluetooth_speaker_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth speaker.',
                    ),
                  ),
                  detect_camera_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a camera.',
                    ),
                  ),
                  detect_microphone_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with microphone.',
                    ),
                  ),
                  detect_speaker_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a speaker.',
                    ),
                  ),
                }),
              ),
              v.description(
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              ),
            ),
            digital_signage: v.partial(
              v.object({
                banner: v.partial(
                  v.object({
                    banner_room_name: v.boolean(),
                    banner_sharing_key: v.boolean(),
                    banner_time: v.boolean(),
                  }),
                ),
                display_period: v.pipe(
                  v.partial(
                    v.object({
                      start_displaying_content: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                        ),
                      ),
                      stop_displaying_content: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  ),
                ),
                enable_digital_signage: v.pipe(
                  v.boolean(),
                  v.description(
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                  ),
                ),
                layout: v.pipe(
                  v.string(),
                  v.description(
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  ),
                ),
                mute: v.pipe(
                  v.boolean(),
                  v.description(
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                  ),
                ),
                play_list: v.pipe(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          action: v.pipe(
                            v.picklist(['add', 'update', 'delete']),
                            v.description(
                              'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                            ),
                          ),
                          contents: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    action: v.pipe(
                                      v.string(),
                                      v.description(
                                        "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      ),
                                    ),
                                    content_id: v.pipe(v.string(), v.description('Content Id.')),
                                    duration: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                      ),
                                    ),
                                    id: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Name of the content.')),
                                    order: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Order of the content in the display.'),
                                    ),
                                  }),
                                ),
                                v.description('Content list.'),
                              ),
                            ),
                            v.maxLength(3),
                          ),
                          end_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display end time for the content list in GMT.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                            ),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the content list.')),
                          start_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display start time for the content list in GMT.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.maxLength(2),
                  ),
                  v.description('Content list.'),
                ),
              }),
            ),
            notification: v.pipe(
              v.partial(
                v.object({
                  audio_meet_usability_threshold: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the audio echo test result meets usability threshold.',
                    ),
                  ),
                  audio_not_meet_usability_threshold: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the audio echo test result does not meet usability threshold.',
                    ),
                  ),
                  battery_is_charging: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the battery starts charging.'),
                  ),
                  battery_low_and_not_charging: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                    ),
                  ),
                  battery_percentage: v.pipe(
                    v.string(),
                    v.description(
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                    ),
                  ),
                  controller_scheduling_disconnected: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                    ),
                  ),
                  controller_scheduling_reconnected: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the Controller or Scheduling Display can be detected again.',
                    ),
                  ),
                  cpu_usage_high_detected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when CPU usage is above 90%.'),
                  ),
                  mic_speaker_camera_disconnected: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                    ),
                  ),
                  mic_speaker_camera_reconnected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the mic, speaker or camera is reconnected.'),
                  ),
                  network_unstable_detected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when low bandwidth network is detected'),
                  ),
                  sip_registration_failed: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when SIP registration stops working. '),
                  ),
                  sip_registration_re_enabled: v.pipe(
                    v.boolean(),
                    v.description('Send an alert after the SIP registration is re-enabled.'),
                  ),
                  zoom_room_come_back_online: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the Zoom Room is online after previously being offline.',
                    ),
                  ),
                  zoom_room_display_disconnected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the TV display is disconnected'),
                  ),
                  zoom_room_offline: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                    ),
                  ),
                }),
              ),
              v.description(
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              ),
            ),
          }),
        ),
      ]),
    ),
    sValidator(
      'form',
      v.union([
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                encryption_type: v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
                end_to_end_encrypted_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  ),
                ),
              }),
            ),
            zoom_rooms: v.partial(
              v.object({
                allow_multiple_content_sharing: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                  ),
                ),
                audio_device_daily_auto_test: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                  ),
                ),
                auto_accept_incoming_call_and_fecc: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
                  ),
                ),
                auto_direct_sharing: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                  ),
                ),
                auto_start_scheduled_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                  ),
                ),
                auto_stop_scheduled_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                  ),
                ),
                count_attendees_number_in_room: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                  ),
                ),
                display_feedback_survey: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                  ),
                ),
                display_meeting_list: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    ' Show the same information on the TV that is shown on the controller.',
                  ),
                ),
                display_top_banner: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                  ),
                ),
                encrypt_shared_screen_content: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Encrypt screen and content shared in meetings.'),
                ),
                hide_id_for_private_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                  ),
                ),
                hide_self_view: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
                  ),
                ),
                lock_speaker_volume_control: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
                  ),
                ),
                send_whiteboard_to_internal_contact_only: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                  ),
                ),
                show_alert_before_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                  ),
                ),
                show_call_history_in_room: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                  ),
                ),
                show_contact_list_on_controller: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                  ),
                ),
                show_non_video_participants: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                  ),
                ),
                start_airplay_manually: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                  ),
                ),
                start_airplay_mirroring: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                  ),
                ),
                start_hdmi_content_share_manualy: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
                  ),
                ),
                support_join_3rd_party_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                  ),
                ),
                transform_meeting_to_private: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                  ),
                ),
                upcoming_meeting_alert: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                  ),
                ),
                voice_commands: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
                  ),
                ),
                weekly_system_restart: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            client_alert: v.pipe(
              v.partial(
                v.object({
                  detect_bluetooth_microphone_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth microphone.',
                    ),
                  ),
                  detect_bluetooth_speaker_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth speaker.',
                    ),
                  ),
                  detect_camera_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a camera.',
                    ),
                  ),
                  detect_microphone_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with microphone.',
                    ),
                  ),
                  detect_speaker_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a speaker.',
                    ),
                  ),
                }),
              ),
              v.description(
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              ),
            ),
            digital_signage: v.partial(
              v.object({
                banner: v.partial(
                  v.object({
                    banner_room_name: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    banner_sharing_key: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    banner_time: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  }),
                ),
                display_period: v.pipe(
                  v.partial(
                    v.object({
                      start_displaying_content: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                        ),
                      ),
                      stop_displaying_content: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  ),
                ),
                enable_digital_signage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                  ),
                ),
                layout: v.pipe(
                  v.string(),
                  v.description(
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  ),
                ),
                mute: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                  ),
                ),
                play_list: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          action: v.pipe(
                            v.picklist(['add', 'update', 'delete']),
                            v.description(
                              'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                            ),
                          ),
                          contents: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    action: v.pipe(
                                      v.string(),
                                      v.description(
                                        "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      ),
                                    ),
                                    content_id: v.pipe(v.string(), v.description('Content Id.')),
                                    duration: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description(
                                        'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                      ),
                                    ),
                                    id: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Name of the content.')),
                                    order: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description('Order of the content in the display.'),
                                    ),
                                  }),
                                ),
                                v.description('Content list.'),
                              ),
                            ),
                            v.maxLength(3),
                          ),
                          end_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display end time for the content list in GMT.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                            ),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the content list.')),
                          start_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display start time for the content list in GMT.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.maxLength(2),
                  ),
                  v.description('Content list.'),
                ),
              }),
            ),
            notification: v.pipe(
              v.partial(
                v.object({
                  audio_meet_usability_threshold: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the audio echo test result meets usability threshold.',
                    ),
                  ),
                  audio_not_meet_usability_threshold: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the audio echo test result does not meet usability threshold.',
                    ),
                  ),
                  battery_is_charging: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the battery starts charging.'),
                  ),
                  battery_low_and_not_charging: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                    ),
                  ),
                  battery_percentage: v.pipe(
                    v.string(),
                    v.description(
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                    ),
                  ),
                  controller_scheduling_disconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                    ),
                  ),
                  controller_scheduling_reconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the Controller or Scheduling Display can be detected again.',
                    ),
                  ),
                  cpu_usage_high_detected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when CPU usage is above 90%.'),
                  ),
                  mic_speaker_camera_disconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                    ),
                  ),
                  mic_speaker_camera_reconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the mic, speaker or camera is reconnected.'),
                  ),
                  network_unstable_detected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when low bandwidth network is detected'),
                  ),
                  sip_registration_failed: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when SIP registration stops working. '),
                  ),
                  sip_registration_re_enabled: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert after the SIP registration is re-enabled.'),
                  ),
                  zoom_room_come_back_online: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the Zoom Room is online after previously being offline.',
                    ),
                  ),
                  zoom_room_display_disconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the TV display is disconnected'),
                  ),
                  zoom_room_offline: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                    ),
                  ),
                }),
              ),
              v.description(
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              ),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/:id/events',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          method: v.pipe(
            v.string(),
            v.description(
              'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
            ),
          ),
          params: v.object({
            calendar_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
                ),
              ),
            ),
            change_key: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
                ),
              ),
            ),
            event_id: v.pipe(
              v.string(),
              v.description(
                'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
              ),
            ),
            resource_email: v.optional(
              v.pipe(
                v.pipe(v.string(), v.email()),
                v.description(
                  'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
                ),
              ),
            ),
          }),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          method: v.pipe(
            v.string(),
            v.description(
              'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
            ),
          ),
          params: v.object({
            calendar_id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
                ),
              ),
            ),
            change_key: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
                ),
              ),
            ),
            event_id: v.pipe(
              v.string(),
              v.description(
                'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
              ),
            ),
            resource_email: v.optional(
              v.pipe(
                v.pipe(v.string(), v.email()),
                v.description(
                  'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
                ),
              ),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/:roomId', sValidator('param', v.object({ roomId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/rooms/:roomId', sValidator('param', v.object({ roomId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/rooms/:roomId',
    sValidator('param', v.object({ roomId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          basic: v.partial(
            v.object({
              hide_room_in_contacts: v.pipe(
                v.boolean(),
                v.description('Hide this Zoom Room from your Contact List. '),
              ),
              name: v.pipe(v.string(), v.description('Name of the Zoom Room.')),
              required_code_to_ext: v.pipe(
                v.boolean(),
                v.description(
                  'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
                ),
              ),
              room_passcode: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                v.description(
                  '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
                ),
              ),
              support_email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address to be used for reporting Zoom Room issues.'),
              ),
              support_phone: v.pipe(
                v.string(),
                v.description('The phone number to be used for reporting Zoom Room issues.\n'),
              ),
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          basic: v.partial(
            v.object({
              hide_room_in_contacts: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Hide this Zoom Room from your Contact List. '),
              ),
              name: v.pipe(v.string(), v.description('Name of the Zoom Room.')),
              required_code_to_ext: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description(
                  'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
                ),
              ),
              room_passcode: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
                v.description(
                  '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
                ),
              ),
              support_email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The email address to be used for reporting Zoom Room issues.'),
              ),
              support_phone: v.pipe(
                v.string(),
                v.description('The phone number to be used for reporting Zoom Room issues.\n'),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rooms/:roomId/devices', sValidator('param', v.object({ roomId: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/rooms/:roomId/devices/:deviceId/app_version',
    sValidator('param', v.object({ roomId: v.string(), deviceId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          action: v.pipe(
            v.picklist(['upgrade', 'downgrade', 'cancel']),
            v.description(
              'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          action: v.pipe(
            v.picklist(['upgrade', 'downgrade', 'cancel']),
            v.description(
              'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rooms/:roomId/location',
    sValidator('param', v.object({ roomId: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          location_id: v.pipe(
            v.string(),
            v.description(
              'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          location_id: v.pipe(
            v.string(),
            v.description(
              'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:roomId/settings',
    sValidator('param', v.object({ roomId: v.string() })),
    sValidator('query', v.object({ setting_type: v.optional(v.string(), 'meeting') })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/:roomId/settings',
    sValidator('param', v.object({ roomId: v.string() })),
    sValidator('query', v.partial(v.object({ setting_type: v.string() }))),
    sValidator(
      'json',
      v.union([
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                encryption_type: v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
                end_to_end_encrypted_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  ),
                ),
              }),
            ),
            zoom_rooms: v.partial(
              v.object({
                allow_multiple_content_sharing: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                  ),
                ),
                audio_device_daily_auto_test: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                  ),
                ),
                auto_direct_sharing: v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                  ),
                ),
                auto_start_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                  ),
                ),
                auto_stop_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                  ),
                ),
                count_attendees_number_in_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                  ),
                ),
                display_feedback_survey: v.pipe(
                  v.boolean(),
                  v.description(
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                  ),
                ),
                display_meeting_list: v.pipe(
                  v.boolean(),
                  v.description(
                    ' Show the same information on the TV that is shown on the controller.',
                  ),
                ),
                display_top_banner: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                  ),
                ),
                encrypt_shared_screen_content: v.pipe(
                  v.boolean(),
                  v.description('Encrypt screen and content shared in meetings.'),
                ),
                hide_id_for_private_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                  ),
                ),
                hide_share_instruction: v.pipe(
                  v.boolean(),
                  v.description('Hide share instructions from TV.'),
                ),
                send_whiteboard_to_internal_contact_only: v.pipe(
                  v.boolean(),
                  v.description(
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                  ),
                ),
                show_alert_before_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                  ),
                ),
                show_call_history_in_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                  ),
                ),
                show_contact_list_on_controller: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                  ),
                ),
                show_non_video_participants: v.pipe(
                  v.boolean(),
                  v.description(
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                  ),
                ),
                start_airplay_manually: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                  ),
                ),
                start_airplay_mirroring: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                  ),
                ),
                support_join_3rd_party_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                  ),
                ),
                transform_meeting_to_private: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                  ),
                ),
                upcoming_meeting_alert: v.pipe(
                  v.boolean(),
                  v.description(
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                  ),
                ),
                weekly_system_restart: v.pipe(
                  v.boolean(),
                  v.description(
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            client_alert: v.pipe(
              v.partial(
                v.object({
                  detect_bluetooth_microphone_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth microphone.',
                    ),
                  ),
                  detect_bluetooth_speaker_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth speaker.',
                    ),
                  ),
                  detect_camera_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a camera.',
                    ),
                  ),
                  detect_microphone_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with microphone.',
                    ),
                  ),
                  detect_speaker_error_alert: v.pipe(
                    v.boolean(),
                    v.description(
                      'Display an alert message when an issue is detected with a speaker.',
                    ),
                  ),
                }),
              ),
              v.description(
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              ),
            ),
            digital_signage: v.partial(
              v.object({
                banner: v.partial(
                  v.object({
                    banner_room_name: v.boolean(),
                    banner_sharing_key: v.boolean(),
                    banner_time: v.boolean(),
                  }),
                ),
                display_period: v.pipe(
                  v.partial(
                    v.object({
                      start_displaying_content: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                        ),
                      ),
                      stop_displaying_content: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  ),
                ),
                enable_digital_signage: v.pipe(
                  v.boolean(),
                  v.description(
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                  ),
                ),
                layout: v.pipe(
                  v.string(),
                  v.description(
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  ),
                ),
                mute: v.pipe(
                  v.boolean(),
                  v.description(
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                  ),
                ),
                play_list: v.pipe(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          action: v.pipe(
                            v.picklist(['add', 'update', 'delete']),
                            v.description(
                              'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                            ),
                          ),
                          contents: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    action: v.pipe(
                                      v.string(),
                                      v.description(
                                        "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      ),
                                    ),
                                    content_id: v.pipe(v.string(), v.description('Content Id.')),
                                    duration: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                      ),
                                    ),
                                    id: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Name of the content.')),
                                    order: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Order of the content in the display.'),
                                    ),
                                  }),
                                ),
                                v.description('Content list.'),
                              ),
                            ),
                            v.maxLength(3),
                          ),
                          end_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display end time for the content list in GMT.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                            ),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the content list.')),
                          start_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display start time for the content list in GMT.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.maxLength(2),
                  ),
                  v.description('Content list.'),
                ),
              }),
            ),
            notification: v.pipe(
              v.partial(
                v.object({
                  audio_meet_usability_threshold: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the audio echo test result meets usability threshold.',
                    ),
                  ),
                  audio_not_meet_usability_threshold: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the audio echo test result does not meet usability threshold.',
                    ),
                  ),
                  battery_is_charging: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the battery starts charging.'),
                  ),
                  battery_low_and_not_charging: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                    ),
                  ),
                  battery_percentage: v.pipe(
                    v.string(),
                    v.description(
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                    ),
                  ),
                  controller_scheduling_disconnected: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                    ),
                  ),
                  controller_scheduling_reconnected: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the Controller or Scheduling Display can be detected again.',
                    ),
                  ),
                  cpu_usage_high_detected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when CPU usage is above 90%.'),
                  ),
                  mic_speaker_camera_disconnected: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                    ),
                  ),
                  mic_speaker_camera_reconnected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the mic, speaker or camera is reconnected.'),
                  ),
                  network_unstable_detected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when low bandwidth network is detected'),
                  ),
                  sip_registration_failed: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when SIP registration stops working. '),
                  ),
                  sip_registration_re_enabled: v.pipe(
                    v.boolean(),
                    v.description('Send an alert after the SIP registration is re-enabled.'),
                  ),
                  zoom_room_come_back_online: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the Zoom Room is online after previously being offline.',
                    ),
                  ),
                  zoom_room_display_disconnected: v.pipe(
                    v.boolean(),
                    v.description('Send an alert when the TV display is disconnected'),
                  ),
                  zoom_room_offline: v.pipe(
                    v.boolean(),
                    v.description(
                      'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                    ),
                  ),
                }),
              ),
              v.description(
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              ),
            ),
          }),
        ),
      ]),
    ),
    sValidator(
      'form',
      v.union([
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                encryption_type: v.pipe(
                  v.picklist(['enhanced_encryption', 'e2ee']),
                  v.description(
                    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  ),
                ),
                end_to_end_encrypted_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  ),
                ),
              }),
            ),
            zoom_rooms: v.partial(
              v.object({
                allow_multiple_content_sharing: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                  ),
                ),
                audio_device_daily_auto_test: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                  ),
                ),
                auto_direct_sharing: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                  ),
                ),
                auto_start_scheduled_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                  ),
                ),
                auto_stop_scheduled_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                  ),
                ),
                count_attendees_number_in_room: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                  ),
                ),
                display_feedback_survey: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                  ),
                ),
                display_meeting_list: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    ' Show the same information on the TV that is shown on the controller.',
                  ),
                ),
                display_top_banner: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow to display room name, time and sharing key on the top portion of TV.',
                  ),
                ),
                encrypt_shared_screen_content: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Encrypt screen and content shared in meetings.'),
                ),
                hide_id_for_private_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                  ),
                ),
                hide_share_instruction: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Hide share instructions from TV.'),
                ),
                send_whiteboard_to_internal_contact_only: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                  ),
                ),
                show_alert_before_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                  ),
                ),
                show_call_history_in_room: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                  ),
                ),
                show_contact_list_on_controller: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                  ),
                ),
                show_non_video_participants: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                  ),
                ),
                start_airplay_manually: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                  ),
                ),
                start_airplay_mirroring: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                  ),
                ),
                support_join_3rd_party_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                  ),
                ),
                transform_meeting_to_private: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                  ),
                ),
                upcoming_meeting_alert: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                  ),
                ),
                weekly_system_restart: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            client_alert: v.pipe(
              v.partial(
                v.object({
                  detect_bluetooth_microphone_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth microphone.',
                    ),
                  ),
                  detect_bluetooth_speaker_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a bluetooth speaker.',
                    ),
                  ),
                  detect_camera_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a camera.',
                    ),
                  ),
                  detect_microphone_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with microphone.',
                    ),
                  ),
                  detect_speaker_error_alert: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Display an alert message when an issue is detected with a speaker.',
                    ),
                  ),
                }),
              ),
              v.description(
                'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              ),
            ),
            digital_signage: v.partial(
              v.object({
                banner: v.partial(
                  v.object({
                    banner_room_name: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    banner_sharing_key: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    banner_time: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  }),
                ),
                display_period: v.pipe(
                  v.partial(
                    v.object({
                      start_displaying_content: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                        ),
                      ),
                      stop_displaying_content: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  ),
                ),
                enable_digital_signage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                  ),
                ),
                layout: v.pipe(
                  v.string(),
                  v.description(
                    'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  ),
                ),
                mute: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Sound of all contents will be muted if the value of this field is set to `true`.',
                  ),
                ),
                play_list: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.partial(
                        v.object({
                          action: v.pipe(
                            v.picklist(['add', 'update', 'delete']),
                            v.description(
                              'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                            ),
                          ),
                          contents: v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    action: v.pipe(
                                      v.string(),
                                      v.description(
                                        "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      ),
                                    ),
                                    content_id: v.pipe(v.string(), v.description('Content Id.')),
                                    duration: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description(
                                        'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                      ),
                                    ),
                                    id: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      ),
                                    ),
                                    name: v.pipe(v.string(), v.description('Name of the content.')),
                                    order: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      v.description('Order of the content in the display.'),
                                    ),
                                  }),
                                ),
                                v.description('Content list.'),
                              ),
                            ),
                            v.maxLength(3),
                          ),
                          end_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display end time for the content list in GMT.',
                            ),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                            ),
                          ),
                          name: v.pipe(v.string(), v.description('Name of the content list.')),
                          start_time: v.pipe(
                            v.string(),
                            v.description(
                              'Specify the display start time for the content list in GMT.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.maxLength(2),
                  ),
                  v.description('Content list.'),
                ),
              }),
            ),
            notification: v.pipe(
              v.partial(
                v.object({
                  audio_meet_usability_threshold: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the audio echo test result meets usability threshold.',
                    ),
                  ),
                  audio_not_meet_usability_threshold: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the audio echo test result does not meet usability threshold.',
                    ),
                  ),
                  battery_is_charging: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the battery starts charging.'),
                  ),
                  battery_low_and_not_charging: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                    ),
                  ),
                  battery_percentage: v.pipe(
                    v.string(),
                    v.description(
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                    ),
                  ),
                  controller_scheduling_disconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                    ),
                  ),
                  controller_scheduling_reconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the Controller or Scheduling Display can be detected again.',
                    ),
                  ),
                  cpu_usage_high_detected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when CPU usage is above 90%.'),
                  ),
                  mic_speaker_camera_disconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                    ),
                  ),
                  mic_speaker_camera_reconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the mic, speaker or camera is reconnected.'),
                  ),
                  network_unstable_detected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when low bandwidth network is detected'),
                  ),
                  sip_registration_failed: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when SIP registration stops working. '),
                  ),
                  sip_registration_re_enabled: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert after the SIP registration is re-enabled.'),
                  ),
                  zoom_room_come_back_online: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the Zoom Room is online after previously being offline.',
                    ),
                  ),
                  zoom_room_display_disconnected: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description('Send an alert when the TV display is disconnected'),
                  ),
                  zoom_room_offline: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.description(
                      'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                    ),
                  ),
                }),
              ),
              v.description(
                '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              ),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
