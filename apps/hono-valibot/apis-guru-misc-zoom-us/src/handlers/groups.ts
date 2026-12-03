import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const groupsHandler = new Hono()
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups',
    sValidator(
      'json',
      v.partial(v.object({ name: v.pipe(v.string(), v.description('Group name.')) })),
    ),
    sValidator(
      'form',
      v.partial(v.object({ name: v.pipe(v.string(), v.description('Group name.')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:groupId', sValidator('param', v.object({ groupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/groups/:groupId', sValidator('param', v.object({ groupId: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/groups/:groupId',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ custom_query_fields: v.string(), option: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:groupId/lock_settings',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ custom_query_fields: v.string(), option: v.string() })),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string(), memberId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:groupId/members/:memberId',
    sValidator('param', v.object({ groupId: v.string(), memberId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator('query', v.partial(v.object({ file_ids: v.string() }))),
    sValidator(
      'form',
      v.partial(
        v.object({ file: v.pipe(v.string(), v.description("Provide the file's path here.")) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId/settings/virtual_backgrounds',
    sValidator('param', v.object({ groupId: v.string() })),
    sValidator('query', v.partial(v.object({ file_ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
