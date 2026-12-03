import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const groupsHandler = new Hono()
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups',
    sValidator('json', type({ 'name?': type('string').describe('Group name.') })),
    sValidator('form', type({ 'name?': type('string').describe('Group name.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/:groupId', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/groups/:groupId', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/groups/:groupId',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          'Group name. It must be unique to one account and less than 128 characters.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'name?': type('string').describe(
          'Group name. It must be unique to one account and less than 128 characters.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:groupId/lock_settings',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('query', type({ 'custom_query_fields?': 'string', 'option?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:groupId/lock_settings',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('query', type({ 'custom_query_fields?': 'string', 'option?': 'string' })),
    sValidator(
      'json',
      type(
        type({
          'email_notification?': type({
            'alternative_host_reminder?': type('boolean').describe(
              'Notify the alternative host who is set or removed.',
            ),
            'cancel_meeting_reminder?': type('boolean').describe(
              'Notify host and participants when the meeting is cancelled.',
            ),
            'cloud_recording_available_reminder?': type('boolean').describe(
              'Notify host when cloud recording is available.',
            ),
            'jbh_reminder?': type('boolean').describe(
              'Notify host when participants join the meeting before them.',
            ),
            'schedule_for_host_reminder?': type('boolean').describe(
              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            ),
          }),
          'in_meeting?': type({
            'alert_guest_join?': type('boolean').describe(
              'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
            ),
            'allow_show_zoom_windows?': type('boolean').describe(
              'Show Zoom windows during screen share.',
            ),
            'annotation?': type('boolean').describe(
              'Allow participants to use annotation tools to add information to shared screens.',
            ),
            'attendee_on_hold?': type('boolean').describe(
              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
            ),
            'auto_answer?': type('boolean').describe(
              "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
            ),
            'auto_saving_chat?': type('boolean').describe(
              'Automatically save all in-meeting chats.',
            ),
            'breakout_room?': type('boolean').describe(
              'Allow host to split meeting participants into separate, smaller rooms.',
            ),
            'chat?': type('boolean').describe(
              'Allow meeting participants to send chat message visible to all participants.',
            ),
            'closed_caption?': type('boolean').describe(
              'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
            ),
            'co_host?': type('boolean').describe(
              'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
            ),
            'custom_data_center_regions?': type('boolean').describe(
              'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
            ),
            'e2e_encryption?': type('boolean').describe(
              'Require that all meetings are encrypted using AES.',
            ),
            'entry_exit_chime?': type('string').describe(
              'Play sound when participants join or leave.',
            ),
            'far_end_camera_control?': type('boolean').describe(
              'Allow another user to take control of the camera during a meeting.',
            ),
            'feedback?': type('boolean').describe(
              'Enable users to provide feedback to Zoom at the end of the meeting.',
            ),
            'file_transfer?': type('boolean').describe(
              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
            ),
            'group_hd?': type('boolean').describe(
              'Enable higher quality video for host and participants. This will require more bandwidth.',
            ),
            'non_verbal_feedback?': type('boolean').describe(
              'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
            ),
            'original_audio?': type('boolean').describe(
              'Allow users to select original sound during a meeting.',
            ),
            'polling?': type('boolean').describe(
              "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
            ),
            'post_meeting_feedback?': type('boolean').describe(
              'Display end-of-meeting experience feedback survey.',
            ),
            'private_chat?': type('boolean').describe(
              'Allow meeting participants to send a private 1:1 message to another participant.',
            ),
            'remote_control?': type('boolean').describe(
              'During screen sharing, allow the person who is sharing to let others control the shared content.',
            ),
            'remote_support?': type('boolean').describe(
              'Allow meeting host to provide 1:1 remote support to another participant.',
            ),
            'request_permission_to_unmute?': type('boolean').describe(
              'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the group or not.',
            ),
            'screen_sharing?': type('boolean').describe(
              'Allow host and participants to share their screen or content during meetings.',
            ),
            'sending_default_email_invites?': type('boolean').describe(
              'Allow users to invite participants by email only by default.',
            ),
            'show_browser_join_link?': type('boolean').describe(
              'Allow participants to join a meeting directly from their browser.',
            ),
            'show_meeting_control_toolbar?': type('boolean').describe(
              'Always show meeting controls during a meeting.',
            ),
            'stereo_audio?': type('boolean').describe(
              'Allow users to select stereo audio during a meeting.',
            ),
            'use_html_format_email?': type('boolean').describe(
              'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
            ),
            'virtual_background?': type('boolean').describe('Enable virtual background.'),
            'waiting_room?': type('boolean').describe(
              'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
            ),
            'whiteboard?': type('boolean').describe(
              'Allow participants to share a whiteboard that includes annotation tools.',
            ),
          }),
          'recording?': type({
            'account_user_access_recording?': type('boolean').describe(
              'Make cloud recordings accessible to account members only.',
            ),
            'auto_delete_cmr?': type('boolean').describe(
              'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
            ),
            'auto_recording?': type('string').describe(
              'Record meetings automatically as they start.',
            ),
            'cloud_recording?': type('boolean').describe(
              'Allow hosts to record and save the meeting / webinar in the cloud.',
            ),
            'cloud_recording_download?': type('boolean').describe(
              'Allow anyone with a link to the cloud recording to download.',
            ),
            'host_delete_cloud_recording?': type('boolean').describe(
              'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
            ),
            'ip_address_access_control?': type({
              'enable?': type('boolean').describe(
                'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
              ),
              'ip_addresses_or_ranges?': type('string').describe(
                'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
              ),
            }).describe(
              'Setting to allow cloud recording access only from specific IP address ranges.\n',
            ),
            'local_recording?': type('boolean').describe(
              'Allow hosts and participants to record the meeting to a local file.',
            ),
            'recording_authentication?': 'string',
          }),
          'schedule_meeting?': type({
            'audio_type?': type('boolean').describe(
              'Determine how participants can join the audio portion of the meeting.',
            ),
            'embed_password_in_join_link?': type('boolean').describe(
              'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
            ),
            'force_pmi_jbh_password?': type('boolean').describe(
              'If join before host option is enabled for a personal meeting, then enforce password requirement.',
            ),
            'host_video?': type('boolean').describe('Start meetings with host video on.'),
            'join_before_host?': type('boolean').describe(
              'Allow participants to join the meeting before the host arrives',
            ),
            'meeting_authentication?': type('boolean').describe(
              'Only authenticated users can join meetings',
            ),
            'mute_upon_entry?': type('boolean').describe(
              'Automatically mute all participants when they join the meeting.',
            ),
            'participant_video?': type('boolean').describe(
              'Start meetings with participant video on.',
            ),
            'personal_meeting?': type('boolean').describe(
              'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for a group.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the group. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by this group members will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            ),
            'pstn_password_protected?': type('boolean').describe(
              'Generate and send new passwords for newly scheduled or edited meetings.',
            ),
            'require_password_for_instant_meetings?': type('boolean').describe(
              'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
            ),
            'require_password_for_pmi_meetings?': type('boolean').describe(
              'Require participants to enter password for PMI meetings.',
            ),
            'require_password_for_scheduling_new_meetings?': type('boolean').describe(
              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
            ),
            'upcoming_meeting_reminder?': type('boolean').describe(
              'Receive desktop notification for upcoming meetings.',
            ),
          }),
          'telephony?': type({
            'telephony_regions?': 'boolean',
            'third_party_audio?': type('boolean').describe(
              'Allow users to join the meeting using the existing 3rd party audio configuration.',
            ),
          }),
        }),
      ).or(
        type({
          'meeting_security?': type({
            'auto_security?': type('boolean').describe(
              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
            ),
            'embed_password_in_join_link?': type('boolean').describe(
              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
            ),
            'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            ),
            'end_to_end_encrypted_meetings?': type('boolean').describe(
              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
            ),
            'meeting_password?': type('boolean').describe(
              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
            ),
            'meeting_password_requirement?': type({
              'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
              'have_letter?': type('boolean').describe(
                'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
              ),
              'have_number?': type('boolean').describe(
                'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
              ),
              'have_special_character?': type('boolean').describe(
                'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
              ),
              'have_upper_and_lower_characters?': type('boolean').describe(
                'If set to `true`, the passcode must include both uppercase and lowercase characters.',
              ),
              'length?': type('number.integer').describe(
                'The minimum length that the meeting/webinar passcode needs to have.',
              ),
              'only_allow_numeric?': type('boolean').describe(
                'If set to `true`, the passcode must only contain numbers and no other characters.',
              ),
              'weak_enhance_detection?': type('boolean').describe(
                'If set to `true`, users will be informed if the provided passcode is weak.',
              ),
            }).describe(
              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
            ),
            'phone_password?': type('boolean').describe(
              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
            ),
            'pmi_password?': type('boolean').describe(
              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
            ),
            'require_password_for_scheduled_meeting?': type('boolean').describe(
              'Require a passcode for meetings which have already been scheduled.\n',
            ),
            'require_password_for_scheduled_webinar?': type('boolean').describe(
              'Require a passcode for webinars which have already been scheduled.\n',
            ),
            'waiting_room?': type('boolean').describe(
              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
            ),
            'waiting_room_settings?': type({
              'participants_to_place_in_waiting_room?': type('0 | 1 | 2').describe(
                '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
              ),
              'users_who_can_admit_participants_from_waiting_room?': type(
                'number.integer',
              ).describe(
                'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
              ),
              'whitelisted_domains_for_waiting_room?': type('string').describe(
                'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
              ),
            }).describe('Specify the settings to be applied if waiting room is enabled.'),
            'webinar_password?': type('boolean').describe(
              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
            ),
          }),
        }),
      ),
    ),
    sValidator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'email_notification?': type({
              'alternative_host_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify the alternative host who is set or removed.'),
              'cancel_meeting_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify host and participants when the meeting is cancelled.'),
              'cloud_recording_available_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify host when cloud recording is available.'),
              'jbh_reminder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify host when participants join the meeting before them.'),
              'schedule_for_host_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                ),
            }),
            'in_meeting?': type({
              'alert_guest_join?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                ),
              'allow_show_zoom_windows?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show Zoom windows during screen share.'),
              'annotation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants to use annotation tools to add information to shared screens.',
                ),
              'attendee_on_hold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                ),
              'auto_answer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                ),
              'auto_saving_chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Automatically save all in-meeting chats.'),
              'breakout_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow host to split meeting participants into separate, smaller rooms.'),
              'chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow meeting participants to send chat message visible to all participants.',
                ),
              'closed_caption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                ),
              'co_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                ),
              'custom_data_center_regions?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by this group.',
                ),
              'e2e_encryption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require that all meetings are encrypted using AES.'),
              'entry_exit_chime?': type('string').describe(
                'Play sound when participants join or leave.',
              ),
              'far_end_camera_control?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow another user to take control of the camera during a meeting.'),
              'feedback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable users to provide feedback to Zoom at the end of the meeting.'),
              'file_transfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                ),
              'group_hd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable higher quality video for host and participants. This will require more bandwidth.',
                ),
              'non_verbal_feedback?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                ),
              'original_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to select original sound during a meeting.'),
              'polling?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                ),
              'post_meeting_feedback?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display end-of-meeting experience feedback survey.'),
              'private_chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow meeting participants to send a private 1:1 message to another participant.',
                ),
              'remote_control?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'During screen sharing, allow the person who is sharing to let others control the shared content.',
                ),
              'remote_support?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow meeting host to provide 1:1 remote support to another participant.',
                ),
              'request_permission_to_unmute?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the group or not.',
                ),
              'screen_sharing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow host and participants to share their screen or content during meetings.',
                ),
              'sending_default_email_invites?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to invite participants by email only by default.'),
              'show_browser_join_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow participants to join a meeting directly from their browser.'),
              'show_meeting_control_toolbar?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Always show meeting controls during a meeting.'),
              'stereo_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to select stereo audio during a meeting.'),
              'use_html_format_email?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                ),
              'virtual_background?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable virtual background.'),
              'waiting_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                ),
              'whiteboard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants to share a whiteboard that includes annotation tools.',
                ),
            }),
            'recording?': type({
              'account_user_access_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Make cloud recordings accessible to account members only.'),
              'auto_delete_cmr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
                ),
              'auto_recording?': type('string').describe(
                'Record meetings automatically as they start.',
              ),
              'cloud_recording?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow hosts to record and save the meeting / webinar in the cloud.'),
              'cloud_recording_download?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow anyone with a link to the cloud recording to download.'),
              'host_delete_cloud_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                ),
              'ip_address_access_control?': type({
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  ),
                'ip_addresses_or_ranges?': type('string').describe(
                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                ),
              }).describe(
                'Setting to allow cloud recording access only from specific IP address ranges.\n',
              ),
              'local_recording?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow hosts and participants to record the meeting to a local file.'),
              'recording_authentication?': 'string',
            }),
            'schedule_meeting?': type({
              'audio_type?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Determine how participants can join the audio portion of the meeting.'),
              'embed_password_in_join_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                ),
              'force_pmi_jbh_password?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                ),
              'host_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start meetings with host video on.'),
              'join_before_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow participants to join the meeting before the host arrives'),
              'meeting_authentication?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Only authenticated users can join meetings'),
              'mute_upon_entry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Automatically mute all participants when they join the meeting.'),
              'participant_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start meetings with participant video on.'),
              'personal_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for a group.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the group. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by this group members will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                ),
              'pstn_password_protected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Generate and send new passwords for newly scheduled or edited meetings.',
                ),
              'require_password_for_instant_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled.',
                ),
              'require_password_for_pmi_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require participants to enter password for PMI meetings.'),
              'require_password_for_scheduling_new_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting.',
                ),
              'upcoming_meeting_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Receive desktop notification for upcoming meetings.'),
            }),
            'telephony?': type({
              'telephony_regions?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'third_party_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow users to join the meeting using the existing 3rd party audio configuration.',
                ),
            }),
          }),
          type({
            'meeting_security?': type({
              'auto_security?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                ),
              'embed_password_in_join_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                ),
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
              'meeting_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                ),
              'meeting_password_requirement?': type({
                'consecutive_characters_length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('0 | 4 | 5 | 6 | 7 | 8'),
                'have_letter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  ),
                'have_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  ),
                'have_special_character?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  ),
                'have_upper_and_lower_characters?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  ),
                'length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('The minimum length that the meeting/webinar passcode needs to have.'),
                'only_allow_numeric?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                  ),
                'weak_enhance_detection?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, users will be informed if the provided passcode is weak.',
                  ),
              }).describe(
                'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
              'phone_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                ),
              'pmi_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                ),
              'require_password_for_scheduled_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require a passcode for meetings which have already been scheduled.\n'),
              'require_password_for_scheduled_webinar?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require a passcode for webinars which have already been scheduled.\n'),
              'waiting_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                ),
              'waiting_room_settings?': type({
                'participants_to_place_in_waiting_room?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('0 | 1 | 2')
                  .describe(
                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                  ),
                'users_who_can_admit_participants_from_waiting_room?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                  ),
                'whitelisted_domains_for_waiting_room?': type('string').describe(
                  'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                ),
              }).describe('Specify the settings to be applied if waiting room is enabled.'),
              'webinar_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                ),
            }),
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
    '/groups/:groupId/members',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'page_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_page_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:groupId/members',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'json',
      type({
        'members?': type(
          type({
            'email?': type('string').describe(
              'User email. If the user ID is given then the user email should be ignored.',
            ),
            'id?': type('string').describe('User ID.'),
          }),
        )
          .array()
          .describe('List of Group members'),
      }),
    ),
    sValidator(
      'form',
      type({
        'members?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'email?': type('string').describe(
                  'User email. If the user ID is given then the user email should be ignored.',
                ),
                'id?': type('string').describe('User ID.'),
              }),
            ).array(),
          )
          .describe('List of Group members'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId/members/:memberId',
    sValidator('param', type({ groupId: 'string', memberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:groupId/members/:memberId',
    sValidator('param', type({ groupId: 'string', memberId: 'string' })),
    sValidator(
      'json',
      type({
        action: type("'move' | 'set_primary'").describe(
          'Specify the type of action to be performed:<br><br>\n`move`: Simultaneously remove a member from one group and move the member to a different group.<br>\n`set_primary`: Set a primary group for the user.\n',
        ),
        'target_group_id?': type('string').describe(
          'Can be retrieved by calling [GET /groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.<br>\n\nTo move a user, use this field to specify the groupId of the group where the member is to be moved.<br>\n\nTo set a primary group for the user, provide the groupId of the group which is going to be the primary group.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        action: type("'move' | 'set_primary'").describe(
          'Specify the type of action to be performed:<br><br>\n`move`: Simultaneously remove a member from one group and move the member to a different group.<br>\n`set_primary`: Set a primary group for the user.\n',
        ),
        'target_group_id?': type('string').describe(
          'Can be retrieved by calling [GET /groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.<br>\n\nTo move a user, use this field to specify the groupId of the group where the member is to be moved.<br>\n\nTo set a primary group for the user, provide the groupId of the group which is going to be the primary group.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:groupId/settings',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'custom_query_fields?': 'string',
        'option?': "'meeting_authentication' | 'recording_authentication'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:groupId/settings',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'custom_query_fields?': 'string',
        'option?': "'meeting_authentication' | 'recording_authentication' | 'meeting_security'",
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type({
            'email_notification?': type({
              'alternative_host_reminder?': type('boolean').describe(
                'Notify the alternative host who is set or removed.',
              ),
              'cancel_meeting_reminder?': type('boolean').describe(
                'Notify host and participants when the meeting is cancelled.',
              ),
              'cloud_recording_available_reminder?': type('boolean').describe(
                'Notify host when cloud recording is available.',
              ),
              'jbh_reminder?': type('boolean').describe(
                'Notify host when participants join the meeting before them.',
              ),
              'schedule_for_host_reminder?': type('boolean').describe(
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              ),
            }),
            'in_meeting?': type({
              'alert_guest_join?': type('boolean').describe(
                'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
              ),
              'allow_show_zoom_windows?': type('boolean').describe(
                'Show Zoom windows during screen share.',
              ),
              'annotation?': type('boolean').describe(
                'Allow participants to use annotation tools to add information to shared screens.',
              ),
              'attendee_on_hold?': type('boolean').describe(
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              ),
              'auto_answer?': type('boolean').describe(
                "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
              ),
              'auto_saving_chat?': type('boolean').describe(
                'Automatically save all in-meeting chats.',
              ),
              'breakout_room?': type('boolean').describe(
                'Allow host to split meeting participants into separate, smaller rooms.',
              ),
              'chat?': type('boolean').describe(
                'Allow meeting participants to send chat message visible to all participants.',
              ),
              'closed_caption?': type('boolean').describe(
                'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
              ),
              'co_host?': type('boolean').describe(
                'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
              ),
              'custom_data_center_regions?': type('boolean').describe(
                'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
              ),
              'data_center_regions?': type(
                "'EU' | 'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA'",
              ).describe(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
              'e2e_encryption?': type('boolean').describe(
                'Require that all meetings are encrypted using AES.',
              ),
              'entry_exit_chime?': type('string').describe(
                'Play sound when participants join or leave.',
              ),
              'far_end_camera_control?': type('boolean').describe(
                'Allow another user to take control of the camera during a meeting.',
              ),
              'feedback?': type('boolean').describe(
                'Enable users to provide feedback to Zoom at the end of the meeting.',
              ),
              'file_transfer?': type('boolean').describe(
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
              ),
              'group_hd?': type('boolean').describe(
                'Enable higher quality video for host and participants. This will require more bandwidth.',
              ),
              'non_verbal_feedback?': type('boolean').describe(
                'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
              ),
              'only_host_view_device_list?': type('boolean').describe(
                'Show the list of H.323/SIP devices only to the host.',
              ),
              'original_audio?': type('boolean').describe(
                'Allow users to select original sound during a meeting.',
              ),
              'polling?': type('boolean').describe(
                "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
              ),
              'post_meeting_feedback?': type('boolean').describe(
                'Display end-of-meeting experience feedback survey.',
              ),
              'private_chat?': type('boolean').describe(
                'Allow meeting participants to send a private 1:1 message to another participant.',
              ),
              'record_play_own_voice?': type('boolean').describe(
                'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
              ),
              'remote_control?': type('boolean').describe(
                'During screen sharing, allow the person who is sharing to let others control the shared content.',
              ),
              'remote_support?': type('boolean').describe(
                'Allow meeting host to provide 1:1 remote support to another participant.',
              ),
              'request_permission_to_unmute?': type('boolean').describe(
                'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled for the group or not.',
              ),
              'screen_sharing?': type('boolean').describe(
                'Allow host and participants to share their screen or content during meetings.',
              ),
              'sending_default_email_invites?': type('boolean').describe(
                'Allow users to invite participants by email only by default.',
              ),
              'show_browser_join_link?': type('boolean').describe(
                'Allow participants to join a meeting directly from their browser.',
              ),
              'show_device_list?': type('boolean').describe('Show the list of H.323/SIP devices.'),
              'show_meeting_control_toolbar?': type('boolean').describe(
                'Always show meeting controls during a meeting.',
              ),
              'stereo_audio?': type('boolean').describe(
                'Allow users to select stereo audio during a meeting.',
              ),
              'use_html_format_email?': type('boolean').describe(
                'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
              ),
              'virtual_background?': type('boolean').describe('Enable virtual background.'),
              'waiting_room?': type('boolean').describe(
                'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
              ),
              'whiteboard?': type('boolean').describe(
                'Allow participants to share a whiteboard that includes annotation tools.',
              ),
              'who_can_share_screen?': type("'host' | 'all'").describe(
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
              'who_can_share_screen_when_someone_is_sharing?': type("'host' | 'all'").describe(
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            }),
            'profile?': type({
              'recording_storage_location?': type({
                'allowed_values?': type('string[]').describe(
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                ),
                'value?': type('string').describe('Abbreviated country code.'),
              }),
            }),
            'recording?': type({
              'account_user_access_recording?': type('boolean').describe(
                'Make cloud recordings accessible to account members only.',
              ),
              'archive?': type({
                'enable?': type('boolean').describe('Enable the archiving feature.'),
                'settings?': type({
                  'audio_file?': type('boolean').describe(
                    'Include in-meeting and/or in-webinar audio in the archive.',
                  ),
                  'cc_transcript_file?': type('boolean').describe(
                    'Include closed caption or transcript in the archive.',
                  ),
                  'chat_file?': type('boolean').describe('Include in-meeting chat in the archive.'),
                  'chat_with_sender_email?': type('boolean').describe(
                    'Include user email in in-meeting chat file.',
                  ),
                  'video_file?': type('boolean').describe(
                    'Include in-meeting and/or in-webinar video in the archive.',
                  ),
                }),
                'type?': type('1 | 2 | 3').describe(
                  'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                ),
              }).describe(
                '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
              ),
              'auto_recording?': type('string').describe(
                'Record meetings automatically as they start.',
              ),
              'cloud_recording?': type('boolean').describe(
                'Allow hosts to record and save the meeting / webinar in the cloud.',
              ),
              'cloud_recording_download?': type('boolean').describe(
                'Allow anyone with a link to the cloud recording to download.',
              ),
              'cloud_recording_download_host?': type('boolean').describe(
                'Allow only the host with a link to the cloud recording to download.',
              ),
              'host_delete_cloud_recording?': type('boolean').describe(
                'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
              ),
              'ip_address_access_control?': type({
                'enable?': type('boolean').describe(
                  'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                ),
                'ip_addresses_or_ranges?': type('string').describe(
                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                ),
              }).describe(
                'Setting to allow cloud recording access only from specific IP address ranges.\n',
              ),
              'local_recording?': type('boolean').describe(
                'Allow hosts and participants to record the meeting to a local file.',
              ),
              'prevent_host_access_recording?': type('boolean').describe(
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
              ),
              'record_audio_file?': type('boolean').describe('Record an audio only file.'),
              'record_gallery_view?': type('boolean').describe(
                'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
              ),
              'record_speaker_view?': type('boolean').describe(
                'Record active speaker with shared screen.',
              ),
              'recording_audio_transcript?': type('boolean').describe(
                'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
              ),
              'save_chat_text?': type('boolean').describe(
                'Save chat messages from the meeting / webinar.',
              ),
              'show_timestamp?': type('boolean').describe('Add a timestamp to the recording.'),
            }),
            'schedule_meeting?': type({
              'audio_type?': type('string').describe(
                'Determine how participants can join the audio portion of the meeting.',
              ),
              'embed_password_in_join_link?': type('boolean').describe(
                'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
              ),
              'force_pmi_jbh_password?': type('boolean').describe(
                'If join before host option is enabled for a personal meeting, then enforce password requirement.',
              ),
              'host_video?': type('boolean').describe('Start meetings with host video on.'),
              'join_before_host?': type('boolean').describe(
                'Allow participants to join the meeting before the host arrives',
              ),
              'mute_upon_entry?': type('boolean').describe(
                'Automatically mute all participants when they join the meeting.',
              ),
              'participant_video?': type('boolean').describe(
                'Start meetings with participant video on.',
              ),
              'pstn_password_protected?': type('boolean').describe(
                'Generate and send new passwords for newly scheduled or edited meetings.',
              ),
              'require_password_for_all_meetings?': type('boolean').describe(
                'Require password from all participants before joining a meeting.',
              ),
              'require_password_for_instant_meetings?': type('boolean').describe(
                "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
              ),
              'require_password_for_pmi_meetings?': type("'all' | 'jbh_only' | 'none'").describe(
                'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
              ),
              'require_password_for_scheduled_meetings?': type('boolean').describe(
                'Require a password for meetings which have already been scheduled\n',
              ),
              'require_password_for_scheduling_new_meetings?': type('boolean').describe(
                'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. ',
              ),
              'upcoming_meeting_reminder?': type('boolean').describe(
                'Receive desktop notification for upcoming meetings.',
              ),
            }),
            'telephony?': type({
              'audio_conference_info?': type('string').describe(''),
              'third_party_audio?': type('boolean').describe(
                'Allow users to join the meeting using the existing 3rd party audio configuration.',
              ),
            }),
          }),
        ).or(
          type(
            type({
              'authentication_option?': type({
                'action?': type("'update' | 'show' | 'hide'").describe('Authentication action'),
                'default_option?': type('boolean').describe('Authentication default option'),
                'domains?': type('string').describe('Authentication domains'),
                'id?': type('string').describe('Authentication id'),
                'name?': type('string').describe('Authentication name'),
                'type?': type(
                  "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
                ).describe(
                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                ),
              }).describe('Meeting Authentication Options'),
              'meeting_authentication?': type('boolean').describe(
                'Only authenticated users can join meetings',
              ),
            }),
          ).or(
            type({
              'authentication_option?': type({
                'action?': type("'update' | 'show' | 'hide'").describe('Authentication action'),
                'default_option?': type('boolean').describe('Authentication default option'),
                'domians?': type('string').describe('Authentication domians'),
                'id?': type('string').describe('Authentication id'),
                'name?': type('string').describe('Authentication name'),
                'type?': type(
                  "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
                ).describe('Authentication type'),
              }).describe('Authentication Options'),
              'recording_authentication?': type('boolean').describe(
                'Only authenticated users can view cloud recordings',
              ),
            }),
          ),
        ),
      ).or(
        type({
          'meeting_security?': type({
            'auto_security?': type('boolean').describe(
              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
            ),
            'embed_password_in_join_link?': type('boolean').describe(
              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
            ),
            'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            ),
            'end_to_end_encrypted_meetings?': type('boolean').describe(
              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
            ),
            'meeting_password?': type('boolean').describe(
              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
            ),
            'meeting_password_requirement?': type({
              'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
              'have_letter?': type('boolean').describe(
                'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
              ),
              'have_number?': type('boolean').describe(
                'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
              ),
              'have_special_character?': type('boolean').describe(
                'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
              ),
              'have_upper_and_lower_characters?': type('boolean').describe(
                'If set to `true`, the passcode must include both uppercase and lowercase characters.',
              ),
              'length?': type('number.integer').describe(
                'The minimum length that the meeting/webinar passcode needs to have.',
              ),
              'only_allow_numeric?': type('boolean').describe(
                'If set to `true`, the passcode must only contain numbers and no other characters.',
              ),
              'weak_enhance_detection?': type('boolean').describe(
                'If set to `true`, users will be informed if the provided passcode is weak.',
              ),
            }).describe(
              'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
            ),
            'phone_password?': type('boolean').describe(
              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
            ),
            'pmi_password?': type('boolean').describe(
              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
            ),
            'require_password_for_scheduled_meeting?': type('boolean').describe(
              'Require a passcode for meetings which have already been scheduled.\n',
            ),
            'require_password_for_scheduled_webinar?': type('boolean').describe(
              'Require a passcode for webinars which have already been scheduled.\n',
            ),
            'waiting_room?': type('boolean').describe(
              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
            ),
            'waiting_room_settings?': type({
              'participants_to_place_in_waiting_room?': type('0 | 1 | 2').describe(
                '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
              ),
              'users_who_can_admit_participants_from_waiting_room?': type(
                'number.integer',
              ).describe(
                'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
              ),
              'whitelisted_domains_for_waiting_room?': type('string').describe(
                'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
              ),
            }).describe('Specify the settings to be applied if waiting room is enabled.'),
            'webinar_password?': type('boolean').describe(
              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
            ),
          }),
        }),
      ),
    ),
    sValidator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            'email_notification?': type({
              'alternative_host_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify the alternative host who is set or removed.'),
              'cancel_meeting_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify host and participants when the meeting is cancelled.'),
              'cloud_recording_available_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify host when cloud recording is available.'),
              'jbh_reminder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify host when participants join the meeting before them.'),
              'schedule_for_host_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                ),
            }),
            'in_meeting?': type({
              'alert_guest_join?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
                ),
              'allow_show_zoom_windows?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show Zoom windows during screen share.'),
              'annotation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants to use annotation tools to add information to shared screens.',
                ),
              'attendee_on_hold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                ),
              'auto_answer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
                ),
              'auto_saving_chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Automatically save all in-meeting chats.'),
              'breakout_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow host to split meeting participants into separate, smaller rooms.'),
              'chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow meeting participants to send chat message visible to all participants.',
                ),
              'closed_caption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
                ),
              'co_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
                ),
              'custom_data_center_regions?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to be used by this group for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                ),
              'data_center_regions?': type(
                "'EU' | 'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA'",
              ).describe(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
              'e2e_encryption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require that all meetings are encrypted using AES.'),
              'entry_exit_chime?': type('string').describe(
                'Play sound when participants join or leave.',
              ),
              'far_end_camera_control?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow another user to take control of the camera during a meeting.'),
              'feedback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable users to provide feedback to Zoom at the end of the meeting.'),
              'file_transfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the users in the group or not.',
                ),
              'group_hd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable higher quality video for host and participants. This will require more bandwidth.',
                ),
              'non_verbal_feedback?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants in a meeting can provide nonverbal feedback and express opinions by clicking on icons in the Participants panel.',
                ),
              'only_host_view_device_list?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show the list of H.323/SIP devices only to the host.'),
              'original_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to select original sound during a meeting.'),
              'polling?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
                ),
              'post_meeting_feedback?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display end-of-meeting experience feedback survey.'),
              'private_chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow meeting participants to send a private 1:1 message to another participant.',
                ),
              'record_play_own_voice?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'When each participant joins by telephone, allow the option to record and play their own voice as entry and exit chimes.',
                ),
              'remote_control?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'During screen sharing, allow the person who is sharing to let others control the shared content.',
                ),
              'remote_support?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow meeting host to provide 1:1 remote support to another participant.',
                ),
              'request_permission_to_unmute?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled for the group or not.',
                ),
              'screen_sharing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow host and participants to share their screen or content during meetings.',
                ),
              'sending_default_email_invites?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to invite participants by email only by default.'),
              'show_browser_join_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow participants to join a meeting directly from their browser.'),
              'show_device_list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show the list of H.323/SIP devices.'),
              'show_meeting_control_toolbar?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Always show meeting controls during a meeting.'),
              'stereo_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to select stereo audio during a meeting.'),
              'use_html_format_email?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
                ),
              'virtual_background?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable virtual background.'),
              'waiting_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Attendees cannot join a meeting until a host admits them individually from the waiting room.',
                ),
              'whiteboard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants to share a whiteboard that includes annotation tools.',
                ),
              'who_can_share_screen?': type("'host' | 'all'").describe(
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
              'who_can_share_screen_when_someone_is_sharing?': type("'host' | 'all'").describe(
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
            }),
            'profile?': type({
              'recording_storage_location?': type({
                'allowed_values?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                  ),
                'value?': type('string').describe('Abbreviated country code.'),
              }),
            }),
            'recording?': type({
              'account_user_access_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Make cloud recordings accessible to account members only.'),
              'archive?': type({
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Enable the archiving feature.'),
                'settings?': type({
                  'audio_file?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('Include in-meeting and/or in-webinar audio in the archive.'),
                  'cc_transcript_file?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  )
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('Include closed caption or transcript in the archive.'),
                  'chat_file?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('Include in-meeting chat in the archive.'),
                  'chat_with_sender_email?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  )
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('Include user email in in-meeting chat file.'),
                  'video_file?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('Include in-meeting and/or in-webinar video in the archive.'),
                }),
                'type?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('1 | 2 | 3')
                  .describe(
                    'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                  ),
              }).describe(
                '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted archiving solution access by the Zoom Support team.',
              ),
              'auto_recording?': type('string').describe(
                'Record meetings automatically as they start.',
              ),
              'cloud_recording?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow hosts to record and save the meeting / webinar in the cloud.'),
              'cloud_recording_download?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow anyone with a link to the cloud recording to download.'),
              'cloud_recording_download_host?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow only the host with a link to the cloud recording to download.'),
              'host_delete_cloud_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
                ),
              'ip_address_access_control?': type({
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  ),
                'ip_addresses_or_ranges?': type('string').describe(
                  'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                ),
              }).describe(
                'Setting to allow cloud recording access only from specific IP address ranges.\n',
              ),
              'local_recording?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow hosts and participants to record the meeting to a local file.'),
              'prevent_host_access_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                ),
              'record_audio_file?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record an audio only file.'),
              'record_gallery_view?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'When someone is sharing their screen, active speaker will show on the top right corner of the shared screen.',
                ),
              'record_speaker_view?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record active speaker with shared screen.'),
              'recording_audio_transcript?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically transcribe the audio of a meeting or webinar for cloud recordings.',
                ),
              'save_chat_text?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Save chat messages from the meeting / webinar.'),
              'show_timestamp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Add a timestamp to the recording.'),
            }),
            'schedule_meeting?': type({
              'audio_type?': type('string').describe(
                'Determine how participants can join the audio portion of the meeting.',
              ),
              'embed_password_in_join_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
                ),
              'force_pmi_jbh_password?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If join before host option is enabled for a personal meeting, then enforce password requirement.',
                ),
              'host_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start meetings with host video on.'),
              'join_before_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow participants to join the meeting before the host arrives'),
              'mute_upon_entry?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Automatically mute all participants when they join the meeting.'),
              'participant_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start meetings with participant video on.'),
              'pstn_password_protected?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Generate and send new passwords for newly scheduled or edited meetings.',
                ),
              'require_password_for_all_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require password from all participants before joining a meeting.'),
              'require_password_for_instant_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  "If enabled, a random password will be generated on the user's end who starts the instant meeting. Other participants will have to enter the password to join the meeting. If you use PMI for your instant meetings, this option will be disabled.",
                ),
              'require_password_for_pmi_meetings?': type("'all' | 'jbh_only' | 'none'").describe(
                'Indicates whether a password is required for [PMI](https://support.zoom.us/hc/en-us/articles/203276937-Using-Personal-Meeting-ID-PMI-) meetings or not. The value can be one of the following:<br>\n`none`: Do not require password for PMI meetings.<br> \n`all`: Require participants to enter password for all PMI enabled meetings.<br> `jbh_only`: Require password only for meetings where the **"join before host"** setting is enabled.',
              ),
              'require_password_for_scheduled_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require a password for meetings which have already been scheduled\n'),
              'require_password_for_scheduling_new_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. ',
                ),
              'upcoming_meeting_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Receive desktop notification for upcoming meetings.'),
            }),
            'telephony?': type({
              'audio_conference_info?': type('string').describe(''),
              'third_party_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow users to join the meeting using the existing 3rd party audio configuration.',
                ),
            }),
          }),
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type({
                'authentication_option?': type({
                  'action?': type("'update' | 'show' | 'hide'").describe('Authentication action'),
                  'default_option?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  )
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('Authentication default option'),
                  'domains?': type('string').describe('Authentication domains'),
                  'id?': type('string').describe('Authentication id'),
                  'name?': type('string').describe('Authentication name'),
                  'type?': type(
                    "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
                  ).describe(
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  ),
                }).describe('Meeting Authentication Options'),
                'meeting_authentication?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Only authenticated users can join meetings'),
              }),
              type({
                'authentication_option?': type({
                  'action?': type("'update' | 'show' | 'hide'").describe('Authentication action'),
                  'default_option?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  )
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('Authentication default option'),
                  'domians?': type('string').describe('Authentication domians'),
                  'id?': type('string').describe('Authentication id'),
                  'name?': type('string').describe('Authentication name'),
                  'type?': type(
                    "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
                  ).describe('Authentication type'),
                }).describe('Authentication Options'),
                'recording_authentication?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Only authenticated users can view cloud recordings'),
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          type({
            'meeting_security?': type({
              'auto_security?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
                ),
              'embed_password_in_join_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
                ),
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
              'meeting_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
                ),
              'meeting_password_requirement?': type({
                'consecutive_characters_length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('0 | 4 | 5 | 6 | 7 | 8'),
                'have_letter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  ),
                'have_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  ),
                'have_special_character?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  ),
                'have_upper_and_lower_characters?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  ),
                'length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('The minimum length that the meeting/webinar passcode needs to have.'),
                'only_allow_numeric?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                  ),
                'weak_enhance_detection?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, users will be informed if the provided passcode is weak.',
                  ),
              }).describe(
                'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
              'phone_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
                ),
              'pmi_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
                ),
              'require_password_for_scheduled_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require a passcode for meetings which have already been scheduled.\n'),
              'require_password_for_scheduled_webinar?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require a passcode for webinars which have already been scheduled.\n'),
              'waiting_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
                ),
              'waiting_room_settings?': type({
                'participants_to_place_in_waiting_room?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('0 | 1 | 2')
                  .describe(
                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                  ),
                'users_who_can_admit_participants_from_waiting_room?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                  ),
                'whitelisted_domains_for_waiting_room?': type('string').describe(
                  'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                ),
              }).describe('Specify the settings to be applied if waiting room is enabled.'),
              'webinar_password?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
                ),
            }),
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
  .post(
    '/groups/:groupId/settings/virtual_backgrounds',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('query', type({ 'file_ids?': 'string' })),
    sValidator('form', type({ 'file?': type('string').describe("Provide the file's path here.") })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:groupId/settings/virtual_backgrounds',
    sValidator('param', type({ groupId: 'string' })),
    sValidator('query', type({ 'file_ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
