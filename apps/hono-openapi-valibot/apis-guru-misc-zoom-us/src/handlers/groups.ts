import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      description:
        'List [groups](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under an account.\n\n**Prerequisite**: Pro or higher account.<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'groups',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    groups: [
                      { id: 'hFK_GtF_e_TaVA808', name: 'ipsum', total_members: 10 },
                      { id: 'TaVA8QKik_123', name: 'awesomegroup', total_members: 0 },
                    ],
                    total_records: 2,
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      groups: v.pipe(
                        v.array(
                          v.intersect([
                            v.partial(
                              v.object({ id: v.pipe(v.string(), v.description('Group ID.')) }),
                            ),
                            v.pipe(
                              v.partial(
                                v.object({
                                  name: v.pipe(v.string(), v.description('Group name.')),
                                  total_members: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Total number of members in this group.'),
                                  ),
                                }),
                              ),
                              v.description('Group object.'),
                            ),
                          ]),
                        ),
                        v.description('List of Group objects.'),
                      ),
                      total_records: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total records.'),
                      ),
                    }),
                  ),
                  v.description('List of Groups.'),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.pipe(
                  v.partial(
                    v.object({
                      groups: v.pipe(
                        v.array(
                          v.intersect([
                            v.partial(
                              v.object({ id: v.pipe(v.string(), v.description('Group ID.')) }),
                            ),
                            v.pipe(
                              v.partial(
                                v.object({
                                  name: v.pipe(v.string(), v.description('Group name.')),
                                  total_members: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Total number of members in this group.'),
                                  ),
                                }),
                              ),
                              v.description('Group object.'),
                            ),
                          ]),
                        ),
                        v.description('List of Group objects.'),
                      ),
                      total_records: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total records.'),
                      ),
                    }),
                  ),
                  v.description('List of Groups.'),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br>\nList of groups returned.<br>\n**Error Code:** `200`\nOnly available for paid accounts.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `4130`<br> A group with this {groupId} does not exist.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List groups',
      tags: ['Groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    describeRoute({
      description:
        'Create a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under an account. \n\nYou can add a maximum of 100 groups in one account per day. If you go over, you will get an error. You can add a maximum of 5000 groups in one account.\n\n**Prerequisite**: Pro or higher account.<br>\n**Scopes**: `group:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'groupCreate',
      responses: {
        '200': {
          description: '**Error Code:** `200`<br>\nOnly available for Paid account,{accountId}',
        },
        '201': {
          content: {
            'application/json': {
              examples: {
                response: { value: { id: 'string', name: 'string', total_members: 'integer' } },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Group ID.')),
                    name: v.pipe(v.string(), v.description('Group name.')),
                    total_members: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Group member count.'),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Group ID.')),
                    name: v.pipe(v.string(), v.description('Group name.')),
                    total_members: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Group member count.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201`<br>\nGroup created.',
          headers: {
            'Content-Location': {
              description: 'Location of created group',
              schema: { type: 'string' },
            },
          },
        },
        '300': { description: '**Error Code:** `300`<br>\nMissing field: name.' },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>**Error Code:** `4130`<br>A group with this {groupId} does not exist.\n\n\n\n',
        },
        '409': {
          description:
            '**HTTP Status Code:** `409`<br> **Error Code:** `4132`<br> Group name {groupName} is already in use.',
        },
        '429': {
          description:
            '**HTTP Status Code:** `429`<br>\nYou have exceeded the daily rate limit ({0}) of Create a Group API request for this account. This limit resets at GMT 00:00:00.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Create a group',
      tags: ['Groups'],
    }),
    validator(
      'json',
      v.partial(v.object({ name: v.pipe(v.string(), v.description('Group name.')) })),
    ),
    validator(
      'form',
      v.partial(v.object({ name: v.pipe(v.string(), v.description('Group name.')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:groupId',
    describeRoute({
      description:
        'Get a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under an account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'group',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { id: 'chfhfhhfh_TKikJIX0', name: 'My test group', total_members: 0 },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Group ID.')),
                    name: v.pipe(v.string(), v.description('Group name.')),
                    total_members: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total count of members in the group.'),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Group ID.')),
                    name: v.pipe(v.string(), v.description('Group name.')),
                    total_members: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total count of members in the group.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br> Group returned.<br>\n**Error Code:** `200`<br>\nOnly available for Paid account,{accountId}.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400`<br>\n**Error Code:** `1010`<br>\nGroup does not belong to your account.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nGroup not found.<br>\n**Error Code:** `4130`<br> A group with this {groupId} does not exist.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get a group',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId',
    describeRoute({
      description:
        'Delete a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-).\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'groupDelete',
      responses: {
        '200': {
          description: '**Error Code:** `200`<br>\nOnly available for Paid account,{accountId}.',
        },
        '204': { description: '**HTTP Status Code:** `204`<br>\nGroup deleted.' },
        '300': { description: '**Error Code:** `300`<br>\nGroup member not found.' },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nGroup not found.<br>\n**Error Code:** `4130`<br>\nA group with this {groupId} does not exist.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a group',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:groupId',
    describeRoute({
      description:
        'Update a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under your account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
      operationId: 'groupUpdate',
      responses: {
        '200': { description: 'The group does not belong to this account:{accountId}.' },
        '204': { description: 'Group updated.' },
        '404': {
          description:
            '**Status Code:** `404`<br>\nNot found.<br>\n**Error Code:** `4130`<br>\nA group with this {groupId} does not exist.',
        },
        '409': {
          description:
            '**Status Code:** `409`<br>\nConflict<br>\n**Error Code:** `4132`<br>\nGroup name {groupName} is already in use.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a group',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'Group name. It must be unique to one account and less than 128 characters.',
            ),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'Group name. It must be unique to one account and less than 128 characters.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:groupId/lock_settings',
    describeRoute({
      description:
        'Retrieve a [group\'s](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) locked settings. If you lock a setting, the group members will not be able to modify it individually. <p style="background-color:#FEEFB3; color:#9F6000"><br>Note:</b> The `force_pmi_jbh_password` field under meeting settings is planned to be deprecated on September 22, 2019. This field will be replaced by another field that will provide the same functionality.</p>\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getGroupLockSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email_notification: {
                      alternative_host_reminder: true,
                      cancel_meeting_reminder: true,
                      cloud_recording_available_reminder: true,
                      jbh_reminder: true,
                      schedule_for_host_reminder: true,
                    },
                    in_meeting: {
                      alert_guest_join: true,
                      allow_show_zoom_windows: true,
                      annotation: true,
                      attendee_on_hold: true,
                      auto_answer: true,
                      auto_saving_chat: true,
                      breakout_room: true,
                      chat: true,
                      closed_caption: true,
                      co_host: true,
                      e2e_encryption: true,
                      entry_exit_chime: false,
                      far_end_camera_control: true,
                      feedback: true,
                      group_hd: true,
                      non_verbal_feedback: true,
                      original_audio: true,
                      polling: true,
                      post_meeting_feedback: true,
                      private_chat: true,
                      remote_control: true,
                      remote_support: true,
                      screen_sharing: true,
                      sending_default_email_invites: true,
                      show_browser_join_link: true,
                      show_meeting_control_toolbar: true,
                      stereo_audio: true,
                      use_html_format_email: true,
                      virtual_background: true,
                      waiting_room: true,
                      whiteboard: true,
                    },
                    recording: {
                      account_user_access_recording: false,
                      auto_delete_cmr: false,
                      auto_recording: false,
                      cloud_recording: false,
                      cloud_recording_download: false,
                      host_delete_cloud_recording: false,
                      local_recording: false,
                    },
                    schedule_meeting: {
                      audio_type: true,
                      force_pmi_jbh_password: true,
                      host_video: true,
                      join_before_host: true,
                      mute_upon_entry: true,
                      participant_video: true,
                      pstn_password_protected: true,
                      require_password_for_instant_meetings: false,
                      require_password_for_pmi_meetings: true,
                      require_password_for_scheduling_new_meetings: true,
                      upcoming_meeting_reminder: true,
                    },
                    telephony: { third_party_audio: false },
                  },
                },
              },
              schema: resolver(
                v.union([
                  v.partial(
                    v.object({
                      email_notification: v.partial(
                        v.object({
                          alternative_host_reminder: v.pipe(
                            v.boolean(),
                            v.description('Notify the alternative host who is set or removed.'),
                          ),
                          cancel_meeting_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify host and participants when the meeting is cancelled.',
                            ),
                          ),
                          cloud_recording_available_reminder: v.pipe(
                            v.boolean(),
                            v.description('Notify host when cloud recording is available.'),
                          ),
                          jbh_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify host when participants join the meeting before them.',
                            ),
                          ),
                          schedule_for_host_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                            ),
                          ),
                        }),
                      ),
                      in_meeting: v.object({
                        alert_guest_join: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                            ),
                          ),
                        ),
                        allow_show_zoom_windows: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Show Zoom windows during screen share.'),
                          ),
                        ),
                        annotation: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to use annotation tools to add information to shared screens.',
                            ),
                          ),
                        ),
                        attendee_on_hold: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          ),
                        ),
                        auto_answer: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                            ),
                          ),
                        ),
                        auto_saving_chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Automatically save all in-meeting chats.'),
                          ),
                        ),
                        breakout_room: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host to split meeting participants into separate, smaller rooms.',
                            ),
                          ),
                        ),
                        chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting participants to send chat message visible to all participants.',
                            ),
                          ),
                        ),
                        closed_caption: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                            ),
                          ),
                        ),
                        co_host: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                            ),
                          ),
                        ),
                        custom_data_center_regions: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
                            ),
                          ),
                        ),
                        e2e_encryption: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Require that all meetings are encrypted using AES.'),
                          ),
                        ),
                        entry_exit_chime: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Play sound when participants join or leave.'),
                          ),
                        ),
                        far_end_camera_control: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow another user to take control of the camera during a meeting.',
                            ),
                          ),
                        ),
                        feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                            ),
                          ),
                        ),
                        file_transfer: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                            ),
                          ),
                        ),
                        group_hd: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                            ),
                          ),
                        ),
                        non_verbal_feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                            ),
                          ),
                        ),
                        original_audio: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow users to select original sound during a meeting.'),
                          ),
                        ),
                        polling: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                            ),
                          ),
                        ),
                        post_meeting_feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Display end-of-meeting experience feedback survey.'),
                          ),
                        ),
                        private_chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                            ),
                          ),
                        ),
                        remote_control: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                            ),
                          ),
                        ),
                        remote_support: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting host to provide 1:1 remote support to another participant.',
                            ),
                          ),
                        ),
                        request_permission_to_unmute: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled and locked for the group or not.',
                            ),
                          ),
                        ),
                        screen_sharing: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host and participants to share their screen or content during meetings.',
                            ),
                          ),
                        ),
                        sending_default_email_invites: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow users to invite participants by email only by default.',
                            ),
                          ),
                        ),
                        show_browser_join_link: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to join a meeting directly from their browser.',
                            ),
                          ),
                        ),
                        show_meeting_control_toolbar: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Always show meeting controls during a meeting.'),
                          ),
                        ),
                        stereo_audio: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow users to select stereo audio during a meeting.'),
                          ),
                        ),
                        use_html_format_email: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                            ),
                          ),
                        ),
                        virtual_background: v.optional(
                          v.pipe(v.boolean(), v.description('Enable virtual background.')),
                        ),
                        waiting_room: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                            ),
                          ),
                        ),
                        whiteboard: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to share a whiteboard that includes annotation tools.',
                            ),
                          ),
                        ),
                      }),
                      recording: v.partial(
                        v.object({
                          account_user_access_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Make cloud recordings accessible to account members only.',
                            ),
                          ),
                          auto_delete_cmr: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                            ),
                          ),
                          auto_recording: v.pipe(
                            v.string(),
                            v.description('Record meetings automatically as they start.'),
                          ),
                          cloud_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                            ),
                          ),
                          cloud_recording_download: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow anyone with a link to the cloud recording to download.',
                            ),
                          ),
                          host_delete_cloud_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                            ),
                          ),
                          ip_address_access_control: v.pipe(
                            v.partial(
                              v.object({
                                enable: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                                  ),
                                ),
                                ip_addresses_or_ranges: v.pipe(
                                  v.string(),
                                  v.description(
                                    'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                            ),
                          ),
                          local_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow hosts and participants to record the meeting to a local file.',
                            ),
                          ),
                          prevent_host_access_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                            ),
                          ),
                          recording_authentication: v.pipe(
                            v.boolean(),
                            v.description('Only authenticated users can view cloud recordings'),
                          ),
                        }),
                      ),
                      schedule_meeting: v.partial(
                        v.object({
                          audio_type: v.pipe(
                            v.boolean(),
                            v.description(
                              'Determine how participants can join the audio portion of the meeting.',
                            ),
                          ),
                          embed_password_in_join_link: v.pipe(
                            v.boolean(),
                            v.description(
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                            ),
                          ),
                          force_pmi_jbh_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                            ),
                          ),
                          host_video: v.pipe(
                            v.boolean(),
                            v.description('Start meetings with host video on.'),
                          ),
                          join_before_host: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to join the meeting before the host arrives',
                            ),
                          ),
                          meeting_authentication: v.pipe(
                            v.boolean(),
                            v.description('Only authenticated users can join meetings'),
                          ),
                          mute_upon_entry: v.pipe(
                            v.boolean(),
                            v.description(
                              'Automatically mute all participants when they join the meeting.',
                            ),
                          ),
                          participant_video: v.pipe(
                            v.boolean(),
                            v.description('Start meetings with participant video on.'),
                          ),
                          pstn_password_protected: v.pipe(
                            v.boolean(),
                            v.description(
                              'Generate and send new passwords for newly scheduled or edited meetings.',
                            ),
                          ),
                          require_password_for_instant_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
                            ),
                          ),
                          require_password_for_pmi_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require participants to enter password for PMI meetings.',
                            ),
                          ),
                          require_password_for_scheduling_new_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                            ),
                          ),
                          upcoming_meeting_reminder: v.pipe(
                            v.boolean(),
                            v.description('Receive desktop notification for upcoming meetings.'),
                          ),
                        }),
                      ),
                      telephony: v.partial(
                        v.object({
                          telephony_regions: v.boolean(),
                          third_party_audio: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  v.partial(
                    v.object({
                      meeting_security: v.partial(
                        v.object({
                          auto_security: v.pipe(
                            v.boolean(),
                            v.description(
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                            ),
                          ),
                          embed_password_in_join_link: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                            ),
                          ),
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
                          meeting_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                            ),
                          ),
                          meeting_password_requirement: v.pipe(
                            v.partial(
                              v.object({
                                consecutive_characters_length: v.union([
                                  v.literal(0),
                                  v.literal(4),
                                  v.literal(5),
                                  v.literal(6),
                                  v.literal(7),
                                  v.literal(8),
                                ]),
                                have_letter: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                                  ),
                                ),
                                have_number: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                                  ),
                                ),
                                have_special_character: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                                  ),
                                ),
                                have_upper_and_lower_characters: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                                  ),
                                ),
                                length: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The minimum length that the meeting/webinar passcode needs to have.',
                                  ),
                                ),
                                only_allow_numeric: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                                  ),
                                ),
                                weak_enhance_detection: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, users will be informed if the provided passcode is weak.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                            ),
                          ),
                          phone_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                            ),
                          ),
                          pmi_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                            ),
                          ),
                          require_password_for_scheduled_meeting: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a passcode for meetings which have already been scheduled.\n',
                            ),
                          ),
                          require_password_for_scheduled_webinar: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a passcode for webinars which have already been scheduled.\n',
                            ),
                          ),
                          waiting_room: v.pipe(
                            v.boolean(),
                            v.description(
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                            ),
                          ),
                          waiting_room_settings: v.pipe(
                            v.partial(
                              v.object({
                                participants_to_place_in_waiting_room: v.pipe(
                                  v.union([v.literal(0), v.literal(1), v.literal(2)]),
                                  v.description(
                                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                                  ),
                                ),
                                users_who_can_admit_participants_from_waiting_room: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                                  ),
                                ),
                                whitelisted_domains_for_waiting_room: v.pipe(
                                  v.string(),
                                  v.description(
                                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Specify the settings to be applied if waiting room is enabled.',
                            ),
                          ),
                          webinar_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.union([
                  v.partial(
                    v.object({
                      email_notification: v.partial(
                        v.object({
                          alternative_host_reminder: v.pipe(
                            v.boolean(),
                            v.description('Notify the alternative host who is set or removed.'),
                          ),
                          cancel_meeting_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify host and participants when the meeting is cancelled.',
                            ),
                          ),
                          cloud_recording_available_reminder: v.pipe(
                            v.boolean(),
                            v.description('Notify host when cloud recording is available.'),
                          ),
                          jbh_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify host when participants join the meeting before them.',
                            ),
                          ),
                          schedule_for_host_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                            ),
                          ),
                        }),
                      ),
                      in_meeting: v.object({
                        alert_guest_join: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                            ),
                          ),
                        ),
                        allow_show_zoom_windows: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Show Zoom windows during screen share.'),
                          ),
                        ),
                        annotation: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to use annotation tools to add information to shared screens.',
                            ),
                          ),
                        ),
                        attendee_on_hold: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          ),
                        ),
                        auto_answer: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                            ),
                          ),
                        ),
                        auto_saving_chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Automatically save all in-meeting chats.'),
                          ),
                        ),
                        breakout_room: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host to split meeting participants into separate, smaller rooms.',
                            ),
                          ),
                        ),
                        chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting participants to send chat message visible to all participants.',
                            ),
                          ),
                        ),
                        closed_caption: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                            ),
                          ),
                        ),
                        co_host: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                            ),
                          ),
                        ),
                        custom_data_center_regions: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
                            ),
                          ),
                        ),
                        e2e_encryption: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Require that all meetings are encrypted using AES.'),
                          ),
                        ),
                        entry_exit_chime: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Play sound when participants join or leave.'),
                          ),
                        ),
                        far_end_camera_control: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow another user to take control of the camera during a meeting.',
                            ),
                          ),
                        ),
                        feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                            ),
                          ),
                        ),
                        file_transfer: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                            ),
                          ),
                        ),
                        group_hd: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                            ),
                          ),
                        ),
                        non_verbal_feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                            ),
                          ),
                        ),
                        original_audio: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow users to select original sound during a meeting.'),
                          ),
                        ),
                        polling: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                            ),
                          ),
                        ),
                        post_meeting_feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Display end-of-meeting experience feedback survey.'),
                          ),
                        ),
                        private_chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                            ),
                          ),
                        ),
                        remote_control: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                            ),
                          ),
                        ),
                        remote_support: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting host to provide 1:1 remote support to another participant.',
                            ),
                          ),
                        ),
                        request_permission_to_unmute: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled and locked for the group or not.',
                            ),
                          ),
                        ),
                        screen_sharing: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host and participants to share their screen or content during meetings.',
                            ),
                          ),
                        ),
                        sending_default_email_invites: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow users to invite participants by email only by default.',
                            ),
                          ),
                        ),
                        show_browser_join_link: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to join a meeting directly from their browser.',
                            ),
                          ),
                        ),
                        show_meeting_control_toolbar: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Always show meeting controls during a meeting.'),
                          ),
                        ),
                        stereo_audio: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow users to select stereo audio during a meeting.'),
                          ),
                        ),
                        use_html_format_email: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                            ),
                          ),
                        ),
                        virtual_background: v.optional(
                          v.pipe(v.boolean(), v.description('Enable virtual background.')),
                        ),
                        waiting_room: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                            ),
                          ),
                        ),
                        whiteboard: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to share a whiteboard that includes annotation tools.',
                            ),
                          ),
                        ),
                      }),
                      recording: v.partial(
                        v.object({
                          account_user_access_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Make cloud recordings accessible to account members only.',
                            ),
                          ),
                          auto_delete_cmr: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                            ),
                          ),
                          auto_recording: v.pipe(
                            v.string(),
                            v.description('Record meetings automatically as they start.'),
                          ),
                          cloud_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                            ),
                          ),
                          cloud_recording_download: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow anyone with a link to the cloud recording to download.',
                            ),
                          ),
                          host_delete_cloud_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                            ),
                          ),
                          ip_address_access_control: v.pipe(
                            v.partial(
                              v.object({
                                enable: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                                  ),
                                ),
                                ip_addresses_or_ranges: v.pipe(
                                  v.string(),
                                  v.description(
                                    'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                            ),
                          ),
                          local_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow hosts and participants to record the meeting to a local file.',
                            ),
                          ),
                          prevent_host_access_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                            ),
                          ),
                          recording_authentication: v.pipe(
                            v.boolean(),
                            v.description('Only authenticated users can view cloud recordings'),
                          ),
                        }),
                      ),
                      schedule_meeting: v.partial(
                        v.object({
                          audio_type: v.pipe(
                            v.boolean(),
                            v.description(
                              'Determine how participants can join the audio portion of the meeting.',
                            ),
                          ),
                          embed_password_in_join_link: v.pipe(
                            v.boolean(),
                            v.description(
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                            ),
                          ),
                          force_pmi_jbh_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                            ),
                          ),
                          host_video: v.pipe(
                            v.boolean(),
                            v.description('Start meetings with host video on.'),
                          ),
                          join_before_host: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to join the meeting before the host arrives',
                            ),
                          ),
                          meeting_authentication: v.pipe(
                            v.boolean(),
                            v.description('Only authenticated users can join meetings'),
                          ),
                          mute_upon_entry: v.pipe(
                            v.boolean(),
                            v.description(
                              'Automatically mute all participants when they join the meeting.',
                            ),
                          ),
                          participant_video: v.pipe(
                            v.boolean(),
                            v.description('Start meetings with participant video on.'),
                          ),
                          pstn_password_protected: v.pipe(
                            v.boolean(),
                            v.description(
                              'Generate and send new passwords for newly scheduled or edited meetings.',
                            ),
                          ),
                          require_password_for_instant_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
                            ),
                          ),
                          require_password_for_pmi_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require participants to enter password for PMI meetings.',
                            ),
                          ),
                          require_password_for_scheduling_new_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                            ),
                          ),
                          upcoming_meeting_reminder: v.pipe(
                            v.boolean(),
                            v.description('Receive desktop notification for upcoming meetings.'),
                          ),
                        }),
                      ),
                      telephony: v.partial(
                        v.object({
                          telephony_regions: v.boolean(),
                          third_party_audio: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  v.partial(
                    v.object({
                      meeting_security: v.partial(
                        v.object({
                          auto_security: v.pipe(
                            v.boolean(),
                            v.description(
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                            ),
                          ),
                          embed_password_in_join_link: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                            ),
                          ),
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
                          meeting_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                            ),
                          ),
                          meeting_password_requirement: v.pipe(
                            v.partial(
                              v.object({
                                consecutive_characters_length: v.union([
                                  v.literal(0),
                                  v.literal(4),
                                  v.literal(5),
                                  v.literal(6),
                                  v.literal(7),
                                  v.literal(8),
                                ]),
                                have_letter: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                                  ),
                                ),
                                have_number: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                                  ),
                                ),
                                have_special_character: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                                  ),
                                ),
                                have_upper_and_lower_characters: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                                  ),
                                ),
                                length: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The minimum length that the meeting/webinar passcode needs to have.',
                                  ),
                                ),
                                only_allow_numeric: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                                  ),
                                ),
                                weak_enhance_detection: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, users will be informed if the provided passcode is weak.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                            ),
                          ),
                          phone_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                            ),
                          ),
                          pmi_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                            ),
                          ),
                          require_password_for_scheduled_meeting: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a passcode for meetings which have already been scheduled.\n',
                            ),
                          ),
                          require_password_for_scheduled_webinar: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a passcode for webinars which have already been scheduled.\n',
                            ),
                          ),
                          waiting_room: v.pipe(
                            v.boolean(),
                            v.description(
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                            ),
                          ),
                          waiting_room_settings: v.pipe(
                            v.partial(
                              v.object({
                                participants_to_place_in_waiting_room: v.pipe(
                                  v.union([v.literal(0), v.literal(1), v.literal(2)]),
                                  v.description(
                                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                                  ),
                                ),
                                users_who_can_admit_participants_from_waiting_room: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                                  ),
                                ),
                                whitelisted_domains_for_waiting_room: v.pipe(
                                  v.string(),
                                  v.description(
                                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Specify the settings to be applied if waiting room is enabled.',
                            ),
                          ),
                          webinar_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description:
            '**Error Code:** `200`<br>\nOnly available for paid account.\n\n**Status Code:** `200`<br>\nLocked settings of group returned.\n',
        },
        '404': {
          description:
            '**Status Code:** `404`<br>\nNot found.<br>\n**Error Code:** `4130`<br>\nGroup does not exist: {groupId}',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Get locked settings',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ custom_query_fields: v.string(), option: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:groupId/lock_settings',
    describeRoute({
      description:
        'Update a [group\'s](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) locked settings. If you lock a setting, the group members will not be able to modify it individually. <p style="background-color:#FEEFB3; color:#9F6000"><br>Note:</b> The `force_pmi_jbh_password` field under meeting settings is planned to be deprecated on September 22, 2019. This field will be replaced by another field that will provide the same functionality.</p>\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'groupLockedSettings',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: "**Status Code:** `204`<br>\nGroup's locked settings updated.",
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `200`<br>\nOnly available for paid account.\n',
        },
        '404': {
          description:
            '**Status Code:** `404`<br>\nNot found.<br>\n**Error Code:** `4130`<br>\nThis group does not exist.\n',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update locked settings',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ custom_query_fields: v.string(), option: v.string() })),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            email_notification: v.partial(
              v.object({
                alternative_host_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify the alternative host who is set or removed.'),
                ),
                cancel_meeting_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify host and participants when the meeting is cancelled.'),
                ),
                cloud_recording_available_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify host when cloud recording is available.'),
                ),
                jbh_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify host when participants join the meeting before them.'),
                ),
                schedule_for_host_reminder: v.pipe(
                  v.boolean(),
                  v.description(
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  ),
                ),
              }),
            ),
            in_meeting: v.object({
              alert_guest_join: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                  ),
                ),
              ),
              allow_show_zoom_windows: v.optional(
                v.pipe(v.boolean(), v.description('Show Zoom windows during screen share.')),
              ),
              annotation: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants to use annotation tools to add information to shared screens.',
                  ),
                ),
              ),
              attendee_on_hold: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                ),
              ),
              auto_answer: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                  ),
                ),
              ),
              auto_saving_chat: v.optional(
                v.pipe(v.boolean(), v.description('Automatically save all in-meeting chats.')),
              ),
              breakout_room: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow host to split meeting participants into separate, smaller rooms.',
                  ),
                ),
              ),
              chat: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow meeting participants to send chat message visible to all participants.',
                  ),
                ),
              ),
              closed_caption: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                  ),
                ),
              ),
              co_host: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                  ),
                ),
              ),
              custom_data_center_regions: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
                  ),
                ),
              ),
              e2e_encryption: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Require that all meetings are encrypted using AES.'),
                ),
              ),
              entry_exit_chime: v.optional(
                v.pipe(v.string(), v.description('Play sound when participants join or leave.')),
              ),
              far_end_camera_control: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow another user to take control of the camera during a meeting.',
                  ),
                ),
              ),
              feedback: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                  ),
                ),
              ),
              file_transfer: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                  ),
                ),
              ),
              group_hd: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                  ),
                ),
              ),
              non_verbal_feedback: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                  ),
                ),
              ),
              original_audio: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow users to select original sound during a meeting.'),
                ),
              ),
              polling: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                  ),
                ),
              ),
              post_meeting_feedback: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Display end-of-meeting experience feedback survey.'),
                ),
              ),
              private_chat: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                  ),
                ),
              ),
              remote_control: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                  ),
                ),
              ),
              remote_support: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow meeting host to provide 1:1 remote support to another participant.',
                  ),
                ),
              ),
              request_permission_to_unmute: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the group or not.',
                  ),
                ),
              ),
              screen_sharing: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow host and participants to share their screen or content during meetings.',
                  ),
                ),
              ),
              sending_default_email_invites: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow users to invite participants by email only by default.'),
                ),
              ),
              show_browser_join_link: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants to join a meeting directly from their browser.',
                  ),
                ),
              ),
              show_meeting_control_toolbar: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Always show meeting controls during a meeting.'),
                ),
              ),
              stereo_audio: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow users to select stereo audio during a meeting.'),
                ),
              ),
              use_html_format_email: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                  ),
                ),
              ),
              virtual_background: v.optional(
                v.pipe(v.boolean(), v.description('Enable virtual background.')),
              ),
              waiting_room: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                  ),
                ),
              ),
              whiteboard: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants to share a whiteboard that includes annotation tools.',
                  ),
                ),
              ),
            }),
            recording: v.partial(
              v.object({
                account_user_access_recording: v.pipe(
                  v.boolean(),
                  v.description('Make cloud recordings accessible to account members only.'),
                ),
                auto_delete_cmr: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                  ),
                ),
                auto_recording: v.pipe(
                  v.string(),
                  v.description('Record meetings automatically as they start.'),
                ),
                cloud_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow hosts to record and save the meeting / webinar in the cloud.',
                  ),
                ),
                cloud_recording_download: v.pipe(
                  v.boolean(),
                  v.description('Allow anyone with a link to the cloud recording to download.'),
                ),
                host_delete_cloud_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                  ),
                ),
                ip_address_access_control: v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                        ),
                      ),
                      ip_addresses_or_ranges: v.pipe(
                        v.string(),
                        v.description(
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  ),
                ),
                local_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow hosts and participants to record the meeting to a local file.',
                  ),
                ),
                recording_authentication: v.string(),
              }),
            ),
            schedule_meeting: v.partial(
              v.object({
                audio_type: v.pipe(
                  v.boolean(),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                  ),
                ),
                force_pmi_jbh_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                  ),
                ),
                host_video: v.pipe(
                  v.boolean(),
                  v.description('Start meetings with host video on.'),
                ),
                join_before_host: v.pipe(
                  v.boolean(),
                  v.description('Allow participants to join the meeting before the host arrives'),
                ),
                meeting_authentication: v.pipe(
                  v.boolean(),
                  v.description('Only authenticated users can join meetings'),
                ),
                mute_upon_entry: v.pipe(
                  v.boolean(),
                  v.description('Automatically mute all participants when they join the meeting.'),
                ),
                participant_video: v.pipe(
                  v.boolean(),
                  v.description('Start meetings with participant video on.'),
                ),
                personal_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for a group.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the group. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by this group members will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                  ),
                ),
                pstn_password_protected: v.pipe(
                  v.boolean(),
                  v.description(
                    'Generate and send new passwords for newly scheduled or edited meetings.',
                  ),
                ),
                require_password_for_instant_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
                  ),
                ),
                require_password_for_pmi_meetings: v.pipe(
                  v.boolean(),
                  v.description('Require participants to enter password for PMI meetings.'),
                ),
                require_password_for_scheduling_new_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                  ),
                ),
                upcoming_meeting_reminder: v.pipe(
                  v.boolean(),
                  v.description('Receive desktop notification for upcoming meetings.'),
                ),
              }),
            ),
            telephony: v.partial(
              v.object({
                telephony_regions: v.boolean(),
                third_party_audio: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                auto_security: v.pipe(
                  v.boolean(),
                  v.description(
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  ),
                ),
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
                meeting_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  ),
                ),
                meeting_password_requirement: v.pipe(
                  v.partial(
                    v.object({
                      consecutive_characters_length: v.union([
                        v.literal(0),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                        v.literal(8),
                      ]),
                      have_letter: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                      ),
                      have_number: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                      ),
                      have_special_character: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                      ),
                      have_upper_and_lower_characters: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                      ),
                      length: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                      ),
                      only_allow_numeric: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                      ),
                      weak_enhance_detection: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  ),
                ),
                phone_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  ),
                ),
                pmi_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  ),
                ),
                require_password_for_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for meetings which have already been scheduled.\n',
                  ),
                ),
                require_password_for_scheduled_webinar: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for webinars which have already been scheduled.\n',
                  ),
                ),
                waiting_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  ),
                ),
                waiting_room_settings: v.pipe(
                  v.partial(
                    v.object({
                      participants_to_place_in_waiting_room: v.pipe(
                        v.union([v.literal(0), v.literal(1), v.literal(2)]),
                        v.description(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                      ),
                      users_who_can_admit_participants_from_waiting_room: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                      ),
                      whitelisted_domains_for_waiting_room: v.pipe(
                        v.string(),
                        v.description(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      ),
                    }),
                  ),
                  v.description('Specify the settings to be applied if waiting room is enabled.'),
                ),
                webinar_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.union([
        v.partial(
          v.object({
            email_notification: v.partial(
              v.object({
                alternative_host_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Notify the alternative host who is set or removed.'),
                ),
                cancel_meeting_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Notify host and participants when the meeting is cancelled.'),
                ),
                cloud_recording_available_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Notify host when cloud recording is available.'),
                ),
                jbh_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Notify host when participants join the meeting before them.'),
                ),
                schedule_for_host_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  ),
                ),
              }),
            ),
            in_meeting: v.object({
              alert_guest_join: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                  ),
                ),
              ),
              allow_show_zoom_windows: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Show Zoom windows during screen share.'),
                ),
              ),
              annotation: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants to use annotation tools to add information to shared screens.',
                  ),
                ),
              ),
              attendee_on_hold: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description(
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                ),
              ),
              auto_answer: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                  ),
                ),
              ),
              auto_saving_chat: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Automatically save all in-meeting chats.'),
                ),
              ),
              breakout_room: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow host to split meeting participants into separate, smaller rooms.',
                  ),
                ),
              ),
              chat: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow meeting participants to send chat message visible to all participants.',
                  ),
                ),
              ),
              closed_caption: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                  ),
                ),
              ),
              co_host: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                  ),
                ),
              ),
              custom_data_center_regions: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
                  ),
                ),
              ),
              e2e_encryption: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Require that all meetings are encrypted using AES.'),
                ),
              ),
              entry_exit_chime: v.optional(
                v.pipe(v.string(), v.description('Play sound when participants join or leave.')),
              ),
              far_end_camera_control: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow another user to take control of the camera during a meeting.',
                  ),
                ),
              ),
              feedback: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                  ),
                ),
              ),
              file_transfer: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                  ),
                ),
              ),
              group_hd: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                  ),
                ),
              ),
              non_verbal_feedback: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                  ),
                ),
              ),
              original_audio: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow users to select original sound during a meeting.'),
                ),
              ),
              polling: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                  ),
                ),
              ),
              post_meeting_feedback: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Display end-of-meeting experience feedback survey.'),
                ),
              ),
              private_chat: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                  ),
                ),
              ),
              remote_control: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                  ),
                ),
              ),
              remote_support: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow meeting host to provide 1:1 remote support to another participant.',
                  ),
                ),
              ),
              request_permission_to_unmute: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the group or not.',
                  ),
                ),
              ),
              screen_sharing: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow host and participants to share their screen or content during meetings.',
                  ),
                ),
              ),
              sending_default_email_invites: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow users to invite participants by email only by default.'),
                ),
              ),
              show_browser_join_link: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants to join a meeting directly from their browser.',
                  ),
                ),
              ),
              show_meeting_control_toolbar: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Always show meeting controls during a meeting.'),
                ),
              ),
              stereo_audio: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow users to select stereo audio during a meeting.'),
                ),
              ),
              use_html_format_email: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                  ),
                ),
              ),
              virtual_background: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Enable virtual background.'),
                ),
              ),
              waiting_room: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                  ),
                ),
              ),
              whiteboard: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants to share a whiteboard that includes annotation tools.',
                  ),
                ),
              ),
            }),
            recording: v.partial(
              v.object({
                account_user_access_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Make cloud recordings accessible to account members only.'),
                ),
                auto_delete_cmr: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                  ),
                ),
                auto_recording: v.pipe(
                  v.string(),
                  v.description('Record meetings automatically as they start.'),
                ),
                cloud_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow hosts to record and save the meeting / webinar in the cloud.',
                  ),
                ),
                cloud_recording_download: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow anyone with a link to the cloud recording to download.'),
                ),
                host_delete_cloud_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                  ),
                ),
                ip_address_access_control: v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                        ),
                      ),
                      ip_addresses_or_ranges: v.pipe(
                        v.string(),
                        v.description(
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  ),
                ),
                local_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow hosts and participants to record the meeting to a local file.',
                  ),
                ),
                recording_authentication: v.string(),
              }),
            ),
            schedule_meeting: v.partial(
              v.object({
                audio_type: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                  ),
                ),
                force_pmi_jbh_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                  ),
                ),
                host_video: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Start meetings with host video on.'),
                ),
                join_before_host: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow participants to join the meeting before the host arrives'),
                ),
                meeting_authentication: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Only authenticated users can join meetings'),
                ),
                mute_upon_entry: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Automatically mute all participants when they join the meeting.'),
                ),
                participant_video: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Start meetings with participant video on.'),
                ),
                personal_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for a group.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the group. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by this group members will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                  ),
                ),
                pstn_password_protected: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Generate and send new passwords for newly scheduled or edited meetings.',
                  ),
                ),
                require_password_for_instant_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
                  ),
                ),
                require_password_for_pmi_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Require participants to enter password for PMI meetings.'),
                ),
                require_password_for_scheduling_new_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                  ),
                ),
                upcoming_meeting_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Receive desktop notification for upcoming meetings.'),
                ),
              }),
            ),
            telephony: v.partial(
              v.object({
                telephony_regions: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                third_party_audio: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                auto_security: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  ),
                ),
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
                meeting_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  ),
                ),
                meeting_password_requirement: v.pipe(
                  v.partial(
                    v.object({
                      consecutive_characters_length: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', enum: [0, 4, 5, 6, 7, 8] }),
                        v.transform((input) => Number(input)),
                        v.union([
                          v.literal(0),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                          v.literal(8),
                        ]),
                      ),
                      have_letter: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                      ),
                      have_number: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                      ),
                      have_special_character: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                      ),
                      have_upper_and_lower_characters: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                      ),
                      length: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                      ),
                      only_allow_numeric: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                      ),
                      weak_enhance_detection: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  ),
                ),
                phone_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  ),
                ),
                pmi_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  ),
                ),
                require_password_for_scheduled_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require a passcode for meetings which have already been scheduled.\n',
                  ),
                ),
                require_password_for_scheduled_webinar: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require a passcode for webinars which have already been scheduled.\n',
                  ),
                ),
                waiting_room: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  ),
                ),
                waiting_room_settings: v.pipe(
                  v.partial(
                    v.object({
                      participants_to_place_in_waiting_room: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [0, 1, 2] }),
                          v.transform((input) => Number(input)),
                          v.union([v.literal(0), v.literal(1), v.literal(2)]),
                        ),
                        v.description(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                      ),
                      users_who_can_admit_participants_from_waiting_room: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                      ),
                      whitelisted_domains_for_waiting_room: v.pipe(
                        v.string(),
                        v.description(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      ),
                    }),
                  ),
                  v.description('Specify the settings to be applied if waiting room is enabled.'),
                ),
                webinar_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:groupId/members',
    describeRoute({
      description:
        'List the members of a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under your account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'groupMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    members: [
                      { email: '', first_name: 'Ram', id: '3542342', last_name: 'Ghale', type: 1 },
                    ],
                    page_count: 1,
                    page_number: 1,
                    page_size: 1,
                    total_records: 1,
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    members: v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(v.string(), v.description("User's email address.")),
                          first_name: v.pipe(v.string(), v.description('First name of the user.')),
                          id: v.pipe(v.string(), v.description('Unique Identifier of the user. ')),
                          last_name: v.pipe(v.string(), v.description('Last name of the user.')),
                          type: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'User type: <br> `1` - Basic<br> `2` - Licensed<br> `3` - On-prem',
                            ),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      ),
                    ),
                    page_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of pages returned from this request.'),
                    ),
                    page_number: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The page number of the current results.'),
                    ),
                    page_size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of records returned from a single API call.'),
                    ),
                    total_records: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of records available across all pages.'),
                    ),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    members: v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(v.string(), v.description("User's email address.")),
                          first_name: v.pipe(v.string(), v.description('First name of the user.')),
                          id: v.pipe(v.string(), v.description('Unique Identifier of the user. ')),
                          last_name: v.pipe(v.string(), v.description('Last name of the user.')),
                          type: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'User type: <br> `1` - Basic<br> `2` - Licensed<br> `3` - On-prem',
                            ),
                          ),
                        }),
                      ),
                    ),
                    next_page_token: v.pipe(
                      v.string(),
                      v.description(
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                      ),
                    ),
                    page_count: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of pages returned from this request.'),
                    ),
                    page_number: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The page number of the current results.'),
                    ),
                    page_size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The number of records returned from a single API call.'),
                    ),
                    total_records: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The total number of records available across all pages.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            '**HTTP Status Code:** `200`<br> Only available for paid account,{accountId}.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\nNot found.<br>\n**Error Code:** `4130`<br>\nA group with this {groupId} does not exist.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'List group members ',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'query',
      v.object({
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
        page_number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        next_page_token: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId/members',
    describeRoute({
      description:
        'Add members to a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) under your account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'groupMembersCreate',
      responses: {
        '200': { description: 'Only available for paid account,{accountId}.' },
        '201': {
          content: {
            'application/json': {
              examples: { response: { value: { added_at: 'string [date-time]', ids: 'string' } } },
              schema: resolver(
                v.partial(
                  v.object({
                    added_at: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    ids: v.string(),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    added_at: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    ids: v.string(),
                  }),
                ),
              ),
            },
          },
          description: 'Member added.',
        },
        '404': {
          description:
            '**Status Code:** `404`<br>\nNot found.<br>\n**Error Code:** `4130`<br>\nA group with this {groupId} does not exist.',
        },
      },
      summary: 'Add group members',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'json',
      v.partial(
        v.object({
          members: v.pipe(
            v.array(
              v.partial(
                v.object({
                  email: v.pipe(
                    v.string(),
                    v.description(
                      'User email. If the user ID is given then the user email should be ignored.',
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('User ID.')),
                }),
              ),
            ),
            v.description('List of Group members'),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          members: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    email: v.pipe(
                      v.string(),
                      v.description(
                        'User email. If the user ID is given then the user email should be ignored.',
                      ),
                    ),
                    id: v.pipe(v.string(), v.description('User ID.')),
                  }),
                ),
              ),
            ),
            v.description('List of Group members'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId/members/:memberId',
    describeRoute({
      description:
        'Delete a member from a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-) in a Zoom account.\n\n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light` ',
      operationId: 'groupMembersDelete',
      responses: {
        '200': { description: 'Only available for paid account,{accountId}.' },
        '204': { description: 'Group member deleted.' },
        '400': {
          description:
            '**Status Code:** `400`<br>\nBad request.<br>\n**Error Code:** `1010`<br>\nGroup does not belong to this account:{accountId}.',
        },
        '404': {
          description:
            '**Status Code:** `404`<br>\nNot found.<br>\n**Error Code:** `4130`<br>\nA group with this {groupId} does not exist.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Delete a group member',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string(), memberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:groupId/members/:memberId',
    describeRoute({
      description:
        "If a user is a member in multiple groups, you can [set a primary group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-#h_d07c7dcd-4fd8-485a-b5fe-a322e8d21c09) for the user. The group member will use the primary group's settings by default. However, if settings are locked in other groups, those settings will continue to be locked for that user. By default, the primary group is the first group that user is added to.<br><br>\nUse this API to perform either of the following tasks:\n* Simultaneously remove a member from one group and move the member to a different group.\n* Set a primary group for the user<br><br>\n**Prerequisites:** \n* Pro or higher account<br> **Scopes:** `group:write:admin`\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`",
      operationId: 'updateAGroupMember',
      responses: {
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204` **No Content**<br>\nGroup member updated.',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request**<br>\n**Error Code:** `200`<br>\n Only available for Paid account, {accountId}.<br><br>\n **Error Code:** `300`<br>\n The target_group_id can not be empty.<br><br>\n **Error Code:** `1010`<br>\n Group does not belong to this account:{accountId}.\n\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found**<br>\n**Error Code:** `4130`<br>\nA group with this {groupId} does not exist.',
        },
      },
      security: [{ OAuth: [] }],
      summary: 'Update a group member',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string(), memberId: v.string() })),
    validator(
      'json',
      v.object({
        action: v.pipe(
          v.picklist(['move', 'set_primary']),
          v.description(
            'Specify the type of action to be performed:<br><br>\n`move`: Simultaneously remove a member from one group and move the member to a different group.<br>\n`set_primary`: Set a primary group for the user.\n',
          ),
        ),
        target_group_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Can be retrieved by calling [GET /groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.<br>\n\nTo move a user, use this field to specify the groupId of the group where the member is to be moved.<br>\n\nTo set a primary group for the user, provide the groupId of the group which is going to be the primary group.',
            ),
          ),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        action: v.pipe(
          v.picklist(['move', 'set_primary']),
          v.description(
            'Specify the type of action to be performed:<br><br>\n`move`: Simultaneously remove a member from one group and move the member to a different group.<br>\n`set_primary`: Set a primary group for the user.\n',
          ),
        ),
        target_group_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Can be retrieved by calling [GET /groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.<br>\n\nTo move a user, use this field to specify the groupId of the group where the member is to be moved.<br>\n\nTo set a primary group for the user, provide the groupId of the group which is going to be the primary group.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:groupId/settings',
    describeRoute({
      description:
        'Get settings for a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-). \n**Prerequisite**: Pro, Business, or Education account<br>\n**Scopes**: `group:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'getGroupSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    email_notification: {
                      alternative_host_reminder: true,
                      cancel_meeting_reminder: true,
                      cloud_recording_available_reminder: true,
                      jbh_reminder: true,
                      schedule_for_host_reminder: true,
                    },
                    in_meeting: {
                      alert_guest_join: true,
                      allow_show_zoom_windows: true,
                      annotation: true,
                      attendee_on_hold: true,
                      auto_answer: true,
                      auto_saving_chat: true,
                      breakout_room: false,
                      chat: true,
                      closed_caption: true,
                      co_host: true,
                      e2e_encryption: true,
                      entry_exit_chime: 'all',
                      far_end_camera_control: true,
                      feedback: true,
                      group_hd: true,
                      non_verbal_feedback: true,
                      only_host_view_device_list: false,
                      original_audio: true,
                      polling: true,
                      post_meeting_feedback: true,
                      private_chat: true,
                      record_play_own_voice: false,
                      remote_control: true,
                      remote_support: true,
                      screen_sharing: true,
                      sending_default_email_invites: true,
                      show_browser_join_link: true,
                      show_device_list: false,
                      show_meeting_control_toolbar: true,
                      stereo_audio: true,
                      use_html_format_email: true,
                      virtual_background: true,
                      waiting_room: true,
                      whiteboard: true,
                    },
                    recording: {
                      account_user_access_recording: false,
                      auto_recording: 'none',
                      cloud_recording: true,
                      cloud_recording_download: true,
                      cloud_recording_download_host: true,
                      host_delete_cloud_recording: true,
                      local_recording: true,
                      record_audio_file: true,
                      record_gallery_view: false,
                      record_speaker_view: true,
                      recording_audio_transcript: false,
                      save_chat_text: true,
                      show_timestamp: false,
                    },
                    schedule_meeting: {
                      audio_type: 'both',
                      force_pmi_jbh_password: true,
                      host_video: true,
                      join_before_host: true,
                      mute_upon_entry: true,
                      participant_video: true,
                      pstn_password_protected: true,
                      require_password_for_instant_meetings: false,
                      require_password_for_pmi_meetings: 'all',
                      require_password_for_scheduled_meetings: true,
                      require_password_for_scheduling_new_meetings: true,
                      upcoming_meeting_reminder: true,
                    },
                    telephony: { audio_conference_info: '1234656', third_party_audio: true },
                  },
                },
              },
              schema: resolver(
                v.union([
                  v.partial(
                    v.object({
                      email_notification: v.partial(
                        v.object({
                          alternative_host_reminder: v.pipe(
                            v.boolean(),
                            v.description('Notify the alternative host who is set or removed.'),
                          ),
                          cancel_meeting_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify host and participants when the meeting is cancelled.',
                            ),
                          ),
                          cloud_recording_available_reminder: v.pipe(
                            v.boolean(),
                            v.description('Notify host when cloud recording is available.'),
                          ),
                          jbh_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify host when participants join the meeting before them.',
                            ),
                          ),
                          schedule_for_host_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                            ),
                          ),
                        }),
                      ),
                      in_meeting: v.object({
                        alert_guest_join: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                            ),
                          ),
                        ),
                        allow_show_zoom_windows: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Show Zoom windows during screen share.'),
                          ),
                        ),
                        annotation: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to use annotation tools to add information to shared screens.',
                            ),
                          ),
                        ),
                        attendee_on_hold: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          ),
                        ),
                        auto_answer: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                            ),
                          ),
                        ),
                        auto_saving_chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Automatically save all in-meeting chats.'),
                          ),
                        ),
                        breakout_room: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host to split meeting participants into separate, smaller rooms.',
                            ),
                          ),
                        ),
                        chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting participants to send chat message visible to all participants.',
                            ),
                          ),
                        ),
                        closed_caption: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                            ),
                          ),
                        ),
                        co_host: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                            ),
                          ),
                        ),
                        custom_data_center_regions: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                            ),
                          ),
                        ),
                        data_center_regions: v.optional(
                          v.pipe(
                            v.union([
                              v.literal('EU'),
                              v.literal('HK'),
                              v.literal('AU'),
                              v.literal('IN'),
                              v.literal('TY'),
                              v.literal('CN'),
                              v.literal('US'),
                              v.literal('CA'),
                            ]),
                            v.description(
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                            ),
                          ),
                        ),
                        e2e_encryption: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Require that all meetings are encrypted using AES.'),
                          ),
                        ),
                        entry_exit_chime: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Play sound when participants join or leave.'),
                          ),
                        ),
                        far_end_camera_control: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow another user to take control of the camera during a meeting.',
                            ),
                          ),
                        ),
                        feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                            ),
                          ),
                        ),
                        file_transfer: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                            ),
                          ),
                        ),
                        group_hd: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                            ),
                          ),
                        ),
                        non_verbal_feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                            ),
                          ),
                        ),
                        only_host_view_device_list: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Show the list of H.323/SIP devices only to the host.'),
                          ),
                        ),
                        original_audio: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow users to select original sound during a meeting.'),
                          ),
                        ),
                        polling: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                            ),
                          ),
                        ),
                        post_meeting_feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Display end-of-meeting experience feedback survey.'),
                          ),
                        ),
                        private_chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                            ),
                          ),
                        ),
                        record_play_own_voice: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
                            ),
                          ),
                        ),
                        remote_control: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                            ),
                          ),
                        ),
                        remote_support: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting host to provide 1:1 remote support to another participant.',
                            ),
                          ),
                        ),
                        request_permission_to_unmute: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the group or not.',
                            ),
                          ),
                        ),
                        screen_sharing: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host and participants to share their screen or content during meetings.',
                            ),
                          ),
                        ),
                        sending_default_email_invites: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow users to invite participants by email only by default.',
                            ),
                          ),
                        ),
                        show_browser_join_link: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to join a meeting directly from their browser.',
                            ),
                          ),
                        ),
                        show_device_list: v.optional(
                          v.pipe(v.boolean(), v.description('Show the list of H.323/SIP devices.')),
                        ),
                        show_meeting_control_toolbar: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Always show meeting controls during a meeting.'),
                          ),
                        ),
                        stereo_audio: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow users to select stereo audio during a meeting.'),
                          ),
                        ),
                        use_html_format_email: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                            ),
                          ),
                        ),
                        virtual_background: v.optional(
                          v.pipe(v.boolean(), v.description('Enable virtual background.')),
                        ),
                        virtual_background_settings: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                allow_upload_custom: v.pipe(
                                  v.boolean(),
                                  v.description('Allow users to upload custom backgrounds.'),
                                ),
                                allow_videos: v.pipe(
                                  v.boolean(),
                                  v.description('Allow use of videos for virtual backgrounds.'),
                                ),
                                enable: v.pipe(
                                  v.boolean(),
                                  v.description('Enable virtual background.'),
                                ),
                                files: v.array(
                                  v.partial(
                                    v.object({
                                      id: v.pipe(
                                        v.string(),
                                        v.description('Unique identifier of the file.'),
                                      ),
                                      is_default: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Indicates whether or not this file is the default virtual background file.',
                                        ),
                                      ),
                                      name: v.pipe(v.string(), v.description('File name.')),
                                      size: v.pipe(v.string(), v.description('File size.')),
                                      type: v.pipe(v.string(), v.description('File type.')),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                            v.description('Settings to manage virtual background.'),
                          ),
                        ),
                        waiting_room: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                            ),
                          ),
                        ),
                        whiteboard: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to share a whiteboard that includes annotation tools.',
                            ),
                          ),
                        ),
                        who_can_share_screen: v.optional(
                          v.pipe(
                            v.picklist(['host', 'all']),
                            v.description(
                              'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                            ),
                          ),
                        ),
                        who_can_share_screen_when_someone_is_sharing: v.optional(
                          v.pipe(
                            v.picklist(['host', 'all']),
                            v.description(
                              'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                            ),
                          ),
                        ),
                      }),
                      profile: v.partial(
                        v.object({
                          recording_storage_location: v.partial(
                            v.object({
                              allowed_values: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                                ),
                              ),
                              value: v.pipe(v.string(), v.description('Abbreviated country code.')),
                            }),
                          ),
                        }),
                      ),
                      recording: v.partial(
                        v.object({
                          account_user_access_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Make cloud recordings accessible to account members only.',
                            ),
                          ),
                          archive: v.pipe(
                            v.partial(
                              v.object({
                                enable: v.pipe(
                                  v.boolean(),
                                  v.description('Enable the archiving feature.'),
                                ),
                                settings: v.partial(
                                  v.object({
                                    audio_file: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Include in-meeting and/or in-webinar audio in the archive.',
                                      ),
                                    ),
                                    cc_transcript_file: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Include closed caption or transcript in the archive.',
                                      ),
                                    ),
                                    chat_file: v.pipe(
                                      v.boolean(),
                                      v.description('Include in-meeting chat in the archive.'),
                                    ),
                                    chat_with_sender_email: v.pipe(
                                      v.boolean(),
                                      v.description('Include user email in in-meeting chat file.'),
                                    ),
                                    video_file: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Include in-meeting and/or in-webinar video in the archive.',
                                      ),
                                    ),
                                  }),
                                ),
                                type: v.pipe(
                                  v.union([v.literal(1), v.literal(2), v.literal(3)]),
                                  v.description(
                                    'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
                            ),
                          ),
                          auto_recording: v.pipe(
                            v.string(),
                            v.description('Record meetings automatically as they start.'),
                          ),
                          cloud_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                            ),
                          ),
                          cloud_recording_download: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow anyone with a link to the cloud recording to download.',
                            ),
                          ),
                          cloud_recording_download_host: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow only the host with a link to the cloud recording to download.',
                            ),
                          ),
                          host_delete_cloud_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                            ),
                          ),
                          ip_address_access_control: v.pipe(
                            v.partial(
                              v.object({
                                enable: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                                  ),
                                ),
                                ip_addresses_or_ranges: v.pipe(
                                  v.string(),
                                  v.description(
                                    'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                            ),
                          ),
                          local_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow hosts and participants to record the meeting to a local file.',
                            ),
                          ),
                          prevent_host_access_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                            ),
                          ),
                          record_audio_file: v.pipe(
                            v.boolean(),
                            v.description('Record an audio only file.'),
                          ),
                          record_gallery_view: v.pipe(
                            v.boolean(),
                            v.description(
                              'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
                            ),
                          ),
                          record_speaker_view: v.pipe(
                            v.boolean(),
                            v.description('Record active speaker with shared screen.'),
                          ),
                          recording_audio_transcript: v.pipe(
                            v.boolean(),
                            v.description(
                              'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
                            ),
                          ),
                          save_chat_text: v.pipe(
                            v.boolean(),
                            v.description('Save chat messages from the meeting / webinar.'),
                          ),
                          show_timestamp: v.pipe(
                            v.boolean(),
                            v.description('Add a timestamp to the recording.'),
                          ),
                        }),
                      ),
                      schedule_meeting: v.partial(
                        v.object({
                          audio_type: v.pipe(
                            v.string(),
                            v.description(
                              'Determine how participants can join the audio portion of the meeting.',
                            ),
                          ),
                          embed_password_in_join_link: v.pipe(
                            v.boolean(),
                            v.description(
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                            ),
                          ),
                          force_pmi_jbh_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If join before host option is enabled for a personal meeting, then enforce password requirement.\n\n\n**This field will be deprecated in near future.** If you would like to enable this setting, we highly encourage you to use the `require_password_for_pmi_meetings` field.\n\n',
                            ),
                          ),
                          host_video: v.pipe(
                            v.boolean(),
                            v.description('Start meetings with host video on.'),
                          ),
                          join_before_host: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to join the meeting before the host arrives',
                            ),
                          ),
                          mute_upon_entry: v.pipe(
                            v.boolean(),
                            v.description(
                              'Automatically mute all participants when they join the meeting.',
                            ),
                          ),
                          participant_video: v.pipe(
                            v.boolean(),
                            v.description('Start meetings with participant video on.'),
                          ),
                          personal_meeting: v.pipe(
                            v.boolean(),
                            v.description(
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                            ),
                          ),
                          pstn_password_protected: v.pipe(
                            v.boolean(),
                            v.description(
                              'Generate and send new passwords for newly scheduled or edited meetings.',
                            ),
                          ),
                          require_password_for_instant_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
                            ),
                          ),
                          require_password_for_pmi_meetings: v.pipe(
                            v.picklist(['all', 'jbh_only', 'none']),
                            v.description(
                              'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
                            ),
                          ),
                          require_password_for_scheduled_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a password for meetings which have already been scheduled\n',
                            ),
                          ),
                          require_password_for_scheduling_new_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                            ),
                          ),
                          upcoming_meeting_reminder: v.pipe(
                            v.boolean(),
                            v.description('Receive desktop notification for upcoming meetings.'),
                          ),
                          use_pmi_for_instant_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether PMI is enabled for all instant meetings or not.',
                            ),
                          ),
                          use_pmi_for_schedule_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether PMI is enabled for all scheduled meetings or not.',
                            ),
                          ),
                        }),
                      ),
                      telephony: v.partial(
                        v.object({
                          audio_conference_info: v.pipe(v.string(), v.description('')),
                          telephony_regions: v.pipe(
                            v.partial(
                              v.object({
                                selection_values: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Indicates where most of the participants call into or call from duriing a meeting.',
                            ),
                          ),
                          third_party_audio: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  v.union([
                    v.partial(
                      v.object({
                        authentication_options: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                default_option: v.pipe(
                                  v.boolean(),
                                  v.description('Authentication default option'),
                                ),
                                domains: v.pipe(
                                  v.string(),
                                  v.description('Authentication domains'),
                                ),
                                id: v.pipe(v.string(), v.description('Authentication id')),
                                name: v.pipe(v.string(), v.description('Authentication name')),
                                type: v.pipe(
                                  v.picklist([
                                    'enforce_login',
                                    'enforce_login_with_same_account',
                                    'enforce_login_with_domains',
                                  ]),
                                  v.description(
                                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                                  ),
                                ),
                                visible: v.pipe(
                                  v.boolean(),
                                  v.description('Authentication visible'),
                                ),
                              }),
                            ),
                          ),
                          v.description('Meeting Authentication Options'),
                        ),
                        meeting_authentication: v.pipe(
                          v.boolean(),
                          v.description('Only authenticated users can join meetings'),
                        ),
                      }),
                    ),
                    v.partial(
                      v.object({
                        authentication_options: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                default_option: v.pipe(
                                  v.boolean(),
                                  v.description('Authentication default option'),
                                ),
                                domains: v.pipe(
                                  v.string(),
                                  v.description('Authentication domians'),
                                ),
                                id: v.pipe(v.string(), v.description('Authentication id')),
                                name: v.pipe(v.string(), v.description('Authentication name')),
                                type: v.pipe(
                                  v.picklist([
                                    'internally',
                                    'enforce_login',
                                    'enforce_login_with_domains',
                                  ]),
                                  v.description('Authentication type'),
                                ),
                                visible: v.pipe(
                                  v.boolean(),
                                  v.description('Authentication visible'),
                                ),
                              }),
                            ),
                          ),
                          v.description('Authentication Options'),
                        ),
                        recording_authentication: v.pipe(
                          v.boolean(),
                          v.description('Only authenticated users can view cloud recordings'),
                        ),
                      }),
                    ),
                  ]),
                  v.partial(
                    v.object({
                      meeting_security: v.partial(
                        v.object({
                          auto_security: v.pipe(
                            v.boolean(),
                            v.description(
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                            ),
                          ),
                          embed_password_in_join_link: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                            ),
                          ),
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
                          meeting_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                            ),
                          ),
                          meeting_password_requirement: v.pipe(
                            v.partial(
                              v.object({
                                consecutive_characters_length: v.union([
                                  v.literal(0),
                                  v.literal(4),
                                  v.literal(5),
                                  v.literal(6),
                                  v.literal(7),
                                  v.literal(8),
                                ]),
                                have_letter: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                                  ),
                                ),
                                have_number: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                                  ),
                                ),
                                have_special_character: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                                  ),
                                ),
                                have_upper_and_lower_characters: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                                  ),
                                ),
                                length: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The minimum length that the meeting/webinar passcode needs to have.',
                                  ),
                                ),
                                only_allow_numeric: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                                  ),
                                ),
                                weak_enhance_detection: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, users will be informed if the provided passcode is weak.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                            ),
                          ),
                          phone_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                            ),
                          ),
                          pmi_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                            ),
                          ),
                          require_password_for_scheduled_meeting: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a passcode for meetings which have already been scheduled.\n',
                            ),
                          ),
                          require_password_for_scheduled_webinar: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a passcode for webinars which have already been scheduled.\n',
                            ),
                          ),
                          waiting_room: v.pipe(
                            v.boolean(),
                            v.description(
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                            ),
                          ),
                          waiting_room_settings: v.pipe(
                            v.partial(
                              v.object({
                                participants_to_place_in_waiting_room: v.pipe(
                                  v.union([v.literal(0), v.literal(1), v.literal(2)]),
                                  v.description(
                                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                                  ),
                                ),
                                users_who_can_admit_participants_from_waiting_room: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                                  ),
                                ),
                                whitelisted_domains_for_waiting_room: v.pipe(
                                  v.string(),
                                  v.description(
                                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Specify the settings to be applied if waiting room is enabled.',
                            ),
                          ),
                          webinar_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.union([
                  v.partial(
                    v.object({
                      email_notification: v.partial(
                        v.object({
                          alternative_host_reminder: v.pipe(
                            v.boolean(),
                            v.description('Notify the alternative host who is set or removed.'),
                          ),
                          cancel_meeting_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify host and participants when the meeting is cancelled.',
                            ),
                          ),
                          cloud_recording_available_reminder: v.pipe(
                            v.boolean(),
                            v.description('Notify host when cloud recording is available.'),
                          ),
                          jbh_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify host when participants join the meeting before them.',
                            ),
                          ),
                          schedule_for_host_reminder: v.pipe(
                            v.boolean(),
                            v.description(
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                            ),
                          ),
                        }),
                      ),
                      in_meeting: v.object({
                        alert_guest_join: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                            ),
                          ),
                        ),
                        allow_show_zoom_windows: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Show Zoom windows during screen share.'),
                          ),
                        ),
                        annotation: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to use annotation tools to add information to shared screens.',
                            ),
                          ),
                        ),
                        attendee_on_hold: v.pipe(
                          v.optional(v.boolean(), false),
                          v.description(
                            'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          ),
                        ),
                        auto_answer: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                            ),
                          ),
                        ),
                        auto_saving_chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Automatically save all in-meeting chats.'),
                          ),
                        ),
                        breakout_room: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host to split meeting participants into separate, smaller rooms.',
                            ),
                          ),
                        ),
                        chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting participants to send chat message visible to all participants.',
                            ),
                          ),
                        ),
                        closed_caption: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                            ),
                          ),
                        ),
                        co_host: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                            ),
                          ),
                        ),
                        custom_data_center_regions: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                            ),
                          ),
                        ),
                        data_center_regions: v.optional(
                          v.pipe(
                            v.union([
                              v.literal('EU'),
                              v.literal('HK'),
                              v.literal('AU'),
                              v.literal('IN'),
                              v.literal('TY'),
                              v.literal('CN'),
                              v.literal('US'),
                              v.literal('CA'),
                            ]),
                            v.description(
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                            ),
                          ),
                        ),
                        e2e_encryption: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Require that all meetings are encrypted using AES.'),
                          ),
                        ),
                        entry_exit_chime: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Play sound when participants join or leave.'),
                          ),
                        ),
                        far_end_camera_control: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow another user to take control of the camera during a meeting.',
                            ),
                          ),
                        ),
                        feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                            ),
                          ),
                        ),
                        file_transfer: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                            ),
                          ),
                        ),
                        group_hd: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                            ),
                          ),
                        ),
                        non_verbal_feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                            ),
                          ),
                        ),
                        only_host_view_device_list: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Show the list of H.323/SIP devices only to the host.'),
                          ),
                        ),
                        original_audio: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow users to select original sound during a meeting.'),
                          ),
                        ),
                        polling: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                            ),
                          ),
                        ),
                        post_meeting_feedback: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Display end-of-meeting experience feedback survey.'),
                          ),
                        ),
                        private_chat: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                            ),
                          ),
                        ),
                        record_play_own_voice: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
                            ),
                          ),
                        ),
                        remote_control: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                            ),
                          ),
                        ),
                        remote_support: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow meeting host to provide 1:1 remote support to another participant.',
                            ),
                          ),
                        ),
                        request_permission_to_unmute: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the group or not.',
                            ),
                          ),
                        ),
                        screen_sharing: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow host and participants to share their screen or content during meetings.',
                            ),
                          ),
                        ),
                        sending_default_email_invites: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow users to invite participants by email only by default.',
                            ),
                          ),
                        ),
                        show_browser_join_link: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to join a meeting directly from their browser.',
                            ),
                          ),
                        ),
                        show_device_list: v.optional(
                          v.pipe(v.boolean(), v.description('Show the list of H.323/SIP devices.')),
                        ),
                        show_meeting_control_toolbar: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Always show meeting controls during a meeting.'),
                          ),
                        ),
                        stereo_audio: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description('Allow users to select stereo audio during a meeting.'),
                          ),
                        ),
                        use_html_format_email: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                            ),
                          ),
                        ),
                        virtual_background: v.optional(
                          v.pipe(v.boolean(), v.description('Enable virtual background.')),
                        ),
                        virtual_background_settings: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                allow_upload_custom: v.pipe(
                                  v.boolean(),
                                  v.description('Allow users to upload custom backgrounds.'),
                                ),
                                allow_videos: v.pipe(
                                  v.boolean(),
                                  v.description('Allow use of videos for virtual backgrounds.'),
                                ),
                                enable: v.pipe(
                                  v.boolean(),
                                  v.description('Enable virtual background.'),
                                ),
                                files: v.array(
                                  v.partial(
                                    v.object({
                                      id: v.pipe(
                                        v.string(),
                                        v.description('Unique identifier of the file.'),
                                      ),
                                      is_default: v.pipe(
                                        v.boolean(),
                                        v.description(
                                          'Indicates whether or not this file is the default virtual background file.',
                                        ),
                                      ),
                                      name: v.pipe(v.string(), v.description('File name.')),
                                      size: v.pipe(v.string(), v.description('File size.')),
                                      type: v.pipe(v.string(), v.description('File type.')),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                            v.description('Settings to manage virtual background.'),
                          ),
                        ),
                        waiting_room: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                            ),
                          ),
                        ),
                        whiteboard: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to share a whiteboard that includes annotation tools.',
                            ),
                          ),
                        ),
                        who_can_share_screen: v.optional(
                          v.pipe(
                            v.picklist(['host', 'all']),
                            v.description(
                              'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                            ),
                          ),
                        ),
                        who_can_share_screen_when_someone_is_sharing: v.optional(
                          v.pipe(
                            v.picklist(['host', 'all']),
                            v.description(
                              'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                            ),
                          ),
                        ),
                      }),
                      profile: v.partial(
                        v.object({
                          recording_storage_location: v.partial(
                            v.object({
                              allowed_values: v.pipe(
                                v.array(v.string()),
                                v.description(
                                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                                ),
                              ),
                              value: v.pipe(v.string(), v.description('Abbreviated country code.')),
                            }),
                          ),
                        }),
                      ),
                      recording: v.partial(
                        v.object({
                          account_user_access_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Make cloud recordings accessible to account members only.',
                            ),
                          ),
                          archive: v.pipe(
                            v.partial(
                              v.object({
                                enable: v.pipe(
                                  v.boolean(),
                                  v.description('Enable the archiving feature.'),
                                ),
                                settings: v.partial(
                                  v.object({
                                    audio_file: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Include in-meeting and/or in-webinar audio in the archive.',
                                      ),
                                    ),
                                    cc_transcript_file: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Include closed caption or transcript in the archive.',
                                      ),
                                    ),
                                    chat_file: v.pipe(
                                      v.boolean(),
                                      v.description('Include in-meeting chat in the archive.'),
                                    ),
                                    chat_with_sender_email: v.pipe(
                                      v.boolean(),
                                      v.description('Include user email in in-meeting chat file.'),
                                    ),
                                    video_file: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Include in-meeting and/or in-webinar video in the archive.',
                                      ),
                                    ),
                                  }),
                                ),
                                type: v.pipe(
                                  v.union([v.literal(1), v.literal(2), v.literal(3)]),
                                  v.description(
                                    'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
                            ),
                          ),
                          auto_recording: v.pipe(
                            v.string(),
                            v.description('Record meetings automatically as they start.'),
                          ),
                          cloud_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                            ),
                          ),
                          cloud_recording_download: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow anyone with a link to the cloud recording to download.',
                            ),
                          ),
                          cloud_recording_download_host: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow only the host with a link to the cloud recording to download.',
                            ),
                          ),
                          host_delete_cloud_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                            ),
                          ),
                          ip_address_access_control: v.pipe(
                            v.partial(
                              v.object({
                                enable: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                                  ),
                                ),
                                ip_addresses_or_ranges: v.pipe(
                                  v.string(),
                                  v.description(
                                    'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                            ),
                          ),
                          local_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow hosts and participants to record the meeting to a local file.',
                            ),
                          ),
                          prevent_host_access_recording: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                            ),
                          ),
                          record_audio_file: v.pipe(
                            v.boolean(),
                            v.description('Record an audio only file.'),
                          ),
                          record_gallery_view: v.pipe(
                            v.boolean(),
                            v.description(
                              'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
                            ),
                          ),
                          record_speaker_view: v.pipe(
                            v.boolean(),
                            v.description('Record active speaker with shared screen.'),
                          ),
                          recording_audio_transcript: v.pipe(
                            v.boolean(),
                            v.description(
                              'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
                            ),
                          ),
                          save_chat_text: v.pipe(
                            v.boolean(),
                            v.description('Save chat messages from the meeting / webinar.'),
                          ),
                          show_timestamp: v.pipe(
                            v.boolean(),
                            v.description('Add a timestamp to the recording.'),
                          ),
                        }),
                      ),
                      schedule_meeting: v.partial(
                        v.object({
                          audio_type: v.pipe(
                            v.string(),
                            v.description(
                              'Determine how participants can join the audio portion of the meeting.',
                            ),
                          ),
                          embed_password_in_join_link: v.pipe(
                            v.boolean(),
                            v.description(
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                            ),
                          ),
                          force_pmi_jbh_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If join before host option is enabled for a personal meeting, then enforce password requirement.\n\n\n**This field will be deprecated in near future.** If you would like to enable this setting, we highly encourage you to use the `require_password_for_pmi_meetings` field.\n\n',
                            ),
                          ),
                          host_video: v.pipe(
                            v.boolean(),
                            v.description('Start meetings with host video on.'),
                          ),
                          join_before_host: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow participants to join the meeting before the host arrives',
                            ),
                          ),
                          mute_upon_entry: v.pipe(
                            v.boolean(),
                            v.description(
                              'Automatically mute all participants when they join the meeting.',
                            ),
                          ),
                          participant_video: v.pipe(
                            v.boolean(),
                            v.description('Start meetings with participant video on.'),
                          ),
                          personal_meeting: v.pipe(
                            v.boolean(),
                            v.description(
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                            ),
                          ),
                          pstn_password_protected: v.pipe(
                            v.boolean(),
                            v.description(
                              'Generate and send new passwords for newly scheduled or edited meetings.',
                            ),
                          ),
                          require_password_for_instant_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
                            ),
                          ),
                          require_password_for_pmi_meetings: v.pipe(
                            v.picklist(['all', 'jbh_only', 'none']),
                            v.description(
                              'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
                            ),
                          ),
                          require_password_for_scheduled_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a password for meetings which have already been scheduled\n',
                            ),
                          ),
                          require_password_for_scheduling_new_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                            ),
                          ),
                          upcoming_meeting_reminder: v.pipe(
                            v.boolean(),
                            v.description('Receive desktop notification for upcoming meetings.'),
                          ),
                          use_pmi_for_instant_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether PMI is enabled for all instant meetings or not.',
                            ),
                          ),
                          use_pmi_for_schedule_meetings: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether PMI is enabled for all scheduled meetings or not.',
                            ),
                          ),
                        }),
                      ),
                      telephony: v.partial(
                        v.object({
                          audio_conference_info: v.pipe(v.string(), v.description('')),
                          telephony_regions: v.pipe(
                            v.partial(
                              v.object({
                                selection_values: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Indicates where most of the participants call into or call from duriing a meeting.',
                            ),
                          ),
                          third_party_audio: v.pipe(
                            v.boolean(),
                            v.description(
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  v.union([
                    v.partial(
                      v.object({
                        authentication_options: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                default_option: v.pipe(
                                  v.boolean(),
                                  v.description('Authentication default option'),
                                ),
                                domains: v.pipe(
                                  v.string(),
                                  v.description('Authentication domains'),
                                ),
                                id: v.pipe(v.string(), v.description('Authentication id')),
                                name: v.pipe(v.string(), v.description('Authentication name')),
                                type: v.pipe(
                                  v.picklist([
                                    'enforce_login',
                                    'enforce_login_with_same_account',
                                    'enforce_login_with_domains',
                                  ]),
                                  v.description(
                                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                                  ),
                                ),
                                visible: v.pipe(
                                  v.boolean(),
                                  v.description('Authentication visible'),
                                ),
                              }),
                            ),
                          ),
                          v.description('Meeting Authentication Options'),
                        ),
                        meeting_authentication: v.pipe(
                          v.boolean(),
                          v.description('Only authenticated users can join meetings'),
                        ),
                      }),
                    ),
                    v.partial(
                      v.object({
                        authentication_options: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                default_option: v.pipe(
                                  v.boolean(),
                                  v.description('Authentication default option'),
                                ),
                                domains: v.pipe(
                                  v.string(),
                                  v.description('Authentication domians'),
                                ),
                                id: v.pipe(v.string(), v.description('Authentication id')),
                                name: v.pipe(v.string(), v.description('Authentication name')),
                                type: v.pipe(
                                  v.picklist([
                                    'internally',
                                    'enforce_login',
                                    'enforce_login_with_domains',
                                  ]),
                                  v.description('Authentication type'),
                                ),
                                visible: v.pipe(
                                  v.boolean(),
                                  v.description('Authentication visible'),
                                ),
                              }),
                            ),
                          ),
                          v.description('Authentication Options'),
                        ),
                        recording_authentication: v.pipe(
                          v.boolean(),
                          v.description('Only authenticated users can view cloud recordings'),
                        ),
                      }),
                    ),
                  ]),
                  v.partial(
                    v.object({
                      meeting_security: v.partial(
                        v.object({
                          auto_security: v.pipe(
                            v.boolean(),
                            v.description(
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                            ),
                          ),
                          embed_password_in_join_link: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                            ),
                          ),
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
                          meeting_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                            ),
                          ),
                          meeting_password_requirement: v.pipe(
                            v.partial(
                              v.object({
                                consecutive_characters_length: v.union([
                                  v.literal(0),
                                  v.literal(4),
                                  v.literal(5),
                                  v.literal(6),
                                  v.literal(7),
                                  v.literal(8),
                                ]),
                                have_letter: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                                  ),
                                ),
                                have_number: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                                  ),
                                ),
                                have_special_character: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                                  ),
                                ),
                                have_upper_and_lower_characters: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                                  ),
                                ),
                                length: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'The minimum length that the meeting/webinar passcode needs to have.',
                                  ),
                                ),
                                only_allow_numeric: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                                  ),
                                ),
                                weak_enhance_detection: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'If set to `true`, users will be informed if the provided passcode is weak.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                            ),
                          ),
                          phone_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                            ),
                          ),
                          pmi_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                            ),
                          ),
                          require_password_for_scheduled_meeting: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a passcode for meetings which have already been scheduled.\n',
                            ),
                          ),
                          require_password_for_scheduled_webinar: v.pipe(
                            v.boolean(),
                            v.description(
                              'Require a passcode for webinars which have already been scheduled.\n',
                            ),
                          ),
                          waiting_room: v.pipe(
                            v.boolean(),
                            v.description(
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                            ),
                          ),
                          waiting_room_settings: v.pipe(
                            v.partial(
                              v.object({
                                participants_to_place_in_waiting_room: v.pipe(
                                  v.union([v.literal(0), v.literal(1), v.literal(2)]),
                                  v.description(
                                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                                  ),
                                ),
                                users_who_can_admit_participants_from_waiting_room: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                                  ),
                                ),
                                whitelisted_domains_for_waiting_room: v.pipe(
                                  v.string(),
                                  v.description(
                                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Specify the settings to be applied if waiting room is enabled.',
                            ),
                          ),
                          webinar_password: v.pipe(
                            v.boolean(),
                            v.description(
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                ]),
              ),
            },
          },
          description:
            '**Error Code**: `200` <br>\nOnly available for paid account.\n\n**HTTP Status Code**: `200` <br>\nGroup Settings Returned.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` <br>\n**Error Code:** `4130` <br>\nGroup does not exist: {groupId}.',
        },
      },
      security: [{ OAuth: [] }],
      summary: "Get a group's settings",
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          custom_query_fields: v.string(),
          option: v.picklist(['meeting_authentication', 'recording_authentication']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:groupId/settings',
    describeRoute({
      description:
        'Update settings for a [group](https://support.zoom.us/hc/en-us/articles/204519819-Group-Management-).<p style="background-color:#FEEFB3; color:#9F6000"><br>Note:</b> The `force_pmi_jbh_password` field under meeting settings is planned to be deprecated on September 22, 2019. This field will be replaced by another field that will provide the same functionality.</p>\n**Prerequisite**: Pro, Business, or Education account<br> \n**Scopes**: `group:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
      operationId: 'updateGroupSettings',
      responses: {
        '200': {
          description: '**Error code:** `200`<br>\nOnly available for Paid account, {accountId}',
        },
        '204': {
          content: { 'application/json': { schema: {} }, 'application/xml': { schema: {} } },
          description: '**HTTP Status Code:** `204`<br>\nSettings updated successfully.',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404`<br>\n**Error Code:** `4130`<br>\nGroup does not exist: {groupId}.',
        },
      },
      summary: "Update a group's settings",
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          custom_query_fields: v.string(),
          option: v.picklist([
            'meeting_authentication',
            'recording_authentication',
            'meeting_security',
          ]),
        }),
      ),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            email_notification: v.partial(
              v.object({
                alternative_host_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify the alternative host who is set or removed.'),
                ),
                cancel_meeting_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify host and participants when the meeting is cancelled.'),
                ),
                cloud_recording_available_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify host when cloud recording is available.'),
                ),
                jbh_reminder: v.pipe(
                  v.boolean(),
                  v.description('Notify host when participants join the meeting before them.'),
                ),
                schedule_for_host_reminder: v.pipe(
                  v.boolean(),
                  v.description(
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  ),
                ),
              }),
            ),
            in_meeting: v.object({
              alert_guest_join: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                  ),
                ),
              ),
              allow_show_zoom_windows: v.optional(
                v.pipe(v.boolean(), v.description('Show Zoom windows during screen share.')),
              ),
              annotation: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants to use annotation tools to add information to shared screens.',
                  ),
                ),
              ),
              attendee_on_hold: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                ),
              ),
              auto_answer: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                  ),
                ),
              ),
              auto_saving_chat: v.optional(
                v.pipe(v.boolean(), v.description('Automatically save all in-meeting chats.')),
              ),
              breakout_room: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow host to split meeting participants into separate, smaller rooms.',
                  ),
                ),
              ),
              chat: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow meeting participants to send chat message visible to all participants.',
                  ),
                ),
              ),
              closed_caption: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                  ),
                ),
              ),
              co_host: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                  ),
                ),
              ),
              custom_data_center_regions: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                  ),
                ),
              ),
              data_center_regions: v.optional(
                v.pipe(
                  v.union([
                    v.literal('EU'),
                    v.literal('HK'),
                    v.literal('AU'),
                    v.literal('IN'),
                    v.literal('TY'),
                    v.literal('CN'),
                    v.literal('US'),
                    v.literal('CA'),
                  ]),
                  v.description(
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                  ),
                ),
              ),
              e2e_encryption: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Require that all meetings are encrypted using AES.'),
                ),
              ),
              entry_exit_chime: v.optional(
                v.pipe(v.string(), v.description('Play sound when participants join or leave.')),
              ),
              far_end_camera_control: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow another user to take control of the camera during a meeting.',
                  ),
                ),
              ),
              feedback: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                  ),
                ),
              ),
              file_transfer: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                  ),
                ),
              ),
              group_hd: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                  ),
                ),
              ),
              non_verbal_feedback: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                  ),
                ),
              ),
              only_host_view_device_list: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Show the list of H.323/SIP devices only to the host.'),
                ),
              ),
              original_audio: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow users to select original sound during a meeting.'),
                ),
              ),
              polling: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                  ),
                ),
              ),
              post_meeting_feedback: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Display end-of-meeting experience feedback survey.'),
                ),
              ),
              private_chat: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                  ),
                ),
              ),
              record_play_own_voice: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
                  ),
                ),
              ),
              remote_control: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                  ),
                ),
              ),
              remote_support: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow meeting host to provide 1:1 remote support to another participant.',
                  ),
                ),
              ),
              request_permission_to_unmute: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled for the group or not.',
                  ),
                ),
              ),
              screen_sharing: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow host and participants to share their screen or content during meetings.',
                  ),
                ),
              ),
              sending_default_email_invites: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow users to invite participants by email only by default.'),
                ),
              ),
              show_browser_join_link: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants to join a meeting directly from their browser.',
                  ),
                ),
              ),
              show_device_list: v.optional(
                v.pipe(v.boolean(), v.description('Show the list of H.323/SIP devices.')),
              ),
              show_meeting_control_toolbar: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Always show meeting controls during a meeting.'),
                ),
              ),
              stereo_audio: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Allow users to select stereo audio during a meeting.'),
                ),
              ),
              use_html_format_email: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                  ),
                ),
              ),
              virtual_background: v.optional(
                v.pipe(v.boolean(), v.description('Enable virtual background.')),
              ),
              waiting_room: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                  ),
                ),
              ),
              whiteboard: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow participants to share a whiteboard that includes annotation tools.',
                  ),
                ),
              ),
              who_can_share_screen: v.optional(
                v.pipe(
                  v.picklist(['host', 'all']),
                  v.description(
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                  ),
                ),
              ),
              who_can_share_screen_when_someone_is_sharing: v.optional(
                v.pipe(
                  v.picklist(['host', 'all']),
                  v.description(
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                  ),
                ),
              ),
            }),
            profile: v.partial(
              v.object({
                recording_storage_location: v.partial(
                  v.object({
                    allowed_values: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                      ),
                    ),
                    value: v.pipe(v.string(), v.description('Abbreviated country code.')),
                  }),
                ),
              }),
            ),
            recording: v.partial(
              v.object({
                account_user_access_recording: v.pipe(
                  v.boolean(),
                  v.description('Make cloud recordings accessible to account members only.'),
                ),
                archive: v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(v.boolean(), v.description('Enable the archiving feature.')),
                      settings: v.partial(
                        v.object({
                          audio_file: v.pipe(
                            v.boolean(),
                            v.description(
                              'Include in-meeting and/or in-webinar audio in the archive.',
                            ),
                          ),
                          cc_transcript_file: v.pipe(
                            v.boolean(),
                            v.description('Include closed caption or transcript in the archive.'),
                          ),
                          chat_file: v.pipe(
                            v.boolean(),
                            v.description('Include in-meeting chat in the archive.'),
                          ),
                          chat_with_sender_email: v.pipe(
                            v.boolean(),
                            v.description('Include user email in in-meeting chat file.'),
                          ),
                          video_file: v.pipe(
                            v.boolean(),
                            v.description(
                              'Include in-meeting and/or in-webinar video in the archive.',
                            ),
                          ),
                        }),
                      ),
                      type: v.pipe(
                        v.union([v.literal(1), v.literal(2), v.literal(3)]),
                        v.description(
                          'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
                  ),
                ),
                auto_recording: v.pipe(
                  v.string(),
                  v.description('Record meetings automatically as they start.'),
                ),
                cloud_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow hosts to record and save the meeting / webinar in the cloud.',
                  ),
                ),
                cloud_recording_download: v.pipe(
                  v.boolean(),
                  v.description('Allow anyone with a link to the cloud recording to download.'),
                ),
                cloud_recording_download_host: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow only the host with a link to the cloud recording to download.',
                  ),
                ),
                host_delete_cloud_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                  ),
                ),
                ip_address_access_control: v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                        ),
                      ),
                      ip_addresses_or_ranges: v.pipe(
                        v.string(),
                        v.description(
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  ),
                ),
                local_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow hosts and participants to record the meeting to a local file.',
                  ),
                ),
                prevent_host_access_recording: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                  ),
                ),
                record_audio_file: v.pipe(v.boolean(), v.description('Record an audio only file.')),
                record_gallery_view: v.pipe(
                  v.boolean(),
                  v.description(
                    'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
                  ),
                ),
                record_speaker_view: v.pipe(
                  v.boolean(),
                  v.description('Record active speaker with shared screen.'),
                ),
                recording_audio_transcript: v.pipe(
                  v.boolean(),
                  v.description(
                    'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
                  ),
                ),
                save_chat_text: v.pipe(
                  v.boolean(),
                  v.description('Save chat messages from the meeting / webinar.'),
                ),
                show_timestamp: v.pipe(
                  v.boolean(),
                  v.description('Add a timestamp to the recording.'),
                ),
              }),
            ),
            schedule_meeting: v.partial(
              v.object({
                audio_type: v.pipe(
                  v.string(),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.boolean(),
                  v.description(
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                  ),
                ),
                force_pmi_jbh_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                  ),
                ),
                host_video: v.pipe(
                  v.boolean(),
                  v.description('Start meetings with host video on.'),
                ),
                join_before_host: v.pipe(
                  v.boolean(),
                  v.description('Allow participants to join the meeting before the host arrives'),
                ),
                mute_upon_entry: v.pipe(
                  v.boolean(),
                  v.description('Automatically mute all participants when they join the meeting.'),
                ),
                participant_video: v.pipe(
                  v.boolean(),
                  v.description('Start meetings with participant video on.'),
                ),
                pstn_password_protected: v.pipe(
                  v.boolean(),
                  v.description(
                    'Generate and send new passwords for newly scheduled or edited meetings.',
                  ),
                ),
                require_password_for_all_meetings: v.pipe(
                  v.boolean(),
                  v.description('Require password from all participants before joining a meeting.'),
                ),
                require_password_for_instant_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
                  ),
                ),
                require_password_for_pmi_meetings: v.pipe(
                  v.picklist(['all', 'jbh_only', 'none']),
                  v.description(
                    'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
                  ),
                ),
                require_password_for_scheduled_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a password for meetings which have already been scheduled\n',
                  ),
                ),
                require_password_for_scheduling_new_meetings: v.pipe(
                  v.boolean(),
                  v.description(
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. ',
                  ),
                ),
                upcoming_meeting_reminder: v.pipe(
                  v.boolean(),
                  v.description('Receive desktop notification for upcoming meetings.'),
                ),
              }),
            ),
            telephony: v.partial(
              v.object({
                audio_conference_info: v.pipe(v.string(), v.description('')),
                third_party_audio: v.pipe(
                  v.boolean(),
                  v.description(
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.union([
          v.partial(
            v.object({
              authentication_option: v.pipe(
                v.partial(
                  v.object({
                    action: v.pipe(
                      v.picklist(['update', 'show', 'hide']),
                      v.description('Authentication action'),
                    ),
                    default_option: v.pipe(
                      v.boolean(),
                      v.description('Authentication default option'),
                    ),
                    domains: v.pipe(v.string(), v.description('Authentication domains')),
                    id: v.pipe(v.string(), v.description('Authentication id')),
                    name: v.pipe(v.string(), v.description('Authentication name')),
                    type: v.pipe(
                      v.picklist([
                        'enforce_login',
                        'enforce_login_with_same_account',
                        'enforce_login_with_domains',
                      ]),
                      v.description(
                        ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                      ),
                    ),
                  }),
                ),
                v.description('Meeting Authentication Options'),
              ),
              meeting_authentication: v.pipe(
                v.boolean(),
                v.description('Only authenticated users can join meetings'),
              ),
            }),
          ),
          v.partial(
            v.object({
              authentication_option: v.pipe(
                v.partial(
                  v.object({
                    action: v.pipe(
                      v.picklist(['update', 'show', 'hide']),
                      v.description('Authentication action'),
                    ),
                    default_option: v.pipe(
                      v.boolean(),
                      v.description('Authentication default option'),
                    ),
                    domians: v.pipe(v.string(), v.description('Authentication domians')),
                    id: v.pipe(v.string(), v.description('Authentication id')),
                    name: v.pipe(v.string(), v.description('Authentication name')),
                    type: v.pipe(
                      v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                      v.description('Authentication type'),
                    ),
                  }),
                ),
                v.description('Authentication Options'),
              ),
              recording_authentication: v.pipe(
                v.boolean(),
                v.description('Only authenticated users can view cloud recordings'),
              ),
            }),
          ),
        ]),
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                auto_security: v.pipe(
                  v.boolean(),
                  v.description(
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  ),
                ),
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
                meeting_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  ),
                ),
                meeting_password_requirement: v.pipe(
                  v.partial(
                    v.object({
                      consecutive_characters_length: v.union([
                        v.literal(0),
                        v.literal(4),
                        v.literal(5),
                        v.literal(6),
                        v.literal(7),
                        v.literal(8),
                      ]),
                      have_letter: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                      ),
                      have_number: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                      ),
                      have_special_character: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                      ),
                      have_upper_and_lower_characters: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                      ),
                      length: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                      ),
                      only_allow_numeric: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                      ),
                      weak_enhance_detection: v.pipe(
                        v.boolean(),
                        v.description(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  ),
                ),
                phone_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  ),
                ),
                pmi_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  ),
                ),
                require_password_for_scheduled_meeting: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for meetings which have already been scheduled.\n',
                  ),
                ),
                require_password_for_scheduled_webinar: v.pipe(
                  v.boolean(),
                  v.description(
                    'Require a passcode for webinars which have already been scheduled.\n',
                  ),
                ),
                waiting_room: v.pipe(
                  v.boolean(),
                  v.description(
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  ),
                ),
                waiting_room_settings: v.pipe(
                  v.partial(
                    v.object({
                      participants_to_place_in_waiting_room: v.pipe(
                        v.union([v.literal(0), v.literal(1), v.literal(2)]),
                        v.description(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                      ),
                      users_who_can_admit_participants_from_waiting_room: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                      ),
                      whitelisted_domains_for_waiting_room: v.pipe(
                        v.string(),
                        v.description(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      ),
                    }),
                  ),
                  v.description('Specify the settings to be applied if waiting room is enabled.'),
                ),
                webinar_password: v.pipe(
                  v.boolean(),
                  v.description(
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.union([
        v.partial(
          v.object({
            email_notification: v.partial(
              v.object({
                alternative_host_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Notify the alternative host who is set or removed.'),
                ),
                cancel_meeting_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Notify host and participants when the meeting is cancelled.'),
                ),
                cloud_recording_available_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Notify host when cloud recording is available.'),
                ),
                jbh_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Notify host when participants join the meeting before them.'),
                ),
                schedule_for_host_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                  ),
                ),
              }),
            ),
            in_meeting: v.object({
              alert_guest_join: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                  ),
                ),
              ),
              allow_show_zoom_windows: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Show Zoom windows during screen share.'),
                ),
              ),
              annotation: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants to use annotation tools to add information to shared screens.',
                  ),
                ),
              ),
              attendee_on_hold: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                v.description(
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                ),
              ),
              auto_answer: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                  ),
                ),
              ),
              auto_saving_chat: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Automatically save all in-meeting chats.'),
                ),
              ),
              breakout_room: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow host to split meeting participants into separate, smaller rooms.',
                  ),
                ),
              ),
              chat: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow meeting participants to send chat message visible to all participants.',
                  ),
                ),
              ),
              closed_caption: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                  ),
                ),
              ),
              co_host: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                  ),
                ),
              ),
              custom_data_center_regions: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                  ),
                ),
              ),
              data_center_regions: v.optional(
                v.pipe(
                  v.union([
                    v.literal('EU'),
                    v.literal('HK'),
                    v.literal('AU'),
                    v.literal('IN'),
                    v.literal('TY'),
                    v.literal('CN'),
                    v.literal('US'),
                    v.literal('CA'),
                  ]),
                  v.description(
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                  ),
                ),
              ),
              e2e_encryption: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Require that all meetings are encrypted using AES.'),
                ),
              ),
              entry_exit_chime: v.optional(
                v.pipe(v.string(), v.description('Play sound when participants join or leave.')),
              ),
              far_end_camera_control: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow another user to take control of the camera during a meeting.',
                  ),
                ),
              ),
              feedback: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                  ),
                ),
              ),
              file_transfer: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                  ),
                ),
              ),
              group_hd: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                  ),
                ),
              ),
              non_verbal_feedback: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                  ),
                ),
              ),
              only_host_view_device_list: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Show the list of H.323/SIP devices only to the host.'),
                ),
              ),
              original_audio: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow users to select original sound during a meeting.'),
                ),
              ),
              polling: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                  ),
                ),
              ),
              post_meeting_feedback: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Display end-of-meeting experience feedback survey.'),
                ),
              ),
              private_chat: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                  ),
                ),
              ),
              record_play_own_voice: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
                  ),
                ),
              ),
              remote_control: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                  ),
                ),
              ),
              remote_support: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow meeting host to provide 1:1 remote support to another participant.',
                  ),
                ),
              ),
              request_permission_to_unmute: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled for the group or not.',
                  ),
                ),
              ),
              screen_sharing: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow host and participants to share their screen or content during meetings.',
                  ),
                ),
              ),
              sending_default_email_invites: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow users to invite participants by email only by default.'),
                ),
              ),
              show_browser_join_link: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants to join a meeting directly from their browser.',
                  ),
                ),
              ),
              show_device_list: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Show the list of H.323/SIP devices.'),
                ),
              ),
              show_meeting_control_toolbar: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Always show meeting controls during a meeting.'),
                ),
              ),
              stereo_audio: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow users to select stereo audio during a meeting.'),
                ),
              ),
              use_html_format_email: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                  ),
                ),
              ),
              virtual_background: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Enable virtual background.'),
                ),
              ),
              waiting_room: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                  ),
                ),
              ),
              whiteboard: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow participants to share a whiteboard that includes annotation tools.',
                  ),
                ),
              ),
              who_can_share_screen: v.optional(
                v.pipe(
                  v.picklist(['host', 'all']),
                  v.description(
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                  ),
                ),
              ),
              who_can_share_screen_when_someone_is_sharing: v.optional(
                v.pipe(
                  v.picklist(['host', 'all']),
                  v.description(
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                  ),
                ),
              ),
            }),
            profile: v.partial(
              v.object({
                recording_storage_location: v.partial(
                  v.object({
                    allowed_values: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      v.description(
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                      ),
                    ),
                    value: v.pipe(v.string(), v.description('Abbreviated country code.')),
                  }),
                ),
              }),
            ),
            recording: v.partial(
              v.object({
                account_user_access_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Make cloud recordings accessible to account members only.'),
                ),
                archive: v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description('Enable the archiving feature.'),
                      ),
                      settings: v.partial(
                        v.object({
                          audio_file: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              'Include in-meeting and/or in-webinar audio in the archive.',
                            ),
                          ),
                          cc_transcript_file: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description('Include closed caption or transcript in the archive.'),
                          ),
                          chat_file: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description('Include in-meeting chat in the archive.'),
                          ),
                          chat_with_sender_email: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description('Include user email in in-meeting chat file.'),
                          ),
                          video_file: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            v.description(
                              'Include in-meeting and/or in-webinar video in the archive.',
                            ),
                          ),
                        }),
                      ),
                      type: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [1, 2, 3] }),
                          v.transform((input) => Number(input)),
                          v.union([v.literal(1), v.literal(2), v.literal(3)]),
                        ),
                        v.description(
                          'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
                  ),
                ),
                auto_recording: v.pipe(
                  v.string(),
                  v.description('Record meetings automatically as they start.'),
                ),
                cloud_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow hosts to record and save the meeting / webinar in the cloud.',
                  ),
                ),
                cloud_recording_download: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow anyone with a link to the cloud recording to download.'),
                ),
                cloud_recording_download_host: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow only the host with a link to the cloud recording to download.',
                  ),
                ),
                host_delete_cloud_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                  ),
                ),
                ip_address_access_control: v.pipe(
                  v.partial(
                    v.object({
                      enable: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                        ),
                      ),
                      ip_addresses_or_ranges: v.pipe(
                        v.string(),
                        v.description(
                          'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                  ),
                ),
                local_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow hosts and participants to record the meeting to a local file.',
                  ),
                ),
                prevent_host_access_recording: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                  ),
                ),
                record_audio_file: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Record an audio only file.'),
                ),
                record_gallery_view: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
                  ),
                ),
                record_speaker_view: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Record active speaker with shared screen.'),
                ),
                recording_audio_transcript: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
                  ),
                ),
                save_chat_text: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Save chat messages from the meeting / webinar.'),
                ),
                show_timestamp: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Add a timestamp to the recording.'),
                ),
              }),
            ),
            schedule_meeting: v.partial(
              v.object({
                audio_type: v.pipe(
                  v.string(),
                  v.description(
                    'Determine how participants can join the audio portion of the meeting.',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                  ),
                ),
                force_pmi_jbh_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                  ),
                ),
                host_video: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Start meetings with host video on.'),
                ),
                join_before_host: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Allow participants to join the meeting before the host arrives'),
                ),
                mute_upon_entry: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Automatically mute all participants when they join the meeting.'),
                ),
                participant_video: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Start meetings with participant video on.'),
                ),
                pstn_password_protected: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Generate and send new passwords for newly scheduled or edited meetings.',
                  ),
                ),
                require_password_for_all_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Require password from all participants before joining a meeting.'),
                ),
                require_password_for_instant_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
                  ),
                ),
                require_password_for_pmi_meetings: v.pipe(
                  v.picklist(['all', 'jbh_only', 'none']),
                  v.description(
                    'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
                  ),
                ),
                require_password_for_scheduled_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require a password for meetings which have already been scheduled\n',
                  ),
                ),
                require_password_for_scheduling_new_meetings: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. ',
                  ),
                ),
                upcoming_meeting_reminder: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Receive desktop notification for upcoming meetings.'),
                ),
              }),
            ),
            telephony: v.partial(
              v.object({
                audio_conference_info: v.pipe(v.string(), v.description('')),
                third_party_audio: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                  ),
                ),
              }),
            ),
          }),
        ),
        v.union([
          v.partial(
            v.object({
              authentication_option: v.pipe(
                v.partial(
                  v.object({
                    action: v.pipe(
                      v.picklist(['update', 'show', 'hide']),
                      v.description('Authentication action'),
                    ),
                    default_option: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Authentication default option'),
                    ),
                    domains: v.pipe(v.string(), v.description('Authentication domains')),
                    id: v.pipe(v.string(), v.description('Authentication id')),
                    name: v.pipe(v.string(), v.description('Authentication name')),
                    type: v.pipe(
                      v.picklist([
                        'enforce_login',
                        'enforce_login_with_same_account',
                        'enforce_login_with_domains',
                      ]),
                      v.description(
                        ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                      ),
                    ),
                  }),
                ),
                v.description('Meeting Authentication Options'),
              ),
              meeting_authentication: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Only authenticated users can join meetings'),
              ),
            }),
          ),
          v.partial(
            v.object({
              authentication_option: v.pipe(
                v.partial(
                  v.object({
                    action: v.pipe(
                      v.picklist(['update', 'show', 'hide']),
                      v.description('Authentication action'),
                    ),
                    default_option: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Authentication default option'),
                    ),
                    domians: v.pipe(v.string(), v.description('Authentication domians')),
                    id: v.pipe(v.string(), v.description('Authentication id')),
                    name: v.pipe(v.string(), v.description('Authentication name')),
                    type: v.pipe(
                      v.picklist(['internally', 'enforce_login', 'enforce_login_with_domains']),
                      v.description('Authentication type'),
                    ),
                  }),
                ),
                v.description('Authentication Options'),
              ),
              recording_authentication: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('Only authenticated users can view cloud recordings'),
              ),
            }),
          ),
        ]),
        v.partial(
          v.object({
            meeting_security: v.partial(
              v.object({
                auto_security: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                  ),
                ),
                embed_password_in_join_link: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                  ),
                ),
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
                meeting_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                  ),
                ),
                meeting_password_requirement: v.pipe(
                  v.partial(
                    v.object({
                      consecutive_characters_length: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', enum: [0, 4, 5, 6, 7, 8] }),
                        v.transform((input) => Number(input)),
                        v.union([
                          v.literal(0),
                          v.literal(4),
                          v.literal(5),
                          v.literal(6),
                          v.literal(7),
                          v.literal(8),
                        ]),
                      ),
                      have_letter: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                        ),
                      ),
                      have_number: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                        ),
                      ),
                      have_special_character: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                        ),
                      ),
                      have_upper_and_lower_characters: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                        ),
                      ),
                      length: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'The minimum length that the meeting/webinar passcode needs to have.',
                        ),
                      ),
                      only_allow_numeric: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, the passcode must only contain numbers and no other characters.',
                        ),
                      ),
                      weak_enhance_detection: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        v.description(
                          'If set to `true`, users will be informed if the provided passcode is weak.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                  ),
                ),
                phone_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                  ),
                ),
                pmi_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                  ),
                ),
                require_password_for_scheduled_meeting: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require a passcode for meetings which have already been scheduled.\n',
                  ),
                ),
                require_password_for_scheduled_webinar: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'Require a passcode for webinars which have already been scheduled.\n',
                  ),
                ),
                waiting_room: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                  ),
                ),
                waiting_room_settings: v.pipe(
                  v.partial(
                    v.object({
                      participants_to_place_in_waiting_room: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', enum: [0, 1, 2] }),
                          v.transform((input) => Number(input)),
                          v.union([v.literal(0), v.literal(1), v.literal(2)]),
                        ),
                        v.description(
                          '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                        ),
                      ),
                      users_who_can_admit_participants_from_waiting_room: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                        ),
                      ),
                      whitelisted_domains_for_waiting_room: v.pipe(
                        v.string(),
                        v.description(
                          'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                        ),
                      ),
                    }),
                  ),
                  v.description('Specify the settings to be applied if waiting room is enabled.'),
                ),
                webinar_password: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                  ),
                ),
              }),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId/settings/virtual_backgrounds',
    describeRoute({
      description:
        'Use this API to [upload virtual background files](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_01EJF3YFEWGT8YA0ZJ079JEDQE) for all users in a group to use. \n\n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `group:write:admin`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n\n\n`',
      operationId: 'uploadGroupVB',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    id: '_Tcj7354w6eHw',
                    is_default: false,
                    name: 'u=mdbhhfg3y7&fm=2fdjs0.jpg',
                    size: 53434,
                    type: 'image',
                  },
                },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Unique identifier of the file.')),
                    is_default: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicate whether or not this file is the default virtual background file.',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('File name.')),
                    size: v.pipe(v.string(), v.description('File size.')),
                    type: v.pipe(v.string(), v.description('File type.')),
                  }),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Unique identifier of the file.')),
                    is_default: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicate whether or not this file is the default virtual background file.',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('File name.')),
                    size: v.pipe(v.string(), v.description('File size.')),
                    type: v.pipe(v.string(), v.description('File type.')),
                  }),
                ),
              ),
            },
          },
          description: '**HTTP Status Code:** `201` **Created** <br>\n',
        },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad Request** <br>\n**Error Code:** `120`<br>\nNo file uploaded, verify that a file has been uploaded.<br>\nFile size cannot exceed 15M.<br>\nA maximum of 10 files are allowed for a user.<br>\nOnly jpg/jpeg or png image file can be uploaded.\n\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\n**Error Code:** `1001`<br>\nUser not exist.<br>\nUser {email} not exist or not belong to this account.',
        },
      },
      summary: 'Upload virtual background files',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator('query', v.partial(v.object({ file_ids: v.string() }))),
    validator(
      'form',
      v.partial(
        v.object({ file: v.pipe(v.string(), v.description("Provide the file's path here.")) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId/settings/virtual_backgrounds',
    describeRoute({
      description:
        'Delete existing virtual background file(s) from an account. \n\n**Prerequisites:**<br>\n* Virtual background feature must be [enabled](https://support.zoom.us/hc/en-us/articles/210707503-Virtual-Background#h_2ef28080-fce9-4ac2-b567-dc958afab1b7) on the account.\n<br> **Scope:** `group:write:admin`<br><br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n\n',
      operationId: 'delGroupVB',
      responses: {
        '204': { description: '**HTTP Status Code:** `204` **No Content** <br>\nDeleted.\n' },
        '400': {
          description:
            '**HTTP Status Code:** `400` **Bad request** <br>\n**Error Code:** `300`<br>\nInvalid parameter: file_ids. <br>\nGroup member not found.\n',
        },
        '404': {
          description:
            '**HTTP Status Code:** `404` **Not Found** <br>\n**Error Code:** `4130`<br>\nA group with this {groupId} does not exist.',
        },
      },
      summary: 'Delete virtual background files',
      tags: ['Groups'],
    }),
    validator('param', v.object({ groupId: v.string() })),
    validator('query', v.partial(v.object({ file_ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
