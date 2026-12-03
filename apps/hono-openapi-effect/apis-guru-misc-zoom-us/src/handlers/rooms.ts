import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const roomsHandler = new Hono()
  .get(
    '/rooms',
    describeRoute({
      description:
        'Zoom Rooms is a software-based room system that provides an integrated experience for audio conferencing, wireless screen sharing and video conferencing. Use this API to list all the existing [Zoom Rooms](https://support.zoom.us/hc/en-us/articles/207483343-Getting-Started-with-Zoom-Rooms) in a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listZoomRooms',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    page_size: 30,
                    rooms: [
                      {
                        activation_code: '1200',
                        id: '387434ryewr334',
                        name: 'testZoomRooms',
                        status: 'Available',
                      },
                      {
                        activation_code: 'eu34355empor',
                        id: '4ryewr33sjfkds',
                        name: 'MyZoomRooms',
                        status: 'Offline',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    rooms: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          activation_code: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Activation Code is the code that is used to complete the setup of the Zoom Room.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique Identifier of the Zoom Room.',
                            }),
                          ),
                          location_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Unique Identifier of the [location](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) of the room.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
                          ),
                          room_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Globally unique identifier of the Zoom Room. Use this ID for the **Dashboard Zoom Room APIs**.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'Offline',
                              'Available',
                              'InMeeting',
                              'UnderConstruction',
                            ]).annotate({ description: 'Status of the Zoom Room.' }),
                          ),
                        }),
                      ).annotate({ description: 'List of existing Zoom Rooms.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                    rooms: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          activation_code: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Activation Code is the code that is used to complete the setup of the Zoom Room.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique Identifier of the Zoom Room.',
                            }),
                          ),
                          location_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Unique Identifier of the [location](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) of the room.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
                          ),
                          room_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Globally unique identifier of the Zoom Room. Use this ID for the **Dashboard Zoom Room APIs**.',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'Offline',
                              'Available',
                              'InMeeting',
                              'UnderConstruction',
                            ]).annotate({ description: 'Status of the Zoom Room.' }),
                          ),
                        }),
                      ).annotate({ description: 'List of existing Zoom Rooms.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nA list of Zoom Rooms returned successfully.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List Zoom Rooms',
      tags: ['Rooms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['Offline', 'Available', 'InMeeting', 'UnderConstruction']),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['ZoomRoom', 'SchedulingDisplayOnly', 'DigitalSignageOnly']),
          ),
          unassigned_rooms: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
          location_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms',
    describeRoute({
      description:
        'Use this API to [add a Zoom Room](https://support.zoom.us/hc/en-us/articles/202822279-Add-Zoom-Rooms-on-Web-Portal) to a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'addARoom',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'abcdefgg',
                    location_id: '434gfg0is',
                    name: 'Cool ZoomRoom',
                    room_id: 'dhsfd8287rgf',
                    type: 'SchedulingDisplayOnly',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique Identifier of the Zoom Room.',
                      }),
                    ),
                    location_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Location ID of the location where the Zoom Room was added.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
                    ),
                    room_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Globally unique identifier of the Zoom Room. Use this ID for the **Dashboard Zoom Room APIs**.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([
                        'ZoomRoom',
                        'SchedulingDisplayOnly',
                        'DigitalSignageOnly',
                      ]).annotate({ description: 'Type of the Zoom Room.' }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique Identifier of the Zoom Room.',
                      }),
                    ),
                    location_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Location ID of the location where the Zoom Room was added.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
                    ),
                    room_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Globally unique identifier of the Zoom Room. Use this ID for the **Dashboard Zoom Room APIs**.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([
                        'ZoomRoom',
                        'SchedulingDisplayOnly',
                        'DigitalSignageOnly',
                      ]).annotate({ description: 'Type of the Zoom Room.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` **Created**<br>\nZoom Room added successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br> Zoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAt least one normal Zoom Rooms required.<br><br>\n**Error Code:** `300`<br>\nInvalid parent location id {location_id}.<br>\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n\n**Error Code:** `4801`<br>\nLocation not found:{location_id}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Add a Zoom Room',
      tags: ['Rooms'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            }),
          ),
          name: Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
          type: Schema.Literals([
            'ZoomRoom',
            'SchedulingDisplayOnly',
            'DigitalSignageOnly',
          ]).annotate({ description: 'Type of the Zoom Room. ' }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Optional**<br>Location ID of the lowest level location in the [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) where the Zoom Room is to be added. For instance if the structure of the location hierarchy is set up as “country, states, city, campus, building, floor”, a room can only be added under the floor level location. \n\nThis ID can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            }),
          ),
          name: Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
          type: Schema.Literals([
            'ZoomRoom',
            'SchedulingDisplayOnly',
            'DigitalSignageOnly',
          ]).annotate({ description: 'Type of the Zoom Room. ' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/account_profile',
    describeRoute({
      description:
        'Get details on the account profile of a Zoom Room. This information can only by accessed either by the Zoom Room Account Owner or a user with Zoom Rooms admin permission. To get information on an individual Room Profile, use [Get Zoom Room Profile API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/getzrprofile) instead.\n\n**Prerequisites:**<br>\n* Zoom account owner or Zoom Rooms admin permissions<br>\n\n**Scopes:** `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRAccountProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    basic: {
                      required_code_to_ext: true,
                      room_passcode: '12234',
                      support_email: 'abc123@someemailaddress.sbfj',
                      support_phone: '00222',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    basic: Schema.optionalKey(
                      Schema.Struct({
                        required_code_to_ext: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
                          }),
                        ),
                        room_passcode: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 16, {
                              expected: 'a string of at most 16 characters',
                            }),
                          ).annotate({
                            description:
                              '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
                          }),
                        ),
                        support_email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description: 'The email address used for reporting Zoom Room issues.',
                          }),
                        ),
                        support_phone: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The phone number used for reporting Zoom room issues.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    basic: Schema.optionalKey(
                      Schema.Struct({
                        required_code_to_ext: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
                          }),
                        ),
                        room_passcode: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 16, {
                              expected: 'a string of at most 16 characters',
                            }),
                          ).annotate({
                            description:
                              '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
                          }),
                        ),
                        support_email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description: 'The email address used for reporting Zoom Room issues.',
                          }),
                        ),
                        support_phone: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The phone number used for reporting Zoom room issues.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nZoom Room Account Profile returned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get Zoom Room account profile',
      tags: ['Rooms Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/account_profile',
    describeRoute({
      description:
        'Update information on the account profile of a Zoom Room. This information can only by accessed either by the Zoom Room Account Owner or a user with Zoom Rooms admin permission. To update information on an individual Room Profile, use [Update Zoom Room Profile API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/updatezrprofile) instead.\n\n**Prerequisites:**<br>\n* Zoom account owner or Zoom Rooms admin permissions<br>\n\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZRAccProfile',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nProfile updated successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update Zoom Room account profile',
      tags: ['Rooms Account'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basic: Schema.optionalKey(
            Schema.Struct({
              required_code_to_ext: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
                }),
              ),
              room_passcode: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 16, {
                    expected: 'a string of at most 16 characters',
                  }),
                ).annotate({
                  description:
                    '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
                }),
              ),
              support_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'The email address used for reporting Zoom Room issues.',
                }),
              ),
              support_phone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The phone number used for reporting Zoom room issues.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basic: Schema.optionalKey(
            Schema.Struct({
              required_code_to_ext: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Require code to exit out of the Zoom Rooms application to switch between other apps.\n',
                  }),
              ),
              room_passcode: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 16, {
                    expected: 'a string of at most 16 characters',
                  }),
                ).annotate({
                  description:
                    '1-16 digit number or characters used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or to sign out.',
                }),
              ),
              support_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'The email address used for reporting Zoom Room issues.',
                }),
              ),
              support_phone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The phone number used for reporting Zoom room issues.',
                }),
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
    describeRoute({
      description:
        'Get details on Account Settings of a Zoom Room. With this API, you can view either the **Account Meeting Settings** or the **Alert Settings** (Client Alert Settings and Notfication Settings) of the Zoom Rooms account. By default, only **Account Meeting Settings** are returned. To view only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:read:admin`<br><br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRAccountSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    client_alert: {
                      detect_bluetooth_microphone_error_alert: true,
                      detect_bluetooth_speaker_error_alert: true,
                      detect_camera_error_alert: true,
                      detect_microphone_error_alert: true,
                      detect_speaker_error_alert: true,
                    },
                    notification: {
                      audio_not_meet_usability_threshold: false,
                      battery_low_and_not_charging: false,
                      controller_scheduling_disconnected: false,
                      cpu_usage_high_detected: false,
                      mic_speaker_camera_disconnected: false,
                      network_unstable_detected: false,
                      sip_registration_failed: false,
                      zoom_room_display_disconnected: false,
                      zoom_room_offline: false,
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      zoom_rooms: Schema.optionalKey(
                        Schema.Struct({
                          allow_multiple_content_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                            }),
                          ),
                          audio_device_daily_auto_test: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                            }),
                          ),
                          auto_direct_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                            }),
                          ),
                          auto_start_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                            }),
                          ),
                          auto_stop_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                            }),
                          ),
                          count_attendees_number_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                            }),
                          ),
                          display_feedback_survey: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                            }),
                          ),
                          display_meeting_list: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                ' Show the same information on the TV that is shown on the controller.',
                            }),
                          ),
                          display_top_banner: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow to display room name, time and sharing key on the top portion of TV.',
                            }),
                          ),
                          email_address_prompt_before_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
                            }),
                          ),
                          encrypt_shared_screen_content: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Encrypt screen and content shared in meetings.',
                            }),
                          ),
                          hide_id_for_private_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                            }),
                          ),
                          make_room_alternative_host: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
                            }),
                          ),
                          secure_connection_channel: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable secure connection between Zoom Rooms computer and controller.',
                            }),
                          ),
                          send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                            }),
                          ),
                          show_alert_before_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                            }),
                          ),
                          show_call_history_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                            }),
                          ),
                          show_contact_list_on_controller: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                            }),
                          ),
                          show_non_video_participants: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                            }),
                          ),
                          start_airplay_manually: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                            }),
                          ),
                          start_airplay_mirroring: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                            }),
                          ),
                          support_join_3rd_party_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                            }),
                          ),
                          transform_meeting_to_private: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                            }),
                          ),
                          upcoming_meeting_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                            }),
                          ),
                          weekly_system_restart: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                            }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      client_alert: Schema.optionalKey(
                        Schema.Struct({
                          detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth microphone.',
                            }),
                          ),
                          detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth speaker.',
                            }),
                          ),
                          detect_camera_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a camera.',
                            }),
                          ),
                          detect_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with microphone.',
                            }),
                          ),
                          detect_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a speaker.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
                        }),
                      ),
                      digital_signage: Schema.optionalKey(
                        Schema.Struct({
                          banner: Schema.optionalKey(
                            Schema.Struct({
                              banner_room_name: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner room name.',
                                }),
                              ),
                              banner_sharing_key: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner sharing key.',
                                }),
                              ),
                              banner_time: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide time in the banner.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specifies the elements that you want to display in the top banner.',
                            }),
                          ),
                          display_period: Schema.optionalKey(
                            Schema.Struct({
                              start_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                              stop_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                            }),
                          ),
                          enable_digital_signage: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                            }),
                          ),
                          layout: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                            }),
                          ),
                          mute: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Sound of all contents will be muted if the value of this field is set to `true`.',
                            }),
                          ),
                          play_list: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                action: Schema.optionalKey(
                                  Schema.Literals(['add', 'update', 'delete']).annotate({
                                    description:
                                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                                  }),
                                ),
                                contents: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      content_id: Schema.optionalKey(
                                        Schema.String.annotate({ description: 'Content Id.' }),
                                      ),
                                      duration: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            'Duration for how long the content will be displayed.',
                                        }),
                                      ),
                                      id: Schema.optionalKey(Schema.String),
                                      name: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'Name of the content.',
                                        }),
                                      ),
                                      order: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Order of the content in the display.',
                                        }),
                                      ),
                                    }).annotate({ description: 'Content list.' }),
                                  ).check(Schema.isMaxLength(3)),
                                ),
                                end_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display end time for the content list in GMT.',
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Name of the content list.',
                                  }),
                                ),
                                start_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display start time for the content list in GMT.',
                                  }),
                                ),
                              }),
                            )
                              .check(Schema.isMaxLength(2))
                              .annotate({ description: 'Content list.' }),
                          ),
                        }),
                      ),
                      notification: Schema.optionalKey(
                        Schema.Struct({
                          audio_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result meets usability threshold.',
                            }),
                          ),
                          audio_not_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result does not meet usability threshold.',
                            }),
                          ),
                          battery_is_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the battery starts charging.',
                            }),
                          ),
                          battery_low_and_not_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                            }),
                          ),
                          battery_percentage: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                            }),
                          ),
                          controller_scheduling_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                            }),
                          ),
                          controller_scheduling_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Controller or Scheduling Display can be detected again.',
                            }),
                          ),
                          cpu_usage_high_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when CPU usage is above 90%.',
                            }),
                          ),
                          mic_speaker_camera_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                            }),
                          ),
                          mic_speaker_camera_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is reconnected.',
                            }),
                          ),
                          network_unstable_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when low bandwidth network is detected',
                            }),
                          ),
                          sip_registration_failed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when SIP registration stops working. ',
                            }),
                          ),
                          sip_registration_re_enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert after the SIP registration is re-enabled.',
                            }),
                          ),
                          zoom_room_come_back_online: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Zoom Room is online after previously being offline.',
                            }),
                          ),
                          zoom_room_display_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the TV display is disconnected',
                            }),
                          ),
                          zoom_room_offline: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                            }),
                          ),
                        }).annotate({
                          description:
                            '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      zoom_rooms: Schema.optionalKey(
                        Schema.Struct({
                          allow_multiple_content_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                            }),
                          ),
                          audio_device_daily_auto_test: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                            }),
                          ),
                          auto_direct_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                            }),
                          ),
                          auto_start_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                            }),
                          ),
                          auto_stop_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                            }),
                          ),
                          count_attendees_number_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                            }),
                          ),
                          display_feedback_survey: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                            }),
                          ),
                          display_meeting_list: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                ' Show the same information on the TV that is shown on the controller.',
                            }),
                          ),
                          display_top_banner: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow to display room name, time and sharing key on the top portion of TV.',
                            }),
                          ),
                          email_address_prompt_before_recording: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
                            }),
                          ),
                          encrypt_shared_screen_content: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Encrypt screen and content shared in meetings.',
                            }),
                          ),
                          hide_id_for_private_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                            }),
                          ),
                          make_room_alternative_host: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
                            }),
                          ),
                          secure_connection_channel: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable secure connection between Zoom Rooms computer and controller.',
                            }),
                          ),
                          send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                            }),
                          ),
                          show_alert_before_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                            }),
                          ),
                          show_call_history_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                            }),
                          ),
                          show_contact_list_on_controller: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                            }),
                          ),
                          show_non_video_participants: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                            }),
                          ),
                          start_airplay_manually: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                            }),
                          ),
                          start_airplay_mirroring: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                            }),
                          ),
                          support_join_3rd_party_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                            }),
                          ),
                          transform_meeting_to_private: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                            }),
                          ),
                          upcoming_meeting_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                            }),
                          ),
                          weekly_system_restart: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                            }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      client_alert: Schema.optionalKey(
                        Schema.Struct({
                          detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth microphone.',
                            }),
                          ),
                          detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth speaker.',
                            }),
                          ),
                          detect_camera_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a camera.',
                            }),
                          ),
                          detect_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with microphone.',
                            }),
                          ),
                          detect_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a speaker.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
                        }),
                      ),
                      digital_signage: Schema.optionalKey(
                        Schema.Struct({
                          banner: Schema.optionalKey(
                            Schema.Struct({
                              banner_room_name: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner room name.',
                                }),
                              ),
                              banner_sharing_key: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner sharing key.',
                                }),
                              ),
                              banner_time: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide time in the banner.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specifies the elements that you want to display in the top banner.',
                            }),
                          ),
                          display_period: Schema.optionalKey(
                            Schema.Struct({
                              start_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                              stop_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                            }),
                          ),
                          enable_digital_signage: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                            }),
                          ),
                          layout: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                            }),
                          ),
                          mute: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Sound of all contents will be muted if the value of this field is set to `true`.',
                            }),
                          ),
                          play_list: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                action: Schema.optionalKey(
                                  Schema.Literals(['add', 'update', 'delete']).annotate({
                                    description:
                                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                                  }),
                                ),
                                contents: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      content_id: Schema.optionalKey(
                                        Schema.String.annotate({ description: 'Content Id.' }),
                                      ),
                                      duration: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            'Duration for how long the content will be displayed.',
                                        }),
                                      ),
                                      id: Schema.optionalKey(Schema.String),
                                      name: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'Name of the content.',
                                        }),
                                      ),
                                      order: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Order of the content in the display.',
                                        }),
                                      ),
                                    }).annotate({ description: 'Content list.' }),
                                  ).check(Schema.isMaxLength(3)),
                                ),
                                end_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display end time for the content list in GMT.',
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Name of the content list.',
                                  }),
                                ),
                                start_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display start time for the content list in GMT.',
                                  }),
                                ),
                              }),
                            )
                              .check(Schema.isMaxLength(2))
                              .annotate({ description: 'Content list.' }),
                          ),
                        }),
                      ),
                      notification: Schema.optionalKey(
                        Schema.Struct({
                          audio_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result meets usability threshold.',
                            }),
                          ),
                          audio_not_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result does not meet usability threshold.',
                            }),
                          ),
                          battery_is_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the battery starts charging.',
                            }),
                          ),
                          battery_low_and_not_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                            }),
                          ),
                          battery_percentage: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                            }),
                          ),
                          controller_scheduling_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                            }),
                          ),
                          controller_scheduling_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Controller or Scheduling Display can be detected again.',
                            }),
                          ),
                          cpu_usage_high_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when CPU usage is above 90%.',
                            }),
                          ),
                          mic_speaker_camera_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                            }),
                          ),
                          mic_speaker_camera_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is reconnected.',
                            }),
                          ),
                          network_unstable_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when low bandwidth network is detected',
                            }),
                          ),
                          sip_registration_failed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when SIP registration stops working. ',
                            }),
                          ),
                          sip_registration_re_enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert after the SIP registration is re-enabled.',
                            }),
                          ),
                          zoom_room_come_back_online: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Zoom Room is online after previously being offline.',
                            }),
                          ),
                          zoom_room_display_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the TV display is disconnected',
                            }),
                          ),
                          zoom_room_offline: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                            }),
                          ),
                        }).annotate({
                          description:
                            '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nZR Account Settings returned successfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get Zoom Room account settings',
      tags: ['Rooms Account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setting_type: Schema.Literals(['meeting', 'alert']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('meeting')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/account_settings',
    describeRoute({
      description:
        'Update account settings applied for Zoom Rooms in a Zoom account. With this API, you can update either the **Account Meeting Settings** or the **Alert Settings** (Client Alert Settings and Notfication Settings) of the Zoom Rooms account by specifying the required setting type in the `setting_type` parameter. To update only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter and to update only **Account Meeting Settings**, specify `meeting` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:write:admin`<br> \n\n  **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZoomRoomAccSettings',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nSettings updated successfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update Zoom Room account settings',
      tags: ['Rooms Account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setting_type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('meeting')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                allow_multiple_content_sharing: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                  }),
                ),
                audio_device_daily_auto_test: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                  }),
                ),
                auto_direct_sharing: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                  }),
                ),
                auto_start_scheduled_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                  }),
                ),
                auto_stop_scheduled_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                  }),
                ),
                count_attendees_number_in_room: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                  }),
                ),
                display_feedback_survey: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                  }),
                ),
                display_meeting_list: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      ' Show the same information on the TV that is shown on the controller.',
                  }),
                ),
                display_top_banner: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow to display room name, time and sharing key on the top portion of TV.',
                  }),
                ),
                email_address_prompt_before_recording: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
                  }),
                ),
                encrypt_shared_screen_content: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Encrypt screen and content shared in meetings.',
                  }),
                ),
                hide_id_for_private_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                  }),
                ),
                make_room_alternative_host: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
                  }),
                ),
                secure_connection_channel: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable secure connection between Zoom Rooms computer and controller.',
                  }),
                ),
                send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                  }),
                ),
                show_alert_before_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                  }),
                ),
                show_call_history_in_room: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                  }),
                ),
                show_contact_list_on_controller: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                  }),
                ),
                show_non_video_participants: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                  }),
                ),
                start_airplay_manually: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                  }),
                ),
                support_join_3rd_party_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                  }),
                ),
                transform_meeting_to_private: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                  }),
                ),
                upcoming_meeting_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                  }),
                ),
                weekly_system_restart: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                  }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            client_alert: Schema.optionalKey(
              Schema.Struct({
                detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a bluetooth microphone.',
                  }),
                ),
                detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a bluetooth speaker.',
                  }),
                ),
                detect_camera_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a camera.',
                  }),
                ),
                detect_microphone_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with microphone.',
                  }),
                ),
                detect_speaker_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a speaker.',
                  }),
                ),
              }).annotate({
                description:
                  'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              }),
            ),
            digital_signage: Schema.optionalKey(
              Schema.Struct({
                banner: Schema.optionalKey(
                  Schema.Struct({
                    banner_room_name: Schema.optionalKey(Schema.Boolean),
                    banner_sharing_key: Schema.optionalKey(Schema.Boolean),
                    banner_time: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                display_period: Schema.optionalKey(
                  Schema.Struct({
                    start_displaying_content: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                      }),
                    ),
                    stop_displaying_content: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  }),
                ),
                enable_digital_signage: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                  }),
                ),
                layout: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  }),
                ),
                mute: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Sound of all contents will be muted if the value of this field is set to `true`.',
                  }),
                ),
                play_list: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      action: Schema.optionalKey(
                        Schema.Literals(['add', 'update', 'delete']).annotate({
                          description:
                            'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                        }),
                      ),
                      contents: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            action: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                              }),
                            ),
                            content_id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Content Id.' }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Name of the content.' }),
                            ),
                            order: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Order of the content in the display.',
                              }),
                            ),
                          }).annotate({ description: 'Content list.' }),
                        ).check(Schema.isMaxLength(3)),
                      ),
                      end_time: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Specify the display end time for the content list in GMT.',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of the content list.' }),
                      ),
                      start_time: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Specify the display start time for the content list in GMT.',
                        }),
                      ),
                    }),
                  )
                    .check(Schema.isMaxLength(2))
                    .annotate({ description: 'Content list.' }),
                ),
              }),
            ),
            notification: Schema.optionalKey(
              Schema.Struct({
                audio_meet_usability_threshold: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the audio echo test result meets usability threshold.',
                  }),
                ),
                audio_not_meet_usability_threshold: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the audio echo test result does not meet usability threshold.',
                  }),
                ),
                battery_is_charging: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the battery starts charging.',
                  }),
                ),
                battery_low_and_not_charging: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                  }),
                ),
                battery_percentage: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                  }),
                ),
                controller_scheduling_disconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                  }),
                ),
                controller_scheduling_reconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the Controller or Scheduling Display can be detected again.',
                  }),
                ),
                cpu_usage_high_detected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when CPU usage is above 90%.',
                  }),
                ),
                mic_speaker_camera_disconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                  }),
                ),
                mic_speaker_camera_reconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the mic, speaker or camera is reconnected.',
                  }),
                ),
                network_stable_detected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the network is stable.',
                  }),
                ),
                network_unstable_detected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when low bandwidth network is detected',
                  }),
                ),
                sip_registration_failed: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when SIP registration stops working. ',
                  }),
                ),
                sip_registration_re_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert after the SIP registration is re-enabled.',
                  }),
                ),
                zoom_room_come_back_online: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the Zoom Room is online after previously being offline.',
                  }),
                ),
                zoom_room_display_disconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the TV display is disconnected',
                  }),
                ),
                zoom_room_offline: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                  }),
                ),
              }).annotate({
                description:
                  '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                allow_multiple_content_sharing: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                    }),
                ),
                audio_device_daily_auto_test: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                    }),
                ),
                auto_direct_sharing: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                    }),
                ),
                auto_start_scheduled_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                    }),
                ),
                auto_stop_scheduled_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                    }),
                ),
                count_attendees_number_in_room: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                    }),
                ),
                display_feedback_survey: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                    }),
                ),
                display_meeting_list: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        ' Show the same information on the TV that is shown on the controller.',
                    }),
                ),
                display_top_banner: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow to display room name, time and sharing key on the top portion of TV.',
                    }),
                ),
                email_address_prompt_before_recording: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow in-room participants to input email address where they can recieve the recording before starting a recording if the meeting was created on the Scheduling Display or if it was started using the "Meet Now" option.',
                    }),
                ),
                encrypt_shared_screen_content: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Encrypt screen and content shared in meetings.' }),
                ),
                hide_id_for_private_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                    }),
                ),
                make_room_alternative_host: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Set [Zoom Rooms as the alternative host](https://support.zoom.us/hc/en-us/articles/203614149-Zoom-Rooms-as-Alternative-Host).\n',
                    }),
                ),
                secure_connection_channel: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable secure connection between Zoom Rooms computer and controller.',
                    }),
                ),
                send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                    }),
                ),
                show_alert_before_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                    }),
                ),
                show_call_history_in_room: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                    }),
                ),
                show_contact_list_on_controller: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                    }),
                ),
                show_non_video_participants: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                    }),
                ),
                start_airplay_manually: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                    }),
                ),
                support_join_3rd_party_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                    }),
                ),
                transform_meeting_to_private: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                    }),
                ),
                upcoming_meeting_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                    }),
                ),
                weekly_system_restart: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                    }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            client_alert: Schema.optionalKey(
              Schema.Struct({
                detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a bluetooth microphone.',
                    }),
                ),
                detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a bluetooth speaker.',
                    }),
                ),
                detect_camera_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a camera.',
                    }),
                ),
                detect_microphone_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with microphone.',
                    }),
                ),
                detect_speaker_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a speaker.',
                    }),
                ),
              }).annotate({
                description:
                  'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              }),
            ),
            digital_signage: Schema.optionalKey(
              Schema.Struct({
                banner: Schema.optionalKey(
                  Schema.Struct({
                    banner_room_name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    banner_sharing_key: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    banner_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  }),
                ),
                display_period: Schema.optionalKey(
                  Schema.Struct({
                    start_displaying_content: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                        }),
                    ),
                    stop_displaying_content: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                        }),
                    ),
                  }).annotate({
                    description:
                      'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  }),
                ),
                enable_digital_signage: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                    }),
                ),
                layout: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  }),
                ),
                mute: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Sound of all contents will be muted if the value of this field is set to `true`.',
                    }),
                ),
                play_list: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          action: Schema.optionalKey(
                            Schema.Literals(['add', 'update', 'delete']).annotate({
                              description:
                                'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                            }),
                          ),
                          contents: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    action: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      }),
                                    ),
                                    content_id: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Content Id.' }),
                                    ),
                                    duration: Schema.optionalKey(
                                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt())
                                        .annotate({
                                          description:
                                            'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                        }),
                                    ),
                                    id: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      }),
                                    ),
                                    name: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Name of the content.',
                                      }),
                                    ),
                                    order: Schema.optionalKey(
                                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt())
                                        .annotate({
                                          description: 'Order of the content in the display.',
                                        }),
                                    ),
                                  }).annotate({ description: 'Content list.' }),
                                ).check(Schema.isMaxLength(3)),
                              ),
                            ),
                          ),
                          end_time: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify the display end time for the content list in GMT.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the content list.' }),
                          ),
                          start_time: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify the display start time for the content list in GMT.',
                            }),
                          ),
                        }),
                      ).check(Schema.isMaxLength(2)),
                    ),
                  ).annotate({ description: 'Content list.' }),
                ),
              }),
            ),
            notification: Schema.optionalKey(
              Schema.Struct({
                audio_meet_usability_threshold: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the audio echo test result meets usability threshold.',
                    }),
                ),
                audio_not_meet_usability_threshold: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the audio echo test result does not meet usability threshold.',
                    }),
                ),
                battery_is_charging: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when the battery starts charging.' }),
                ),
                battery_low_and_not_charging: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                    }),
                ),
                battery_percentage: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                  }),
                ),
                controller_scheduling_disconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                    }),
                ),
                controller_scheduling_reconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the Controller or Scheduling Display can be detected again.',
                    }),
                ),
                cpu_usage_high_detected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when CPU usage is above 90%.' }),
                ),
                mic_speaker_camera_disconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                    }),
                ),
                mic_speaker_camera_reconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert when the mic, speaker or camera is reconnected.',
                    }),
                ),
                network_stable_detected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when the network is stable.' }),
                ),
                network_unstable_detected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert when low bandwidth network is detected',
                    }),
                ),
                sip_registration_failed: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert when SIP registration stops working. ',
                    }),
                ),
                sip_registration_re_enabled: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert after the SIP registration is re-enabled.',
                    }),
                ),
                zoom_room_come_back_online: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the Zoom Room is online after previously being offline.',
                    }),
                ),
                zoom_room_display_disconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when the TV display is disconnected' }),
                ),
                zoom_room_offline: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                    }),
                ),
              }).annotate({
                description:
                  '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/digital_signage',
    describeRoute({
      description:
        'List information about existing [Zoom Rooms digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage) content in a Zoom account.<br> You can also access this information by logging into your Zoom account in the Zoom web portal and visiting the [Digital Signage Content](https://zoom.us/digitalsignage#/) page listed under **Room Management**.\n\n**Prerequisites:**\n* Pro or a higher account with Zoom Rooms.\n* Existing content files or folder in [Digital Signage Content](https://zoom.us/digitalsignage#/) page.\n\n\n',
      operationId: 'listDigitalSignageContent',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    contents: [
                      { id: 'sWbbbb535LQ', name: 'Marketing_Folder' },
                      { id: '9N333khdhfgiafg', name: 'BackgroundImage.png' },
                    ],
                    next_page_token: '',
                    page_size: 30,
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the content or the folder. ',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Name of the content file or the folder.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    contents: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the content or the folder. ',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Name of the content file or the folder.',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nList returned.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n* Zoom Room subscription was not found. Try again after purchasing a Zoom Room subscription.\n* Access restricted.',
        },
      },
      summary: 'List digital signage contents',
      tags: ['Rooms'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          folder_id: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/events',
    describeRoute({
      description:
        'Display or hide E911 emergency alert text content from [Zoom Rooms digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage).\n\n**Scope:** `room:write:admin`\n\n**Prerequisites:**<br>\n* [Zoom Rooms](https://zoom.us/zoomrooms/software) 5.3.0 or higher\n* Zoom Rooms digital signage must be [enabled](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-Digital-Signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd)\n',
      operationId: 'manageE911signage',
      responses: {
        '202': {
          content: {
            'application/json': {
              examples: { response: { value: { event_id: '6354hgfsdj34' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    event_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique identifier of the event related to the content being displayed. This field is only returned if you provided `zoomroom.emergency_alert_displayed` as the value of the `method` parameter.\n\nSave this response value and provide it as the value of the `event_id` request parameter when you need to remove the alert content using `zoomroom.emergency_alert_removed` method.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    event_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Unique identifier of the event related to the content being displayed. This field is only returned if you provided `zoomroom.emergency_alert_displayed` as the value of the `method` parameter.\n\nSave this response value and provide it as the value of the `event_id` request parameter when you need to remove the alert content using `zoomroom.emergency_alert_removed` method.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `202` <br>',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` <br>\n\n**Error Code:** `200` <br> Access restricted. <br><br>\n**Error Code:** `300`\nEvent id is required.<br>\nInvalid value submitted for Target Ids. Provide a valid Target Id associated with the Target type.',
        },
      },
      summary: 'Update E911 digital signage',
      tags: ['Rooms'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            method: Schema.optionalKey(
              Schema.Literal('zoomroom.emergency_alert_displayed').annotate({
                description:
                  'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
              }),
            ),
            params: Schema.optionalKey(
              Schema.Struct({
                content: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Provide the content to be displayed. ' }),
                ),
                target_ids: Schema.optionalKey(
                  Schema.Array(Schema.String)
                    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                    .annotate({
                      description:
                        "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
                    }),
                ),
                target_type: Schema.optionalKey(
                  Schema.Literals(['account', 'location', 'room']).annotate({
                    description:
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                  }),
                ),
              }),
            ),
          }).annotate({
            description:
              'Provide this request body to set and display the emergency alert content. ',
          }),
          Schema.Struct({
            method: Schema.optionalKey(
              Schema.Literal('zoomroom.emergency_alert_removed').annotate({
                description:
                  'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
              }),
            ),
            params: Schema.optionalKey(
              Schema.Struct({
                event_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the event. ' }),
                ),
                target_ids: Schema.optionalKey(
                  Schema.Array(Schema.String)
                    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
                    .annotate({
                      description:
                        "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
                    }),
                ),
                target_type: Schema.optionalKey(
                  Schema.Literals(['account', 'location', 'room']).annotate({
                    description:
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                  }),
                ),
              }),
            ),
          }).annotate({
            description:
              "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            method: Schema.optionalKey(
              Schema.Literal('zoomroom.emergency_alert_displayed').annotate({
                description:
                  'To display the emergency content on the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_displayed`.',
              }),
            ),
            params: Schema.optionalKey(
              Schema.Struct({
                content: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Provide the content to be displayed. ' }),
                ),
                target_ids: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String).check(
                        Schema.isMinLength(1),
                        Schema.isMaxLength(10),
                      ),
                    ),
                  ).annotate({
                    description:
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to display the alert content on all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to display the alert content on all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to display the alert content on a specific Zoom Rooms' display.",
                  }),
                ),
                target_type: Schema.optionalKey(
                  Schema.Literals(['account', 'location', 'room']).annotate({
                    description:
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                  }),
                ),
              }),
            ),
          }).annotate({
            description:
              'Provide this request body to set and display the emergency alert content. ',
          }),
          Schema.Struct({
            method: Schema.optionalKey(
              Schema.Literal('zoomroom.emergency_alert_removed').annotate({
                description:
                  'To remove the emergency content from the Zoom Rooms digital signage display, set the value of this field to be `zoomroom.emergency_alert_removed`.',
              }),
            ),
            params: Schema.optionalKey(
              Schema.Struct({
                event_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Unique identifier of the event. ' }),
                ),
                target_ids: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String).check(
                        Schema.isMinLength(1),
                        Schema.isMaxLength(10),
                      ),
                    ),
                  ).annotate({
                    description:
                      "Provide one of the following IDs associated with the Zoom Room.<br>\n\n* `accountId`: Account ID of the Zoom account.<br> Provide account ID as the value of this field to remove the alert content from all Zoom Rooms' displays in the account.<br><br>\n* `locationId`: Location ID. Get the value of this field by calling [List Zoom Rooms Locations API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations).<br>Provide location ID as the value of this field to remove the alert content from all Zoom Rooms' displays listed in the specified location.<br><br>\n* `roomId`: Unique identifier of the Zoom Room. Get the value of this field by calling [List Zoom Rooms API](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms/listzoomrooms). Provide room ID as the value of this field to remove the alert content from a specific Zoom Rooms' display.",
                  }),
                ),
                target_type: Schema.optionalKey(
                  Schema.Literals(['account', 'location', 'room']).annotate({
                    description:
                      'Provide one of the following values for this field that is associated to the value you entered in the `target_ids` field. <br>\n* `account`\n* `location`\n* `room`',
                  }),
                ),
              }),
            ),
          }).annotate({
            description:
              "Provide this request body to remove the emergency alert content. Note that there won't be a response body for this request.",
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations',
    describeRoute({
      description:
        'A Zoom account owner or a Zoom Room administrator can establish a [location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) to help manage Zoom Rooms that are spread among a variety of locations. Use this API to list the different location types used for Zoom Rooms in an account.<br><br>\n**Prerequisites:**\n* Account owner or admin permissions.\n* Zoom Rooms Version 4.0 or higher<br><br>\n**Scopes:** `room:read:admin`<br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listZRLocations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "page_size": 30,\n  "next_page_token": "",\n  "locations": [\n    {\n      "id": "AAAAAAAAAA",\n      "name": "Country/Region1",\n      "parent_location_id": "I-qsfdUbbbbg",\n      "type": "country"\n    },\n    {\n      "id": "BBBBBBBB",\n      "name": "State1",\n      "parent_location_id": "AAAAAAAAAA",\n      "type": "state"\n    },\n    {\n      "id": "ccccddddd,\n      "name": "City1",\n      "parent_location_id": "BBBBBBBB",\n      "type": "city"\n    },\n    {\n      "id": "fgaajfjfhgjgjgjg",\n      "name": "Campus1",\n      "parent_location_id": "ccccddddd,\n      "type": "campus"\n    },\n    {\n      "id": "YQGK12344",\n      "name": "Building1",\n      "parent_location_id": "fgaajfjfhgjgjgjg",\n      "type": "building"\n    },\n    {\n      "id": "uUbbbbbbbb",\n      "name": "Floor1",\n      "parent_location_id": "YQGK12344",\n      "type": "floor"\n    }\n  ]\n}',
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    locations: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique Identifier of the location.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the location.' }),
                          ),
                          parent_location_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'ID (Unique Identifier) of the parent location. For instance, if a Zoom Room is located in Floor 1 of Building A, the location of Building A will be the parent location of Floor 1 and the parent_location_id of Floor 1 will be the ID of Building A.<br>\nThe value of parent_location_id of the top-level location (country) is the Account ID of the Zoom account.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'country',
                              'states',
                              'city',
                              'campus',
                              'building',
                              'floor',
                            ]).annotate({
                              description:
                                'The type of location. The value can be one of the following:\n`country`, `states`, `city`, `campus`, `building`, `floor`. ',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    locations: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique Identifier of the location.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the location.' }),
                          ),
                          parent_location_id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'ID (Unique Identifier) of the parent location. For instance, if a Zoom Room is located in Floor 1 of Building A, the location of Building A will be the parent location of Floor 1 and the parent_location_id of Floor 1 will be the ID of Building A.<br>\nThe value of parent_location_id of the top-level location (country) is the Account ID of the Zoom account.',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.Literals([
                              'country',
                              'states',
                              'city',
                              'campus',
                              'building',
                              'floor',
                            ]).annotate({
                              description:
                                'The type of location. The value can be one of the following:\n`country`, `states`, `city`, `campus`, `building`, `floor`. ',
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      }),
                    ),
                    page_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The number of records returned within a single API call.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nZoom Room locations listed successfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\n**Error Code:** `300`<br>\nLocation type not exist.<br>\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n\n**Error Code:** `4801`<br>\n Location not found:{parent_location_id}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List Zoom Room locations',
      tags: ['Rooms Location'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_location_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          next_page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rooms/locations',
    describeRoute({
      description:
        'Add a location to the [location hierarchial structure(s)](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) of Zoom Rooms in an account.\n\n**Prerequisites:**\n* Account owner or admin permissions.\n* Zoom Rooms Version 4.0 or higher<br><br>\n**Scopes:** `room:write:admin`<br> \n\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'addAZRLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: 'sedo534pis',
                    name: 'San Jose City',
                    parent_location_id: 'gdrgre54t5th',
                    type: 'City',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Location ID: Unique Identifier of the location that was added.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the location.' }),
                    ),
                    parent_location_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique Identifier of the parent location.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([
                        'country',
                        'states',
                        'city',
                        'campus',
                        'building',
                        'floor',
                      ]).annotate({
                        description:
                          'Type of location. The value should be one of the following:<br>\n`country`, `states`, `city`, `campus`, `building`, `floor`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Location ID: Unique Identifier of the location that was added.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the location.' }),
                    ),
                    parent_location_id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Unique Identifier of the parent location.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.Literals([
                        'country',
                        'states',
                        'city',
                        'campus',
                        'building',
                        'floor',
                      ]).annotate({
                        description:
                          'Type of location. The value should be one of the following:<br>\n`country`, `states`, `city`, `campus`, `building`, `floor`.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**<br>\nLocation added successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br><br>\n**Error Code:** `300`<br>\nLocation name already exists. Try a different location name.<br>\nInvalid parent location id {parent_location_id}\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `4801`<br>\nLocation not exist {parent_location_id}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Add a location',
      tags: ['Rooms Location'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
            }),
          ),
          parent_location_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Name of the location. The name must be unique and shouldn't have already been used in the same account.",
            }),
          ),
          parent_location_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The location ID of the location that is a level higher from the location that is being added.<br><br> For example, to add a City named "City 1" as the child location under a State named "State 1", you must provide the location ID of "State 1". This can be retrieved using the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations/structure',
    describeRoute({
      description:
        'Get the [location hierarchial structure(s)](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) applied on the Zoom Rooms in an account.<br><br>\n**Prerequisites:**<br>\n* Zoom Rooms version 4.0 or higher\n* Account owner or admin permissions<br>\n**Scopes:** `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'getZRLocationStructure',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    structures: ['country', 'state', 'city', 'campus', 'building', 'floor', 'room'],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    structures: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Hierarchial structure array of the Zoom Rooms location.',
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    structures: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Hierarchial structure array of the Zoom Rooms location.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nZoom Rooms location structure returned successfully.<br>\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get Zoom Room location structure',
      tags: ['Rooms Location'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/locations/structure',
    describeRoute({
      description:
        'Update the [location hierarchial structure(s)](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) applied on the Zoom Rooms in an account.<br><br>\n**Prerequisites:**<br>\n* Zoom Rooms version 4.0 or higher\n* Account owner or admin permissions<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZoomRoomsLocationStructure',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nLocation Structure updated successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `2100`<br>\nThis sub account has no sip trunk plan',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `2001` This account does not exist or does not belong to this master account.<br>This account does not exist or does not belong to you.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update Zoom Rooms location structure',
      tags: ['Rooms Location'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          structures: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          structures: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({
              description:
                'Location Structure. The value can be either one or a combination of the following strings separated by comma:\n`country`, `state`, `city`, `campus`, `building`, `floor`',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations/:locationId',
    describeRoute({
      description:
        'Each location type of the [Zoom Rooms location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) has a profile page that includes information such as name of the location, address, support email, etc. Use this API to retrieve information about a specific Zoom Rooms location type such as information about the city where the Zoom Rooms is located.\n\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:read:admin`<br> \n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRLocationProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    basic: {
                      description: 'This Zoom Rooms is located in Kathmandu.',
                      name: 'Kathmandu',
                      required_code_to_ext: true,
                      room_passcode: '12234',
                      support_email: 'abb123@123',
                      support_phone: '00222',
                      timezone: 'Asia/Kathmandu',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    basic: Schema.optionalKey(
                      Schema.Struct({
                        address: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Address' }),
                        ),
                        'description ': Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Description about the location.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the location type.' }),
                        ),
                        required_code_to_ext: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
                          }),
                        ),
                        room_passcode: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 16, {
                              expected: 'a string of at most 16 characters',
                            }),
                          ).annotate({
                            description:
                              '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
                          }),
                        ),
                        support_email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description:
                              'The email address to be used for reporting Zoom Room issues.\n',
                          }),
                        ),
                        support_phone: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The phone number to be used for reporting Zoom Room issues.\n',
                          }),
                        ),
                        timezone: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Timezone (only returned for location type - city).',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    basic: Schema.optionalKey(
                      Schema.Struct({
                        address: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Address' }),
                        ),
                        'description ': Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Description about the location.',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the location type.' }),
                        ),
                        required_code_to_ext: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
                          }),
                        ),
                        room_passcode: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 16, {
                              expected: 'a string of at most 16 characters',
                            }),
                          ).annotate({
                            description:
                              '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
                          }),
                        ),
                        support_email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description:
                              'The email address to be used for reporting Zoom Room issues.\n',
                          }),
                        ),
                        support_phone: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The phone number to be used for reporting Zoom Room issues.\n',
                          }),
                        ),
                        timezone: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Timezone (only returned for location type - city).',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nZoom Rooms Location Profile returned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.<br>\n\n\n\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `4801`<br>\nLocation not found: {locationId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get Zoom Room location profile',
      tags: ['Rooms Location'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/locations/:locationId',
    describeRoute({
      description:
        'Each location type of the [Zoom Rooms location hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) has a profile page that includes information such as name of the location, address, support email, etc. Use this API to update information about a specific Zoom Rooms location type such as information about the city where the Zoom Rooms is located.\n\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:write:admin`<br> \n\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZRLocationProfile',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update Zoom Room location profile',
      tags: ['Rooms Location'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basic: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Address. Can only be updated for Campus and Building.',
                }),
              ),
              'description ': Schema.optionalKey(
                Schema.String.annotate({ description: 'Description about the location.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the location type.' }),
              ),
              required_code_to_ext: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
                }),
              ),
              room_passcode: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 16, {
                    expected: 'a string of at most 16 characters',
                  }),
                ).annotate({
                  description:
                    '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
                }),
              ),
              support_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'The email address to be used for reporting Zoom Room issues.\n',
                }),
              ),
              support_phone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The phone number to be used for reporting Zoom Room issues.\n',
                }),
              ),
              timezone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Timezone (can only be updated for location type - city).',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basic: Schema.optionalKey(
            Schema.Struct({
              address: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Address. Can only be updated for Campus and Building.',
                }),
              ),
              'description ': Schema.optionalKey(
                Schema.String.annotate({ description: 'Description about the location.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the location type.' }),
              ),
              required_code_to_ext: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Require code to exit out of your Zoom Rooms application to switch between other apps.\n',
                  }),
              ),
              room_passcode: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 16, {
                    expected: 'a string of at most 16 characters',
                  }),
                ).annotate({
                  description:
                    '1-16 digit number or characters that is used to secure your Zoom Rooms application.',
                }),
              ),
              support_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'The email address to be used for reporting Zoom Room issues.\n',
                }),
              ),
              support_phone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The phone number to be used for reporting Zoom Room issues.\n',
                }),
              ),
              timezone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Timezone (can only be updated for location type - city).',
                }),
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
    describeRoute({
      description:
        'An account owner of a Zoom account can establish a [Zoom Rooms Location Hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) to better organize Zoom Rooms spread accross various location. The location can be structured in a hierarchy with Country being the top-level location, followed by city, campus, building, and floor. The location in the lower level in the hierarchy is considered as a child of the location that is a level above in the hierarchy. Use this API to change the parent location of a child location. <br><br> For instance, if the location hierarchy is structured in a way where there are two campuses (Campus 1, and Campus 2) in a City and Campus 1 consists of a building named Building 1 with a floor where Zoom Rooms are located, and you would like to rearrange the structure so that Building 1 along with its child locations (floor and Zoom Rooms) are relocated directly under Campus 2 instead of Campus 1, you must provide the location ID of Building 1 in the path parameter of this request and the location ID of Campus 2 as the value of `parent_location_id` in the  request body.<br><br>\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:write:admin`<br><br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'changeParentLocation',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nLocation assigned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br> Zoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\n**Error Code:** `300`<br> Invalid parent location id {parent_location_id}',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `4801`<br> Location not found:{parent_location_id}.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Change the assigned parent location',
      tags: ['Rooms Location'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_location_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_location_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Location ID of the new Parent Location under which you the child location will be positioned. This can be retrieved from the [List Zoom Room Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/locations/:locationId/settings',
    describeRoute({
      description:
        'Get information on meeting or alert settings applied to Zoom Rooms located in a specific location. By default, only **Meeting Settings** are returned. To view only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRLocationSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    client_alert: {
                      detect_bluetooth_microphone_error_alert: true,
                      detect_bluetooth_speaker_error_alert: true,
                      detect_camera_error_alert: true,
                      detect_microphone_error_alert: true,
                      detect_speaker_error_alert: true,
                    },
                    notification: {
                      audio_not_meet_usability_threshold: false,
                      battery_low_and_not_charging: false,
                      controller_scheduling_disconnected: false,
                      cpu_usage_high_detected: false,
                      mic_speaker_camera_disconnected: false,
                      network_unstable_detected: false,
                      sip_registration_failed: false,
                      zoom_room_display_disconnected: false,
                      zoom_room_offline: false,
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      meeting_security: Schema.optionalKey(
                        Schema.Struct({
                          encryption_type: Schema.optionalKey(
                            Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                              description:
                                'Specifies whether enhanced encryption or [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) is being used when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            }),
                          ),
                          end_to_end_encrypted_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allows use of end-to-end encryption for meetings. If set to `true`, the encryption type is specified in `encryption_type` field.',
                            }),
                          ),
                        }),
                      ),
                      zoom_rooms: Schema.optionalKey(
                        Schema.Struct({
                          allow_multiple_content_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                            }),
                          ),
                          audio_device_daily_auto_test: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                            }),
                          ),
                          auto_accept_incoming_call_and_fecc: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
                            }),
                          ),
                          auto_direct_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                            }),
                          ),
                          auto_start_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                            }),
                          ),
                          auto_stop_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                            }),
                          ),
                          count_attendees_number_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                            }),
                          ),
                          display_feedback_survey: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                            }),
                          ),
                          display_meeting_list: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                ' Show the same information on the TV that is shown on the controller.',
                            }),
                          ),
                          display_top_banner: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow to display room name, time and sharing key on the top portion of TV.',
                            }),
                          ),
                          encrypt_shared_screen_content: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Encrypt screen and content shared in meetings.',
                            }),
                          ),
                          hide_id_for_private_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                            }),
                          ),
                          hide_self_view: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
                            }),
                          ),
                          lock_speaker_volume_control: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
                            }),
                          ),
                          send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                            }),
                          ),
                          show_alert_before_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                            }),
                          ),
                          show_call_history_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                            }),
                          ),
                          show_contact_list_on_controller: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                            }),
                          ),
                          show_non_video_participants: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                            }),
                          ),
                          start_airplay_manually: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                            }),
                          ),
                          start_airplay_mirroring: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                            }),
                          ),
                          start_hdmi_content_share_manualy: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
                            }),
                          ),
                          support_join_3rd_party_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                            }),
                          ),
                          transform_meeting_to_private: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                            }),
                          ),
                          upcoming_meeting_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                            }),
                          ),
                          voice_commands: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
                            }),
                          ),
                          weekly_system_restart: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                            }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      client_alert: Schema.optionalKey(
                        Schema.Struct({
                          detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth microphone.',
                            }),
                          ),
                          detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth speaker.',
                            }),
                          ),
                          detect_camera_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a camera.',
                            }),
                          ),
                          detect_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with microphone.',
                            }),
                          ),
                          detect_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a speaker.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
                        }),
                      ),
                      digital_signage: Schema.optionalKey(
                        Schema.Struct({
                          banner: Schema.optionalKey(
                            Schema.Struct({
                              banner_room_name: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner room name.',
                                }),
                              ),
                              banner_sharing_key: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner sharing key.',
                                }),
                              ),
                              banner_time: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide time in the banner.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specifies the elements that you want to display in the top banner.',
                            }),
                          ),
                          display_period: Schema.optionalKey(
                            Schema.Struct({
                              start_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                              stop_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                            }),
                          ),
                          enable_digital_signage: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                            }),
                          ),
                          layout: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                            }),
                          ),
                          mute: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Sound of all contents will be muted if the value of this field is set to `true`.',
                            }),
                          ),
                          play_list: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                action: Schema.optionalKey(
                                  Schema.Literals(['add', 'update', 'delete']).annotate({
                                    description:
                                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                                  }),
                                ),
                                contents: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      content_id: Schema.optionalKey(
                                        Schema.String.annotate({ description: 'Content Id.' }),
                                      ),
                                      duration: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            'Duration for how long the content will be displayed.',
                                        }),
                                      ),
                                      id: Schema.optionalKey(Schema.String),
                                      name: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'Name of the content.',
                                        }),
                                      ),
                                      order: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Order of the content in the display.',
                                        }),
                                      ),
                                    }).annotate({ description: 'Content list.' }),
                                  ).check(Schema.isMaxLength(3)),
                                ),
                                end_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display end time for the content list in GMT.',
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Name of the content list.',
                                  }),
                                ),
                                start_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display start time for the content list in GMT.',
                                  }),
                                ),
                              }),
                            )
                              .check(Schema.isMaxLength(2))
                              .annotate({ description: 'Content list.' }),
                          ),
                        }),
                      ),
                      notification: Schema.optionalKey(
                        Schema.Struct({
                          audio_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result meets usability threshold.',
                            }),
                          ),
                          audio_not_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result does not meet usability threshold.',
                            }),
                          ),
                          battery_is_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the battery starts charging.',
                            }),
                          ),
                          battery_low_and_not_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                            }),
                          ),
                          battery_percentage: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                            }),
                          ),
                          controller_scheduling_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                            }),
                          ),
                          controller_scheduling_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Controller or Scheduling Display can be detected again.',
                            }),
                          ),
                          cpu_usage_high_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when CPU usage is above 90%.',
                            }),
                          ),
                          mic_speaker_camera_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                            }),
                          ),
                          mic_speaker_camera_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is reconnected.',
                            }),
                          ),
                          network_unstable_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when low bandwidth network is detected',
                            }),
                          ),
                          sip_registration_failed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when SIP registration stops working. ',
                            }),
                          ),
                          sip_registration_re_enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert after the SIP registration is re-enabled.',
                            }),
                          ),
                          zoom_room_come_back_online: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Zoom Room is online after previously being offline.',
                            }),
                          ),
                          zoom_room_display_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the TV display is disconnected',
                            }),
                          ),
                          zoom_room_offline: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                            }),
                          ),
                        }).annotate({
                          description:
                            '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      meeting_security: Schema.optionalKey(
                        Schema.Struct({
                          encryption_type: Schema.optionalKey(
                            Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                              description:
                                'Specifies whether enhanced encryption or [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) is being used when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            }),
                          ),
                          end_to_end_encrypted_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allows use of end-to-end encryption for meetings. If set to `true`, the encryption type is specified in `encryption_type` field.',
                            }),
                          ),
                        }),
                      ),
                      zoom_rooms: Schema.optionalKey(
                        Schema.Struct({
                          allow_multiple_content_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                            }),
                          ),
                          audio_device_daily_auto_test: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                            }),
                          ),
                          auto_accept_incoming_call_and_fecc: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
                            }),
                          ),
                          auto_direct_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                            }),
                          ),
                          auto_start_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                            }),
                          ),
                          auto_stop_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                            }),
                          ),
                          count_attendees_number_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                            }),
                          ),
                          display_feedback_survey: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                            }),
                          ),
                          display_meeting_list: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                ' Show the same information on the TV that is shown on the controller.',
                            }),
                          ),
                          display_top_banner: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow to display room name, time and sharing key on the top portion of TV.',
                            }),
                          ),
                          encrypt_shared_screen_content: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Encrypt screen and content shared in meetings.',
                            }),
                          ),
                          hide_id_for_private_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                            }),
                          ),
                          hide_self_view: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
                            }),
                          ),
                          lock_speaker_volume_control: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
                            }),
                          ),
                          send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                            }),
                          ),
                          show_alert_before_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                            }),
                          ),
                          show_call_history_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                            }),
                          ),
                          show_contact_list_on_controller: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                            }),
                          ),
                          show_non_video_participants: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                            }),
                          ),
                          start_airplay_manually: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                            }),
                          ),
                          start_airplay_mirroring: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                            }),
                          ),
                          start_hdmi_content_share_manualy: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
                            }),
                          ),
                          support_join_3rd_party_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                            }),
                          ),
                          transform_meeting_to_private: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                            }),
                          ),
                          upcoming_meeting_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                            }),
                          ),
                          voice_commands: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
                            }),
                          ),
                          weekly_system_restart: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                            }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      client_alert: Schema.optionalKey(
                        Schema.Struct({
                          detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth microphone.',
                            }),
                          ),
                          detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth speaker.',
                            }),
                          ),
                          detect_camera_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a camera.',
                            }),
                          ),
                          detect_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with microphone.',
                            }),
                          ),
                          detect_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a speaker.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
                        }),
                      ),
                      digital_signage: Schema.optionalKey(
                        Schema.Struct({
                          banner: Schema.optionalKey(
                            Schema.Struct({
                              banner_room_name: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner room name.',
                                }),
                              ),
                              banner_sharing_key: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner sharing key.',
                                }),
                              ),
                              banner_time: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide time in the banner.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specifies the elements that you want to display in the top banner.',
                            }),
                          ),
                          display_period: Schema.optionalKey(
                            Schema.Struct({
                              start_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                              stop_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                            }),
                          ),
                          enable_digital_signage: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                            }),
                          ),
                          layout: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                            }),
                          ),
                          mute: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Sound of all contents will be muted if the value of this field is set to `true`.',
                            }),
                          ),
                          play_list: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                action: Schema.optionalKey(
                                  Schema.Literals(['add', 'update', 'delete']).annotate({
                                    description:
                                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                                  }),
                                ),
                                contents: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      content_id: Schema.optionalKey(
                                        Schema.String.annotate({ description: 'Content Id.' }),
                                      ),
                                      duration: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            'Duration for how long the content will be displayed.',
                                        }),
                                      ),
                                      id: Schema.optionalKey(Schema.String),
                                      name: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'Name of the content.',
                                        }),
                                      ),
                                      order: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Order of the content in the display.',
                                        }),
                                      ),
                                    }).annotate({ description: 'Content list.' }),
                                  ).check(Schema.isMaxLength(3)),
                                ),
                                end_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display end time for the content list in GMT.',
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Name of the content list.',
                                  }),
                                ),
                                start_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display start time for the content list in GMT.',
                                  }),
                                ),
                              }),
                            )
                              .check(Schema.isMaxLength(2))
                              .annotate({ description: 'Content list.' }),
                          ),
                        }),
                      ),
                      notification: Schema.optionalKey(
                        Schema.Struct({
                          audio_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result meets usability threshold.',
                            }),
                          ),
                          audio_not_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result does not meet usability threshold.',
                            }),
                          ),
                          battery_is_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the battery starts charging.',
                            }),
                          ),
                          battery_low_and_not_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                            }),
                          ),
                          battery_percentage: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                            }),
                          ),
                          controller_scheduling_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                            }),
                          ),
                          controller_scheduling_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Controller or Scheduling Display can be detected again.',
                            }),
                          ),
                          cpu_usage_high_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when CPU usage is above 90%.',
                            }),
                          ),
                          mic_speaker_camera_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                            }),
                          ),
                          mic_speaker_camera_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is reconnected.',
                            }),
                          ),
                          network_unstable_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when low bandwidth network is detected',
                            }),
                          ),
                          sip_registration_failed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when SIP registration stops working. ',
                            }),
                          ),
                          sip_registration_re_enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert after the SIP registration is re-enabled.',
                            }),
                          ),
                          zoom_room_come_back_online: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Zoom Room is online after previously being offline.',
                            }),
                          ),
                          zoom_room_display_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the TV display is disconnected',
                            }),
                          ),
                          zoom_room_offline: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                            }),
                          ),
                        }).annotate({
                          description:
                            '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nZoom Room location settings returned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess Restricted.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n\n**Error Code:** `4801`<br>\nLocation not found: {locationId}\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get location settings',
      tags: ['Rooms Location'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setting_type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('meeting')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/locations/:locationId/settings',
    describeRoute({
      description:
        'Update information on either meeting or alert settings applied to Zoom Rooms located in a specific location. To update **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter. Similarly, to update **Meeting Settings**, specify `meeting` as the value of the `setting_type` query parameter.<br><br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZRLocationSettings',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nLocation settings updated successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `4801`<br>\nLocation not found: {locationId}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update location settings',
      tags: ['Rooms Location'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ locationId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setting_type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('meeting')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            meeting_security: Schema.optionalKey(
              Schema.Struct({
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                end_to_end_encrypted_meetings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  }),
                ),
              }),
            ),
            zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                allow_multiple_content_sharing: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                  }),
                ),
                audio_device_daily_auto_test: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                  }),
                ),
                auto_accept_incoming_call_and_fecc: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
                  }),
                ),
                auto_direct_sharing: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                  }),
                ),
                auto_start_scheduled_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                  }),
                ),
                auto_stop_scheduled_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                  }),
                ),
                count_attendees_number_in_room: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                  }),
                ),
                display_feedback_survey: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                  }),
                ),
                display_meeting_list: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      ' Show the same information on the TV that is shown on the controller.',
                  }),
                ),
                display_top_banner: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow to display room name, time and sharing key on the top portion of TV.',
                  }),
                ),
                encrypt_shared_screen_content: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Encrypt screen and content shared in meetings.',
                  }),
                ),
                hide_id_for_private_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                  }),
                ),
                hide_self_view: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
                  }),
                ),
                lock_speaker_volume_control: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
                  }),
                ),
                send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                  }),
                ),
                show_alert_before_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                  }),
                ),
                show_call_history_in_room: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                  }),
                ),
                show_contact_list_on_controller: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                  }),
                ),
                show_non_video_participants: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                  }),
                ),
                start_airplay_manually: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                  }),
                ),
                start_airplay_mirroring: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                  }),
                ),
                start_hdmi_content_share_manualy: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
                  }),
                ),
                support_join_3rd_party_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                  }),
                ),
                transform_meeting_to_private: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                  }),
                ),
                upcoming_meeting_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                  }),
                ),
                voice_commands: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
                  }),
                ),
                weekly_system_restart: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                  }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            client_alert: Schema.optionalKey(
              Schema.Struct({
                detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a bluetooth microphone.',
                  }),
                ),
                detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a bluetooth speaker.',
                  }),
                ),
                detect_camera_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a camera.',
                  }),
                ),
                detect_microphone_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with microphone.',
                  }),
                ),
                detect_speaker_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a speaker.',
                  }),
                ),
              }).annotate({
                description:
                  'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              }),
            ),
            digital_signage: Schema.optionalKey(
              Schema.Struct({
                banner: Schema.optionalKey(
                  Schema.Struct({
                    banner_room_name: Schema.optionalKey(Schema.Boolean),
                    banner_sharing_key: Schema.optionalKey(Schema.Boolean),
                    banner_time: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                display_period: Schema.optionalKey(
                  Schema.Struct({
                    start_displaying_content: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                      }),
                    ),
                    stop_displaying_content: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  }),
                ),
                enable_digital_signage: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                  }),
                ),
                layout: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  }),
                ),
                mute: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Sound of all contents will be muted if the value of this field is set to `true`.',
                  }),
                ),
                play_list: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      action: Schema.optionalKey(
                        Schema.Literals(['add', 'update', 'delete']).annotate({
                          description:
                            'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                        }),
                      ),
                      contents: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            action: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                              }),
                            ),
                            content_id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Content Id.' }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Name of the content.' }),
                            ),
                            order: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Order of the content in the display.',
                              }),
                            ),
                          }).annotate({ description: 'Content list.' }),
                        ).check(Schema.isMaxLength(3)),
                      ),
                      end_time: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Specify the display end time for the content list in GMT.',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of the content list.' }),
                      ),
                      start_time: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Specify the display start time for the content list in GMT.',
                        }),
                      ),
                    }),
                  )
                    .check(Schema.isMaxLength(2))
                    .annotate({ description: 'Content list.' }),
                ),
              }),
            ),
            notification: Schema.optionalKey(
              Schema.Struct({
                audio_meet_usability_threshold: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the audio echo test result meets usability threshold.',
                  }),
                ),
                audio_not_meet_usability_threshold: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the audio echo test result does not meet usability threshold.',
                  }),
                ),
                battery_is_charging: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the battery starts charging.',
                  }),
                ),
                battery_low_and_not_charging: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                  }),
                ),
                battery_percentage: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                  }),
                ),
                controller_scheduling_disconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                  }),
                ),
                controller_scheduling_reconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the Controller or Scheduling Display can be detected again.',
                  }),
                ),
                cpu_usage_high_detected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when CPU usage is above 90%.',
                  }),
                ),
                mic_speaker_camera_disconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                  }),
                ),
                mic_speaker_camera_reconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the mic, speaker or camera is reconnected.',
                  }),
                ),
                network_unstable_detected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when low bandwidth network is detected',
                  }),
                ),
                sip_registration_failed: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when SIP registration stops working. ',
                  }),
                ),
                sip_registration_re_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert after the SIP registration is re-enabled.',
                  }),
                ),
                zoom_room_come_back_online: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the Zoom Room is online after previously being offline.',
                  }),
                ),
                zoom_room_display_disconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the TV display is disconnected',
                  }),
                ),
                zoom_room_offline: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                  }),
                ),
              }).annotate({
                description:
                  '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            meeting_security: Schema.optionalKey(
              Schema.Struct({
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                end_to_end_encrypted_meetings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                    }),
                ),
              }),
            ),
            zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                allow_multiple_content_sharing: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                    }),
                ),
                audio_device_daily_auto_test: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                    }),
                ),
                auto_accept_incoming_call_and_fecc: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Automatically accept incoming calls made from other Zoom Rooms or contacts in your account. Enabling this setting will also automatically allow far-end camera control.\n\nThis setting is returned only for location type - "country".',
                    }),
                ),
                auto_direct_sharing: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                    }),
                ),
                auto_start_scheduled_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                    }),
                ),
                auto_stop_scheduled_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                    }),
                ),
                count_attendees_number_in_room: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                    }),
                ),
                display_feedback_survey: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                    }),
                ),
                display_meeting_list: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        ' Show the same information on the TV that is shown on the controller.',
                    }),
                ),
                display_top_banner: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow to display room name, time and sharing key on the top portion of TV.',
                    }),
                ),
                encrypt_shared_screen_content: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Encrypt screen and content shared in meetings.' }),
                ),
                hide_id_for_private_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                    }),
                ),
                hide_self_view: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, you will not see your own video but other people in the meeting can still see your video.\n\nThis setting is returned only for location type - "country".',
                    }),
                ),
                lock_speaker_volume_control: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Lock speaker volume control on controller.\n\nThis setting is returned only for location type - "country".',
                    }),
                ),
                send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                    }),
                ),
                show_alert_before_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                    }),
                ),
                show_call_history_in_room: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                    }),
                ),
                show_contact_list_on_controller: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                    }),
                ),
                show_non_video_participants: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                    }),
                ),
                start_airplay_manually: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                    }),
                ),
                start_airplay_mirroring: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                    }),
                ),
                start_hdmi_content_share_manualy: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Disable automatic detection and enable manual content sharing from a device to a Zoom Room. Learn more [here](https://support.zoom.us/hc/en-us/articles/201504265-Wired-HDMI-Screen-Share-via-Capture-Device).\n\nThis setting is returned only for location type - "country".',
                    }),
                ),
                support_join_3rd_party_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                    }),
                ),
                transform_meeting_to_private: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                    }),
                ),
                upcoming_meeting_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                    }),
                ),
                voice_commands: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable [voice commands](https://support.zoom.us/hc/en-us/articles/115000527983-Voice-Command-with-Zoom-Rooms) with Zoom Rooms.',
                    }),
                ),
                weekly_system_restart: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                    }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            client_alert: Schema.optionalKey(
              Schema.Struct({
                detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a bluetooth microphone.',
                    }),
                ),
                detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a bluetooth speaker.',
                    }),
                ),
                detect_camera_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a camera.',
                    }),
                ),
                detect_microphone_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with microphone.',
                    }),
                ),
                detect_speaker_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a speaker.',
                    }),
                ),
              }).annotate({
                description:
                  'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              }),
            ),
            digital_signage: Schema.optionalKey(
              Schema.Struct({
                banner: Schema.optionalKey(
                  Schema.Struct({
                    banner_room_name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    banner_sharing_key: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    banner_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  }),
                ),
                display_period: Schema.optionalKey(
                  Schema.Struct({
                    start_displaying_content: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                        }),
                    ),
                    stop_displaying_content: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                        }),
                    ),
                  }).annotate({
                    description:
                      'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  }),
                ),
                enable_digital_signage: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                    }),
                ),
                layout: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  }),
                ),
                mute: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Sound of all contents will be muted if the value of this field is set to `true`.',
                    }),
                ),
                play_list: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          action: Schema.optionalKey(
                            Schema.Literals(['add', 'update', 'delete']).annotate({
                              description:
                                'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                            }),
                          ),
                          contents: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    action: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      }),
                                    ),
                                    content_id: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Content Id.' }),
                                    ),
                                    duration: Schema.optionalKey(
                                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt())
                                        .annotate({
                                          description:
                                            'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                        }),
                                    ),
                                    id: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      }),
                                    ),
                                    name: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Name of the content.',
                                      }),
                                    ),
                                    order: Schema.optionalKey(
                                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt())
                                        .annotate({
                                          description: 'Order of the content in the display.',
                                        }),
                                    ),
                                  }).annotate({ description: 'Content list.' }),
                                ).check(Schema.isMaxLength(3)),
                              ),
                            ),
                          ),
                          end_time: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify the display end time for the content list in GMT.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the content list.' }),
                          ),
                          start_time: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify the display start time for the content list in GMT.',
                            }),
                          ),
                        }),
                      ).check(Schema.isMaxLength(2)),
                    ),
                  ).annotate({ description: 'Content list.' }),
                ),
              }),
            ),
            notification: Schema.optionalKey(
              Schema.Struct({
                audio_meet_usability_threshold: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the audio echo test result meets usability threshold.',
                    }),
                ),
                audio_not_meet_usability_threshold: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the audio echo test result does not meet usability threshold.',
                    }),
                ),
                battery_is_charging: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when the battery starts charging.' }),
                ),
                battery_low_and_not_charging: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                    }),
                ),
                battery_percentage: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                  }),
                ),
                controller_scheduling_disconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                    }),
                ),
                controller_scheduling_reconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the Controller or Scheduling Display can be detected again.',
                    }),
                ),
                cpu_usage_high_detected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when CPU usage is above 90%.' }),
                ),
                mic_speaker_camera_disconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                    }),
                ),
                mic_speaker_camera_reconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert when the mic, speaker or camera is reconnected.',
                    }),
                ),
                network_unstable_detected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert when low bandwidth network is detected',
                    }),
                ),
                sip_registration_failed: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert when SIP registration stops working. ',
                    }),
                ),
                sip_registration_re_enabled: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert after the SIP registration is re-enabled.',
                    }),
                ),
                zoom_room_come_back_online: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the Zoom Room is online after previously being offline.',
                    }),
                ),
                zoom_room_display_disconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when the TV display is disconnected' }),
                ),
                zoom_room_offline: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                    }),
                ),
              }).annotate({
                description:
                  '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/:id/events',
    describeRoute({
      description:
        'The Zoom Rooms check-in feature helps maximize your room utilization. Use this API to either **check in** and confirm that you are utilizing the room reservation or to **check out** of the room so that the room gets released from the scheduled meeting and will be made available for others to use. Learn more from the [Using the Zoom Rooms check-in feature](https://support.zoom.us/hc/en-us/articles/360001147163-Using-the-Zoom-Rooms-check-in-feature) guide. \n\n**Prerequisites:**\n* [Zoom Rooms](https://support.zoom.us/hc/en-us/articles/207483343-Getting-started-with-Zoom-Rooms#:~:text=Zoom%20Rooms%20is%20a%20software,or%20from%20their%20mobile%20device) must have been set up for use for the account and must be online. \n* You must have access to the Calendar Integration APIs (either Microsoft Exchange or Google Calendar APIs) to get calendar information associated with the Room.\n\n**Scope:** `room:write:admin`',
      operationId: 'checkInRooms',
      responses: {
        '202': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `202` **Accepted**<br>\nRequest processed successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `300`<br>\n* Zoom Room is offline. Please ensure that the Zoom Room is online before checking in or checking out.\n* Invalid parameters.\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `1012` <br>\nRoom does not exist: {roomId}.\n\n\n',
        },
      },
      summary: 'Check-in or check-out of a Zoom Room',
      tags: ['Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Struct({
              calendar_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
                }),
              ),
              change_key: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
                }),
              ),
              event_id: Schema.String.annotate({
                description:
                  'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
              }),
              resource_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description:
                    'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value of this field can be one of the following:<br>\n* zoomroom.check_in\n* zoomroom.check_out',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Struct({
              calendar_id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'This field is only required if Google Calendar is being used for the event associated with the Zoom Room. The value for this field can be retrieved by calling Google\'s [CalendarList:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [calendarList resource](https://developers.google.com/calendar/v3/reference/calendarList#resource).\n\n ',
                }),
              ),
              change_key: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "This field is required only for Microsoft Exchange or Office 365  calendar. The change key represents the specific version of the calendar item and can be retrieved by using Microsoft's [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the ChangeKey field of the ItemId Element included in the operation response.<br>",
                }),
              ),
              event_id: Schema.String.annotate({
                description:
                  'Unique Identifier of the calendar event associated with the Zoom Room.<br><br>If the calendar integration being used is Microsoft Exchange, the value for this field can be retrieved by using Microsoft\'s [FindItem Operation](https://docs.microsoft.com/en-us/exchange/client-developer/web-service-reference/finditem-operation) and referring to the Id field of the ItemId Element included in the operation response.<br><br>If the Google calendar integration was used for this event, the event_id can be retrieved by calling Google\'s [Events:list API](https://developers.google.com/calendar/v3/reference/events/list) and referring to the "id" field included in the [events resource](https://developers.google.com/calendar/v3/reference/events#resource).\n\n',
              }),
              resource_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description:
                    'This field is only required for Microsoft Exchange / Office 365 Calendar. It is the [resource mailbox](https://support.microsoft.com/en-us/help/10063/creating-and-managing-resource-mailboxes-in-office-365) associated with the calendar.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:roomId',
    describeRoute({
      description:
        '\nZoom Rooms is a software-based room system that provides an integrated experience for audio conferencing, wireless screen sharing and video conferencing. Use this API to get detailed information on a specific Zoom Room in a Zoom account.\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getZRProfile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    basic: {
                      activation_code: '12345',
                      hide_room_in_contacts: false,
                      name: 'MytestbRoom',
                      required_code_to_ext: true,
                      room_passcode: '1234',
                      support_email: 'abcdfdjorjggr@gh.123',
                      support_phone: '00001111',
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    basic: Schema.optionalKey(
                      Schema.Struct({
                        activation_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Activation Code is the code that is used to complete the setup of the Zoom Room.',
                          }),
                        ),
                        hide_room_in_contacts: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Hide this Zoom Room from your Contact List. ',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
                        ),
                        required_code_to_ext: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
                          }),
                        ),
                        room_passcode: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 16, {
                              expected: 'a string of at most 16 characters',
                            }),
                          ).annotate({
                            description:
                              '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
                          }),
                        ),
                        support_email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description:
                              'The email address to be used for reporting Zoom Room issues.',
                          }),
                        ),
                        support_phone: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The phone number to be used for reporting Zoom Room issues.\n',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    basic: Schema.optionalKey(
                      Schema.Struct({
                        activation_code: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Activation Code is the code that is used to complete the setup of the Zoom Room.',
                          }),
                        ),
                        hide_room_in_contacts: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Hide this Zoom Room from your Contact List. ',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
                        ),
                        required_code_to_ext: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
                          }),
                        ),
                        room_passcode: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 16, {
                              expected: 'a string of at most 16 characters',
                            }),
                          ).annotate({
                            description:
                              '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
                          }),
                        ),
                        support_email: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                          ).annotate({
                            description:
                              'The email address to be used for reporting Zoom Room issues.',
                          }),
                        ),
                        support_phone: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'The phone number to be used for reporting Zoom Room issues.\n',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nZoom Room profile returned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n\n**Error Code:** `200`<br>\n* Zoom Room subscription not found. Try again after purchasing a Zoom Room subscription.\n* Access restricted.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n\n**Error Code:** `1012`<br>\nRoom not found:{roomId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get Zoom Room profile',
      tags: ['Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rooms/:roomId',
    describeRoute({
      description:
        '[Remove](https://support.zoom.us/hc/en-us/articles/360033432032-Zoom-Room-Device-Profiles#h_e55b2092-c418-4b02-819f-44de51448900) a specific Zoom Room profile from a Zoom account.<br><br>\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'deleteAZoomRoom',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description:
            '**HTTP Status Code:** `204` **No Content** <br>\nZoom Room deleted successfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br><br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.<br>\n\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br><br>\n**Error Code:** `1012`<br>\nRoom not found:{roomId}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a Zoom Room',
      tags: ['Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/:roomId',
    describeRoute({
      description:
        'Update basic information on a specific Zoom Room in a Zoom account.<br>\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n**Scopes**: `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateRoomProfile',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
            'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nRoom Profile information updated successfully.\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.<br><br>\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `1012`<br>\nRoom not found:{roomId}\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a Zoom Room profile',
      tags: ['Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basic: Schema.optionalKey(
            Schema.Struct({
              hide_room_in_contacts: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Hide this Zoom Room from your Contact List. ',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
              ),
              required_code_to_ext: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
                }),
              ),
              room_passcode: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 16, {
                    expected: 'a string of at most 16 characters',
                  }),
                ).annotate({
                  description:
                    '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
                }),
              ),
              support_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'The email address to be used for reporting Zoom Room issues.',
                }),
              ),
              support_phone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The phone number to be used for reporting Zoom Room issues.\n',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basic: Schema.optionalKey(
            Schema.Struct({
              hide_room_in_contacts: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ description: 'Hide this Zoom Room from your Contact List. ' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
              ),
              required_code_to_ext: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'Require code to exit out of Zoom Rooms application to switch between other apps.\n',
                  }),
              ),
              room_passcode: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 16, {
                    expected: 'a string of at most 16 characters',
                  }),
                ).annotate({
                  description:
                    '1-16 digit number or characters that is used to secure your Zoom Rooms application. This code must be entered on your Zoom Room Controller to change settings or sign out.',
                }),
              ),
              support_email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'The email address to be used for reporting Zoom Room issues.',
                }),
              ),
              support_phone: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The phone number to be used for reporting Zoom Room issues.\n',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:roomId/devices',
    describeRoute({
      description:
        'List information about the devices that are being used for a specific [Zoom Room](https://support.zoom.us/hc/en-us/articles/207483343-Getting-Started-with-Zoom-Rooms) in an account.\n\n**Prerequisites:**<br>\n* Pro or a higher plan with [Zoom Room](https://zoom.us/zoomrooms) license.<br>\n* Account owner or admin permissions.\n**Scopes**: `room:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'listZRDevices',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    devices: [
                      {
                        app_version: '4.4.1 (1242.0623)',
                        device_system: 'Win 10',
                        device_type: 'Zoom Rooms Computer',
                        id: 'sajhdfshf24324',
                        room_name: 'MyAwesomeZoomRoom',
                        status: 'Online',
                      },
                      {
                        app_version: '4.3.6 (265.0307)',
                        device_system: 'iPad 12.3.1',
                        device_type: 'Zoom Rooms Controller',
                        id: '32dhgdfg2were',
                        room_name: 'MyAwesomeZoomRoom',
                        status: 'Online',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    devices: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          app_version: Schema.optionalKey(
                            Schema.String.annotate({ description: 'App version of Zoom Rooms.' }),
                          ),
                          device_system: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Operating system of the device.',
                            }),
                          ),
                          device_type: Schema.optionalKey(
                            Schema.Literals([
                              'Zoom Rooms Computer',
                              'Controller',
                              'Scheduling Display',
                              'Zoom Rooms Control System',
                              'Companion Whiteboard',
                            ]).annotate({
                              description:
                                'Type of the device. The value of this field can be one of the following:<br>`Zoom Rooms Computer`,<br> `Controller`, `Scheduling Display`, `Zoom Rooms Control System`, `Companion Whiteboard`',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the device.',
                            }),
                          ),
                          room_name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['Online', 'Offline']).annotate({
                              description:
                                'Status of the device. The value can be either `Online` or `Offline`.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    devices: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          app_version: Schema.optionalKey(
                            Schema.String.annotate({ description: 'App version of Zoom Rooms.' }),
                          ),
                          device_system: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Operating system of the device.',
                            }),
                          ),
                          device_type: Schema.optionalKey(
                            Schema.Literals([
                              'Zoom Rooms Computer',
                              'Controller',
                              'Scheduling Display',
                              'Zoom Rooms Control System',
                              'Companion Whiteboard',
                            ]).annotate({
                              description:
                                'Type of the device. The value of this field can be one of the following:<br>`Zoom Rooms Computer`,<br> `Controller`, `Scheduling Display`, `Zoom Rooms Control System`, `Companion Whiteboard`',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Unique identifier of the device.',
                            }),
                          ),
                          room_name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the Zoom Room.' }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['Online', 'Offline']).annotate({
                              description:
                                'Status of the device. The value can be either `Online` or `Offline`.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `200` **OK**\nDevices listed successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List Zoom Room devices',
      tags: ['Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rooms/:roomId/devices/:deviceId/app_version',
    describeRoute({
      description:
        '[Upgrade](https://support.zoom.us/hc/en-us/articles/204675449-Upgrade-or-Downgrade-Zoom-Rooms-Software#h_1751c48a-644e-4a60-b96a-31ec77c616e6) or [downgrade](https://support.zoom.us/hc/en-us/articles/204675449-Upgrade-or-Downgrade-Zoom-Rooms-Software#h_d97349d6-9253-484c-af80-350475026524) the version of Zoom Rooms App installed in your Mac or Windows device.\n\n**Prerequisites:**<br>\n* Pro or a higher account with Zoom Rooms.\n* Zoom Rooms software must be installed either on a Mac or a Windows device. This API does not support other devices.',
      operationId: 'changeZoomRoomsAppVersion',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content** <br>\nRequest processed successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `8001` <br> Cannot process this upgrade request. The Zoom Rooms Software in this device is either already up to date or is currently being updated.  <br>  <br> \n**Error Code:** `8002` <br> Cannot process the downgrade request. The target version for downgrading is not available or the downgrade process has already been initiated. <br>  <br> \n**Error Code:** `8003` <br>  The cancel request could not be processed because the Zoom Rooms Software in this device is not being downgraded or upgraded at the moment. The cancel action should only be used to cancel an ongoing upgrade or downgrade process. <br>  <br> \n**Error Code:** `8004` <br> A device with the provided Device ID: {deviceId} does not belong to the current room: {roomId}.',
        },
      },
      summary: "Change Zoom Rooms' app version",
      tags: ['Rooms Devices'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String, deviceId: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['upgrade', 'downgrade', 'cancel']).annotate({
              description:
                'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.Literals(['upgrade', 'downgrade', 'cancel']).annotate({
              description:
                'Specify one of the following values for this field:\n\n`upgrade`: Upgrade to the latest Zoom Rooms App Version.<br>\n`downgrade`: Downgrade the Zoom Rooms App Version.<br>\n`cancel`: Cancel an ongoing upgrade or downgrade process.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rooms/:roomId/location',
    describeRoute({
      description:
        'An account owner of a Zoom account can establish a [Zoom Rooms Location Hierarchy](https://support.zoom.us/hc/en-us/articles/115000342983-Zoom-Rooms-Location-Hierarchy) to better organize Zoom Rooms spread accress various location. The location can be structured in a hierarchy with Country being the top-level location, followed by city, campus, building, and floor. Use this API to assign a new location for a Zoom Room. Note that the Zoom Room can be assigned only to the lowest level location available in the hierarchy.\n**Prerequisite:**<br>\n* Account owner or admin permission\n* Zoom Rooms version 4.0 or higher<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'changeZRLocation',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nLocation of the Zoom Room changed successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br><br>\n**Error Code:** `4801`<br>\nLocation not found:{location_id}',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Change a Zoom Room's location",
      tags: ['Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Location ID of the location where Zoom Room is to be assigned. This can be retrieved from the `id` property in the response of [List Zoom Rooms Locations](https://marketplace.zoom.us/docs/api-reference/zoom-api/rooms-location/listzrlocations) API.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rooms/:roomId/settings',
    describeRoute({
      description:
        'Get information on meeting or alert settings applied to a specific Zoom Room. By default, only **Meeting Settings** are returned. To view only **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter.<br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:read:admin`\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br> ',
      operationId: 'getZRSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    zoom_rooms: {
                      allow_multiple_content_sharing: true,
                      audio_device_daily_auto_test: true,
                      auto_direct_sharing: false,
                      auto_start_scheduled_meeting: true,
                      auto_stop_scheduled_meeting: true,
                      count_attendees_number_in_room: true,
                      display_feedback_survey: true,
                      display_meeting_list: false,
                      display_top_banner: false,
                      encrypt_shared_screen_content: false,
                      hide_id_for_private_meeting: false,
                      hide_share_instruction: true,
                      send_whiteboard_to_internal_contact_only: true,
                      show_alert_before_meeting: false,
                      show_call_history_in_room: true,
                      show_contact_list_on_controller: true,
                      show_non_video_participants: false,
                      start_airplay_manually: true,
                      support_join_3rd_party_meeting: true,
                      transform_meeting_to_private: false,
                      upcoming_meeting_alert: true,
                      weekly_system_restart: false,
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      meeting_security: Schema.optionalKey(
                        Schema.Struct({
                          encryption_type: Schema.optionalKey(
                            Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                              description:
                                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            }),
                          ),
                          end_to_end_encrypted_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                            }),
                          ),
                        }),
                      ),
                      zoom_rooms: Schema.optionalKey(
                        Schema.Struct({
                          allow_multiple_content_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                            }),
                          ),
                          audio_device_daily_auto_test: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                            }),
                          ),
                          auto_direct_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                            }),
                          ),
                          auto_start_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                            }),
                          ),
                          auto_stop_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                            }),
                          ),
                          count_attendees_number_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                            }),
                          ),
                          display_feedback_survey: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                            }),
                          ),
                          display_meeting_list: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                ' Show the same information on the TV that is shown on the controller.',
                            }),
                          ),
                          display_top_banner: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow to display room name, time and sharing key on the top portion of TV.',
                            }),
                          ),
                          encrypt_shared_screen_content: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Encrypt screen and content shared in meetings.',
                            }),
                          ),
                          hide_id_for_private_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                            }),
                          ),
                          hide_share_instruction: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Hide share instructions from TV.',
                            }),
                          ),
                          send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                            }),
                          ),
                          show_alert_before_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                            }),
                          ),
                          show_call_history_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                            }),
                          ),
                          show_contact_list_on_controller: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                            }),
                          ),
                          show_non_video_participants: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                            }),
                          ),
                          start_airplay_manually: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                            }),
                          ),
                          start_airplay_mirroring: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                            }),
                          ),
                          support_join_3rd_party_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                            }),
                          ),
                          transform_meeting_to_private: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                            }),
                          ),
                          upcoming_meeting_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                            }),
                          ),
                          weekly_system_restart: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                            }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      client_alert: Schema.optionalKey(
                        Schema.Struct({
                          detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth microphone.',
                            }),
                          ),
                          detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth speaker.',
                            }),
                          ),
                          detect_camera_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a camera.',
                            }),
                          ),
                          detect_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with microphone.',
                            }),
                          ),
                          detect_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a speaker.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
                        }),
                      ),
                      digital_signage: Schema.optionalKey(
                        Schema.Struct({
                          banner: Schema.optionalKey(
                            Schema.Struct({
                              banner_room_name: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner room name.',
                                }),
                              ),
                              banner_sharing_key: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner sharing key.',
                                }),
                              ),
                              banner_time: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide time in the banner.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specifies the elements that you want to display in the top banner.',
                            }),
                          ),
                          display_period: Schema.optionalKey(
                            Schema.Struct({
                              start_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                              stop_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                            }),
                          ),
                          enable_digital_signage: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                            }),
                          ),
                          layout: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                            }),
                          ),
                          mute: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Sound of all contents will be muted if the value of this field is set to `true`.',
                            }),
                          ),
                          play_list: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                action: Schema.optionalKey(
                                  Schema.Literals(['add', 'update', 'delete']).annotate({
                                    description:
                                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                                  }),
                                ),
                                contents: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      content_id: Schema.optionalKey(
                                        Schema.String.annotate({ description: 'Content Id.' }),
                                      ),
                                      duration: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            'Duration for how long the content will be displayed.',
                                        }),
                                      ),
                                      id: Schema.optionalKey(Schema.String),
                                      name: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'Name of the content.',
                                        }),
                                      ),
                                      order: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Order of the content in the display.',
                                        }),
                                      ),
                                    }).annotate({ description: 'Content list.' }),
                                  ).check(Schema.isMaxLength(3)),
                                ),
                                end_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display end time for the content list in GMT.',
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Name of the content list.',
                                  }),
                                ),
                                start_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display start time for the content list in GMT.',
                                  }),
                                ),
                              }),
                            )
                              .check(Schema.isMaxLength(2))
                              .annotate({ description: 'Content list.' }),
                          ),
                        }),
                      ),
                      notification: Schema.optionalKey(
                        Schema.Struct({
                          audio_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result meets usability threshold.',
                            }),
                          ),
                          audio_not_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result does not meet usability threshold.',
                            }),
                          ),
                          battery_is_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the battery starts charging.',
                            }),
                          ),
                          battery_low_and_not_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                            }),
                          ),
                          battery_percentage: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                            }),
                          ),
                          controller_scheduling_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                            }),
                          ),
                          controller_scheduling_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Controller or Scheduling Display can be detected again.',
                            }),
                          ),
                          cpu_usage_high_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when CPU usage is above 90%.',
                            }),
                          ),
                          mic_speaker_camera_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                            }),
                          ),
                          mic_speaker_camera_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is reconnected.',
                            }),
                          ),
                          network_unstable_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when low bandwidth network is detected',
                            }),
                          ),
                          sip_registration_failed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when SIP registration stops working. ',
                            }),
                          ),
                          sip_registration_re_enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert after the SIP registration is re-enabled.',
                            }),
                          ),
                          zoom_room_come_back_online: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Zoom Room is online after previously being offline.',
                            }),
                          ),
                          zoom_room_display_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the TV display is disconnected',
                            }),
                          ),
                          zoom_room_offline: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                            }),
                          ),
                        }).annotate({
                          description:
                            '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      meeting_security: Schema.optionalKey(
                        Schema.Struct({
                          encryption_type: Schema.optionalKey(
                            Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                              description:
                                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                            }),
                          ),
                          end_to_end_encrypted_meetings: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                            }),
                          ),
                        }),
                      ),
                      zoom_rooms: Schema.optionalKey(
                        Schema.Struct({
                          allow_multiple_content_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                            }),
                          ),
                          audio_device_daily_auto_test: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                            }),
                          ),
                          auto_direct_sharing: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                            }),
                          ),
                          auto_start_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                            }),
                          ),
                          auto_stop_scheduled_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                            }),
                          ),
                          count_attendees_number_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                            }),
                          ),
                          display_feedback_survey: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                            }),
                          ),
                          display_meeting_list: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                ' Show the same information on the TV that is shown on the controller.',
                            }),
                          ),
                          display_top_banner: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow to display room name, time and sharing key on the top portion of TV.',
                            }),
                          ),
                          encrypt_shared_screen_content: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Encrypt screen and content shared in meetings.',
                            }),
                          ),
                          hide_id_for_private_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                            }),
                          ),
                          hide_share_instruction: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Hide share instructions from TV.',
                            }),
                          ),
                          send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                            }),
                          ),
                          show_alert_before_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                            }),
                          ),
                          show_call_history_in_room: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                            }),
                          ),
                          show_contact_list_on_controller: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                            }),
                          ),
                          show_non_video_participants: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                            }),
                          ),
                          start_airplay_manually: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                            }),
                          ),
                          start_airplay_mirroring: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                            }),
                          ),
                          support_join_3rd_party_meeting: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                            }),
                          ),
                          transform_meeting_to_private: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                            }),
                          ),
                          upcoming_meeting_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                            }),
                          ),
                          weekly_system_restart: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                            }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      client_alert: Schema.optionalKey(
                        Schema.Struct({
                          detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth microphone.',
                            }),
                          ),
                          detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a bluetooth speaker.',
                            }),
                          ),
                          detect_camera_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a camera.',
                            }),
                          ),
                          detect_microphone_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with microphone.',
                            }),
                          ),
                          detect_speaker_error_alert: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Display an alert message when an issue is detected with a speaker.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
                        }),
                      ),
                      digital_signage: Schema.optionalKey(
                        Schema.Struct({
                          banner: Schema.optionalKey(
                            Schema.Struct({
                              banner_room_name: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner room name.',
                                }),
                              ),
                              banner_sharing_key: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide banner sharing key.',
                                }),
                              ),
                              banner_time: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Display or hide time in the banner.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Specifies the elements that you want to display in the top banner.',
                            }),
                          ),
                          display_period: Schema.optionalKey(
                            Schema.Struct({
                              start_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Start displaying digital signage content after certain duration after the meeting ends. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                              stop_displaying_content: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Stop displaying content {certain_duration} before a meeting is scheduled to begin. The value of this field indicates the duration in minutes.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                            }),
                          ),
                          enable_digital_signage: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                '[Indicates whether digital signage is on or off,](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                            }),
                          ),
                          layout: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                            }),
                          ),
                          mute: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Sound of all contents will be muted if the value of this field is set to `true`.',
                            }),
                          ),
                          play_list: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                action: Schema.optionalKey(
                                  Schema.Literals(['add', 'update', 'delete']).annotate({
                                    description:
                                      'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                                  }),
                                ),
                                contents: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      content_id: Schema.optionalKey(
                                        Schema.String.annotate({ description: 'Content Id.' }),
                                      ),
                                      duration: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            'Duration for how long the content will be displayed.',
                                        }),
                                      ),
                                      id: Schema.optionalKey(Schema.String),
                                      name: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'Name of the content.',
                                        }),
                                      ),
                                      order: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Order of the content in the display.',
                                        }),
                                      ),
                                    }).annotate({ description: 'Content list.' }),
                                  ).check(Schema.isMaxLength(3)),
                                ),
                                end_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display end time for the content list in GMT.',
                                  }),
                                ),
                                id: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Name of the content list.',
                                  }),
                                ),
                                start_time: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Specify the display start time for the content list in GMT.',
                                  }),
                                ),
                              }),
                            )
                              .check(Schema.isMaxLength(2))
                              .annotate({ description: 'Content list.' }),
                          ),
                        }),
                      ),
                      notification: Schema.optionalKey(
                        Schema.Struct({
                          audio_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result meets usability threshold.',
                            }),
                          ),
                          audio_not_meet_usability_threshold: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the audio echo test result does not meet usability threshold.',
                            }),
                          ),
                          battery_is_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the battery starts charging.',
                            }),
                          ),
                          battery_low_and_not_charging: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                            }),
                          ),
                          battery_percentage: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                            }),
                          ),
                          controller_scheduling_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                            }),
                          ),
                          controller_scheduling_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Controller or Scheduling Display can be detected again.',
                            }),
                          ),
                          cpu_usage_high_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when CPU usage is above 90%.',
                            }),
                          ),
                          mic_speaker_camera_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                            }),
                          ),
                          mic_speaker_camera_reconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the mic, speaker or camera is reconnected.',
                            }),
                          ),
                          network_unstable_detected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when low bandwidth network is detected',
                            }),
                          ),
                          sip_registration_failed: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when SIP registration stops working. ',
                            }),
                          ),
                          sip_registration_re_enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert after the SIP registration is re-enabled.',
                            }),
                          ),
                          zoom_room_come_back_online: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the Zoom Room is online after previously being offline.',
                            }),
                          ),
                          zoom_room_display_disconnected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Send an alert when the TV display is disconnected',
                            }),
                          ),
                          zoom_room_offline: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                            }),
                          ),
                        }).annotate({
                          description:
                            '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
                        }),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200` **OK**<br>\nZoom Room settings returned successfully.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n\n**Error Code:** `1012`<br>\nRoom not found:{roomId}.\n\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get Zoom Room settings',
      tags: ['Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setting_type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('meeting')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/rooms/:roomId/settings',
    describeRoute({
      description:
        'Update either meeting or alert settings applied to a specific Zoom Room. To update **Alert Settings**, specify `alert` as the value of the `setting_type` query parameter. To update **Meeting Settings**, specify `meeting` as the value of the `setting_type` query parameter.<br>\n**Prerequisites:**<br>\n* Zoom Room licenses\n* Owner or Admin privileges on the Zoom Account.<br>\n**Scopes:** `room:write:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateZRSettings',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description:
            '**HTTP Status Code:** `204` **No Content**<br>\nSettings updated successfully. ',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br><br>\n**Error Code:** `200`<br>\nZoom Room subscription not found. Try again after purchasing a Zoom Room subscription.<br>\nAccess restricted.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update Zoom Room settings',
      tags: ['Rooms'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ roomId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ setting_type: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            meeting_security: Schema.optionalKey(
              Schema.Struct({
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                end_to_end_encrypted_meetings: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                  }),
                ),
              }),
            ),
            zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                allow_multiple_content_sharing: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                  }),
                ),
                audio_device_daily_auto_test: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                  }),
                ),
                auto_direct_sharing: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                  }),
                ),
                auto_start_scheduled_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                  }),
                ),
                auto_stop_scheduled_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                  }),
                ),
                count_attendees_number_in_room: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                  }),
                ),
                display_feedback_survey: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                  }),
                ),
                display_meeting_list: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      ' Show the same information on the TV that is shown on the controller.',
                  }),
                ),
                display_top_banner: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow to display room name, time and sharing key on the top portion of TV.',
                  }),
                ),
                encrypt_shared_screen_content: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Encrypt screen and content shared in meetings.',
                  }),
                ),
                hide_id_for_private_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                  }),
                ),
                hide_share_instruction: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Hide share instructions from TV.' }),
                ),
                send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                  }),
                ),
                show_alert_before_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                  }),
                ),
                show_call_history_in_room: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                  }),
                ),
                show_contact_list_on_controller: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                  }),
                ),
                show_non_video_participants: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                  }),
                ),
                start_airplay_manually: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                  }),
                ),
                start_airplay_mirroring: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                  }),
                ),
                support_join_3rd_party_meeting: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                  }),
                ),
                transform_meeting_to_private: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                  }),
                ),
                upcoming_meeting_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                  }),
                ),
                weekly_system_restart: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                  }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            client_alert: Schema.optionalKey(
              Schema.Struct({
                detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a bluetooth microphone.',
                  }),
                ),
                detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a bluetooth speaker.',
                  }),
                ),
                detect_camera_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a camera.',
                  }),
                ),
                detect_microphone_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with microphone.',
                  }),
                ),
                detect_speaker_error_alert: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Display an alert message when an issue is detected with a speaker.',
                  }),
                ),
              }).annotate({
                description:
                  'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              }),
            ),
            digital_signage: Schema.optionalKey(
              Schema.Struct({
                banner: Schema.optionalKey(
                  Schema.Struct({
                    banner_room_name: Schema.optionalKey(Schema.Boolean),
                    banner_sharing_key: Schema.optionalKey(Schema.Boolean),
                    banner_time: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                display_period: Schema.optionalKey(
                  Schema.Struct({
                    start_displaying_content: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                      }),
                    ),
                    stop_displaying_content: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  }),
                ),
                enable_digital_signage: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                  }),
                ),
                layout: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  }),
                ),
                mute: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Sound of all contents will be muted if the value of this field is set to `true`.',
                  }),
                ),
                play_list: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      action: Schema.optionalKey(
                        Schema.Literals(['add', 'update', 'delete']).annotate({
                          description:
                            'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                        }),
                      ),
                      contents: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            action: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                              }),
                            ),
                            content_id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Content Id.' }),
                            ),
                            duration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Name of the content.' }),
                            ),
                            order: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Order of the content in the display.',
                              }),
                            ),
                          }).annotate({ description: 'Content list.' }),
                        ).check(Schema.isMaxLength(3)),
                      ),
                      end_time: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Specify the display end time for the content list in GMT.',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of the content list.' }),
                      ),
                      start_time: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Specify the display start time for the content list in GMT.',
                        }),
                      ),
                    }),
                  )
                    .check(Schema.isMaxLength(2))
                    .annotate({ description: 'Content list.' }),
                ),
              }),
            ),
            notification: Schema.optionalKey(
              Schema.Struct({
                audio_meet_usability_threshold: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the audio echo test result meets usability threshold.',
                  }),
                ),
                audio_not_meet_usability_threshold: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the audio echo test result does not meet usability threshold.',
                  }),
                ),
                battery_is_charging: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the battery starts charging.',
                  }),
                ),
                battery_low_and_not_charging: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                  }),
                ),
                battery_percentage: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                  }),
                ),
                controller_scheduling_disconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                  }),
                ),
                controller_scheduling_reconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the Controller or Scheduling Display can be detected again.',
                  }),
                ),
                cpu_usage_high_detected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when CPU usage is above 90%.',
                  }),
                ),
                mic_speaker_camera_disconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                  }),
                ),
                mic_speaker_camera_reconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the mic, speaker or camera is reconnected.',
                  }),
                ),
                network_unstable_detected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when low bandwidth network is detected',
                  }),
                ),
                sip_registration_failed: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when SIP registration stops working. ',
                  }),
                ),
                sip_registration_re_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert after the SIP registration is re-enabled.',
                  }),
                ),
                zoom_room_come_back_online: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the Zoom Room is online after previously being offline.',
                  }),
                ),
                zoom_room_display_disconnected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Send an alert when the TV display is disconnected',
                  }),
                ),
                zoom_room_offline: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                  }),
                ),
              }).annotate({
                description:
                  '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            meeting_security: Schema.optionalKey(
              Schema.Struct({
                encryption_type: Schema.optionalKey(
                  Schema.Literals(['enhanced_encryption', 'e2ee']).annotate({
                    description:
                      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                  }),
                ),
                end_to_end_encrypted_meetings: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
                    }),
                ),
              }),
            ),
            zoom_rooms: Schema.optionalKey(
              Schema.Struct({
                allow_multiple_content_sharing: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable multiple participants to [share content simultaneously](https://support.zoom.us/hc/en-us/articles/360017767812-Sharing-Multiple-Screens-in-a-Zoom-Room) by default.',
                    }),
                ),
                audio_device_daily_auto_test: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable [automated audio test](https://support.zoom.us/hc/en-us/articles/360000319683-Zoom-Rooms-Daily-Audio-Testing) to ensure high quality audio.',
                    }),
                ),
                auto_direct_sharing: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Enable participants in a Zoom Room to share their laptop screen on the Zoom Room TV without entering a meeting ID or sharing code.',
                    }),
                ),
                auto_start_scheduled_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Automatically start scheduled meetings according to the start time listed on the calendar associated with the room. A meeting alert will appear 10 minutes prior to the scheduled time on the TV.',
                    }),
                ),
                auto_stop_scheduled_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Automatically stop the meeting at the end time as scheduled and listed in the calendar associated with the room. ',
                    }),
                ),
                count_attendees_number_in_room: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Use facial detection technology to [determine and display the attendees count](https://support.zoom.us/hc/en-us/articles/360031027111-Count-Attendees-in-Zoom-Rooms) after meetings on Dashboard.\n',
                    }),
                ),
                display_feedback_survey: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display a [survey](https://support.zoom.us/hc/en-us/articles/214193146-End-of-Meeting-Attendee-Feedback) at the end of each meeting regarding the audio and video quality on the Zoom Rooms Controller.',
                    }),
                ),
                display_meeting_list: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        ' Show the same information on the TV that is shown on the controller.',
                    }),
                ),
                display_top_banner: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow to display room name, time and sharing key on the top portion of TV.',
                    }),
                ),
                encrypt_shared_screen_content: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Encrypt screen and content shared in meetings.' }),
                ),
                hide_id_for_private_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, the meeting host and meeting ID (in addition to the meeting topic) are hidden from the Zoom Rooms display for private meetings. This affects meetings that were originally scheduled as private, as well as public meetings that were transformed to private.',
                    }),
                ),
                hide_share_instruction: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Hide share instructions from TV.' }),
                ),
                send_whiteboard_to_internal_contact_only: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Restrict[ sending Whiteboard sessions](https://support.zoom.us/hc/en-us/articles/115004797286-Using-the-Whiteboard-in-Zoom-Rooms-for-Touch#h_781274b3-5237-4320-8826-be2120b00e21) to contacts or internal users only.',
                    }),
                ),
                show_alert_before_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, the upcoming meeting alert message will be shown on the TV display. The value of the `upcoming_meeting_alert` field should be set to `true` to use this field. ',
                    }),
                ),
                show_call_history_in_room: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow users to see call history of joined meetings and phone calls from the Zoom Rooms controller.\n',
                    }),
                ),
                show_contact_list_on_controller: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, you can invite participants from the contact list during a meeting or when starting a meeting',
                    }),
                ),
                show_non_video_participants: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'When enabled, meeting participants that are audio only or have their video turned off will also be shown on the Zoom Rooms display by default.',
                    }),
                ),
                start_airplay_manually: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Require the AirPlay service to be [started by an administrator](https://support.zoom.us/hc/en-us/articles/204726885-Screen-Share-Using-Airplay-Mirroring#h_a342ad38-4e46-47a8-a1d9-cded3b144b39) rather than always being available.',
                    }),
                ),
                start_airplay_mirroring: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Allow users to share content via Apple Screen Mirroring (called Airplay on iOS 11 or earlier) in Zoom Rooms',
                    }),
                ),
                support_join_3rd_party_meeting: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Integrate with Skype for Business, GoToMeeting, or WebEx and show the meeting dial-in button on the meeting list tab for Zoom Rooms Controllers.',
                    }),
                ),
                transform_meeting_to_private: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, all meetings in this room will be treated as [private meetings](https://support.zoom.us/hc/en-us/articles/115001051063-Zoom-Rooms-Private-Meetings), and the Zoom Room will display "Your Name\'s Meeting" instead of the real meeting topic.',
                    }),
                ),
                upcoming_meeting_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'If enabled, a reminder will display 10 minutes prior to the next scheduled meeting on the controller.',
                    }),
                ),
                weekly_system_restart: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        '[Restart](https://support.zoom.us/hc/en-us/articles/205418949-Zoom-Rooms-Weekly-System-Restart) the Zoom Rooms computer and controller once a week.',
                    }),
                ),
              }),
            ),
          }),
          Schema.Struct({
            client_alert: Schema.optionalKey(
              Schema.Struct({
                detect_bluetooth_microphone_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a bluetooth microphone.',
                    }),
                ),
                detect_bluetooth_speaker_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a bluetooth speaker.',
                    }),
                ),
                detect_camera_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a camera.',
                    }),
                ),
                detect_microphone_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with microphone.',
                    }),
                ),
                detect_speaker_error_alert: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Display an alert message when an issue is detected with a speaker.',
                    }),
                ),
              }).annotate({
                description:
                  'The Client Alert Settings section includes alerts that display on the TV screen of the Zoom Room. Disable these settings if you have deliberately disconnected one or more peripheral devices or have never enabled them. ',
              }),
            ),
            digital_signage: Schema.optionalKey(
              Schema.Struct({
                banner: Schema.optionalKey(
                  Schema.Struct({
                    banner_room_name: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    banner_sharing_key: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                    banner_time: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  }),
                ),
                display_period: Schema.optionalKey(
                  Schema.Struct({
                    start_displaying_content: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'Start displaying digital signage content after certain duration after the meeting ends. Specify the value of the duration in minutes in this field.',
                        }),
                    ),
                    stop_displaying_content: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({
                          description:
                            'Stop displaying content {certain_duration} before a meeting is scheduled to begin. Specify the value of duration in minutes in this field.',
                        }),
                    ),
                  }).annotate({
                    description:
                      'Display period object lets you define the number of minutes before or after the scheduled meeting time you would like the content to display.',
                  }),
                ),
                enable_digital_signage: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        '[Enable or disable digital signage](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_767fbb33-82a8-45a8-8392-a1bfa9687edd). <br>\n`true`: enable<br> `false`: disable',
                    }),
                ),
                layout: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Set the [layout](https://support.zoom.us/hc/en-us/articles/360000030683-Zoom-Rooms-digital-signage#h_4e25ddf3-8f97-4957-8f8b-99725f940fa7). The value of this field can be either `standard` or `video_content`.\n\n`standard`: Standard Center<br>\n`video_content`: Video + Content',
                  }),
                ),
                mute: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Sound of all contents will be muted if the value of this field is set to `true`.',
                    }),
                ),
                play_list: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          action: Schema.optionalKey(
                            Schema.Literals(['add', 'update', 'delete']).annotate({
                              description:
                                'Specify an action for the content list. The value can be one of the following:<br>\n`add`: Add another content list.<br>\n`update`: Update existing content list.<br>\n`delete`: Delete content list.\n',
                            }),
                          ),
                          contents: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.Struct({
                                    action: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          "Specify an action for the content in the content list. The value can be one of the following:<br>\n`add`: Add another content to the content list.<br>\n`update`: Update existing content's information in the content list.<br>\n`delete`: Delete content from the content list.\n\n",
                                      }),
                                    ),
                                    content_id: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Content Id.' }),
                                    ),
                                    duration: Schema.optionalKey(
                                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt())
                                        .annotate({
                                          description:
                                            'By default each content is display for 5 seconds. Using this field, specify how long you would like to display the content.',
                                        }),
                                    ),
                                    id: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'Unique identifier of the content. This field is only required if you would like to remove or update the content information.',
                                      }),
                                    ),
                                    name: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Name of the content.',
                                      }),
                                    ),
                                    order: Schema.optionalKey(
                                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                                        .pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        )
                                        .check(Schema.isInt())
                                        .annotate({
                                          description: 'Order of the content in the display.',
                                        }),
                                    ),
                                  }).annotate({ description: 'Content list.' }),
                                ).check(Schema.isMaxLength(3)),
                              ),
                            ),
                          ),
                          end_time: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify the display end time for the content list in GMT.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Unique identifier of the content list. This field is only required if you would like to remove or update the content list.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name of the content list.' }),
                          ),
                          start_time: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Specify the display start time for the content list in GMT.',
                            }),
                          ),
                        }),
                      ).check(Schema.isMaxLength(2)),
                    ),
                  ).annotate({ description: 'Content list.' }),
                ),
              }),
            ),
            notification: Schema.optionalKey(
              Schema.Struct({
                audio_meet_usability_threshold: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the audio echo test result meets usability threshold.',
                    }),
                ),
                audio_not_meet_usability_threshold: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the audio echo test result does not meet usability threshold.',
                    }),
                ),
                battery_is_charging: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when the battery starts charging.' }),
                ),
                battery_low_and_not_charging: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the battery of the controller or the scheduling display is low (at 20%) and is not being charged.',
                    }),
                ),
                battery_percentage: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Specify a percentage so that an alert is sent when the battery is less than the {battery_percentage} that you specified.',
                  }),
                ),
                controller_scheduling_disconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the connection to the Controller or Scheduling Display cannot be detected.',
                    }),
                ),
                controller_scheduling_reconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the Controller or Scheduling Display can be detected again.',
                    }),
                ),
                cpu_usage_high_detected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when CPU usage is above 90%.' }),
                ),
                mic_speaker_camera_disconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the mic, speaker or camera is disconnected in the Zoom Room.',
                    }),
                ),
                mic_speaker_camera_reconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert when the mic, speaker or camera is reconnected.',
                    }),
                ),
                network_unstable_detected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert when low bandwidth network is detected',
                    }),
                ),
                sip_registration_failed: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert when SIP registration stops working. ',
                    }),
                ),
                sip_registration_re_enabled: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Send an alert after the SIP registration is re-enabled.',
                    }),
                ),
                zoom_room_come_back_online: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the Zoom Room is online after previously being offline.',
                    }),
                ),
                zoom_room_display_disconnected: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({ description: 'Send an alert when the TV display is disconnected' }),
                ),
                zoom_room_offline: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description:
                        'Send an alert when the machine hosting the Zoom Room application has a network issue or cannot connect with the Controller.',
                    }),
                ),
              }).annotate({
                description:
                  '[Notifications Settings](https://support.zoom.us/hc/en-us/articles/205394099-Zoom-Room-Alerts#h_b430b5f2-5150-4522-9c96-c77f22ab70bc) includes the circumstances in which the room sends an email alert to the support team to notify them of a potentially urgent issue. These issues can affect the operation of the room, but do not display on the TV screen. The email alert is sent to the email address specified in the Notification Email Recipients section. ',
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
