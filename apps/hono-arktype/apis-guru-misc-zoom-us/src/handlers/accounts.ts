import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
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
    '/accounts',
    sValidator(
      'json',
      type({
        'account_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Name of the account. If you do not provide a value for this field, by default, the value will be set as a concatenation of "first_name" and "last_name". ',
          ),
        email: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe("User's email address."),
        first_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("User's first name."),
        last_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("User's last name."),
        'options?': type({
          'billing_auto_renew?': type('boolean').describe(
            'Toggle whether automatic billing renewal is on or off.',
          ),
          'meeting_connector_list?': type('string[]').describe(
            'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
          ),
          'pay_mode?': type("'master' | 'sub'").describe(
            'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
          ),
          'room_connector_list?': type('string[]').describe(
            'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
          ),
          'share_mc?': type('boolean').describe(
            'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
          ),
          'share_rc?': type('boolean').describe(
            'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
          ),
        }).describe('Account options object.'),
        password: type('string').describe(
          "User's password.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
        ),
      }).describe(
        "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
      ),
    ),
    sValidator(
      'form',
      type({
        'account_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Name of the account. If you do not provide a value for this field, by default, the value will be set as a concatenation of "first_name" and "last_name". ',
          ),
        email: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe("User's email address."),
        first_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("User's first name."),
        last_name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("User's last name."),
        'options?': type({
          'billing_auto_renew?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Toggle whether automatic billing renewal is on or off.'),
          'meeting_connector_list?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe(
              'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
            ),
          'pay_mode?': type("'master' | 'sub'").describe(
            'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
          ),
          'room_connector_list?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]')
            .describe(
              'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
            ),
          'share_mc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
            ),
          'share_rc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
            ),
        }).describe('Account options object.'),
        password: type('string').describe(
          "User's password.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
        ),
      }).describe(
        "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/:accountId', sValidator('param', type({ accountId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/accounts/:accountId', sValidator('param', type({ accountId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/accounts/:accountId/billing',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/billing',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'address?': type('string').describe("Billing Contact's address."),
        'apt?': type('string').describe("Billing Contact's apartment/suite."),
        'city?': type('string').describe("Billing Contact's city."),
        'country?': type('string').describe("Billing Contact's country."),
        'email?': type('string').describe("Billing Contact's email address."),
        'first_name?': type('string').describe("Billing Contact's first name."),
        'last_name?': type('string').describe("Billing Contact's last name."),
        'phone_number?': type('string').describe("Billing Contact's phone number."),
        'state?': type('string').describe("Billing Contact's state."),
        'zip?': type('string').describe("Billing Contact's zip/postal code."),
      }).describe('Billing Contact object.'),
    ),
    sValidator(
      'form',
      type({
        'address?': type('string').describe("Billing Contact's address."),
        'apt?': type('string').describe("Billing Contact's apartment/suite."),
        'city?': type('string').describe("Billing Contact's city."),
        'country?': type('string').describe("Billing Contact's country."),
        'email?': type('string').describe("Billing Contact's email address."),
        'first_name?': type('string').describe("Billing Contact's first name."),
        'last_name?': type('string').describe("Billing Contact's last name."),
        'phone_number?': type('string').describe("Billing Contact's phone number."),
        'state?': type('string').describe("Billing Contact's state."),
        'zip?': type('string').describe("Billing Contact's zip/postal code."),
      }).describe('Billing Contact object.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/billing/invoices',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/billing/invoices/:invoiceId',
    sValidator('param', type({ accountId: 'string', invoiceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/lock_settings',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'option?': 'string', 'custom_query_fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/lock_settings',
    sValidator('param', type({ accountId: 'string' })),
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
            'anonymous_question_answer?': type('boolean').describe(''),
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
              'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field in the account settings. If set to `false`, the regions cannot be customized and the default regions will be used.',
            ),
            'dscp_marking?': type('boolean').describe(
              'Allow users to select stereo audio during a meeting.',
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
              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
            ),
            'group_hd?': type('boolean').describe(
              'Enable higher quality video for host and participants. This will require more bandwidth.',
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
            'request_permission_to_unmute?': type('boolean').describe(
              'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the account or not.',
            ),
            'screen_sharing?': type('boolean').describe(
              'Allow host and participants to share their screen or content during meetings.',
            ),
            'sending_default_email_invites?': type('boolean').describe(
              'Allow users to invite participants by email only by default.',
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
            'webinar_question_answer?': type('boolean').describe(''),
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
            'prevent_host_access_recording?': type('boolean').describe(
              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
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
            'enforce_login?': type('boolean').describe(
              'Participants must always sign in before joining the scheduled meeting.',
            ),
            'enforce_login_domains?': 'string',
            'enforce_login_with_domains?': 'boolean',
            'host_video?': type('boolean').describe('Start meetings with host video on.'),
            'join_before_host?': type('boolean').describe(
              'Allow participants to join the meeting before the host arrives',
            ),
            'meeting_authentication?': 'boolean',
            'not_store_meeting_topic?': 'boolean',
            'participant_video?': type('boolean').describe(
              'Start meetings with participant video on.',
            ),
            'personal_meeting?': type('boolean').describe(
              'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for an entire account.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the account. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by the users in the account will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only: If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            ),
            'require_password_for_instant_meetings?': type('boolean').describe(
              'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            ),
            'require_password_for_pmi_meetings?': type('boolean').describe(
              'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            ),
            'require_password_for_scheduling_new_meetings?': type('boolean').describe(
              'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            ),
          }),
          'telephony?': type({
            'telephony_regions?': 'boolean',
            'third_party_audio?': type('boolean').describe(
              'Allow users to join the meeting using the existing 3rd party audio configuration.',
            ),
          }),
          'tsp?': type({
            'call_out?': type('boolean').describe(''),
            'show_international_numbers_link?': type('boolean').describe(''),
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
              'anonymous_question_answer?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(''),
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
                  'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field in the account settings. If set to `false`, the regions cannot be customized and the default regions will be used.',
                ),
              'dscp_marking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to select stereo audio during a meeting.'),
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
                  'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
                ),
              'group_hd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable higher quality video for host and participants. This will require more bandwidth.',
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
              'request_permission_to_unmute?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the account or not.',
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
              'webinar_question_answer?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(''),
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
              'prevent_host_access_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
                ),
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
              'enforce_login?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Participants must always sign in before joining the scheduled meeting.'),
              'enforce_login_domains?': 'string',
              'enforce_login_with_domains?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'host_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start meetings with host video on.'),
              'join_before_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow participants to join the meeting before the host arrives'),
              'meeting_authentication?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'not_store_meeting_topic?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'participant_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start meetings with participant video on.'),
              'personal_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for an entire account.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the account. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by the users in the account will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only: If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                ),
              'require_password_for_instant_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                ),
              'require_password_for_pmi_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                ),
              'require_password_for_scheduling_new_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                ),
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
            'tsp?': type({
              'call_out?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(''),
              'show_international_numbers_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(''),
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
    '/accounts/:accountId/managed_domains',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/options',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'billing_auto_renew?': type('boolean').describe(
          'Toggle whether automatic billing renewal is on or off.',
        ),
        'meeting_connector_list?': type('string[]').describe(
          'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
        ),
        'pay_mode?': type("'master' | 'sub'").describe(
          'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
        ),
        'room_connector_list?': type('string[]').describe(
          'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
        ),
        'share_mc?': type('boolean').describe(
          'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
        ),
        'share_rc?': type('boolean').describe(
          'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
        ),
      }).describe('Account options object.'),
    ),
    sValidator(
      'form',
      type({
        'billing_auto_renew?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Toggle whether automatic billing renewal is on or off.'),
        'meeting_connector_list?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
          ),
        'pay_mode?': type("'master' | 'sub'").describe(
          'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
        ),
        'room_connector_list?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
          ),
        'share_mc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
          ),
        'share_rc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
          ),
      }).describe('Account options object.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/owner',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({ email: type('string.email').describe('Email address of the new owner.') }),
    ),
    sValidator(
      'form',
      type({ email: type('string.email').describe('Email address of the new owner.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/phone/settings',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'byoc?': type({
          'enable?': type('boolean').describe(
            'Set the value of this field to `true` to allow a sub account to add BYOC numbers from the Zoom web admin portal.',
          ),
        }),
      }),
    ),
    sValidator(
      'form',
      type({
        'byoc?': type({
          'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'Set the value of this field to `true` to allow a sub account to add BYOC numbers from the Zoom web admin portal.',
            ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/phone/setup',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        emergency_address: type({
          address_line1: type('string').describe('Specify the street address.'),
          'address_line2?': type('string').describe(
            'Specify any building number, floor number, or unit number.',
          ),
          'city?': type('string').describe(
            'City of the emergency address. Required or optional dependent on different countries.',
          ),
          country: type('string').describe(
            'Specify the two letter [country code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) (Alpha-2 code in ISO-3166).',
          ),
          'state_code?': type('string').describe(
            'State code of the emergency address. Required or optional dependent on the country and state.',
          ),
          'zip?': type('string').describe(
            'Zip code of the emergency address. Required or optional dependent on different countries.',
          ),
        }).describe('Specify emergency address for the account.'),
        extension_number: type('string').describe(
          'Specify extension number that will be associated with the owner of the account.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        emergency_address: type({
          address_line1: type('string').describe('Specify the street address.'),
          'address_line2?': type('string').describe(
            'Specify any building number, floor number, or unit number.',
          ),
          'city?': type('string').describe(
            'City of the emergency address. Required or optional dependent on different countries.',
          ),
          country: type('string').describe(
            'Specify the two letter [country code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) (Alpha-2 code in ISO-3166).',
          ),
          'state_code?': type('string').describe(
            'State code of the emergency address. Required or optional dependent on the country and state.',
          ),
          'zip?': type('string').describe(
            'Zip code of the emergency address. Required or optional dependent on different countries.',
          ),
        }).describe('Specify emergency address for the account.'),
        extension_number: type('string').describe(
          'Specify extension number that will be associated with the owner of the account.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/phone/sip_trunk/trunks',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'sip_trunks?': type(
          type(
            type({
              'carrier_account?': type('string').describe('The account associated to the carrier.'),
              'id?': type('string').describe(
                "Unique identifier of the master account's SIP trunk.",
              ),
              'name?': type('string').describe(
                'The name of the SIP Trunk. If this is not used, the master SIP Trunk name will be the default.\n',
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 3'))
          .describe('SIP trunk configurations.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'sip_trunks?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type({
                  'carrier_account?': type('string').describe(
                    'The account associated to the carrier.',
                  ),
                  'id?': type('string').describe(
                    "Unique identifier of the master account's SIP trunk.",
                  ),
                  'name?': type('string').describe(
                    'The name of the SIP Trunk. If this is not used, the master SIP Trunk name will be the default.\n',
                  ),
                }),
              ).array(),
            ).and(type('unknown[] <= 3')),
          )
          .describe('SIP trunk configurations.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/phone/sip_trunk/trunks/:sipTrunkId',
    sValidator('param', type({ sipTrunkId: 'string', accountId: 'string' })),
    sValidator(
      'json',
      type({
        'carrier_account?': type('string').describe('Account associated with the carrier.'),
        'name?': type('string').describe('Name of the SIP Trunk.'),
      }),
    ),
    sValidator(
      'form',
      type({
        'carrier_account?': type('string').describe('Account associated with the carrier.'),
        'name?': type('string').describe('Name of the SIP Trunk.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/accounts/:accountId/plans', sValidator('param', type({ accountId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/accounts/:accountId/plans',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type(
        type({
          'contact?': type({
            address: type('string').describe("Billing Contact's address."),
            'apt?': type('string').describe("Billing Contact's apartment/suite."),
            city: type('string').describe("Billing Contact's city."),
            country: type('string').describe(
              "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
            ),
            email: type('string').describe("Billing Contact's email address."),
            first_name: type('string').describe("Billing Contact's first name."),
            last_name: type('string').describe("Billing Contact's last name."),
            phone_number: type('string').describe("Billing Contact's phone number."),
            state: type('string').describe("Billing Contact's state."),
            zip: type('string').describe("Billing Contact's zip/postal code."),
          }).describe('Billing Contact object.'),
        }),
      ).and(
        type({
          'plan_audio?': type({
            'callout_countries?': type('string').describe(
              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
            ),
            'ddi_numbers?': type('number.integer').describe('Dedicated dial-In numbers.'),
            'premium_countries?': type('string').describe(
              'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
            ),
            'tollfree_countries?': type('string').describe(
              'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
            ),
            'type?': type('string').describe(
              'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
            ),
          }).describe(
            'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
          ),
          plan_base: type({
            hosts: type('number.integer').describe(
              'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
            ),
            type: type('string').describe(
              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            ),
          }).describe('Account base plan object.'),
          'plan_large_meeting?': type(
            type({
              'hosts?': type('number.integer').describe('Account plan number of hosts.'),
              'type?': type('string').describe(
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              ),
            }).describe('Account plan object.'),
          )
            .array()
            .describe('Additional large meeting Plans.'),
          'plan_phone?': type({
            'plan_base?': type({
              'callout_countries?': type('string').describe(
                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
              ),
              'type?': type('string').describe(
                'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
              ),
            }).describe('Additional phone base plans.'),
            'plan_calling?': type(
              type({
                'hosts?': 'number.integer',
                'type?': type('string').describe(
                  'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                ),
              }),
            )
              .array()
              .describe('Additional phone calling plans.'),
            'plan_number?': type(
              type({
                'hosts?': 'number.integer',
                'type?': type('string').describe(
                  'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                ),
              }),
            )
              .array()
              .describe('Additional phone number plans.'),
          }).describe('Phone Plan Object'),
          'plan_recording?': type('string').describe('Additional cloud recording plan.'),
          'plan_room_connector?': type({
            'hosts?': type('number.integer').describe('Account plan number of hosts.'),
            'type?': type('string').describe(
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            ),
          }).describe('Account plan object.'),
          'plan_webinar?': type(
            type({
              'hosts?': type('number.integer').describe('Account plan number of hosts.'),
              'type?': type('string').describe(
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              ),
            }).describe('Account plan object.'),
          )
            .array()
            .describe('Additional webinar plans.'),
          'plan_zoom_rooms?': type({
            'hosts?': type('number.integer').describe('Account plan number of hosts.'),
            'type?': type('string').describe(
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            ),
          }).describe('Account plan object.'),
        }).describe('Account Plans object.'),
      ),
    ),
    sValidator(
      'form',
      type(
        type({
          'contact?': type({
            address: type('string').describe("Billing Contact's address."),
            'apt?': type('string').describe("Billing Contact's apartment/suite."),
            city: type('string').describe("Billing Contact's city."),
            country: type('string').describe(
              "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
            ),
            email: type('string').describe("Billing Contact's email address."),
            first_name: type('string').describe("Billing Contact's first name."),
            last_name: type('string').describe("Billing Contact's last name."),
            phone_number: type('string').describe("Billing Contact's phone number."),
            state: type('string').describe("Billing Contact's state."),
            zip: type('string').describe("Billing Contact's zip/postal code."),
          }).describe('Billing Contact object.'),
        }),
      ).and(
        type({
          'plan_audio?': type({
            'callout_countries?': type('string').describe(
              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
            ),
            'ddi_numbers?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Dedicated dial-In numbers.'),
            'premium_countries?': type('string').describe(
              'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
            ),
            'tollfree_countries?': type('string').describe(
              'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
            ),
            'type?': type('string').describe(
              'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
            ),
          }).describe(
            'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
          ),
          plan_base: type({
            hosts: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe(
                'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
              ),
            type: type('string').describe(
              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            ),
          }).describe('Account base plan object.'),
          'plan_large_meeting?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'hosts?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe('Account plan number of hosts.'),
                  'type?': type('string').describe(
                    'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  ),
                }).describe('Account plan object.'),
              ).array(),
            )
            .describe('Additional large meeting Plans.'),
          'plan_phone?': type({
            'plan_base?': type({
              'callout_countries?': type('string').describe(
                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
              ),
              'type?': type('string').describe(
                'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
              ),
            }).describe('Additional phone base plans.'),
            'plan_calling?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'hosts?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'type?': type('string').describe(
                      'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                    ),
                  }),
                ).array(),
              )
              .describe('Additional phone calling plans.'),
            'plan_number?': type('unknown')
              .pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'hosts?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'type?': type('string').describe(
                      'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                    ),
                  }),
                ).array(),
              )
              .describe('Additional phone number plans.'),
          }).describe('Phone Plan Object'),
          'plan_recording?': type('string').describe('Additional cloud recording plan.'),
          'plan_room_connector?': type({
            'hosts?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Account plan number of hosts.'),
            'type?': type('string').describe(
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            ),
          }).describe('Account plan object.'),
          'plan_webinar?': type('unknown')
            .pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'hosts?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .describe('Account plan number of hosts.'),
                  'type?': type('string').describe(
                    'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
                  ),
                }).describe('Account plan object.'),
              ).array(),
            )
            .describe('Additional webinar plans.'),
          'plan_zoom_rooms?': type({
            'hosts?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Account plan number of hosts.'),
            'type?': type('string').describe(
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            ),
          }).describe('Account plan object.'),
        }).describe('Account Plans object.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/plans/addons',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        hosts: type('number.integer').describe('Number of hosts for this plan.'),
        type: type('string').describe(
          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        ),
      }).describe('Account plan object.'),
    ),
    sValidator(
      'form',
      type({
        hosts: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('Number of hosts for this plan.'),
        type: type('string').describe(
          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        ),
      }).describe('Account plan object.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/plans/addons',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type(
        type({
          hosts: type('number.integer').describe('Number of hosts for this plan.'),
          type: type('string').describe(
            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          ),
        }).describe('Account plan object.'),
      ).or(
        type({
          plan_details: type({
            'plan_base?': type({
              'callout_countries?': type('string').describe(
                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
              ),
              'type?': type('string').describe(
                'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
              ),
            }).describe('Additional phone base plans.'),
            'plan_calling?': type(
              type({
                'hosts?': 'number.integer',
                'type?': type('string').describe(
                  'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                ),
              }),
            )
              .array()
              .describe('Additional phone calling plans.'),
            'plan_number?': type(
              type({
                'hosts?': 'number.integer',
                'type?': type('string').describe(
                  'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                ),
              }),
            )
              .array()
              .describe('Additional phone number plans.'),
          }).describe('Phone Plan Object'),
          type: type('string').describe('Zoom Phone Plan `plan_phone`'),
        }).describe('Zoom Phone Plan Object'),
      ),
    ),
    sValidator(
      'form',
      type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type({
            hosts: type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Number of hosts for this plan.'),
            type: type('string').describe(
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            ),
          }).describe('Account plan object.'),
          type({
            plan_details: type({
              'plan_base?': type({
                'callout_countries?': type('string').describe(
                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                ),
                'type?': type('string').describe(
                  'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                ),
              }).describe('Additional phone base plans.'),
              'plan_calling?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'hosts?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                      'type?': type('string').describe(
                        'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      ),
                    }),
                  ).array(),
                )
                .describe('Additional phone calling plans.'),
              'plan_number?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'hosts?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                      'type?': type('string').describe(
                        'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                      ),
                    }),
                  ).array(),
                )
                .describe('Additional phone number plans.'),
            }).describe('Phone Plan Object'),
            type: type('string').describe('Zoom Phone Plan `plan_phone`'),
          }).describe('Zoom Phone Plan Object'),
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
    '/accounts/:accountId/plans/addons/status',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'action?': type("'cancel'").describe(
          'The action that needs to be taken for this sub account. Value must be set to "cancel".',
        ),
        'comment?': type('string').describe('Additional comments about the cancellation decision.'),
        'reason?': type('1 | 2 | 3 | 4 | 5 | 6').describe(
          'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
        ),
        'type?': type('string').describe(
          'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans).',
        ),
      }).describe('Account plan object'),
    ),
    sValidator(
      'form',
      type({
        'action?': type("'cancel'").describe(
          'The action that needs to be taken for this sub account. Value must be set to "cancel".',
        ),
        'comment?': type('string').describe('Additional comments about the cancellation decision.'),
        'reason?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5 | 6')
          .describe(
            'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
          ),
        'type?': type('string').describe(
          'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans).',
        ),
      }).describe('Account plan object'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/plans/base',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        hosts: type('number.integer').describe(
          'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
        ),
        type: type('string').describe(
          'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        ),
      }).describe('Account base plan object.'),
    ),
    sValidator(
      'form',
      type({
        hosts: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
          ),
        type: type('string').describe(
          'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        ),
      }).describe('Account base plan object.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/plans/base/status',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        action: type('string').describe(
          'The action that needs to be taken for this sub account. Value must be set to "cancel".',
        ),
        'comment?': type('string').describe('Additional comments about the cancellation decision.'),
        'reason?': type('1 | 2 | 3 | 4 | 5 | 6').describe(
          'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        action: type('string').describe(
          'The action that needs to be taken for this sub account. Value must be set to "cancel".',
        ),
        'comment?': type('string').describe('Additional comments about the cancellation decision.'),
        'reason?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5 | 6')
          .describe(
            'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/plans/usage',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/recordings',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 300'),
        'next_page_token?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/settings',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'option?': "'meeting_authentication' | 'recording_authentication'",
        'custom_query_fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/settings',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'option?':
          "'meeting_authentication' | 'recording_authentication' | 'security' | 'meeting_security'",
      }),
    ),
    sValidator(
      'json',
      type(
        type(
          type({
            'email_notification?': type({
              'alternative_host_reminder?': type('boolean').describe(
                'Notify when an alternative host is set or removed from a meeting.',
              ),
              'cancel_meeting_reminder?': type('boolean').describe(
                'Notify the host and participants when a meeting is cancelled.',
              ),
              'cloud_recording_avaliable_reminder?': type('boolean').describe(
                'Notify host when cloud recording is available.',
              ),
              'jbh_reminder?': type('boolean').describe(
                'Notify the host when participants join the meeting before them.',
              ),
              'low_host_count_reminder?': type('boolean').describe(
                'Notify user when host licenses are running low.',
              ),
              'schedule_for_reminder?': type('boolean').describe(
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              ),
            }).describe('Account Settings: Notification.'),
            'feature?': type({
              'meeting_capacity?': type('number.integer').describe(
                'Set the maximum number of participants a host can have in a single meeting.',
              ),
            }).describe('Account Settings: Feature.'),
            'in_meeting?': type({
              'alert_guest_join?': type('boolean').describe(
                'Identify guest participants in a meeting or webinar.',
              ),
              'allow_live_streaming?': type('boolean').describe('Allow live streaming.'),
              'allow_participants_to_rename?': type('boolean').describe(
                'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
              ),
              'allow_show_zoom_windows?': type('boolean').describe(
                'Show the Zoom desktop application when sharing screens. ',
              ),
              'annotation?': type('boolean').describe(
                'Allow participants to use annotation tools to add information to shared screens.',
              ),
              'anonymous_question_answer?': type('boolean').describe(
                'Allow an anonymous Q&A in a webinar.',
              ),
              'attendee_on_hold?': type('boolean').describe(
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              ),
              'auto_answer?': type('boolean').describe(
                'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
              ),
              'auto_saving_chat?': type('boolean').describe(
                'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
              ),
              'breakout_room?': type('boolean').describe(
                'Allow host to split meeting participants into separate, smaller rooms.',
              ),
              'chat?': type('boolean').describe(
                'Allow meeting participants to send a message that is visible to all participants.',
              ),
              'closed_caption?': type('boolean').describe(
                'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
              ),
              'co_host?': type('boolean').describe('Allow the host to add co-hosts.'),
              'custom_data_center_regions?': type('boolean').describe(
                'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
              ),
              'custom_live_streaming_service?': type('boolean').describe('Custom live streaming.'),
              'custom_service_instructions?': type('string').describe(
                'Custom service instructions.',
              ),
              'data_center_regions?': type(
                "'EU' | 'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA'",
              ).describe(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
              'dscp_audio?': type('number.integer >= 1 & number.integer <= 63').describe(
                'DSCP audio.',
              ),
              'dscp_marking?': type('boolean').describe('DSCP marking.'),
              'dscp_video?': type('number.integer >= 1 & number.integer <= 63').describe(
                'DSCP video.',
              ),
              'e2e_encryption?': type('boolean').describe(
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
              ),
              'entry_exit_chime?': type("'host' | 'all' | 'none'").describe(
                'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
              ),
              'far_end_camera_control?': type('boolean').describe(
                'Allow another user to take control of your camera during a meeting.',
              ),
              'feedback?': type('boolean').describe(
                'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
              ),
              'file_transfer?': type('boolean').describe(
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
              ),
              'group_hd?': type('boolean').describe(
                'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
              ),
              'meeting_reactions?': type('boolean').describe(
                'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
              ),
              'original_audio?': type('boolean').describe(
                'Allow users to select original sound in their client settings.',
              ),
              'p2p_connetion?': type('boolean').describe(
                'Peer to peer connection while only two people are in a meeting.',
              ),
              'p2p_ports?': type('boolean').describe('Peer to peer listening ports range.'),
              'polling?': type('boolean').describe('Add "Polls" to the meeting controls.'),
              'ports_range?': type('string').describe(
                'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
              ),
              'post_meeting_feedback?': type('boolean').describe(
                'Display a thumbs up or down survey at the end of each meeting.',
              ),
              'private_chat?': type('boolean').describe(
                'Allow a meeting participant to send a private message to another participant.',
              ),
              'record_play_own_voice?': type('boolean').describe(
                'Record and play their own voice.',
              ),
              'remote_control?': type('boolean').describe('Allow users to request remote control.'),
              'request_permission_to_unmute?': type('boolean').describe(
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
              ),
              'screen_sharing?': type('boolean').describe('Allow screen sharing.'),
              'sending_default_email_invites?': type('boolean').describe(
                'Only show the default email when sending email invites.',
              ),
              'show_a_join_from_your_browser_link?': type('boolean').describe(
                'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
              ),
              'show_meeting_control_toolbar?': type('boolean').describe(
                'Always show the meeting control toolbar.',
              ),
              'stereo_audio?': type('boolean').describe(
                'Allow users to select stereo audio in their client settings.',
              ),
              'use_html_format_email?': type('boolean').describe(
                'Use HTML formatted email for the Outlook plugin.',
              ),
              'virtual_background?': type('boolean').describe(
                'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
              ),
              'virtual_background_settings?': type({
                'allow_upload_custom?': type('boolean').describe(
                  'Allow users to upload custom backgrounds.',
                ),
                'allow_videos?': type('boolean').describe(
                  'Allow use of videos for virtual backgrounds.',
                ),
                'enable?': type('boolean').describe('Enable virtual background.'),
                'files?': type(
                  type({
                    'id?': type('string').describe('Unique identifier of the file.'),
                    'is_default?': type('boolean').describe(
                      'Indicates whether or not this file is the default virtual background file.',
                    ),
                    'name?': type('string').describe('File name.'),
                    'size?': type('string').describe('File size.'),
                    'type?': type('string').describe('File type.'),
                  }),
                ).array(),
              }).describe('Settings to manage virtual background.'),
              'watermark?': type('boolean').describe(
                'Add a watermark when viewing a shared screen.',
              ),
              'webinar_question_answer?': type('boolean').describe('Allow a Q&A in a webinar.'),
              'whiteboard?': type('boolean').describe(
                'Allow participants to share a whiteboard that includes annotation tools.',
              ),
              'who_can_share_screen?': type("'host' | 'all'").describe(
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
              'who_can_share_screen_when_someone_is_sharing?': type("'host' | 'all'").describe(
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              ),
              'workplace_by_facebook?': type('boolean').describe('Workplace by facebook.'),
            }).describe('Account Settings: In Meeting.'),
            'integration?': type({
              'box?': type('boolean').describe(
                'Enable users who join a meeting from their mobile device to share content from their Box account.',
              ),
              'dropbox?': type('boolean').describe(
                'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
              ),
              'google_calendar?': type('boolean').describe(
                'Enable meetings to be scheduled using Google Calendar.',
              ),
              'google_drive?': type('boolean').describe(
                'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
              ),
              'kubi?': type('boolean').describe(
                'Enable users to control a connected Kubi device from within a Zoom meeting.',
              ),
              'microsoft_one_drive?': type('boolean').describe(
                'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
              ),
            }).describe('Account Settings: Integration.'),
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
                'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
              ),
              'allow_recovery_deleted_cloud_recordings?': type('boolean').describe(
                'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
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
                '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
              ),
              'auto_delete_cmr?': type('boolean').describe(
                'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
              ),
              'auto_delete_cmr_days?': type('number.integer').describe(
                "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
              ),
              'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
              'cloud_recording?': type('boolean').describe(
                'Allow hosts to record and save the meeting in the cloud.',
              ),
              'cloud_recording_download?': type('boolean').describe('Cloud recording downloads.'),
              'cloud_recording_download_host?': type('boolean').describe(
                'Only the host can download cloud recordings.',
              ),
              'host_delete_cloud_recording?': type('boolean').describe(
                'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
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
                'Allow hosts and participants to record the meeting using a local file.',
              ),
              'prevent_host_access_recording?': type('boolean').describe(
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
              ),
              'record_audio_file?': type('boolean').describe('Record an audio only file.'),
              'record_gallery_view?': type('boolean').describe(
                'Record the gallery view with a shared screen.',
              ),
              'record_speaker_view?': type('boolean').describe(
                'Record the active speaker with a shared screen.',
              ),
              'recording_audio_transcript?': type('boolean').describe(
                'Automatically transcribe the audio of the meeting or webinar to the cloud.',
              ),
              'recording_disclaimer?': type('boolean').describe(
                'Show a disclaimer to participants before a recording starts\n',
              ),
              'recording_password_requirement?': type({
                'have_letter?': type('boolean').describe(
                  'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                ),
                'have_number?': type('boolean').describe(
                  'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                ),
                'have_special_character?': type('boolean').describe(
                  'Indicates whether or not password must contain at least one special character(!, @, #..).',
                ),
                'length?': type('number.integer <= 10').describe(
                  'Minimum required length for the password.',
                ),
                'only_allow_numeric?': type('boolean').describe(
                  'Indicates whether or not password must contain only numeric characters.',
                ),
              }).describe(
                'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
              ),
              'required_password_for_existing_cloud_recordings?': type('boolean').describe(
                'Require a passcode to access existing cloud recordings.',
              ),
              'save_chat_text?': type('boolean').describe('Save the chat text from the meeting.'),
              'show_timestamp?': type('boolean').describe('Add a timestamp to the recording.'),
            }).describe('Account Settings: Recording.'),
            'schedule_meeting?': type({
              'audio_type?': type("'both' | 'telephony' | 'voip' | 'thirdParty'").describe(
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
              ),
              'enforce_login?': type('boolean').describe(
                'Only Zoom users who are signed in can join meetings.',
              ),
              'enforce_login_domains?': type('string').describe(
                'Only signed in users with a specified domain can join the meeting. ',
              ),
              'enforce_login_with_domains?': type('boolean').describe(
                'Only signed in users with a specific domain can join meetings.',
              ),
              'force_pmi_jbh_password?': type('boolean').describe(
                'Require a password for Personal Meetings if attendees can join before host.',
              ),
              'host_video?': type('boolean').describe('Start meetings with the host video on.'),
              'join_before_host?': type('boolean').describe(
                'Allow participants to join the meeting before the host arrives.',
              ),
              'meeting_password_requirement?': type({
                'consecutive_characters_length?': '0 | 4 | 5 | 6 | 7 | 8',
                'have_letter?': type('boolean').describe(
                  'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                ),
                'have_number?': type('boolean').describe(
                  'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                ),
                'have_special_character?': type('boolean').describe(
                  'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                ),
                'have_upper_and_lower_characters?': type('boolean').describe(
                  'If set to `true`, the password must include both uppercase and lowercase characters.',
                ),
                'length?': type('number.integer').describe(
                  'The minimum length that the meeting/webinar password needs to have.',
                ),
                'only_allow_numeric?': type('boolean').describe(
                  'If set to `true`, the password must only contain numbers and no other characters.',
                ),
                'weak_enhance_detection?': type('boolean').describe(
                  'If set to `true`, users will be informed if the provided password is weak.',
                ),
              }).describe(
                'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
              'not_store_meeting_topic?': type('boolean').describe(
                'Always display "Zoom Meeting" as the meeting topic.',
              ),
              'participant_video?': type('boolean').describe(
                'Start meetings with the participant video on. Participants can change this setting during the meeting.',
              ),
              'personal_meeting?': type('boolean').describe(
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
              ),
              'require_password_for_instant_meetings?': type('boolean').describe(
                'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
              'require_password_for_pmi_meetings?': type("'jbh_only' | 'all' | 'none'").describe(
                'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              ),
              'require_password_for_scheduled_meetings?': type('boolean').describe(
                'Require a password for meetings which have already been scheduled\n',
              ),
              'require_password_for_scheduling_new_meetings?': type('boolean').describe(
                'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
              ),
              'use_pmi_for_instant_meetings?': type('boolean').describe(
                'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
              ),
              'use_pmi_for_scheduled_meetings?': type('boolean').describe(
                'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
              ),
            }).describe('Account Settings: Schedule Meeting.'),
            'security?': type({
              'admin_change_name_pic?': type('boolean').describe(
                "Only account administrators can change a user's username and picture.",
              ),
              'hide_billing_info?': type('boolean').describe('Hide billing information.'),
              'import_photos_from_devices?': type('boolean').describe(
                'Allow users to import photos from a photo library on a  device.',
              ),
              'password_requirement?': type({
                'consecutive_characters_length?': type('number.integer').describe(
                  '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                ),
                'have_special_character?': type('boolean').describe(
                  'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                ),
                'minimum_password_length?': type(
                  'number.integer >= 8 & number.integer <= 14',
                ).describe(
                  'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                ),
                'weak_enhance_detection?': type('boolean').describe(
                  'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                ),
              }).describe(
                "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
              ),
              'sign_again_period_for_inactivity_on_client?': type('number.integer').describe(
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
              ),
              'sign_again_period_for_inactivity_on_web?': type('number.integer').describe(
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
              ),
              'sign_in_with_two_factor_auth?': type("'all' | 'group' | 'role' | 'none'").describe(
                'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
              ),
              'sign_in_with_two_factor_auth_groups?': type('string[]').describe(
                'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
              ),
              'sign_in_with_two_factor_auth_roles?': type('string[]').describe(
                'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
              ),
            }).describe(
              '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
            ),
            'telephony?': type({
              'audio_conference_info?': type('string').describe(
                'Third party audio conference info.',
              ),
              'telephony_regions?': type({
                'selection_values?': type('string[]').describe(
                  'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                ),
              }).describe(
                'Indicates where most of the participants call into or call from duriing a meeting.',
              ),
              'third_party_audio?': type('boolean').describe(
                'Users can join the meeting using the existing third party audio configuration.',
              ),
            }).describe('Account Settings Update: Telephony.'),
            'tsp?': type({
              'call_out?': type('boolean').describe('Call Out'),
              'call_out_countries?': type('unknown[]').describe('Call Out Countries/Regions'),
              'display_toll_free_numbers?': type('boolean').describe('Display toll-free numbers'),
              'show_international_numbers_link?': type('boolean').describe(
                'Show international numbers link on the invitation email',
              ),
            }).describe('Account Settings: TSP.'),
            'zoom_rooms?': type({
              'auto_start_stop_scheduled_meetings?': type('boolean').describe(
                'Automatic start and stop for scheduled meetings.',
              ),
              'cmr_for_instant_meeting?': type('boolean').describe(
                'Cloud recording for instant meetings.',
              ),
              'force_private_meeting?': type('boolean').describe('Shift all meetings to private.'),
              'hide_host_information?': type('boolean').describe(
                'Hide host and meeting ID from private meetings.',
              ),
              'list_meetings_with_calendar?': type('boolean').describe(
                'Display meeting list with calendar integration.',
              ),
              'start_airplay_manually?': type('boolean').describe(
                'Start AirPlay service manually.',
              ),
              'ultrasonic?': type('boolean').describe(
                'Automatic direct sharing using an ultrasonic proximity signal.',
              ),
              'upcoming_meeting_alert?': type('boolean').describe('Upcoming meeting alert.'),
              'weekly_system_restart?': type('boolean').describe('Weekly system restart.'),
              'zr_post_meeting_feedback?': type('boolean').describe(
                'Zoom Room post meeting feedback.',
              ),
            }).describe('Account Settings: Zoom Rooms.'),
          }),
        ).or(
          type(
            type({
              'authentication_option?': type({
                'action?': type("'update' | 'delete' | 'add'").describe(
                  'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                ),
                'default_option?': type('boolean').describe(
                  'Specify whether you would like to set this authentication option as the default option or not.',
                ),
                'domains?': type('string').describe(
                  'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                ),
                'id?': type('string').describe(
                  ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                ),
                'name?': type('string').describe('Unique name for the authentication option.'),
                'type?': type(
                  "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
                ).describe(
                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                ),
              }).describe('Meeting Authentication Options'),
              'meeting_authentication?': type('boolean').describe(
                'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
              ),
            }).describe(
              'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
            ),
          ).or(
            type({
              'authentication_option?': type({
                'action?': type("'update' | 'delete' | 'add'").describe(
                  'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                ),
                'default_option?': type('boolean').describe(
                  'Specify whether you would like to set this authentication option as the default option or not.',
                ),
                'domains?': type('string').describe(
                  'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                ),
                'id?': type('string').describe(
                  ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                ),
                'name?': type('string').describe('Unique name for the authentication option.'),
                'type?': type(
                  "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
                ).describe(
                  'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                ),
              }).describe('Specify the authentication options for this account.'),
              'recording_authentication?': type('boolean').describe(
                'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
              ),
            }).describe(
              'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
            ),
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
                .describe('Notify when an alternative host is set or removed from a meeting.'),
              'cancel_meeting_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify the host and participants when a meeting is cancelled.'),
              'cloud_recording_avaliable_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify host when cloud recording is available.'),
              'jbh_reminder?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify the host when participants join the meeting before them.'),
              'low_host_count_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Notify user when host licenses are running low.'),
              'schedule_for_reminder?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
                ),
            }).describe('Account Settings: Notification.'),
            'feature?': type({
              'meeting_capacity?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Set the maximum number of participants a host can have in a single meeting.',
                ),
            }).describe('Account Settings: Feature.'),
            'in_meeting?': type({
              'alert_guest_join?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Identify guest participants in a meeting or webinar.'),
              'allow_live_streaming?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow live streaming.'),
              'allow_participants_to_rename?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
                ),
              'allow_show_zoom_windows?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show the Zoom desktop application when sharing screens. '),
              'annotation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow participants to use annotation tools to add information to shared screens.',
                ),
              'anonymous_question_answer?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow an anonymous Q&A in a webinar.'),
              'attendee_on_hold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
                ),
              'auto_answer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
                ),
              'auto_saving_chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
                ),
              'breakout_room?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow host to split meeting participants into separate, smaller rooms.'),
              'chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow meeting participants to send a message that is visible to all participants.',
                ),
              'closed_caption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
                ),
              'co_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow the host to add co-hosts.'),
              'custom_data_center_regions?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
                ),
              'custom_live_streaming_service?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Custom live streaming.'),
              'custom_service_instructions?': type('string').describe(
                'Custom service instructions.',
              ),
              'data_center_regions?': type(
                "'EU' | 'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA'",
              ).describe(
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              ),
              'dscp_audio?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 63')
                .describe('DSCP audio.'),
              'dscp_marking?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('DSCP marking.'),
              'dscp_video?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1 & number.integer <= 63')
                .describe('DSCP video.'),
              'e2e_encryption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
                ),
              'entry_exit_chime?': type("'host' | 'all' | 'none'").describe(
                'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
              ),
              'far_end_camera_control?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow another user to take control of your camera during a meeting.'),
              'feedback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
                ),
              'file_transfer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
                ),
              'group_hd?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
                ),
              'meeting_reactions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
                ),
              'original_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to select original sound in their client settings.'),
              'p2p_connetion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Peer to peer connection while only two people are in a meeting.'),
              'p2p_ports?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Peer to peer listening ports range.'),
              'polling?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Add "Polls" to the meeting controls.'),
              'ports_range?': type('string').describe(
                'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
              ),
              'post_meeting_feedback?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display a thumbs up or down survey at the end of each meeting.'),
              'private_chat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow a meeting participant to send a private message to another participant.',
                ),
              'record_play_own_voice?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record and play their own voice.'),
              'remote_control?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to request remote control.'),
              'request_permission_to_unmute?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
                ),
              'screen_sharing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow screen sharing.'),
              'sending_default_email_invites?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Only show the default email when sending email invites.'),
              'show_a_join_from_your_browser_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
                ),
              'show_meeting_control_toolbar?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Always show the meeting control toolbar.'),
              'stereo_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to select stereo audio in their client settings.'),
              'use_html_format_email?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Use HTML formatted email for the Outlook plugin.'),
              'virtual_background?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
                ),
              'virtual_background_settings?': type({
                'allow_upload_custom?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Allow users to upload custom backgrounds.'),
                'allow_videos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Allow use of videos for virtual backgrounds.'),
                'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Enable virtual background.'),
                'files?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type({
                      'id?': type('string').describe('Unique identifier of the file.'),
                      'is_default?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      )
                        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                        .describe(
                          'Indicates whether or not this file is the default virtual background file.',
                        ),
                      'name?': type('string').describe('File name.'),
                      'size?': type('string').describe('File size.'),
                      'type?': type('string').describe('File type.'),
                    }),
                  ).array(),
                ),
              }).describe('Settings to manage virtual background.'),
              'watermark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Add a watermark when viewing a shared screen.'),
              'webinar_question_answer?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow a Q&A in a webinar.'),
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
              'workplace_by_facebook?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Workplace by facebook.'),
            }).describe('Account Settings: In Meeting.'),
            'integration?': type({
              'box?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable users who join a meeting from their mobile device to share content from their Box account.',
                ),
              'dropbox?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
                ),
              'google_calendar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Enable meetings to be scheduled using Google Calendar.'),
              'google_drive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
                ),
              'kubi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable users to control a connected Kubi device from within a Zoom meeting.',
                ),
              'microsoft_one_drive?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
                ),
            }).describe('Account Settings: Integration.'),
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
                .describe(
                  'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
                ),
              'allow_recovery_deleted_cloud_recordings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
                ),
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
                '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
              ),
              'auto_delete_cmr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
                ),
              'auto_delete_cmr_days?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
                ),
              'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              ),
              'cloud_recording?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow hosts to record and save the meeting in the cloud.'),
              'cloud_recording_download?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Cloud recording downloads.'),
              'cloud_recording_download_host?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Only the host can download cloud recordings.'),
              'host_delete_cloud_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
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
                .describe('Allow hosts and participants to record the meeting using a local file.'),
              'prevent_host_access_recording?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                ),
              'record_audio_file?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record an audio only file.'),
              'record_gallery_view?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record the gallery view with a shared screen.'),
              'record_speaker_view?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Record the active speaker with a shared screen.'),
              'recording_audio_transcript?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Automatically transcribe the audio of the meeting or webinar to the cloud.',
                ),
              'recording_disclaimer?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show a disclaimer to participants before a recording starts\n'),
              'recording_password_requirement?': type({
                'have_letter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                  ),
                'have_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                  ),
                'have_special_character?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not password must contain at least one special character(!, @, #..).',
                  ),
                'length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer <= 10')
                  .describe('Minimum required length for the password.'),
                'only_allow_numeric?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Indicates whether or not password must contain only numeric characters.',
                  ),
              }).describe(
                'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
              ),
              'required_password_for_existing_cloud_recordings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Require a passcode to access existing cloud recordings.'),
              'save_chat_text?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Save the chat text from the meeting.'),
              'show_timestamp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Add a timestamp to the recording.'),
            }).describe('Account Settings: Recording.'),
            'schedule_meeting?': type({
              'audio_type?': type("'both' | 'telephony' | 'voip' | 'thirdParty'").describe(
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
              ),
              'enforce_login?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Only Zoom users who are signed in can join meetings.'),
              'enforce_login_domains?': type('string').describe(
                'Only signed in users with a specified domain can join the meeting. ',
              ),
              'enforce_login_with_domains?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Only signed in users with a specific domain can join meetings.'),
              'force_pmi_jbh_password?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require a password for Personal Meetings if attendees can join before host.',
                ),
              'host_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start meetings with the host video on.'),
              'join_before_host?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow participants to join the meeting before the host arrives.'),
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
                    'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                  ),
                'have_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                  ),
                'have_special_character?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                  ),
                'have_upper_and_lower_characters?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the password must include both uppercase and lowercase characters.',
                  ),
                'length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe('The minimum length that the meeting/webinar password needs to have.'),
                'only_allow_numeric?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, the password must only contain numbers and no other characters.',
                  ),
                'weak_enhance_detection?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, users will be informed if the provided password is weak.',
                  ),
              }).describe(
                'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              ),
              'not_store_meeting_topic?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Always display "Zoom Meeting" as the meeting topic.'),
              'participant_video?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Start meetings with the participant video on. Participants can change this setting during the meeting.',
                ),
              'personal_meeting?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
                ),
              'require_password_for_instant_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
                ),
              'require_password_for_pmi_meetings?': type("'jbh_only' | 'all' | 'none'").describe(
                'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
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
                  'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
                ),
              'use_pmi_for_instant_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Use Personal Meeting ID (PMI) when starting an instant meeting\n'),
              'use_pmi_for_scheduled_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Use Personal Meeting ID (PMI) when scheduling a meeting\n'),
            }).describe('Account Settings: Schedule Meeting.'),
            'security?': type({
              'admin_change_name_pic?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe("Only account administrators can change a user's username and picture."),
              'hide_billing_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Hide billing information.'),
              'import_photos_from_devices?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Allow users to import photos from a photo library on a  device.'),
              'password_requirement?': type({
                'consecutive_characters_length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .describe(
                    '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                  ),
                'have_special_character?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                  ),
                'minimum_password_length?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 8 & number.integer <= 14')
                  .describe(
                    'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                  ),
                'weak_enhance_detection?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                  ),
              }).describe(
                "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
              ),
              'sign_again_period_for_inactivity_on_client?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
                ),
              'sign_again_period_for_inactivity_on_web?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe(
                  'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
                ),
              'sign_in_with_two_factor_auth?': type("'all' | 'group' | 'role' | 'none'").describe(
                'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
              ),
              'sign_in_with_two_factor_auth_groups?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
                ),
              'sign_in_with_two_factor_auth_roles?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]')
                .describe(
                  'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
                ),
            }).describe(
              '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
            ),
            'telephony?': type({
              'audio_conference_info?': type('string').describe(
                'Third party audio conference info.',
              ),
              'telephony_regions?': type({
                'selection_values?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]')
                  .describe(
                    'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                  ),
              }).describe(
                'Indicates where most of the participants call into or call from duriing a meeting.',
              ),
              'third_party_audio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'Users can join the meeting using the existing third party audio configuration.',
                ),
            }).describe('Account Settings Update: Telephony.'),
            'tsp?': type({
              'call_out?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Call Out'),
              'call_out_countries?': type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('unknown[]')
                .describe('Call Out Countries/Regions'),
              'display_toll_free_numbers?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display toll-free numbers'),
              'show_international_numbers_link?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Show international numbers link on the invitation email'),
            }).describe('Account Settings: TSP.'),
            'zoom_rooms?': type({
              'auto_start_stop_scheduled_meetings?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Automatic start and stop for scheduled meetings.'),
              'cmr_for_instant_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Cloud recording for instant meetings.'),
              'force_private_meeting?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Shift all meetings to private.'),
              'hide_host_information?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Hide host and meeting ID from private meetings.'),
              'list_meetings_with_calendar?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Display meeting list with calendar integration.'),
              'start_airplay_manually?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Start AirPlay service manually.'),
              'ultrasonic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Automatic direct sharing using an ultrasonic proximity signal.'),
              'upcoming_meeting_alert?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Upcoming meeting alert.'),
              'weekly_system_restart?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Weekly system restart.'),
              'zr_post_meeting_feedback?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Zoom Room post meeting feedback.'),
            }).describe('Account Settings: Zoom Rooms.'),
          }),
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type({
                'authentication_option?': type({
                  'action?': type("'update' | 'delete' | 'add'").describe(
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                  ),
                  'default_option?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  )
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe(
                      'Specify whether you would like to set this authentication option as the default option or not.',
                    ),
                  'domains?': type('string').describe(
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                  ),
                  'id?': type('string').describe(
                    ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                  ),
                  'name?': type('string').describe('Unique name for the authentication option.'),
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
                  .describe(
                    'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
                  ),
              }).describe(
                'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
              ),
              type({
                'authentication_option?': type({
                  'action?': type("'update' | 'delete' | 'add'").describe(
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                  ),
                  'default_option?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  )
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe(
                      'Specify whether you would like to set this authentication option as the default option or not.',
                    ),
                  'domains?': type('string').describe(
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                  ),
                  'id?': type('string').describe(
                    ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                  ),
                  'name?': type('string').describe('Unique name for the authentication option.'),
                  'type?': type(
                    "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
                  ).describe(
                    'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                  ),
                }).describe('Specify the authentication options for this account.'),
                'recording_authentication?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
                  ),
              }).describe(
                'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
              ),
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
    '/accounts/:accountId/settings/virtual_backgrounds',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('form', type({ 'file?': type('string').describe("Provide the file's path here.") })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/settings/virtual_backgrounds',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'file_ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/sip_trunk/callout_countries',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/sip_trunk/callout_countries',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        callout_countries: type(
          type(
            type({
              id: type('string').describe('Two letter country code of the  call-out country.'),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 30'))
          .describe('List of callout countries.'),
      }),
    ),
    sValidator(
      'form',
      type({
        callout_countries: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type({
                  id: type('string').describe('Two letter country code of the  call-out country.'),
                }),
              ).array(),
            ).and(type('1 <= unknown[] <= 30')),
          )
          .describe('List of callout countries.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/sip_trunk/callout_countries/:countryId',
    sValidator('param', type({ accountId: 'string', countryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/sip_trunk/internal_numbers',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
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
    '/accounts/:accountId/sip_trunk/internal_numbers',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'internal_numbers?': type(
          type(
            type({
              'allow_for_external_meetings?': type('boolean').describe(
                'Control whether the number can be used to attend 3rd party meetings.',
              ),
              'allow_join?': type('boolean').describe(
                'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
              ),
              country: type('string').describe('Two letter country code of the country.'),
              display_number: type('string').describe(
                'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
              ),
              labels: type('string').describe('A short description for the phone number.'),
              languages: type("'en-GB' | 'en-US' | 'de-DE'").describe(
                'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
              ),
              number: type('string').describe('Phone number in E164 format.'),
              type: type('0 | 1').describe(
                'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
              ),
              'visible?': type('boolean').describe(
                'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
              ),
            }),
          ).array(),
        ).and(type('1 <= unknown[] <= 30')),
      }),
    ),
    sValidator(
      'form',
      type({
        'internal_numbers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'allow_for_external_meetings?': type(
                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                )
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('Control whether the number can be used to attend 3rd party meetings.'),
                'allow_join?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
                  ),
                country: type('string').describe('Two letter country code of the country.'),
                display_number: type('string').describe(
                  'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
                ),
                labels: type('string').describe('A short description for the phone number.'),
                languages: type("'en-GB' | 'en-US' | 'de-DE'").describe(
                  'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
                ),
                number: type('string').describe('Phone number in E164 format.'),
                type: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('0 | 1')
                  .describe(
                    'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
                  ),
                'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe(
                    'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
                  ),
              }),
            ).array(),
          ).and(type('1 <= unknown[] <= 30')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/sip_trunk/internal_numbers/:numberId',
    sValidator('param', type({ accountId: 'string', numberId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/sip_trunk/numbers',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'phone_numbers?': type('string[]').describe(
          'Phone number(s) to be assigned to the sub account.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'phone_numbers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('Phone number(s) to be assigned to the sub account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/sip_trunk/numbers',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:accountId/sip_trunk/settings',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'enable?': type('boolean').describe(
          'Enable or delete the configuration.<br> The values can be one of the following:<br> `true`: Enable configuration.<br> `false`: Delete configuration',
        ),
        'show_callout_internal_number?': type('boolean').describe(
          "If the value of this option is set to `true`, the call-out numbers provided by the Zoom carrier partners will be displayed in the account's list of available call-out numbers in the Zoom Web Portal and Zoom Client.",
        ),
        'show_zoom_provided_callout_countries?': type('number.integer').describe(
          "If the value of this option is set to `0`, the call-out countries list provided by Zoom will be [displayed](https://support.zoom.us/hc/en-us/articles/200942859-Using-telephone-call-out) in the account's list of available call-out countries. \n\nIf the value of this option is set to `1`, the Zoom provided call-out countries will be hidden from the user's account.<br> \n\nIf the value of this option is set to `2`, all Zoom provided countries will be deleted and only internal countries (provided by carrier partners) will be used.",
        ),
        'show_zoom_provided_numbers?': type('0 | 1 | 2').describe(
          "If the value of this option is set to `0`, the numbers provided by Zoom will be displayed in the account's list of available call-out and call-in numbers in the Zoom Web Portal and Zoom Client. \n\nIf the value of this option is set to `1`, the Zoom provided numbers will be shown in the Zoom Web Portal but will not be used unless specified by the user.<br> \n\nIf the value of this option is set to `2`, all Zoom provided numbers will be deleted and only internal numbers (provided by carrier partners) will be used.",
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Enable or delete the configuration.<br> The values can be one of the following:<br> `true`: Enable configuration.<br> `false`: Delete configuration',
          ),
        'show_callout_internal_number?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "If the value of this option is set to `true`, the call-out numbers provided by the Zoom carrier partners will be displayed in the account's list of available call-out numbers in the Zoom Web Portal and Zoom Client.",
          ),
        'show_zoom_provided_callout_countries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            "If the value of this option is set to `0`, the call-out countries list provided by Zoom will be [displayed](https://support.zoom.us/hc/en-us/articles/200942859-Using-telephone-call-out) in the account's list of available call-out countries. \n\nIf the value of this option is set to `1`, the Zoom provided call-out countries will be hidden from the user's account.<br> \n\nIf the value of this option is set to `2`, all Zoom provided countries will be deleted and only internal countries (provided by carrier partners) will be used.",
          ),
        'show_zoom_provided_numbers?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1 | 2')
          .describe(
            "If the value of this option is set to `0`, the numbers provided by Zoom will be displayed in the account's list of available call-out and call-in numbers in the Zoom Web Portal and Zoom Client. \n\nIf the value of this option is set to `1`, the Zoom provided numbers will be shown in the Zoom Web Portal but will not be used unless specified by the user.<br> \n\nIf the value of this option is set to `2`, all Zoom provided numbers will be deleted and only internal numbers (provided by carrier partners) will be used.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/sip_trunk/trunks',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:accountId/sip_trunk/trunks',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'sip_trunks?': type(
          type(
            type({
              'dnis?': type('string')
                .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
                .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
                .describe(
                  'DNIS of the sub account. The prefix of the DNIS (i.e. the first five digits of the DNIS value) must match the DNIS prefix of the master account. To retrieve the DNIS prefix of a master account\'s SIP Trunk, use the List SIP Trunks API and refer to the first five digits in the `dnis` value. \n\nFor example, if the DNIS of the master account is 1888812345, the DNIS of the sub account must comprise of "18888" + "random_number". The maximum allowed length of the DNIS is 8.',
                ),
              'id?': type('string').describe(
                'Unique identifier of the SIP trunk that will be assigned to the sub account. The value of this field can be retrieved by listing the SIP Trunks of a master account using List SIP Trunks API.',
              ),
              'outbound_caller_id?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                )
                .describe('Assign an outbound caller Id to the trunk.'),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 30'))
          .describe('Array of one or more SIP Trunk objects. '),
      }),
    ),
    sValidator(
      'form',
      type({
        'sip_trunks?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type({
                  'dnis?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'),
                    )
                    .narrow(
                      (data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'),
                    )
                    .describe(
                      'DNIS of the sub account. The prefix of the DNIS (i.e. the first five digits of the DNIS value) must match the DNIS prefix of the master account. To retrieve the DNIS prefix of a master account\'s SIP Trunk, use the List SIP Trunks API and refer to the first five digits in the `dnis` value. \n\nFor example, if the DNIS of the master account is 1888812345, the DNIS of the sub account must comprise of "18888" + "random_number". The maximum allowed length of the DNIS is 8.',
                    ),
                  'id?': type('string').describe(
                    'Unique identifier of the SIP trunk that will be assigned to the sub account. The value of this field can be retrieved by listing the SIP Trunks of a master account using List SIP Trunks API.',
                  ),
                  'outbound_caller_id?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                    )
                    .describe('Assign an outbound caller Id to the trunk.'),
                }),
              ).array(),
            ).and(type('1 <= unknown[] <= 30')),
          )
          .describe('Array of one or more SIP Trunk objects. '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:accountId/sip_trunk/trunks/:trunkId',
    sValidator('param', type({ accountId: 'string', trunkId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId/trusted_domains',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:accountId/users/:userId/account',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator(
      'json',
      type({
        account_id: type('string').describe(
          'The Account ID of the account to which you would like move the user to.',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        account_id: type('string').describe(
          'The Account ID of the account to which you would like move the user to.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
