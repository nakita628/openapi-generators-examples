import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .object({
                    groups: z
                      .array(
                        z.intersection(
                          z.object({
                            id: z.string().meta({ description: 'Group ID.' }).exactOptional(),
                          }),
                          z
                            .object({
                              name: z.string().meta({ description: 'Group name.' }).exactOptional(),
                              total_members: z
                                .int()
                                .meta({ description: 'Total number of members in this group.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Group object.' }),
                        ),
                      )
                      .meta({ description: 'List of Group objects.' })
                      .exactOptional(),
                    total_records: z.int().meta({ description: 'Total records.' }).exactOptional(),
                  })
                  .meta({ description: 'List of Groups.' }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z
                  .object({
                    groups: z
                      .array(
                        z.intersection(
                          z.object({
                            id: z.string().meta({ description: 'Group ID.' }).exactOptional(),
                          }),
                          z
                            .object({
                              name: z.string().meta({ description: 'Group name.' }).exactOptional(),
                              total_members: z
                                .int()
                                .meta({ description: 'Total number of members in this group.' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Group object.' }),
                        ),
                      )
                      .meta({ description: 'List of Group objects.' })
                      .exactOptional(),
                    total_records: z.int().meta({ description: 'Total records.' }).exactOptional(),
                  })
                  .meta({ description: 'List of Groups.' }),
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
                z.object({
                  id: z.string().meta({ description: 'Group ID.' }).exactOptional(),
                  name: z.string().meta({ description: 'Group name.' }).exactOptional(),
                  total_members: z
                    .int()
                    .meta({ description: 'Group member count.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z.string().meta({ description: 'Group ID.' }).exactOptional(),
                  name: z.string().meta({ description: 'Group name.' }).exactOptional(),
                  total_members: z
                    .int()
                    .meta({ description: 'Group member count.' })
                    .exactOptional(),
                }),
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
      z.object({ name: z.string().meta({ description: 'Group name.' }).exactOptional() }),
    ),
    validator(
      'form',
      z.object({ name: z.string().meta({ description: 'Group name.' }).exactOptional() }),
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
                z.object({
                  id: z.string().meta({ description: 'Group ID.' }).exactOptional(),
                  name: z.string().meta({ description: 'Group name.' }).exactOptional(),
                  total_members: z
                    .int()
                    .meta({ description: 'Total count of members in the group.' })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z.string().meta({ description: 'Group ID.' }).exactOptional(),
                  name: z.string().meta({ description: 'Group name.' }).exactOptional(),
                  total_members: z
                    .int()
                    .meta({ description: 'Total count of members in the group.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ groupId: z.string() })),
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
    validator('param', z.object({ groupId: z.string() })),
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
    validator('param', z.object({ groupId: z.string() })),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'Group name. It must be unique to one account and less than 128 characters.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        name: z
          .string()
          .meta({
            description:
              'Group name. It must be unique to one account and less than 128 characters.',
          })
          .exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    email_notification: z
                      .object({
                        alternative_host_reminder: z
                          .boolean()
                          .meta({
                            description: 'Notify the alternative host who is set or removed.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host and participants when the meeting is cancelled.',
                          })
                          .exactOptional(),
                        cloud_recording_available_reminder: z
                          .boolean()
                          .meta({ description: 'Notify host when cloud recording is available.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host when participants join the meeting before them.',
                          })
                          .exactOptional(),
                        schedule_for_host_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        alert_guest_join: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                          })
                          .exactOptional(),
                        allow_show_zoom_windows: z
                          .boolean()
                          .meta({ description: 'Show Zoom windows during screen share.' })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_answer: z
                          .boolean()
                          .meta({
                            description:
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .meta({ description: 'Automatically save all in-meeting chats.' })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send chat message visible to all participants.',
                          })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                          })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                          })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
                          })
                          .exactOptional(),
                        e2e_encryption: z
                          .boolean()
                          .meta({
                            description: 'Require that all meetings are encrypted using AES.',
                          })
                          .exactOptional(),
                        entry_exit_chime: z
                          .string()
                          .meta({ description: 'Play sound when participants join or leave.' })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .meta({
                            description:
                              'Allow another user to take control of the camera during a meeting.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .meta({
                            description:
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                          })
                          .exactOptional(),
                        non_verbal_feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                          })
                          .exactOptional(),
                        original_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select original sound during a meeting.',
                          })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .meta({
                            description:
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                          })
                          .exactOptional(),
                        post_meeting_feedback: z
                          .boolean()
                          .meta({
                            description: 'Display end-of-meeting experience feedback survey.',
                          })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                          })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .meta({
                            description:
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                          })
                          .exactOptional(),
                        remote_support: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting host to provide 1:1 remote support to another participant.',
                          })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled and locked for the group or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host and participants to share their screen or content during meetings.',
                          })
                          .exactOptional(),
                        sending_default_email_invites: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to invite participants by email only by default.',
                          })
                          .exactOptional(),
                        show_browser_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join a meeting directly from their browser.',
                          })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show meeting controls during a meeting.' })
                          .exactOptional(),
                        stereo_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select stereo audio during a meeting.',
                          })
                          .exactOptional(),
                        use_html_format_email: z
                          .boolean()
                          .meta({
                            description:
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                          })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .meta({ description: 'Enable virtual background.' })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                          })
                          .exactOptional(),
                        whiteboard: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    recording: z
                      .object({
                        account_user_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Make cloud recordings accessible to account members only.',
                          })
                          .exactOptional(),
                        auto_delete_cmr: z
                          .boolean()
                          .meta({
                            description:
                              'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                          })
                          .exactOptional(),
                        auto_recording: z
                          .string()
                          .meta({ description: 'Record meetings automatically as they start.' })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                          })
                          .exactOptional(),
                        cloud_recording_download: z
                          .boolean()
                          .meta({
                            description:
                              'Allow anyone with a link to the cloud recording to download.',
                          })
                          .exactOptional(),
                        host_delete_cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                          })
                          .exactOptional(),
                        ip_address_access_control: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                              })
                              .exactOptional(),
                            ip_addresses_or_ranges: z
                              .string()
                              .meta({
                                description:
                                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                          })
                          .exactOptional(),
                        local_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts and participants to record the meeting to a local file.',
                          })
                          .exactOptional(),
                        prevent_host_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                          })
                          .exactOptional(),
                        recording_authentication: z
                          .boolean()
                          .meta({
                            description: 'Only authenticated users can view cloud recordings',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .boolean()
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting.',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                          })
                          .exactOptional(),
                        force_pmi_jbh_password: z
                          .boolean()
                          .meta({
                            description:
                              'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join the meeting before the host arrives',
                          })
                          .exactOptional(),
                        meeting_authentication: z
                          .boolean()
                          .meta({ description: 'Only authenticated users can join meetings' })
                          .exactOptional(),
                        mute_upon_entry: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically mute all participants when they join the meeting.',
                          })
                          .exactOptional(),
                        participant_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with participant video on.' })
                          .exactOptional(),
                        pstn_password_protected: z
                          .boolean()
                          .meta({
                            description:
                              'Generate and send new passwords for newly scheduled or edited meetings.',
                          })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .boolean()
                          .meta({
                            description: 'Require participants to enter password for PMI meetings.',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                          })
                          .exactOptional(),
                        upcoming_meeting_reminder: z
                          .boolean()
                          .meta({
                            description: 'Receive desktop notification for upcoming meetings.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    telephony: z
                      .object({
                        telephony_regions: z.boolean().exactOptional(),
                        third_party_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    meeting_security: z
                      .object({
                        auto_security: z
                          .boolean()
                          .meta({
                            description:
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                          })
                          .exactOptional(),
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
                        meeting_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                          })
                          .exactOptional(),
                        meeting_password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .union([
                                z.literal(0),
                                z.literal(4),
                                z.literal(5),
                                z.literal(6),
                                z.literal(7),
                                z.literal(8),
                              ])
                              .exactOptional(),
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar passcode needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided passcode is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        phone_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                          })
                          .exactOptional(),
                        pmi_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for meetings which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_webinar: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for webinars which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                          })
                          .exactOptional(),
                        waiting_room_settings: z
                          .object({
                            participants_to_place_in_waiting_room: z
                              .union([z.literal(0), z.literal(1), z.literal(2)])
                              .meta({
                                description:
                                  '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                              })
                              .exactOptional(),
                            users_who_can_admit_participants_from_waiting_room: z
                              .int()
                              .meta({
                                description:
                                  'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                              })
                              .exactOptional(),
                            whitelisted_domains_for_waiting_room: z
                              .string()
                              .meta({
                                description:
                                  'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Specify the settings to be applied if waiting room is enabled.',
                          })
                          .exactOptional(),
                        webinar_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.xor([
                  z.object({
                    email_notification: z
                      .object({
                        alternative_host_reminder: z
                          .boolean()
                          .meta({
                            description: 'Notify the alternative host who is set or removed.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host and participants when the meeting is cancelled.',
                          })
                          .exactOptional(),
                        cloud_recording_available_reminder: z
                          .boolean()
                          .meta({ description: 'Notify host when cloud recording is available.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host when participants join the meeting before them.',
                          })
                          .exactOptional(),
                        schedule_for_host_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        alert_guest_join: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                          })
                          .exactOptional(),
                        allow_show_zoom_windows: z
                          .boolean()
                          .meta({ description: 'Show Zoom windows during screen share.' })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_answer: z
                          .boolean()
                          .meta({
                            description:
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .meta({ description: 'Automatically save all in-meeting chats.' })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send chat message visible to all participants.',
                          })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                          })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                          })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
                          })
                          .exactOptional(),
                        e2e_encryption: z
                          .boolean()
                          .meta({
                            description: 'Require that all meetings are encrypted using AES.',
                          })
                          .exactOptional(),
                        entry_exit_chime: z
                          .string()
                          .meta({ description: 'Play sound when participants join or leave.' })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .meta({
                            description:
                              'Allow another user to take control of the camera during a meeting.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .meta({
                            description:
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                          })
                          .exactOptional(),
                        non_verbal_feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                          })
                          .exactOptional(),
                        original_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select original sound during a meeting.',
                          })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .meta({
                            description:
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                          })
                          .exactOptional(),
                        post_meeting_feedback: z
                          .boolean()
                          .meta({
                            description: 'Display end-of-meeting experience feedback survey.',
                          })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                          })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .meta({
                            description:
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                          })
                          .exactOptional(),
                        remote_support: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting host to provide 1:1 remote support to another participant.',
                          })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled and locked for the group or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host and participants to share their screen or content during meetings.',
                          })
                          .exactOptional(),
                        sending_default_email_invites: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to invite participants by email only by default.',
                          })
                          .exactOptional(),
                        show_browser_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join a meeting directly from their browser.',
                          })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show meeting controls during a meeting.' })
                          .exactOptional(),
                        stereo_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select stereo audio during a meeting.',
                          })
                          .exactOptional(),
                        use_html_format_email: z
                          .boolean()
                          .meta({
                            description:
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                          })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .meta({ description: 'Enable virtual background.' })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                          })
                          .exactOptional(),
                        whiteboard: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    recording: z
                      .object({
                        account_user_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Make cloud recordings accessible to account members only.',
                          })
                          .exactOptional(),
                        auto_delete_cmr: z
                          .boolean()
                          .meta({
                            description:
                              'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                          })
                          .exactOptional(),
                        auto_recording: z
                          .string()
                          .meta({ description: 'Record meetings automatically as they start.' })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                          })
                          .exactOptional(),
                        cloud_recording_download: z
                          .boolean()
                          .meta({
                            description:
                              'Allow anyone with a link to the cloud recording to download.',
                          })
                          .exactOptional(),
                        host_delete_cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                          })
                          .exactOptional(),
                        ip_address_access_control: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                              })
                              .exactOptional(),
                            ip_addresses_or_ranges: z
                              .string()
                              .meta({
                                description:
                                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                          })
                          .exactOptional(),
                        local_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts and participants to record the meeting to a local file.',
                          })
                          .exactOptional(),
                        prevent_host_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                          })
                          .exactOptional(),
                        recording_authentication: z
                          .boolean()
                          .meta({
                            description: 'Only authenticated users can view cloud recordings',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .boolean()
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting.',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                          })
                          .exactOptional(),
                        force_pmi_jbh_password: z
                          .boolean()
                          .meta({
                            description:
                              'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join the meeting before the host arrives',
                          })
                          .exactOptional(),
                        meeting_authentication: z
                          .boolean()
                          .meta({ description: 'Only authenticated users can join meetings' })
                          .exactOptional(),
                        mute_upon_entry: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically mute all participants when they join the meeting.',
                          })
                          .exactOptional(),
                        participant_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with participant video on.' })
                          .exactOptional(),
                        pstn_password_protected: z
                          .boolean()
                          .meta({
                            description:
                              'Generate and send new passwords for newly scheduled or edited meetings.',
                          })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .boolean()
                          .meta({
                            description: 'Require participants to enter password for PMI meetings.',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                          })
                          .exactOptional(),
                        upcoming_meeting_reminder: z
                          .boolean()
                          .meta({
                            description: 'Receive desktop notification for upcoming meetings.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    telephony: z
                      .object({
                        telephony_regions: z.boolean().exactOptional(),
                        third_party_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    meeting_security: z
                      .object({
                        auto_security: z
                          .boolean()
                          .meta({
                            description:
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                          })
                          .exactOptional(),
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
                        meeting_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                          })
                          .exactOptional(),
                        meeting_password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .union([
                                z.literal(0),
                                z.literal(4),
                                z.literal(5),
                                z.literal(6),
                                z.literal(7),
                                z.literal(8),
                              ])
                              .exactOptional(),
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar passcode needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided passcode is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        phone_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                          })
                          .exactOptional(),
                        pmi_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for meetings which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_webinar: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for webinars which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                          })
                          .exactOptional(),
                        waiting_room_settings: z
                          .object({
                            participants_to_place_in_waiting_room: z
                              .union([z.literal(0), z.literal(1), z.literal(2)])
                              .meta({
                                description:
                                  '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                              })
                              .exactOptional(),
                            users_who_can_admit_participants_from_waiting_room: z
                              .int()
                              .meta({
                                description:
                                  'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                              })
                              .exactOptional(),
                            whitelisted_domains_for_waiting_room: z
                              .string()
                              .meta({
                                description:
                                  'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Specify the settings to be applied if waiting room is enabled.',
                          })
                          .exactOptional(),
                        webinar_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ groupId: z.string() })),
    validator(
      'query',
      z.object({
        custom_query_fields: z.string().exactOptional(),
        option: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ groupId: z.string() })),
    validator(
      'query',
      z.object({
        custom_query_fields: z.string().exactOptional(),
        option: z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          email_notification: z
            .object({
              alternative_host_reminder: z
                .boolean()
                .meta({ description: 'Notify the alternative host who is set or removed.' })
                .exactOptional(),
              cancel_meeting_reminder: z
                .boolean()
                .meta({
                  description: 'Notify host and participants when the meeting is cancelled.',
                })
                .exactOptional(),
              cloud_recording_available_reminder: z
                .boolean()
                .meta({ description: 'Notify host when cloud recording is available.' })
                .exactOptional(),
              jbh_reminder: z
                .boolean()
                .meta({
                  description: 'Notify host when participants join the meeting before them.',
                })
                .exactOptional(),
              schedule_for_host_reminder: z
                .boolean()
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          in_meeting: z
            .object({
              alert_guest_join: z
                .boolean()
                .meta({
                  description:
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                })
                .exactOptional(),
              allow_show_zoom_windows: z
                .boolean()
                .meta({ description: 'Show Zoom windows during screen share.' })
                .exactOptional(),
              annotation: z
                .boolean()
                .meta({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                })
                .exactOptional(),
              attendee_on_hold: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_answer: z
                .boolean()
                .meta({
                  description:
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                })
                .exactOptional(),
              auto_saving_chat: z
                .boolean()
                .meta({ description: 'Automatically save all in-meeting chats.' })
                .exactOptional(),
              breakout_room: z
                .boolean()
                .meta({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                })
                .exactOptional(),
              chat: z
                .boolean()
                .meta({
                  description:
                    'Allow meeting participants to send chat message visible to all participants.',
                })
                .exactOptional(),
              closed_caption: z
                .boolean()
                .meta({
                  description:
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                })
                .exactOptional(),
              co_host: z
                .boolean()
                .meta({
                  description:
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                })
                .exactOptional(),
              custom_data_center_regions: z
                .boolean()
                .meta({
                  description:
                    'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
                })
                .exactOptional(),
              e2e_encryption: z
                .boolean()
                .meta({ description: 'Require that all meetings are encrypted using AES.' })
                .exactOptional(),
              entry_exit_chime: z
                .string()
                .meta({ description: 'Play sound when participants join or leave.' })
                .exactOptional(),
              far_end_camera_control: z
                .boolean()
                .meta({
                  description: 'Allow another user to take control of the camera during a meeting.',
                })
                .exactOptional(),
              feedback: z
                .boolean()
                .meta({
                  description:
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                })
                .exactOptional(),
              group_hd: z
                .boolean()
                .meta({
                  description:
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                })
                .exactOptional(),
              non_verbal_feedback: z
                .boolean()
                .meta({
                  description:
                    'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                })
                .exactOptional(),
              original_audio: z
                .boolean()
                .meta({ description: 'Allow users to select original sound during a meeting.' })
                .exactOptional(),
              polling: z
                .boolean()
                .meta({
                  description:
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                })
                .exactOptional(),
              post_meeting_feedback: z
                .boolean()
                .meta({ description: 'Display end-of-meeting experience feedback survey.' })
                .exactOptional(),
              private_chat: z
                .boolean()
                .meta({
                  description:
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                })
                .exactOptional(),
              remote_control: z
                .boolean()
                .meta({
                  description:
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                })
                .exactOptional(),
              remote_support: z
                .boolean()
                .meta({
                  description:
                    'Allow meeting host to provide 1:1 remote support to another participant.',
                })
                .exactOptional(),
              request_permission_to_unmute: z
                .boolean()
                .meta({
                  description:
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the group or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .boolean()
                .meta({
                  description:
                    'Allow host and participants to share their screen or content during meetings.',
                })
                .exactOptional(),
              sending_default_email_invites: z
                .boolean()
                .meta({
                  description: 'Allow users to invite participants by email only by default.',
                })
                .exactOptional(),
              show_browser_join_link: z
                .boolean()
                .meta({
                  description: 'Allow participants to join a meeting directly from their browser.',
                })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .boolean()
                .meta({ description: 'Always show meeting controls during a meeting.' })
                .exactOptional(),
              stereo_audio: z
                .boolean()
                .meta({ description: 'Allow users to select stereo audio during a meeting.' })
                .exactOptional(),
              use_html_format_email: z
                .boolean()
                .meta({
                  description:
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                })
                .exactOptional(),
              virtual_background: z
                .boolean()
                .meta({ description: 'Enable virtual background.' })
                .exactOptional(),
              waiting_room: z
                .boolean()
                .meta({
                  description:
                    'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                })
                .exactOptional(),
              whiteboard: z
                .boolean()
                .meta({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          recording: z
            .object({
              account_user_access_recording: z
                .boolean()
                .meta({ description: 'Make cloud recordings accessible to account members only.' })
                .exactOptional(),
              auto_delete_cmr: z
                .boolean()
                .meta({
                  description:
                    'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                })
                .exactOptional(),
              auto_recording: z
                .string()
                .meta({ description: 'Record meetings automatically as they start.' })
                .exactOptional(),
              cloud_recording: z
                .boolean()
                .meta({
                  description: 'Allow hosts to record and save the meeting / webinar in the cloud.',
                })
                .exactOptional(),
              cloud_recording_download: z
                .boolean()
                .meta({
                  description: 'Allow anyone with a link to the cloud recording to download.',
                })
                .exactOptional(),
              host_delete_cloud_recording: z
                .boolean()
                .meta({
                  description:
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                })
                .exactOptional(),
              ip_address_access_control: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    })
                    .exactOptional(),
                  ip_addresses_or_ranges: z
                    .string()
                    .meta({
                      description:
                        'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                })
                .exactOptional(),
              local_recording: z
                .boolean()
                .meta({
                  description:
                    'Allow hosts and participants to record the meeting to a local file.',
                })
                .exactOptional(),
              recording_authentication: z.string().exactOptional(),
            })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .boolean()
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .boolean()
                .meta({
                  description:
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                })
                .exactOptional(),
              force_pmi_jbh_password: z
                .boolean()
                .meta({
                  description:
                    'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                })
                .exactOptional(),
              host_video: z
                .boolean()
                .meta({ description: 'Start meetings with host video on.' })
                .exactOptional(),
              join_before_host: z
                .boolean()
                .meta({
                  description: 'Allow participants to join the meeting before the host arrives',
                })
                .exactOptional(),
              meeting_authentication: z
                .boolean()
                .meta({ description: 'Only authenticated users can join meetings' })
                .exactOptional(),
              mute_upon_entry: z
                .boolean()
                .meta({
                  description: 'Automatically mute all participants when they join the meeting.',
                })
                .exactOptional(),
              participant_video: z
                .boolean()
                .meta({ description: 'Start meetings with participant video on.' })
                .exactOptional(),
              personal_meeting: z
                .boolean()
                .meta({
                  description:
                    'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for a group.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the group. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by this group members will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                })
                .exactOptional(),
              pstn_password_protected: z
                .boolean()
                .meta({
                  description:
                    'Generate and send new passwords for newly scheduled or edited meetings.',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .boolean()
                .meta({ description: 'Require participants to enter password for PMI meetings.' })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .boolean()
                .meta({
                  description:
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                })
                .exactOptional(),
              upcoming_meeting_reminder: z
                .boolean()
                .meta({ description: 'Receive desktop notification for upcoming meetings.' })
                .exactOptional(),
            })
            .exactOptional(),
          telephony: z
            .object({
              telephony_regions: z.boolean().exactOptional(),
              third_party_audio: z
                .boolean()
                .meta({
                  description:
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          meeting_security: z
            .object({
              auto_security: z
                .boolean()
                .meta({
                  description:
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                })
                .exactOptional(),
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
              meeting_password: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                })
                .exactOptional(),
              meeting_password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .union([
                      z.literal(0),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                      z.literal(8),
                    ])
                    .exactOptional(),
                  have_letter: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    })
                    .exactOptional(),
                  length: z
                    .int()
                    .meta({
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              phone_password: z
                .boolean()
                .meta({
                  description:
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                })
                .exactOptional(),
              pmi_password: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meeting: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode for meetings which have already been scheduled.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_webinar: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode for webinars which have already been scheduled.\n',
                })
                .exactOptional(),
              waiting_room: z
                .boolean()
                .meta({
                  description:
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                })
                .exactOptional(),
              waiting_room_settings: z
                .object({
                  participants_to_place_in_waiting_room: z
                    .union([z.literal(0), z.literal(1), z.literal(2)])
                    .meta({
                      description:
                        '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                    })
                    .exactOptional(),
                  users_who_can_admit_participants_from_waiting_room: z
                    .int()
                    .meta({
                      description:
                        'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                    })
                    .exactOptional(),
                  whitelisted_domains_for_waiting_room: z
                    .string()
                    .meta({
                      description:
                        'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Specify the settings to be applied if waiting room is enabled.',
                })
                .exactOptional(),
              webinar_password: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.union([
        z.object({
          email_notification: z
            .object({
              alternative_host_reminder: z
                .stringbool()
                .meta({ description: 'Notify the alternative host who is set or removed.' })
                .exactOptional(),
              cancel_meeting_reminder: z
                .stringbool()
                .meta({
                  description: 'Notify host and participants when the meeting is cancelled.',
                })
                .exactOptional(),
              cloud_recording_available_reminder: z
                .stringbool()
                .meta({ description: 'Notify host when cloud recording is available.' })
                .exactOptional(),
              jbh_reminder: z
                .stringbool()
                .meta({
                  description: 'Notify host when participants join the meeting before them.',
                })
                .exactOptional(),
              schedule_for_host_reminder: z
                .stringbool()
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          in_meeting: z
            .object({
              alert_guest_join: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                })
                .exactOptional(),
              allow_show_zoom_windows: z
                .stringbool()
                .meta({ description: 'Show Zoom windows during screen share.' })
                .exactOptional(),
              annotation: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                })
                .exactOptional(),
              attendee_on_hold: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_answer: z
                .stringbool()
                .meta({
                  description:
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                })
                .exactOptional(),
              auto_saving_chat: z
                .stringbool()
                .meta({ description: 'Automatically save all in-meeting chats.' })
                .exactOptional(),
              breakout_room: z
                .stringbool()
                .meta({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                })
                .exactOptional(),
              chat: z
                .stringbool()
                .meta({
                  description:
                    'Allow meeting participants to send chat message visible to all participants.',
                })
                .exactOptional(),
              closed_caption: z
                .stringbool()
                .meta({
                  description:
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                })
                .exactOptional(),
              co_host: z
                .stringbool()
                .meta({
                  description:
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                })
                .exactOptional(),
              custom_data_center_regions: z
                .stringbool()
                .meta({
                  description:
                    'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
                })
                .exactOptional(),
              e2e_encryption: z
                .stringbool()
                .meta({ description: 'Require that all meetings are encrypted using AES.' })
                .exactOptional(),
              entry_exit_chime: z
                .string()
                .meta({ description: 'Play sound when participants join or leave.' })
                .exactOptional(),
              far_end_camera_control: z
                .stringbool()
                .meta({
                  description: 'Allow another user to take control of the camera during a meeting.',
                })
                .exactOptional(),
              feedback: z
                .stringbool()
                .meta({
                  description:
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .stringbool()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                })
                .exactOptional(),
              group_hd: z
                .stringbool()
                .meta({
                  description:
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                })
                .exactOptional(),
              non_verbal_feedback: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                })
                .exactOptional(),
              original_audio: z
                .stringbool()
                .meta({ description: 'Allow users to select original sound during a meeting.' })
                .exactOptional(),
              polling: z
                .stringbool()
                .meta({
                  description:
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                })
                .exactOptional(),
              post_meeting_feedback: z
                .stringbool()
                .meta({ description: 'Display end-of-meeting experience feedback survey.' })
                .exactOptional(),
              private_chat: z
                .stringbool()
                .meta({
                  description:
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                })
                .exactOptional(),
              remote_control: z
                .stringbool()
                .meta({
                  description:
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                })
                .exactOptional(),
              remote_support: z
                .stringbool()
                .meta({
                  description:
                    'Allow meeting host to provide 1:1 remote support to another participant.',
                })
                .exactOptional(),
              request_permission_to_unmute: z
                .stringbool()
                .meta({
                  description:
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the group or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Allow host and participants to share their screen or content during meetings.',
                })
                .exactOptional(),
              sending_default_email_invites: z
                .stringbool()
                .meta({
                  description: 'Allow users to invite participants by email only by default.',
                })
                .exactOptional(),
              show_browser_join_link: z
                .stringbool()
                .meta({
                  description: 'Allow participants to join a meeting directly from their browser.',
                })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .stringbool()
                .meta({ description: 'Always show meeting controls during a meeting.' })
                .exactOptional(),
              stereo_audio: z
                .stringbool()
                .meta({ description: 'Allow users to select stereo audio during a meeting.' })
                .exactOptional(),
              use_html_format_email: z
                .stringbool()
                .meta({
                  description:
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                })
                .exactOptional(),
              virtual_background: z
                .stringbool()
                .meta({ description: 'Enable virtual background.' })
                .exactOptional(),
              waiting_room: z
                .stringbool()
                .meta({
                  description:
                    'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                })
                .exactOptional(),
              whiteboard: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          recording: z
            .object({
              account_user_access_recording: z
                .stringbool()
                .meta({ description: 'Make cloud recordings accessible to account members only.' })
                .exactOptional(),
              auto_delete_cmr: z
                .stringbool()
                .meta({
                  description:
                    'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                })
                .exactOptional(),
              auto_recording: z
                .string()
                .meta({ description: 'Record meetings automatically as they start.' })
                .exactOptional(),
              cloud_recording: z
                .stringbool()
                .meta({
                  description: 'Allow hosts to record and save the meeting / webinar in the cloud.',
                })
                .exactOptional(),
              cloud_recording_download: z
                .stringbool()
                .meta({
                  description: 'Allow anyone with a link to the cloud recording to download.',
                })
                .exactOptional(),
              host_delete_cloud_recording: z
                .stringbool()
                .meta({
                  description:
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                })
                .exactOptional(),
              ip_address_access_control: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    })
                    .exactOptional(),
                  ip_addresses_or_ranges: z
                    .string()
                    .meta({
                      description:
                        'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                })
                .exactOptional(),
              local_recording: z
                .stringbool()
                .meta({
                  description:
                    'Allow hosts and participants to record the meeting to a local file.',
                })
                .exactOptional(),
              recording_authentication: z.string().exactOptional(),
            })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .stringbool()
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .stringbool()
                .meta({
                  description:
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                })
                .exactOptional(),
              force_pmi_jbh_password: z
                .stringbool()
                .meta({
                  description:
                    'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                })
                .exactOptional(),
              host_video: z
                .stringbool()
                .meta({ description: 'Start meetings with host video on.' })
                .exactOptional(),
              join_before_host: z
                .stringbool()
                .meta({
                  description: 'Allow participants to join the meeting before the host arrives',
                })
                .exactOptional(),
              meeting_authentication: z
                .stringbool()
                .meta({ description: 'Only authenticated users can join meetings' })
                .exactOptional(),
              mute_upon_entry: z
                .stringbool()
                .meta({
                  description: 'Automatically mute all participants when they join the meeting.',
                })
                .exactOptional(),
              participant_video: z
                .stringbool()
                .meta({ description: 'Start meetings with participant video on.' })
                .exactOptional(),
              personal_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for a group.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the group. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by this group members will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                })
                .exactOptional(),
              pstn_password_protected: z
                .stringbool()
                .meta({
                  description:
                    'Generate and send new passwords for newly scheduled or edited meetings.',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .stringbool()
                .meta({ description: 'Require participants to enter password for PMI meetings.' })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .stringbool()
                .meta({
                  description:
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                })
                .exactOptional(),
              upcoming_meeting_reminder: z
                .stringbool()
                .meta({ description: 'Receive desktop notification for upcoming meetings.' })
                .exactOptional(),
            })
            .exactOptional(),
          telephony: z
            .object({
              telephony_regions: z.stringbool().exactOptional(),
              third_party_audio: z
                .stringbool()
                .meta({
                  description:
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          meeting_security: z
            .object({
              auto_security: z
                .stringbool()
                .meta({
                  description:
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                })
                .exactOptional(),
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
              meeting_password: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                })
                .exactOptional(),
              meeting_password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([
                        z.literal(0),
                        z.literal(4),
                        z.literal(5),
                        z.literal(6),
                        z.literal(7),
                        z.literal(8),
                      ]),
                    )
                    .exactOptional(),
                  have_letter: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    })
                    .exactOptional(),
                  length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              phone_password: z
                .stringbool()
                .meta({
                  description:
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                })
                .exactOptional(),
              pmi_password: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode for meetings which have already been scheduled.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_webinar: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode for webinars which have already been scheduled.\n',
                })
                .exactOptional(),
              waiting_room: z
                .stringbool()
                .meta({
                  description:
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                })
                .exactOptional(),
              waiting_room_settings: z
                .object({
                  participants_to_place_in_waiting_room: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([z.literal(0), z.literal(1), z.literal(2)]),
                    )
                    .meta({
                      description:
                        '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                    })
                    .exactOptional(),
                  users_who_can_admit_participants_from_waiting_room: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                    })
                    .exactOptional(),
                  whitelisted_domains_for_waiting_room: z
                    .string()
                    .meta({
                      description:
                        'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Specify the settings to be applied if waiting room is enabled.',
                })
                .exactOptional(),
              webinar_password: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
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
                z.object({
                  members: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({ description: "User's email address." })
                          .exactOptional(),
                        first_name: z
                          .string()
                          .meta({ description: 'First name of the user.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique Identifier of the user. ' })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .meta({ description: 'Last name of the user.' })
                          .exactOptional(),
                        type: z
                          .int()
                          .meta({
                            description:
                              'User type: <br> `1` - Basic<br> `2` - Licensed<br> `3` - On-prem',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_count: z
                    .int()
                    .meta({ description: 'The number of pages returned from this request.' })
                    .exactOptional(),
                  page_number: z
                    .int()
                    .meta({ description: 'The page number of the current results.' })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .meta({ description: 'The number of records returned from a single API call.' })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of records available across all pages.',
                    })
                    .exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  members: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({ description: "User's email address." })
                          .exactOptional(),
                        first_name: z
                          .string()
                          .meta({ description: 'First name of the user.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Unique Identifier of the user. ' })
                          .exactOptional(),
                        last_name: z
                          .string()
                          .meta({ description: 'Last name of the user.' })
                          .exactOptional(),
                        type: z
                          .int()
                          .meta({
                            description:
                              'User type: <br> `1` - Basic<br> `2` - Licensed<br> `3` - On-prem',
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  next_page_token: z
                    .string()
                    .meta({
                      description:
                        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                    })
                    .exactOptional(),
                  page_count: z
                    .int()
                    .meta({ description: 'The number of pages returned from this request.' })
                    .exactOptional(),
                  page_number: z
                    .int()
                    .meta({ description: 'The page number of the current results.' })
                    .exactOptional(),
                  page_size: z
                    .int()
                    .meta({ description: 'The number of records returned from a single API call.' })
                    .exactOptional(),
                  total_records: z
                    .int()
                    .meta({
                      description: 'The total number of records available across all pages.',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ groupId: z.string() })),
    validator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300),
          )
          .default(30)
          .exactOptional(),
        page_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        next_page_token: z.string().exactOptional(),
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
                z.object({
                  added_at: z.iso.datetime({ offset: true }).exactOptional(),
                  ids: z.string().exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  added_at: z.iso.datetime({ offset: true }).exactOptional(),
                  ids: z.string().exactOptional(),
                }),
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
    validator('param', z.object({ groupId: z.string() })),
    validator(
      'json',
      z.object({
        members: z
          .array(
            z.object({
              email: z
                .string()
                .meta({
                  description:
                    'User email. If the user ID is given then the user email should be ignored.',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'User ID.' }).exactOptional(),
            }),
          )
          .meta({ description: 'List of Group members' })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        members: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                email: z
                  .string()
                  .meta({
                    description:
                      'User email. If the user ID is given then the user email should be ignored.',
                  })
                  .exactOptional(),
                id: z.string().meta({ description: 'User ID.' }).exactOptional(),
              }),
            ),
          )
          .meta({ description: 'List of Group members' })
          .exactOptional(),
      }),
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
    validator('param', z.object({ groupId: z.string(), memberId: z.string() })),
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
    validator('param', z.object({ groupId: z.string(), memberId: z.string() })),
    validator(
      'json',
      z.object({
        action: z
          .enum(['move', 'set_primary'])
          .meta({
            description:
              'Specify the type of action to be performed:<br><br>\n`move`: Simultaneously remove a member from one group and move the member to a different group.<br>\n`set_primary`: Set a primary group for the user.\n',
          }),
        target_group_id: z
          .string()
          .meta({
            description:
              'Can be retrieved by calling [GET /groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.<br>\n\nTo move a user, use this field to specify the groupId of the group where the member is to be moved.<br>\n\nTo set a primary group for the user, provide the groupId of the group which is going to be the primary group.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        action: z
          .enum(['move', 'set_primary'])
          .meta({
            description:
              'Specify the type of action to be performed:<br><br>\n`move`: Simultaneously remove a member from one group and move the member to a different group.<br>\n`set_primary`: Set a primary group for the user.\n',
          }),
        target_group_id: z
          .string()
          .meta({
            description:
              'Can be retrieved by calling [GET /groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.<br>\n\nTo move a user, use this field to specify the groupId of the group where the member is to be moved.<br>\n\nTo set a primary group for the user, provide the groupId of the group which is going to be the primary group.',
          })
          .exactOptional(),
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
                z.xor([
                  z.object({
                    email_notification: z
                      .object({
                        alternative_host_reminder: z
                          .boolean()
                          .meta({
                            description: 'Notify the alternative host who is set or removed.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host and participants when the meeting is cancelled.',
                          })
                          .exactOptional(),
                        cloud_recording_available_reminder: z
                          .boolean()
                          .meta({ description: 'Notify host when cloud recording is available.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host when participants join the meeting before them.',
                          })
                          .exactOptional(),
                        schedule_for_host_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        alert_guest_join: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                          })
                          .exactOptional(),
                        allow_show_zoom_windows: z
                          .boolean()
                          .meta({ description: 'Show Zoom windows during screen share.' })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_answer: z
                          .boolean()
                          .meta({
                            description:
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .meta({ description: 'Automatically save all in-meeting chats.' })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send chat message visible to all participants.',
                          })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                          })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                          })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                          })
                          .exactOptional(),
                        data_center_regions: z
                          .union([
                            z.literal('EU'),
                            z.literal('HK'),
                            z.literal('AU'),
                            z.literal('IN'),
                            z.literal('TY'),
                            z.literal('CN'),
                            z.literal('US'),
                            z.literal('CA'),
                          ])
                          .meta({
                            description:
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                          })
                          .exactOptional(),
                        e2e_encryption: z
                          .boolean()
                          .meta({
                            description: 'Require that all meetings are encrypted using AES.',
                          })
                          .exactOptional(),
                        entry_exit_chime: z
                          .string()
                          .meta({ description: 'Play sound when participants join or leave.' })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .meta({
                            description:
                              'Allow another user to take control of the camera during a meeting.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .meta({
                            description:
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                          })
                          .exactOptional(),
                        non_verbal_feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                          })
                          .exactOptional(),
                        only_host_view_device_list: z
                          .boolean()
                          .meta({
                            description: 'Show the list of H.323/SIP devices only to the host.',
                          })
                          .exactOptional(),
                        original_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select original sound during a meeting.',
                          })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .meta({
                            description:
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                          })
                          .exactOptional(),
                        post_meeting_feedback: z
                          .boolean()
                          .meta({
                            description: 'Display end-of-meeting experience feedback survey.',
                          })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                          })
                          .exactOptional(),
                        record_play_own_voice: z
                          .boolean()
                          .meta({
                            description:
                              'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
                          })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .meta({
                            description:
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                          })
                          .exactOptional(),
                        remote_support: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting host to provide 1:1 remote support to another participant.',
                          })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the group or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host and participants to share their screen or content during meetings.',
                          })
                          .exactOptional(),
                        sending_default_email_invites: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to invite participants by email only by default.',
                          })
                          .exactOptional(),
                        show_browser_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join a meeting directly from their browser.',
                          })
                          .exactOptional(),
                        show_device_list: z
                          .boolean()
                          .meta({ description: 'Show the list of H.323/SIP devices.' })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show meeting controls during a meeting.' })
                          .exactOptional(),
                        stereo_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select stereo audio during a meeting.',
                          })
                          .exactOptional(),
                        use_html_format_email: z
                          .boolean()
                          .meta({
                            description:
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                          })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .meta({ description: 'Enable virtual background.' })
                          .exactOptional(),
                        virtual_background_settings: z
                          .object({
                            allow_upload_custom: z
                              .boolean()
                              .meta({ description: 'Allow users to upload custom backgrounds.' })
                              .exactOptional(),
                            allow_videos: z
                              .boolean()
                              .meta({ description: 'Allow use of videos for virtual backgrounds.' })
                              .exactOptional(),
                            enable: z
                              .boolean()
                              .meta({ description: 'Enable virtual background.' })
                              .exactOptional(),
                            files: z
                              .array(
                                z.object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Unique identifier of the file.' })
                                    .exactOptional(),
                                  is_default: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not this file is the default virtual background file.',
                                    })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'File name.' })
                                    .exactOptional(),
                                  size: z
                                    .string()
                                    .meta({ description: 'File size.' })
                                    .exactOptional(),
                                  type: z
                                    .string()
                                    .meta({ description: 'File type.' })
                                    .exactOptional(),
                                }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'Settings to manage virtual background.' })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                          })
                          .exactOptional(),
                        whiteboard: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          })
                          .exactOptional(),
                        who_can_share_screen: z
                          .enum(['host', 'all'])
                          .meta({
                            description:
                              'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          })
                          .exactOptional(),
                        who_can_share_screen_when_someone_is_sharing: z
                          .enum(['host', 'all'])
                          .meta({
                            description:
                              'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    profile: z
                      .object({
                        recording_storage_location: z
                          .object({
                            allowed_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                              })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Abbreviated country code.' })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    recording: z
                      .object({
                        account_user_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Make cloud recordings accessible to account members only.',
                          })
                          .exactOptional(),
                        archive: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({ description: 'Enable the archiving feature.' })
                              .exactOptional(),
                            settings: z
                              .object({
                                audio_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include in-meeting and/or in-webinar audio in the archive.',
                                  })
                                  .exactOptional(),
                                cc_transcript_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include closed caption or transcript in the archive.',
                                  })
                                  .exactOptional(),
                                chat_file: z
                                  .boolean()
                                  .meta({ description: 'Include in-meeting chat in the archive.' })
                                  .exactOptional(),
                                chat_with_sender_email: z
                                  .boolean()
                                  .meta({
                                    description: 'Include user email in in-meeting chat file.',
                                  })
                                  .exactOptional(),
                                video_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include in-meeting and/or in-webinar video in the archive.',
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            type: z
                              .union([z.literal(1), z.literal(2), z.literal(3)])
                              .meta({
                                description:
                                  'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
                          })
                          .exactOptional(),
                        auto_recording: z
                          .string()
                          .meta({ description: 'Record meetings automatically as they start.' })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                          })
                          .exactOptional(),
                        cloud_recording_download: z
                          .boolean()
                          .meta({
                            description:
                              'Allow anyone with a link to the cloud recording to download.',
                          })
                          .exactOptional(),
                        cloud_recording_download_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow only the host with a link to the cloud recording to download.',
                          })
                          .exactOptional(),
                        host_delete_cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                          })
                          .exactOptional(),
                        ip_address_access_control: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                              })
                              .exactOptional(),
                            ip_addresses_or_ranges: z
                              .string()
                              .meta({
                                description:
                                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                          })
                          .exactOptional(),
                        local_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts and participants to record the meeting to a local file.',
                          })
                          .exactOptional(),
                        prevent_host_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                          })
                          .exactOptional(),
                        record_audio_file: z
                          .boolean()
                          .meta({ description: 'Record an audio only file.' })
                          .exactOptional(),
                        record_gallery_view: z
                          .boolean()
                          .meta({
                            description:
                              'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
                          })
                          .exactOptional(),
                        record_speaker_view: z
                          .boolean()
                          .meta({ description: 'Record active speaker with shared screen.' })
                          .exactOptional(),
                        recording_audio_transcript: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
                          })
                          .exactOptional(),
                        save_chat_text: z
                          .boolean()
                          .meta({ description: 'Save chat messages from the meeting / webinar.' })
                          .exactOptional(),
                        show_timestamp: z
                          .boolean()
                          .meta({ description: 'Add a timestamp to the recording.' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .string()
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting.',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                          })
                          .exactOptional(),
                        force_pmi_jbh_password: z
                          .boolean()
                          .meta({
                            description:
                              'If join before host option is enabled for a personal meeting, then enforce password requirement.\n\n\n**This field will be deprecated in near future.** If you would like to enable this setting, we highly encourage you to use the `require_password_for_pmi_meetings` field.\n\n',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join the meeting before the host arrives',
                          })
                          .exactOptional(),
                        mute_upon_entry: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically mute all participants when they join the meeting.',
                          })
                          .exactOptional(),
                        participant_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with participant video on.' })
                          .exactOptional(),
                        personal_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                          })
                          .exactOptional(),
                        pstn_password_protected: z
                          .boolean()
                          .meta({
                            description:
                              'Generate and send new passwords for newly scheduled or edited meetings.',
                          })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .enum(['all', 'jbh_only', 'none'])
                          .meta({
                            description:
                              'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password for meetings which have already been scheduled\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                          })
                          .exactOptional(),
                        upcoming_meeting_reminder: z
                          .boolean()
                          .meta({
                            description: 'Receive desktop notification for upcoming meetings.',
                          })
                          .exactOptional(),
                        use_pmi_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether PMI is enabled for all instant meetings or not.',
                          })
                          .exactOptional(),
                        use_pmi_for_schedule_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether PMI is enabled for all scheduled meetings or not.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    telephony: z
                      .object({
                        audio_conference_info: z.string().meta({ description: '' }).exactOptional(),
                        telephony_regions: z
                          .object({
                            selection_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Indicates where most of the participants call into or call from duriing a meeting.',
                          })
                          .exactOptional(),
                        third_party_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.xor([
                    z.object({
                      authentication_options: z
                        .array(
                          z.object({
                            default_option: z
                              .boolean()
                              .meta({ description: 'Authentication default option' })
                              .exactOptional(),
                            domains: z
                              .string()
                              .meta({ description: 'Authentication domains' })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'Authentication id' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Authentication name' })
                              .exactOptional(),
                            type: z
                              .enum([
                                'enforce_login',
                                'enforce_login_with_same_account',
                                'enforce_login_with_domains',
                              ])
                              .meta({
                                description:
                                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                              })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({ description: 'Authentication visible' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Meeting Authentication Options' })
                        .exactOptional(),
                      meeting_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can join meetings' })
                        .exactOptional(),
                    }),
                    z.object({
                      authentication_options: z
                        .array(
                          z.object({
                            default_option: z
                              .boolean()
                              .meta({ description: 'Authentication default option' })
                              .exactOptional(),
                            domains: z
                              .string()
                              .meta({ description: 'Authentication domians' })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'Authentication id' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Authentication name' })
                              .exactOptional(),
                            type: z
                              .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                              .meta({ description: 'Authentication type' })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({ description: 'Authentication visible' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Authentication Options' })
                        .exactOptional(),
                      recording_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can view cloud recordings' })
                        .exactOptional(),
                    }),
                  ]),
                  z.object({
                    meeting_security: z
                      .object({
                        auto_security: z
                          .boolean()
                          .meta({
                            description:
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                          })
                          .exactOptional(),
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
                        meeting_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                          })
                          .exactOptional(),
                        meeting_password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .union([
                                z.literal(0),
                                z.literal(4),
                                z.literal(5),
                                z.literal(6),
                                z.literal(7),
                                z.literal(8),
                              ])
                              .exactOptional(),
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar passcode needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided passcode is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        phone_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                          })
                          .exactOptional(),
                        pmi_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for meetings which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_webinar: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for webinars which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                          })
                          .exactOptional(),
                        waiting_room_settings: z
                          .object({
                            participants_to_place_in_waiting_room: z
                              .union([z.literal(0), z.literal(1), z.literal(2)])
                              .meta({
                                description:
                                  '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                              })
                              .exactOptional(),
                            users_who_can_admit_participants_from_waiting_room: z
                              .int()
                              .meta({
                                description:
                                  'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                              })
                              .exactOptional(),
                            whitelisted_domains_for_waiting_room: z
                              .string()
                              .meta({
                                description:
                                  'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Specify the settings to be applied if waiting room is enabled.',
                          })
                          .exactOptional(),
                        webinar_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                ]),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.xor([
                  z.object({
                    email_notification: z
                      .object({
                        alternative_host_reminder: z
                          .boolean()
                          .meta({
                            description: 'Notify the alternative host who is set or removed.',
                          })
                          .exactOptional(),
                        cancel_meeting_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host and participants when the meeting is cancelled.',
                          })
                          .exactOptional(),
                        cloud_recording_available_reminder: z
                          .boolean()
                          .meta({ description: 'Notify host when cloud recording is available.' })
                          .exactOptional(),
                        jbh_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify host when participants join the meeting before them.',
                          })
                          .exactOptional(),
                        schedule_for_host_reminder: z
                          .boolean()
                          .meta({
                            description:
                              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    in_meeting: z
                      .object({
                        alert_guest_join: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                          })
                          .exactOptional(),
                        allow_show_zoom_windows: z
                          .boolean()
                          .meta({ description: 'Show Zoom windows during screen share.' })
                          .exactOptional(),
                        annotation: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to use annotation tools to add information to shared screens.',
                          })
                          .exactOptional(),
                        attendee_on_hold: z
                          .boolean()
                          .default(false)
                          .meta({
                            description:
                              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                          })
                          .exactOptional(),
                        auto_answer: z
                          .boolean()
                          .meta({
                            description:
                              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                          })
                          .exactOptional(),
                        auto_saving_chat: z
                          .boolean()
                          .meta({ description: 'Automatically save all in-meeting chats.' })
                          .exactOptional(),
                        breakout_room: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to split meeting participants into separate, smaller rooms.',
                          })
                          .exactOptional(),
                        chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send chat message visible to all participants.',
                          })
                          .exactOptional(),
                        closed_caption: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                          })
                          .exactOptional(),
                        co_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                          })
                          .exactOptional(),
                        custom_data_center_regions: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                          })
                          .exactOptional(),
                        data_center_regions: z
                          .union([
                            z.literal('EU'),
                            z.literal('HK'),
                            z.literal('AU'),
                            z.literal('IN'),
                            z.literal('TY'),
                            z.literal('CN'),
                            z.literal('US'),
                            z.literal('CA'),
                          ])
                          .meta({
                            description:
                              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                          })
                          .exactOptional(),
                        e2e_encryption: z
                          .boolean()
                          .meta({
                            description: 'Require that all meetings are encrypted using AES.',
                          })
                          .exactOptional(),
                        entry_exit_chime: z
                          .string()
                          .meta({ description: 'Play sound when participants join or leave.' })
                          .exactOptional(),
                        far_end_camera_control: z
                          .boolean()
                          .meta({
                            description:
                              'Allow another user to take control of the camera during a meeting.',
                          })
                          .exactOptional(),
                        feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Enable users to provide feedback to Zoom at the end of the meeting.',
                          })
                          .exactOptional(),
                        file_transfer: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                          })
                          .exactOptional(),
                        group_hd: z
                          .boolean()
                          .meta({
                            description:
                              'Enable higher quality video for host and participants. This will require more bandwidth.',
                          })
                          .exactOptional(),
                        non_verbal_feedback: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                          })
                          .exactOptional(),
                        only_host_view_device_list: z
                          .boolean()
                          .meta({
                            description: 'Show the list of H.323/SIP devices only to the host.',
                          })
                          .exactOptional(),
                        original_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select original sound during a meeting.',
                          })
                          .exactOptional(),
                        polling: z
                          .boolean()
                          .meta({
                            description:
                              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                          })
                          .exactOptional(),
                        post_meeting_feedback: z
                          .boolean()
                          .meta({
                            description: 'Display end-of-meeting experience feedback survey.',
                          })
                          .exactOptional(),
                        private_chat: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting participants to send a private 1:1 message to another participant.',
                          })
                          .exactOptional(),
                        record_play_own_voice: z
                          .boolean()
                          .meta({
                            description:
                              'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
                          })
                          .exactOptional(),
                        remote_control: z
                          .boolean()
                          .meta({
                            description:
                              'During screen sharing, allow the person who is sharing to let others control the shared content.',
                          })
                          .exactOptional(),
                        remote_support: z
                          .boolean()
                          .meta({
                            description:
                              'Allow meeting host to provide 1:1 remote support to another participant.',
                          })
                          .exactOptional(),
                        request_permission_to_unmute: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the group or not.',
                          })
                          .exactOptional(),
                        screen_sharing: z
                          .boolean()
                          .meta({
                            description:
                              'Allow host and participants to share their screen or content during meetings.',
                          })
                          .exactOptional(),
                        sending_default_email_invites: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to invite participants by email only by default.',
                          })
                          .exactOptional(),
                        show_browser_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join a meeting directly from their browser.',
                          })
                          .exactOptional(),
                        show_device_list: z
                          .boolean()
                          .meta({ description: 'Show the list of H.323/SIP devices.' })
                          .exactOptional(),
                        show_meeting_control_toolbar: z
                          .boolean()
                          .meta({ description: 'Always show meeting controls during a meeting.' })
                          .exactOptional(),
                        stereo_audio: z
                          .boolean()
                          .meta({
                            description: 'Allow users to select stereo audio during a meeting.',
                          })
                          .exactOptional(),
                        use_html_format_email: z
                          .boolean()
                          .meta({
                            description:
                              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                          })
                          .exactOptional(),
                        virtual_background: z
                          .boolean()
                          .meta({ description: 'Enable virtual background.' })
                          .exactOptional(),
                        virtual_background_settings: z
                          .object({
                            allow_upload_custom: z
                              .boolean()
                              .meta({ description: 'Allow users to upload custom backgrounds.' })
                              .exactOptional(),
                            allow_videos: z
                              .boolean()
                              .meta({ description: 'Allow use of videos for virtual backgrounds.' })
                              .exactOptional(),
                            enable: z
                              .boolean()
                              .meta({ description: 'Enable virtual background.' })
                              .exactOptional(),
                            files: z
                              .array(
                                z.object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Unique identifier of the file.' })
                                    .exactOptional(),
                                  is_default: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Indicates whether or not this file is the default virtual background file.',
                                    })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'File name.' })
                                    .exactOptional(),
                                  size: z
                                    .string()
                                    .meta({ description: 'File size.' })
                                    .exactOptional(),
                                  type: z
                                    .string()
                                    .meta({ description: 'File type.' })
                                    .exactOptional(),
                                }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'Settings to manage virtual background.' })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                          })
                          .exactOptional(),
                        whiteboard: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to share a whiteboard that includes annotation tools.',
                          })
                          .exactOptional(),
                        who_can_share_screen: z
                          .enum(['host', 'all'])
                          .meta({
                            description:
                              'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          })
                          .exactOptional(),
                        who_can_share_screen_when_someone_is_sharing: z
                          .enum(['host', 'all'])
                          .meta({
                            description:
                              'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    profile: z
                      .object({
                        recording_storage_location: z
                          .object({
                            allowed_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                              })
                              .exactOptional(),
                            value: z
                              .string()
                              .meta({ description: 'Abbreviated country code.' })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    recording: z
                      .object({
                        account_user_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Make cloud recordings accessible to account members only.',
                          })
                          .exactOptional(),
                        archive: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({ description: 'Enable the archiving feature.' })
                              .exactOptional(),
                            settings: z
                              .object({
                                audio_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include in-meeting and/or in-webinar audio in the archive.',
                                  })
                                  .exactOptional(),
                                cc_transcript_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include closed caption or transcript in the archive.',
                                  })
                                  .exactOptional(),
                                chat_file: z
                                  .boolean()
                                  .meta({ description: 'Include in-meeting chat in the archive.' })
                                  .exactOptional(),
                                chat_with_sender_email: z
                                  .boolean()
                                  .meta({
                                    description: 'Include user email in in-meeting chat file.',
                                  })
                                  .exactOptional(),
                                video_file: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Include in-meeting and/or in-webinar video in the archive.',
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            type: z
                              .union([z.literal(1), z.literal(2), z.literal(3)])
                              .meta({
                                description:
                                  'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
                          })
                          .exactOptional(),
                        auto_recording: z
                          .string()
                          .meta({ description: 'Record meetings automatically as they start.' })
                          .exactOptional(),
                        cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts to record and save the meeting / webinar in the cloud.',
                          })
                          .exactOptional(),
                        cloud_recording_download: z
                          .boolean()
                          .meta({
                            description:
                              'Allow anyone with a link to the cloud recording to download.',
                          })
                          .exactOptional(),
                        cloud_recording_download_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow only the host with a link to the cloud recording to download.',
                          })
                          .exactOptional(),
                        host_delete_cloud_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                          })
                          .exactOptional(),
                        ip_address_access_control: z
                          .object({
                            enable: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                              })
                              .exactOptional(),
                            ip_addresses_or_ranges: z
                              .string()
                              .meta({
                                description:
                                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Setting to allow cloud recording access only from specific IP address ranges.\n',
                          })
                          .exactOptional(),
                        local_recording: z
                          .boolean()
                          .meta({
                            description:
                              'Allow hosts and participants to record the meeting to a local file.',
                          })
                          .exactOptional(),
                        prevent_host_access_recording: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                          })
                          .exactOptional(),
                        record_audio_file: z
                          .boolean()
                          .meta({ description: 'Record an audio only file.' })
                          .exactOptional(),
                        record_gallery_view: z
                          .boolean()
                          .meta({
                            description:
                              'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
                          })
                          .exactOptional(),
                        record_speaker_view: z
                          .boolean()
                          .meta({ description: 'Record active speaker with shared screen.' })
                          .exactOptional(),
                        recording_audio_transcript: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
                          })
                          .exactOptional(),
                        save_chat_text: z
                          .boolean()
                          .meta({ description: 'Save chat messages from the meeting / webinar.' })
                          .exactOptional(),
                        show_timestamp: z
                          .boolean()
                          .meta({ description: 'Add a timestamp to the recording.' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    schedule_meeting: z
                      .object({
                        audio_type: z
                          .string()
                          .meta({
                            description:
                              'Determine how participants can join the audio portion of the meeting.',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                          })
                          .exactOptional(),
                        force_pmi_jbh_password: z
                          .boolean()
                          .meta({
                            description:
                              'If join before host option is enabled for a personal meeting, then enforce password requirement.\n\n\n**This field will be deprecated in near future.** If you would like to enable this setting, we highly encourage you to use the `require_password_for_pmi_meetings` field.\n\n',
                          })
                          .exactOptional(),
                        host_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with host video on.' })
                          .exactOptional(),
                        join_before_host: z
                          .boolean()
                          .meta({
                            description:
                              'Allow participants to join the meeting before the host arrives',
                          })
                          .exactOptional(),
                        mute_upon_entry: z
                          .boolean()
                          .meta({
                            description:
                              'Automatically mute all participants when they join the meeting.',
                          })
                          .exactOptional(),
                        participant_video: z
                          .boolean()
                          .meta({ description: 'Start meetings with participant video on.' })
                          .exactOptional(),
                        personal_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                          })
                          .exactOptional(),
                        pstn_password_protected: z
                          .boolean()
                          .meta({
                            description:
                              'Generate and send new passwords for newly scheduled or edited meetings.',
                          })
                          .exactOptional(),
                        require_password_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
                          })
                          .exactOptional(),
                        require_password_for_pmi_meetings: z
                          .enum(['all', 'jbh_only', 'none'])
                          .meta({
                            description:
                              'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Require a password for meetings which have already been scheduled\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduling_new_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                          })
                          .exactOptional(),
                        upcoming_meeting_reminder: z
                          .boolean()
                          .meta({
                            description: 'Receive desktop notification for upcoming meetings.',
                          })
                          .exactOptional(),
                        use_pmi_for_instant_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether PMI is enabled for all instant meetings or not.',
                          })
                          .exactOptional(),
                        use_pmi_for_schedule_meetings: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether PMI is enabled for all scheduled meetings or not.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    telephony: z
                      .object({
                        audio_conference_info: z.string().meta({ description: '' }).exactOptional(),
                        telephony_regions: z
                          .object({
                            selection_values: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Indicates where most of the participants call into or call from duriing a meeting.',
                          })
                          .exactOptional(),
                        third_party_audio: z
                          .boolean()
                          .meta({
                            description:
                              'Allow users to join the meeting using the existing 3rd party audio configuration.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.xor([
                    z.object({
                      authentication_options: z
                        .array(
                          z.object({
                            default_option: z
                              .boolean()
                              .meta({ description: 'Authentication default option' })
                              .exactOptional(),
                            domains: z
                              .string()
                              .meta({ description: 'Authentication domains' })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'Authentication id' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Authentication name' })
                              .exactOptional(),
                            type: z
                              .enum([
                                'enforce_login',
                                'enforce_login_with_same_account',
                                'enforce_login_with_domains',
                              ])
                              .meta({
                                description:
                                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                              })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({ description: 'Authentication visible' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Meeting Authentication Options' })
                        .exactOptional(),
                      meeting_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can join meetings' })
                        .exactOptional(),
                    }),
                    z.object({
                      authentication_options: z
                        .array(
                          z.object({
                            default_option: z
                              .boolean()
                              .meta({ description: 'Authentication default option' })
                              .exactOptional(),
                            domains: z
                              .string()
                              .meta({ description: 'Authentication domians' })
                              .exactOptional(),
                            id: z
                              .string()
                              .meta({ description: 'Authentication id' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Authentication name' })
                              .exactOptional(),
                            type: z
                              .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                              .meta({ description: 'Authentication type' })
                              .exactOptional(),
                            visible: z
                              .boolean()
                              .meta({ description: 'Authentication visible' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Authentication Options' })
                        .exactOptional(),
                      recording_authentication: z
                        .boolean()
                        .meta({ description: 'Only authenticated users can view cloud recordings' })
                        .exactOptional(),
                    }),
                  ]),
                  z.object({
                    meeting_security: z
                      .object({
                        auto_security: z
                          .boolean()
                          .meta({
                            description:
                              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                          })
                          .exactOptional(),
                        embed_password_in_join_link: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                          })
                          .exactOptional(),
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
                        meeting_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                          })
                          .exactOptional(),
                        meeting_password_requirement: z
                          .object({
                            consecutive_characters_length: z
                              .union([
                                z.literal(0),
                                z.literal(4),
                                z.literal(5),
                                z.literal(6),
                                z.literal(7),
                                z.literal(8),
                              ])
                              .exactOptional(),
                            have_letter: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                              })
                              .exactOptional(),
                            have_number: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                              })
                              .exactOptional(),
                            have_special_character: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                              })
                              .exactOptional(),
                            have_upper_and_lower_characters: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                              })
                              .exactOptional(),
                            length: z
                              .int()
                              .meta({
                                description:
                                  'The minimum length that the meeting/webinar passcode needs to have.',
                              })
                              .exactOptional(),
                            only_allow_numeric: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, the passcode must only contain numbers and no other characters.',
                              })
                              .exactOptional(),
                            weak_enhance_detection: z
                              .boolean()
                              .meta({
                                description:
                                  'If set to `true`, users will be informed if the provided passcode is weak.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                          })
                          .exactOptional(),
                        phone_password: z
                          .boolean()
                          .meta({
                            description:
                              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                          })
                          .exactOptional(),
                        pmi_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_meeting: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for meetings which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        require_password_for_scheduled_webinar: z
                          .boolean()
                          .meta({
                            description:
                              'Require a passcode for webinars which have already been scheduled.\n',
                          })
                          .exactOptional(),
                        waiting_room: z
                          .boolean()
                          .meta({
                            description:
                              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                          })
                          .exactOptional(),
                        waiting_room_settings: z
                          .object({
                            participants_to_place_in_waiting_room: z
                              .union([z.literal(0), z.literal(1), z.literal(2)])
                              .meta({
                                description:
                                  '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                              })
                              .exactOptional(),
                            users_who_can_admit_participants_from_waiting_room: z
                              .int()
                              .meta({
                                description:
                                  'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                              })
                              .exactOptional(),
                            whitelisted_domains_for_waiting_room: z
                              .string()
                              .meta({
                                description:
                                  'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Specify the settings to be applied if waiting room is enabled.',
                          })
                          .exactOptional(),
                        webinar_password: z
                          .boolean()
                          .meta({
                            description:
                              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ groupId: z.string() })),
    validator(
      'query',
      z.object({
        custom_query_fields: z.string().exactOptional(),
        option: z.enum(['meeting_authentication', 'recording_authentication']).exactOptional(),
      }),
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
    validator('param', z.object({ groupId: z.string() })),
    validator(
      'query',
      z.object({
        custom_query_fields: z.string().exactOptional(),
        option: z
          .enum(['meeting_authentication', 'recording_authentication', 'meeting_security'])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          email_notification: z
            .object({
              alternative_host_reminder: z
                .boolean()
                .meta({ description: 'Notify the alternative host who is set or removed.' })
                .exactOptional(),
              cancel_meeting_reminder: z
                .boolean()
                .meta({
                  description: 'Notify host and participants when the meeting is cancelled.',
                })
                .exactOptional(),
              cloud_recording_available_reminder: z
                .boolean()
                .meta({ description: 'Notify host when cloud recording is available.' })
                .exactOptional(),
              jbh_reminder: z
                .boolean()
                .meta({
                  description: 'Notify host when participants join the meeting before them.',
                })
                .exactOptional(),
              schedule_for_host_reminder: z
                .boolean()
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          in_meeting: z
            .object({
              alert_guest_join: z
                .boolean()
                .meta({
                  description:
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                })
                .exactOptional(),
              allow_show_zoom_windows: z
                .boolean()
                .meta({ description: 'Show Zoom windows during screen share.' })
                .exactOptional(),
              annotation: z
                .boolean()
                .meta({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                })
                .exactOptional(),
              attendee_on_hold: z
                .boolean()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_answer: z
                .boolean()
                .meta({
                  description:
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                })
                .exactOptional(),
              auto_saving_chat: z
                .boolean()
                .meta({ description: 'Automatically save all in-meeting chats.' })
                .exactOptional(),
              breakout_room: z
                .boolean()
                .meta({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                })
                .exactOptional(),
              chat: z
                .boolean()
                .meta({
                  description:
                    'Allow meeting participants to send chat message visible to all participants.',
                })
                .exactOptional(),
              closed_caption: z
                .boolean()
                .meta({
                  description:
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                })
                .exactOptional(),
              co_host: z
                .boolean()
                .meta({
                  description:
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                })
                .exactOptional(),
              custom_data_center_regions: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                })
                .exactOptional(),
              data_center_regions: z
                .union([
                  z.literal('EU'),
                  z.literal('HK'),
                  z.literal('AU'),
                  z.literal('IN'),
                  z.literal('TY'),
                  z.literal('CN'),
                  z.literal('US'),
                  z.literal('CA'),
                ])
                .meta({
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                })
                .exactOptional(),
              e2e_encryption: z
                .boolean()
                .meta({ description: 'Require that all meetings are encrypted using AES.' })
                .exactOptional(),
              entry_exit_chime: z
                .string()
                .meta({ description: 'Play sound when participants join or leave.' })
                .exactOptional(),
              far_end_camera_control: z
                .boolean()
                .meta({
                  description: 'Allow another user to take control of the camera during a meeting.',
                })
                .exactOptional(),
              feedback: z
                .boolean()
                .meta({
                  description:
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                })
                .exactOptional(),
              group_hd: z
                .boolean()
                .meta({
                  description:
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                })
                .exactOptional(),
              non_verbal_feedback: z
                .boolean()
                .meta({
                  description:
                    'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                })
                .exactOptional(),
              only_host_view_device_list: z
                .boolean()
                .meta({ description: 'Show the list of H.323/SIP devices only to the host.' })
                .exactOptional(),
              original_audio: z
                .boolean()
                .meta({ description: 'Allow users to select original sound during a meeting.' })
                .exactOptional(),
              polling: z
                .boolean()
                .meta({
                  description:
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                })
                .exactOptional(),
              post_meeting_feedback: z
                .boolean()
                .meta({ description: 'Display end-of-meeting experience feedback survey.' })
                .exactOptional(),
              private_chat: z
                .boolean()
                .meta({
                  description:
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                })
                .exactOptional(),
              record_play_own_voice: z
                .boolean()
                .meta({
                  description:
                    'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
                })
                .exactOptional(),
              remote_control: z
                .boolean()
                .meta({
                  description:
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                })
                .exactOptional(),
              remote_support: z
                .boolean()
                .meta({
                  description:
                    'Allow meeting host to provide 1:1 remote support to another participant.',
                })
                .exactOptional(),
              request_permission_to_unmute: z
                .boolean()
                .meta({
                  description:
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled for the group or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .boolean()
                .meta({
                  description:
                    'Allow host and participants to share their screen or content during meetings.',
                })
                .exactOptional(),
              sending_default_email_invites: z
                .boolean()
                .meta({
                  description: 'Allow users to invite participants by email only by default.',
                })
                .exactOptional(),
              show_browser_join_link: z
                .boolean()
                .meta({
                  description: 'Allow participants to join a meeting directly from their browser.',
                })
                .exactOptional(),
              show_device_list: z
                .boolean()
                .meta({ description: 'Show the list of H.323/SIP devices.' })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .boolean()
                .meta({ description: 'Always show meeting controls during a meeting.' })
                .exactOptional(),
              stereo_audio: z
                .boolean()
                .meta({ description: 'Allow users to select stereo audio during a meeting.' })
                .exactOptional(),
              use_html_format_email: z
                .boolean()
                .meta({
                  description:
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                })
                .exactOptional(),
              virtual_background: z
                .boolean()
                .meta({ description: 'Enable virtual background.' })
                .exactOptional(),
              waiting_room: z
                .boolean()
                .meta({
                  description:
                    'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                })
                .exactOptional(),
              whiteboard: z
                .boolean()
                .meta({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
                })
                .exactOptional(),
              who_can_share_screen: z
                .enum(['host', 'all'])
                .meta({
                  description:
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                })
                .exactOptional(),
              who_can_share_screen_when_someone_is_sharing: z
                .enum(['host', 'all'])
                .meta({
                  description:
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                })
                .exactOptional(),
            })
            .exactOptional(),
          profile: z
            .object({
              recording_storage_location: z
                .object({
                  allowed_values: z
                    .array(z.string())
                    .meta({
                      description:
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Abbreviated country code.' })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          recording: z
            .object({
              account_user_access_recording: z
                .boolean()
                .meta({ description: 'Make cloud recordings accessible to account members only.' })
                .exactOptional(),
              archive: z
                .object({
                  enable: z
                    .boolean()
                    .meta({ description: 'Enable the archiving feature.' })
                    .exactOptional(),
                  settings: z
                    .object({
                      audio_file: z
                        .boolean()
                        .meta({
                          description: 'Include in-meeting and/or in-webinar audio in the archive.',
                        })
                        .exactOptional(),
                      cc_transcript_file: z
                        .boolean()
                        .meta({
                          description: 'Include closed caption or transcript in the archive.',
                        })
                        .exactOptional(),
                      chat_file: z
                        .boolean()
                        .meta({ description: 'Include in-meeting chat in the archive.' })
                        .exactOptional(),
                      chat_with_sender_email: z
                        .boolean()
                        .meta({ description: 'Include user email in in-meeting chat file.' })
                        .exactOptional(),
                      video_file: z
                        .boolean()
                        .meta({
                          description: 'Include in-meeting and/or in-webinar video in the archive.',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  type: z
                    .union([z.literal(1), z.literal(2), z.literal(3)])
                    .meta({
                      description:
                        'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
                })
                .exactOptional(),
              auto_recording: z
                .string()
                .meta({ description: 'Record meetings automatically as they start.' })
                .exactOptional(),
              cloud_recording: z
                .boolean()
                .meta({
                  description: 'Allow hosts to record and save the meeting / webinar in the cloud.',
                })
                .exactOptional(),
              cloud_recording_download: z
                .boolean()
                .meta({
                  description: 'Allow anyone with a link to the cloud recording to download.',
                })
                .exactOptional(),
              cloud_recording_download_host: z
                .boolean()
                .meta({
                  description:
                    'Allow only the host with a link to the cloud recording to download.',
                })
                .exactOptional(),
              host_delete_cloud_recording: z
                .boolean()
                .meta({
                  description:
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                })
                .exactOptional(),
              ip_address_access_control: z
                .object({
                  enable: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    })
                    .exactOptional(),
                  ip_addresses_or_ranges: z
                    .string()
                    .meta({
                      description:
                        'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                })
                .exactOptional(),
              local_recording: z
                .boolean()
                .meta({
                  description:
                    'Allow hosts and participants to record the meeting to a local file.',
                })
                .exactOptional(),
              prevent_host_access_recording: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                })
                .exactOptional(),
              record_audio_file: z
                .boolean()
                .meta({ description: 'Record an audio only file.' })
                .exactOptional(),
              record_gallery_view: z
                .boolean()
                .meta({
                  description:
                    'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
                })
                .exactOptional(),
              record_speaker_view: z
                .boolean()
                .meta({ description: 'Record active speaker with shared screen.' })
                .exactOptional(),
              recording_audio_transcript: z
                .boolean()
                .meta({
                  description:
                    'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
                })
                .exactOptional(),
              save_chat_text: z
                .boolean()
                .meta({ description: 'Save chat messages from the meeting / webinar.' })
                .exactOptional(),
              show_timestamp: z
                .boolean()
                .meta({ description: 'Add a timestamp to the recording.' })
                .exactOptional(),
            })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .string()
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .boolean()
                .meta({
                  description:
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                })
                .exactOptional(),
              force_pmi_jbh_password: z
                .boolean()
                .meta({
                  description:
                    'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                })
                .exactOptional(),
              host_video: z
                .boolean()
                .meta({ description: 'Start meetings with host video on.' })
                .exactOptional(),
              join_before_host: z
                .boolean()
                .meta({
                  description: 'Allow participants to join the meeting before the host arrives',
                })
                .exactOptional(),
              mute_upon_entry: z
                .boolean()
                .meta({
                  description: 'Automatically mute all participants when they join the meeting.',
                })
                .exactOptional(),
              participant_video: z
                .boolean()
                .meta({ description: 'Start meetings with participant video on.' })
                .exactOptional(),
              pstn_password_protected: z
                .boolean()
                .meta({
                  description:
                    'Generate and send new passwords for newly scheduled or edited meetings.',
                })
                .exactOptional(),
              require_password_for_all_meetings: z
                .boolean()
                .meta({
                  description: 'Require password from all participants before joining a meeting.',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .boolean()
                .meta({
                  description:
                    "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .enum(['all', 'jbh_only', 'none'])
                .meta({
                  description:
                    'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
                })
                .exactOptional(),
              require_password_for_scheduled_meetings: z
                .boolean()
                .meta({
                  description:
                    'Require a password for meetings which have already been scheduled\n',
                })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .boolean()
                .meta({
                  description:
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. ',
                })
                .exactOptional(),
              upcoming_meeting_reminder: z
                .boolean()
                .meta({ description: 'Receive desktop notification for upcoming meetings.' })
                .exactOptional(),
            })
            .exactOptional(),
          telephony: z
            .object({
              audio_conference_info: z.string().meta({ description: '' }).exactOptional(),
              third_party_audio: z
                .boolean()
                .meta({
                  description:
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.xor([
          z.object({
            authentication_option: z
              .object({
                action: z
                  .enum(['update', 'show', 'hide'])
                  .meta({ description: 'Authentication action' })
                  .exactOptional(),
                default_option: z
                  .boolean()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domains: z.string().meta({ description: 'Authentication domains' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum([
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ])
                  .meta({
                    description:
                      ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Meeting Authentication Options' })
              .exactOptional(),
            meeting_authentication: z
              .boolean()
              .meta({ description: 'Only authenticated users can join meetings' })
              .exactOptional(),
          }),
          z.object({
            authentication_option: z
              .object({
                action: z
                  .enum(['update', 'show', 'hide'])
                  .meta({ description: 'Authentication action' })
                  .exactOptional(),
                default_option: z
                  .boolean()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domians: z.string().meta({ description: 'Authentication domians' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                  .meta({ description: 'Authentication type' })
                  .exactOptional(),
              })
              .meta({ description: 'Authentication Options' })
              .exactOptional(),
            recording_authentication: z
              .boolean()
              .meta({ description: 'Only authenticated users can view cloud recordings' })
              .exactOptional(),
          }),
        ]),
        z.object({
          meeting_security: z
            .object({
              auto_security: z
                .boolean()
                .meta({
                  description:
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                })
                .exactOptional(),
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
              meeting_password: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                })
                .exactOptional(),
              meeting_password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .union([
                      z.literal(0),
                      z.literal(4),
                      z.literal(5),
                      z.literal(6),
                      z.literal(7),
                      z.literal(8),
                    ])
                    .exactOptional(),
                  have_letter: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    })
                    .exactOptional(),
                  length: z
                    .int()
                    .meta({
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              phone_password: z
                .boolean()
                .meta({
                  description:
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                })
                .exactOptional(),
              pmi_password: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meeting: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode for meetings which have already been scheduled.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_webinar: z
                .boolean()
                .meta({
                  description:
                    'Require a passcode for webinars which have already been scheduled.\n',
                })
                .exactOptional(),
              waiting_room: z
                .boolean()
                .meta({
                  description:
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                })
                .exactOptional(),
              waiting_room_settings: z
                .object({
                  participants_to_place_in_waiting_room: z
                    .union([z.literal(0), z.literal(1), z.literal(2)])
                    .meta({
                      description:
                        '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                    })
                    .exactOptional(),
                  users_who_can_admit_participants_from_waiting_room: z
                    .int()
                    .meta({
                      description:
                        'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                    })
                    .exactOptional(),
                  whitelisted_domains_for_waiting_room: z
                    .string()
                    .meta({
                      description:
                        'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Specify the settings to be applied if waiting room is enabled.',
                })
                .exactOptional(),
              webinar_password: z
                .boolean()
                .meta({
                  description:
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.union([
        z.object({
          email_notification: z
            .object({
              alternative_host_reminder: z
                .stringbool()
                .meta({ description: 'Notify the alternative host who is set or removed.' })
                .exactOptional(),
              cancel_meeting_reminder: z
                .stringbool()
                .meta({
                  description: 'Notify host and participants when the meeting is cancelled.',
                })
                .exactOptional(),
              cloud_recording_available_reminder: z
                .stringbool()
                .meta({ description: 'Notify host when cloud recording is available.' })
                .exactOptional(),
              jbh_reminder: z
                .stringbool()
                .meta({
                  description: 'Notify host when participants join the meeting before them.',
                })
                .exactOptional(),
              schedule_for_host_reminder: z
                .stringbool()
                .meta({
                  description:
                    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                })
                .exactOptional(),
            })
            .exactOptional(),
          in_meeting: z
            .object({
              alert_guest_join: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                })
                .exactOptional(),
              allow_show_zoom_windows: z
                .stringbool()
                .meta({ description: 'Show Zoom windows during screen share.' })
                .exactOptional(),
              annotation: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants to use annotation tools to add information to shared screens.',
                })
                .exactOptional(),
              attendee_on_hold: z
                .stringbool()
                .default(false)
                .meta({
                  description:
                    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                })
                .exactOptional(),
              auto_answer: z
                .stringbool()
                .meta({
                  description:
                    "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                })
                .exactOptional(),
              auto_saving_chat: z
                .stringbool()
                .meta({ description: 'Automatically save all in-meeting chats.' })
                .exactOptional(),
              breakout_room: z
                .stringbool()
                .meta({
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
                })
                .exactOptional(),
              chat: z
                .stringbool()
                .meta({
                  description:
                    'Allow meeting participants to send chat message visible to all participants.',
                })
                .exactOptional(),
              closed_caption: z
                .stringbool()
                .meta({
                  description:
                    'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                })
                .exactOptional(),
              co_host: z
                .stringbool()
                .meta({
                  description:
                    'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                })
                .exactOptional(),
              custom_data_center_regions: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                })
                .exactOptional(),
              data_center_regions: z
                .union([
                  z.literal('EU'),
                  z.literal('HK'),
                  z.literal('AU'),
                  z.literal('IN'),
                  z.literal('TY'),
                  z.literal('CN'),
                  z.literal('US'),
                  z.literal('CA'),
                ])
                .meta({
                  description:
                    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
                })
                .exactOptional(),
              e2e_encryption: z
                .stringbool()
                .meta({ description: 'Require that all meetings are encrypted using AES.' })
                .exactOptional(),
              entry_exit_chime: z
                .string()
                .meta({ description: 'Play sound when participants join or leave.' })
                .exactOptional(),
              far_end_camera_control: z
                .stringbool()
                .meta({
                  description: 'Allow another user to take control of the camera during a meeting.',
                })
                .exactOptional(),
              feedback: z
                .stringbool()
                .meta({
                  description:
                    'Enable users to provide feedback to Zoom at the end of the meeting.',
                })
                .exactOptional(),
              file_transfer: z
                .stringbool()
                .meta({
                  description:
                    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                })
                .exactOptional(),
              group_hd: z
                .stringbool()
                .meta({
                  description:
                    'Enable higher quality video for host and participants. This will require more bandwidth.',
                })
                .exactOptional(),
              non_verbal_feedback: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                })
                .exactOptional(),
              only_host_view_device_list: z
                .stringbool()
                .meta({ description: 'Show the list of H.323/SIP devices only to the host.' })
                .exactOptional(),
              original_audio: z
                .stringbool()
                .meta({ description: 'Allow users to select original sound during a meeting.' })
                .exactOptional(),
              polling: z
                .stringbool()
                .meta({
                  description:
                    "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                })
                .exactOptional(),
              post_meeting_feedback: z
                .stringbool()
                .meta({ description: 'Display end-of-meeting experience feedback survey.' })
                .exactOptional(),
              private_chat: z
                .stringbool()
                .meta({
                  description:
                    'Allow meeting participants to send a private 1:1 message to another participant.',
                })
                .exactOptional(),
              record_play_own_voice: z
                .stringbool()
                .meta({
                  description:
                    'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
                })
                .exactOptional(),
              remote_control: z
                .stringbool()
                .meta({
                  description:
                    'During screen sharing, allow the person who is sharing to let others control the shared content.',
                })
                .exactOptional(),
              remote_support: z
                .stringbool()
                .meta({
                  description:
                    'Allow meeting host to provide 1:1 remote support to another participant.',
                })
                .exactOptional(),
              request_permission_to_unmute: z
                .stringbool()
                .meta({
                  description:
                    'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled for the group or not.',
                })
                .exactOptional(),
              screen_sharing: z
                .stringbool()
                .meta({
                  description:
                    'Allow host and participants to share their screen or content during meetings.',
                })
                .exactOptional(),
              sending_default_email_invites: z
                .stringbool()
                .meta({
                  description: 'Allow users to invite participants by email only by default.',
                })
                .exactOptional(),
              show_browser_join_link: z
                .stringbool()
                .meta({
                  description: 'Allow participants to join a meeting directly from their browser.',
                })
                .exactOptional(),
              show_device_list: z
                .stringbool()
                .meta({ description: 'Show the list of H.323/SIP devices.' })
                .exactOptional(),
              show_meeting_control_toolbar: z
                .stringbool()
                .meta({ description: 'Always show meeting controls during a meeting.' })
                .exactOptional(),
              stereo_audio: z
                .stringbool()
                .meta({ description: 'Allow users to select stereo audio during a meeting.' })
                .exactOptional(),
              use_html_format_email: z
                .stringbool()
                .meta({
                  description:
                    'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                })
                .exactOptional(),
              virtual_background: z
                .stringbool()
                .meta({ description: 'Enable virtual background.' })
                .exactOptional(),
              waiting_room: z
                .stringbool()
                .meta({
                  description:
                    'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                })
                .exactOptional(),
              whiteboard: z
                .stringbool()
                .meta({
                  description:
                    'Allow participants to share a whiteboard that includes annotation tools.',
                })
                .exactOptional(),
              who_can_share_screen: z
                .enum(['host', 'all'])
                .meta({
                  description:
                    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                })
                .exactOptional(),
              who_can_share_screen_when_someone_is_sharing: z
                .enum(['host', 'all'])
                .meta({
                  description:
                    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
                })
                .exactOptional(),
            })
            .exactOptional(),
          profile: z
            .object({
              recording_storage_location: z
                .object({
                  allowed_values: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string()),
                    )
                    .meta({
                      description:
                        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                    })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Abbreviated country code.' })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          recording: z
            .object({
              account_user_access_recording: z
                .stringbool()
                .meta({ description: 'Make cloud recordings accessible to account members only.' })
                .exactOptional(),
              archive: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({ description: 'Enable the archiving feature.' })
                    .exactOptional(),
                  settings: z
                    .object({
                      audio_file: z
                        .stringbool()
                        .meta({
                          description: 'Include in-meeting and/or in-webinar audio in the archive.',
                        })
                        .exactOptional(),
                      cc_transcript_file: z
                        .stringbool()
                        .meta({
                          description: 'Include closed caption or transcript in the archive.',
                        })
                        .exactOptional(),
                      chat_file: z
                        .stringbool()
                        .meta({ description: 'Include in-meeting chat in the archive.' })
                        .exactOptional(),
                      chat_with_sender_email: z
                        .stringbool()
                        .meta({ description: 'Include user email in in-meeting chat file.' })
                        .exactOptional(),
                      video_file: z
                        .stringbool()
                        .meta({
                          description: 'Include in-meeting and/or in-webinar video in the archive.',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  type: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([z.literal(1), z.literal(2), z.literal(3)]),
                    )
                    .meta({
                      description:
                        'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
                })
                .exactOptional(),
              auto_recording: z
                .string()
                .meta({ description: 'Record meetings automatically as they start.' })
                .exactOptional(),
              cloud_recording: z
                .stringbool()
                .meta({
                  description: 'Allow hosts to record and save the meeting / webinar in the cloud.',
                })
                .exactOptional(),
              cloud_recording_download: z
                .stringbool()
                .meta({
                  description: 'Allow anyone with a link to the cloud recording to download.',
                })
                .exactOptional(),
              cloud_recording_download_host: z
                .stringbool()
                .meta({
                  description:
                    'Allow only the host with a link to the cloud recording to download.',
                })
                .exactOptional(),
              host_delete_cloud_recording: z
                .stringbool()
                .meta({
                  description:
                    'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                })
                .exactOptional(),
              ip_address_access_control: z
                .object({
                  enable: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                    })
                    .exactOptional(),
                  ip_addresses_or_ranges: z
                    .string()
                    .meta({
                      description:
                        'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Setting to allow cloud recording access only from specific IP address ranges.\n',
                })
                .exactOptional(),
              local_recording: z
                .stringbool()
                .meta({
                  description:
                    'Allow hosts and participants to record the meeting to a local file.',
                })
                .exactOptional(),
              prevent_host_access_recording: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                })
                .exactOptional(),
              record_audio_file: z
                .stringbool()
                .meta({ description: 'Record an audio only file.' })
                .exactOptional(),
              record_gallery_view: z
                .stringbool()
                .meta({
                  description:
                    'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
                })
                .exactOptional(),
              record_speaker_view: z
                .stringbool()
                .meta({ description: 'Record active speaker with shared screen.' })
                .exactOptional(),
              recording_audio_transcript: z
                .stringbool()
                .meta({
                  description:
                    'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
                })
                .exactOptional(),
              save_chat_text: z
                .stringbool()
                .meta({ description: 'Save chat messages from the meeting / webinar.' })
                .exactOptional(),
              show_timestamp: z
                .stringbool()
                .meta({ description: 'Add a timestamp to the recording.' })
                .exactOptional(),
            })
            .exactOptional(),
          schedule_meeting: z
            .object({
              audio_type: z
                .string()
                .meta({
                  description:
                    'Determine how participants can join the audio portion of the meeting.',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .stringbool()
                .meta({
                  description:
                    'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                })
                .exactOptional(),
              force_pmi_jbh_password: z
                .stringbool()
                .meta({
                  description:
                    'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                })
                .exactOptional(),
              host_video: z
                .stringbool()
                .meta({ description: 'Start meetings with host video on.' })
                .exactOptional(),
              join_before_host: z
                .stringbool()
                .meta({
                  description: 'Allow participants to join the meeting before the host arrives',
                })
                .exactOptional(),
              mute_upon_entry: z
                .stringbool()
                .meta({
                  description: 'Automatically mute all participants when they join the meeting.',
                })
                .exactOptional(),
              participant_video: z
                .stringbool()
                .meta({ description: 'Start meetings with participant video on.' })
                .exactOptional(),
              pstn_password_protected: z
                .stringbool()
                .meta({
                  description:
                    'Generate and send new passwords for newly scheduled or edited meetings.',
                })
                .exactOptional(),
              require_password_for_all_meetings: z
                .stringbool()
                .meta({
                  description: 'Require password from all participants before joining a meeting.',
                })
                .exactOptional(),
              require_password_for_instant_meetings: z
                .stringbool()
                .meta({
                  description:
                    "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
                })
                .exactOptional(),
              require_password_for_pmi_meetings: z
                .enum(['all', 'jbh_only', 'none'])
                .meta({
                  description:
                    'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
                })
                .exactOptional(),
              require_password_for_scheduled_meetings: z
                .stringbool()
                .meta({
                  description:
                    'Require a password for meetings which have already been scheduled\n',
                })
                .exactOptional(),
              require_password_for_scheduling_new_meetings: z
                .stringbool()
                .meta({
                  description:
                    'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. ',
                })
                .exactOptional(),
              upcoming_meeting_reminder: z
                .stringbool()
                .meta({ description: 'Receive desktop notification for upcoming meetings.' })
                .exactOptional(),
            })
            .exactOptional(),
          telephony: z
            .object({
              audio_conference_info: z.string().meta({ description: '' }).exactOptional(),
              third_party_audio: z
                .stringbool()
                .meta({
                  description:
                    'Allow users to join the meeting using the existing 3rd party audio configuration.',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.union([
          z.object({
            authentication_option: z
              .object({
                action: z
                  .enum(['update', 'show', 'hide'])
                  .meta({ description: 'Authentication action' })
                  .exactOptional(),
                default_option: z
                  .stringbool()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domains: z.string().meta({ description: 'Authentication domains' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum([
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ])
                  .meta({
                    description:
                      ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Meeting Authentication Options' })
              .exactOptional(),
            meeting_authentication: z
              .stringbool()
              .meta({ description: 'Only authenticated users can join meetings' })
              .exactOptional(),
          }),
          z.object({
            authentication_option: z
              .object({
                action: z
                  .enum(['update', 'show', 'hide'])
                  .meta({ description: 'Authentication action' })
                  .exactOptional(),
                default_option: z
                  .stringbool()
                  .meta({ description: 'Authentication default option' })
                  .exactOptional(),
                domians: z.string().meta({ description: 'Authentication domians' }).exactOptional(),
                id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
                name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
                type: z
                  .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
                  .meta({ description: 'Authentication type' })
                  .exactOptional(),
              })
              .meta({ description: 'Authentication Options' })
              .exactOptional(),
            recording_authentication: z
              .stringbool()
              .meta({ description: 'Only authenticated users can view cloud recordings' })
              .exactOptional(),
          }),
        ]),
        z.object({
          meeting_security: z
            .object({
              auto_security: z
                .stringbool()
                .meta({
                  description:
                    '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                })
                .exactOptional(),
              embed_password_in_join_link: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                })
                .exactOptional(),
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
              meeting_password: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                })
                .exactOptional(),
              meeting_password_requirement: z
                .object({
                  consecutive_characters_length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([
                        z.literal(0),
                        z.literal(4),
                        z.literal(5),
                        z.literal(6),
                        z.literal(7),
                        z.literal(8),
                      ]),
                    )
                    .exactOptional(),
                  have_letter: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                    })
                    .exactOptional(),
                  have_number: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                    })
                    .exactOptional(),
                  have_special_character: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                    })
                    .exactOptional(),
                  have_upper_and_lower_characters: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                    })
                    .exactOptional(),
                  length: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'The minimum length that the meeting/webinar passcode needs to have.',
                    })
                    .exactOptional(),
                  only_allow_numeric: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, the passcode must only contain numbers and no other characters.',
                    })
                    .exactOptional(),
                  weak_enhance_detection: z
                    .stringbool()
                    .meta({
                      description:
                        'If set to `true`, users will be informed if the provided passcode is weak.',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
                })
                .exactOptional(),
              phone_password: z
                .stringbool()
                .meta({
                  description:
                    'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                })
                .exactOptional(),
              pmi_password: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_meeting: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode for meetings which have already been scheduled.\n',
                })
                .exactOptional(),
              require_password_for_scheduled_webinar: z
                .stringbool()
                .meta({
                  description:
                    'Require a passcode for webinars which have already been scheduled.\n',
                })
                .exactOptional(),
              waiting_room: z
                .stringbool()
                .meta({
                  description:
                    'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                })
                .exactOptional(),
              waiting_room_settings: z
                .object({
                  participants_to_place_in_waiting_room: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([z.literal(0), z.literal(1), z.literal(2)]),
                    )
                    .meta({
                      description:
                        '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                    })
                    .exactOptional(),
                  users_who_can_admit_participants_from_waiting_room: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                    })
                    .exactOptional(),
                  whitelisted_domains_for_waiting_room: z
                    .string()
                    .meta({
                      description:
                        'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'Specify the settings to be applied if waiting room is enabled.',
                })
                .exactOptional(),
              webinar_password: z
                .stringbool()
                .meta({
                  description:
                    'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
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
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the file.' })
                    .exactOptional(),
                  is_default: z
                    .boolean()
                    .meta({
                      description:
                        'Indicate whether or not this file is the default virtual background file.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'File name.' }).exactOptional(),
                  size: z.string().meta({ description: 'File size.' }).exactOptional(),
                  type: z.string().meta({ description: 'File type.' }).exactOptional(),
                }),
              ),
            },
            'application/xml': {
              schema: resolver(
                z.object({
                  id: z
                    .string()
                    .meta({ description: 'Unique identifier of the file.' })
                    .exactOptional(),
                  is_default: z
                    .boolean()
                    .meta({
                      description:
                        'Indicate whether or not this file is the default virtual background file.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'File name.' }).exactOptional(),
                  size: z.string().meta({ description: 'File size.' }).exactOptional(),
                  type: z.string().meta({ description: 'File type.' }).exactOptional(),
                }),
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
    validator('param', z.object({ groupId: z.string() })),
    validator('query', z.object({ file_ids: z.string().exactOptional() })),
    validator(
      'form',
      z.object({
        file: z.string().meta({ description: "Provide the file's path here." }).exactOptional(),
      }),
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
    validator('param', z.object({ groupId: z.string() })),
    validator('query', z.object({ file_ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
