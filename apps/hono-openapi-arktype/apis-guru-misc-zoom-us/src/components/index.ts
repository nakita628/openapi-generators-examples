import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountSchema = type({
  email: type('string').describe("User's email address."),
  first_name: type('string').describe("User's first name."),
  last_name: type('string').describe("User's last name."),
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
  password: type('string').describe("User's password."),
  'vanity_url?': type('string').describe('Account Vanity URL'),
})
  .describe(
    "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
  )
  .configure({ ref: 'Account' })

export type Account = typeof AccountSchema.infer

export const AccountListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'accounts?': type(
        type({
          'account_name?': type('string').describe('Account name.'),
          'account_number?': type('string').describe('Account Number of the account.'),
          'account_type?': type('string').describe('Account type.'),
          'created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Account creation date and time.'),
          'id?': type('string').describe('Account ID.'),
          'owner_email?': type('string').describe('Account owner email.'),
          'seats?': type('number.integer').describe('Account seats.'),
          'subscription_end_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Account subscription end date and time.'),
          'subscription_start_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Account subscription start date and time.'),
        }),
      )
        .array()
        .describe('List of Account objects.'),
    }).describe('Account object in the account list.'),
  )
  .describe('List of Accounts.')
  .configure({ ref: 'AccountList' })

export type AccountList = typeof AccountListSchema.infer

export const AccountListItemSchema = type({
  'accounts?': type(
    type({
      'account_name?': type('string').describe('Account name.'),
      'account_number?': type('string').describe('Account Number of the account.'),
      'account_type?': type('string').describe('Account type.'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Account creation date and time.'),
      'id?': type('string').describe('Account ID.'),
      'owner_email?': type('string').describe('Account owner email.'),
      'seats?': type('number.integer').describe('Account seats.'),
      'subscription_end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Account subscription end date and time.'),
      'subscription_start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Account subscription start date and time.'),
    }),
  )
    .array()
    .describe('List of Account objects.'),
})
  .describe('Account object in the account list.')
  .configure({ ref: 'AccountListItem' })

export type AccountListItem = typeof AccountListItemSchema.infer

export const AccountOptionsSchema = type({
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
})
  .describe('Account options object.')
  .configure({ ref: 'AccountOptions' })

export type AccountOptions = typeof AccountOptionsSchema.infer

export const AccountPlanSchema = type({
  'hosts?': type('number.integer').describe('Account plan number of hosts.'),
  'type?': type('string').describe(
    'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
  ),
})
  .describe('Account plan object.')
  .configure({ ref: 'AccountPlan' })

export type AccountPlan = typeof AccountPlanSchema.infer

export const AccountPlanBaseRequiredSchema = type({
  hosts: type('number.integer').describe(
    'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
  ),
  type: type('string').describe(
    'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
  ),
})
  .describe('Account base plan object.')
  .configure({ ref: 'AccountPlanBaseRequired' })

export type AccountPlanBaseRequired = typeof AccountPlanBaseRequiredSchema.infer

export const AccountPlanRequiredSchema = type({
  hosts: type('number.integer').describe('Number of hosts for this plan.'),
  type: type('string').describe(
    'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
  ),
})
  .describe('Account plan object.')
  .configure({ ref: 'AccountPlanRequired' })

export type AccountPlanRequired = typeof AccountPlanRequiredSchema.infer

export const AccountPlansSchema = type({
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
})
  .describe('Account Plans object.')
  .configure({ ref: 'AccountPlans' })

export type AccountPlans = typeof AccountPlansSchema.infer

export const AccountSettingsSchema = type({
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
    'anonymous_question_answer?': type('boolean').describe('Allow an anonymous Q&A in a webinar.'),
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
    'custom_service_instructions?': type('string').describe('Custom service instructions.'),
    'data_center_regions?': type("'EU' | 'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA'").describe(
      'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
    ),
    'dscp_audio?': type('number.integer >= 1 & number.integer <= 63').describe('DSCP audio.'),
    'dscp_marking?': type('boolean').describe('DSCP marking.'),
    'dscp_video?': type('number.integer >= 1 & number.integer <= 63').describe('DSCP video.'),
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
    'record_play_own_voice?': type('boolean').describe('Record and play their own voice.'),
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
      'allow_upload_custom?': type('boolean').describe('Allow users to upload custom backgrounds.'),
      'allow_videos?': type('boolean').describe('Allow use of videos for virtual backgrounds.'),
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
    'watermark?': type('boolean').describe('Add a watermark when viewing a shared screen.'),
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
    }).describe('Setting to allow cloud recording access only from specific IP address ranges.\n'),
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
      'length?': type('number.integer <= 10').describe('Minimum required length for the password.'),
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
      'minimum_password_length?': type('number.integer >= 8 & number.integer <= 14').describe(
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
    'audio_conference_info?': type('string').describe('Third party audio conference info.'),
    'telephony_regions?': type({
      'allowed_values?': type('string[]').describe(
        'Telephony region options provided by Zoom to select from.',
      ),
      'selection_values?': type('string[]').describe(
        'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
      ),
    }).describe(
      'Indicates where most of the participants call into or call from duriing a meeting.',
    ),
    'third_party_audio?': type('boolean').describe(
      'Users can join the meeting using the existing third party audio configuration.',
    ),
  }).describe('Account Settings: Telephony.'),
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
    'cmr_for_instant_meeting?': type('boolean').describe('Cloud recording for instant meetings.'),
    'force_private_meeting?': type('boolean').describe('Shift all meetings to private.'),
    'hide_host_information?': type('boolean').describe(
      'Hide host and meeting ID from private meetings.',
    ),
    'list_meetings_with_calendar?': type('boolean').describe(
      'Display meeting list with calendar integration.',
    ),
    'start_airplay_manually?': type('boolean').describe('Start AirPlay service manually.'),
    'ultrasonic?': type('boolean').describe(
      'Automatic direct sharing using an ultrasonic proximity signal.',
    ),
    'upcoming_meeting_alert?': type('boolean').describe('Upcoming meeting alert.'),
    'weekly_system_restart?': type('boolean').describe('Weekly system restart.'),
    'zr_post_meeting_feedback?': type('boolean').describe('Zoom Room post meeting feedback.'),
  }).describe('Account Settings: Zoom Rooms.'),
}).configure({ ref: 'AccountSettings' })

export type AccountSettings = typeof AccountSettingsSchema.infer

export const AccountSettingsAuthenticationSchema = type(
  type({
    'authentication_options?': type(
      type({
        'default_option?': type('boolean').describe('Authentication default option'),
        'domains?': type('string').describe('Authentication domians'),
        'id?': type('string').describe('Authentication id'),
        'name?': type('string').describe('Authentication name'),
        'type?': type(
          "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
        ).describe(
          ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
        ),
        'visible?': type('boolean').describe('Authentication visible'),
      }),
    )
      .array()
      .describe('Meeting Authentication Options'),
    'meeting_authentication?': type('boolean').describe(
      'Only authenticated users can join meetings',
    ),
  }),
)
  .or(
    type({
      'authentication_options?': type(
        type({
          'default_option?': type('boolean').describe('Authentication default option'),
          'domains?': type('string').describe('Authentication domians'),
          'id?': type('string').describe('Authentication id'),
          'name?': type('string').describe('Authentication name'),
          'type?': type("'internally' | 'enforce_login' | 'enforce_login_with_domains'").describe(
            'Authentication type',
          ),
          'visible?': type('boolean').describe('Authentication visible'),
        }),
      ).array(),
      'recording_authentication?': type('boolean').describe(
        'Only authenticated users can view cloud recordings',
      ),
    }),
  )
  .configure({ ref: 'AccountSettingsAuthentication' })

export type AccountSettingsAuthentication = typeof AccountSettingsAuthenticationSchema.infer

export const AccountSettingsAuthenticationUpdateSchema = type(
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
)
  .or(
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
        'type?': type("'internally' | 'enforce_login' | 'enforce_login_with_domains'").describe(
          'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
        ),
      }).describe('Specify the authentication options for this account.'),
      'recording_authentication?': type('boolean').describe(
        'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      ),
    }).describe(
      'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
    ),
  )
  .configure({ ref: 'AccountSettingsAuthenticationUpdate' })

export type AccountSettingsAuthenticationUpdate =
  typeof AccountSettingsAuthenticationUpdateSchema.infer

export const AccountSettingsEmailNotificationSchema = type({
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
})
  .describe('Account Settings: Notification.')
  .configure({ ref: 'AccountSettingsEmailNotification' })

export type AccountSettingsEmailNotification = typeof AccountSettingsEmailNotificationSchema.infer

export const AccountSettingsFeatureSchema = type({
  'meeting_capacity?': type('number.integer').describe(
    'Set the maximum number of participants a host can have in a single meeting.',
  ),
})
  .describe('Account Settings: Feature.')
  .configure({ ref: 'AccountSettingsFeature' })

export type AccountSettingsFeature = typeof AccountSettingsFeatureSchema.infer

export const AccountSettingsInMeetingSchema = type({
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
  'anonymous_question_answer?': type('boolean').describe('Allow an anonymous Q&A in a webinar.'),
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
  'custom_service_instructions?': type('string').describe('Custom service instructions.'),
  'data_center_regions?': type("'EU' | 'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA'").describe(
    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
  ),
  'dscp_audio?': type('number.integer >= 1 & number.integer <= 63').describe('DSCP audio.'),
  'dscp_marking?': type('boolean').describe('DSCP marking.'),
  'dscp_video?': type('number.integer >= 1 & number.integer <= 63').describe('DSCP video.'),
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
  'record_play_own_voice?': type('boolean').describe('Record and play their own voice.'),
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
    'allow_upload_custom?': type('boolean').describe('Allow users to upload custom backgrounds.'),
    'allow_videos?': type('boolean').describe('Allow use of videos for virtual backgrounds.'),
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
  'watermark?': type('boolean').describe('Add a watermark when viewing a shared screen.'),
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
})
  .describe('Account Settings: In Meeting.')
  .configure({ ref: 'AccountSettingsInMeeting' })

export type AccountSettingsInMeeting = typeof AccountSettingsInMeetingSchema.infer

export const AccountSettingsIntegrationSchema = type({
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
})
  .describe('Account Settings: Integration.')
  .configure({ ref: 'AccountSettingsIntegration' })

export type AccountSettingsIntegration = typeof AccountSettingsIntegrationSchema.infer

export const AccountSettingsRecordingSchema = type({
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
  }).describe('Setting to allow cloud recording access only from specific IP address ranges.\n'),
  'local_recording?': type('boolean').describe(
    'Allow hosts and participants to record the meeting using a local file.',
  ),
  'prevent_host_access_recording?': type('boolean').describe(
    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
  ),
  'record_audio_file?': type('boolean').describe('Record an audio only file.'),
  'record_gallery_view?': type('boolean').describe('Record the gallery view with a shared screen.'),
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
    'length?': type('number.integer <= 10').describe('Minimum required length for the password.'),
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
})
  .describe('Account Settings: Recording.')
  .configure({ ref: 'AccountSettingsRecording' })

export type AccountSettingsRecording = typeof AccountSettingsRecordingSchema.infer

export const AccountSettingsRecordingAuthenticationUpdateSchema = type({
  'authentication_option?': type({
    'action?': "'update' | 'add' | 'delete'",
    'default_option?': 'boolean',
    'domains?': 'string',
    'id?': 'string',
    'name?': 'string',
    'type?': "'internally' | 'enforce_login' | 'enforce_login_with_domains'",
  }),
  'recording_authentication?': 'boolean',
})
  .describe(
    'Only authenticated users can view cloud recordings\nThe viewers need to authenticate prior to viewing the cloud recordings, hosts can choose one of the authentication methods when sharing a cloud recording.',
  )
  .configure({ ref: 'AccountSettingsRecordingAuthenticationUpdate' })

export type AccountSettingsRecordingAuthenticationUpdate =
  typeof AccountSettingsRecordingAuthenticationUpdateSchema.infer

export const AccountSettingsScheduleMeetingSchema = type({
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
})
  .describe('Account Settings: Schedule Meeting.')
  .configure({ ref: 'AccountSettingsScheduleMeeting' })

export type AccountSettingsScheduleMeeting = typeof AccountSettingsScheduleMeetingSchema.infer

export const AccountSettingsSecuritySchema = type({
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
    'minimum_password_length?': type('number.integer >= 8 & number.integer <= 14').describe(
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
})
  .describe(
    '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
  )
  .configure({ ref: 'AccountSettingsSecurity' })

export type AccountSettingsSecurity = typeof AccountSettingsSecuritySchema.infer

export const AccountSettingsTSPSchema = type({
  'call_out?': type('boolean').describe('Call Out'),
  'call_out_countries?': type('unknown[]').describe('Call Out Countries/Regions'),
  'display_toll_free_numbers?': type('boolean').describe('Display toll-free numbers'),
  'show_international_numbers_link?': type('boolean').describe(
    'Show international numbers link on the invitation email',
  ),
})
  .describe('Account Settings: TSP.')
  .configure({ ref: 'AccountSettingsTSP' })

export type AccountSettingsTSP = typeof AccountSettingsTSPSchema.infer

export const AccountSettingsTelephonySchema = type({
  'audio_conference_info?': type('string').describe('Third party audio conference info.'),
  'telephony_regions?': type({
    'allowed_values?': type('string[]').describe(
      'Telephony region options provided by Zoom to select from.',
    ),
    'selection_values?': type('string[]').describe(
      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
    ),
  }).describe('Indicates where most of the participants call into or call from duriing a meeting.'),
  'third_party_audio?': type('boolean').describe(
    'Users can join the meeting using the existing third party audio configuration.',
  ),
})
  .describe('Account Settings: Telephony.')
  .configure({ ref: 'AccountSettingsTelephony' })

export type AccountSettingsTelephony = typeof AccountSettingsTelephonySchema.infer

export const AccountSettingsUpdateTelephonySchema = type({
  'audio_conference_info?': type('string').describe('Third party audio conference info.'),
  'telephony_regions?': type({
    'selection_values?': type('string[]').describe(
      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
    ),
  }).describe('Indicates where most of the participants call into or call from duriing a meeting.'),
  'third_party_audio?': type('boolean').describe(
    'Users can join the meeting using the existing third party audio configuration.',
  ),
})
  .describe('Account Settings Update: Telephony.')
  .configure({ ref: 'AccountSettingsUpdateTelephony' })

export type AccountSettingsUpdateTelephony = typeof AccountSettingsUpdateTelephonySchema.infer

export const AccountSettingsZoomRoomsSchema = type({
  'auto_start_stop_scheduled_meetings?': type('boolean').describe(
    'Automatic start and stop for scheduled meetings.',
  ),
  'cmr_for_instant_meeting?': type('boolean').describe('Cloud recording for instant meetings.'),
  'force_private_meeting?': type('boolean').describe('Shift all meetings to private.'),
  'hide_host_information?': type('boolean').describe(
    'Hide host and meeting ID from private meetings.',
  ),
  'list_meetings_with_calendar?': type('boolean').describe(
    'Display meeting list with calendar integration.',
  ),
  'start_airplay_manually?': type('boolean').describe('Start AirPlay service manually.'),
  'ultrasonic?': type('boolean').describe(
    'Automatic direct sharing using an ultrasonic proximity signal.',
  ),
  'upcoming_meeting_alert?': type('boolean').describe('Upcoming meeting alert.'),
  'weekly_system_restart?': type('boolean').describe('Weekly system restart.'),
  'zr_post_meeting_feedback?': type('boolean').describe('Zoom Room post meeting feedback.'),
})
  .describe('Account Settings: Zoom Rooms.')
  .configure({ ref: 'AccountSettingsZoomRooms' })

export type AccountSettingsZoomRooms = typeof AccountSettingsZoomRoomsSchema.infer

export const AccountUpdateSettingsSchema = type({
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
    'anonymous_question_answer?': type('boolean').describe('Allow an anonymous Q&A in a webinar.'),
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
    'custom_service_instructions?': type('string').describe('Custom service instructions.'),
    'data_center_regions?': type("'EU' | 'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA'").describe(
      'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
    ),
    'dscp_audio?': type('number.integer >= 1 & number.integer <= 63').describe('DSCP audio.'),
    'dscp_marking?': type('boolean').describe('DSCP marking.'),
    'dscp_video?': type('number.integer >= 1 & number.integer <= 63').describe('DSCP video.'),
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
    'record_play_own_voice?': type('boolean').describe('Record and play their own voice.'),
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
      'allow_upload_custom?': type('boolean').describe('Allow users to upload custom backgrounds.'),
      'allow_videos?': type('boolean').describe('Allow use of videos for virtual backgrounds.'),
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
    'watermark?': type('boolean').describe('Add a watermark when viewing a shared screen.'),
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
    }).describe('Setting to allow cloud recording access only from specific IP address ranges.\n'),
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
      'length?': type('number.integer <= 10').describe('Minimum required length for the password.'),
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
      'minimum_password_length?': type('number.integer >= 8 & number.integer <= 14').describe(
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
    'audio_conference_info?': type('string').describe('Third party audio conference info.'),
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
    'cmr_for_instant_meeting?': type('boolean').describe('Cloud recording for instant meetings.'),
    'force_private_meeting?': type('boolean').describe('Shift all meetings to private.'),
    'hide_host_information?': type('boolean').describe(
      'Hide host and meeting ID from private meetings.',
    ),
    'list_meetings_with_calendar?': type('boolean').describe(
      'Display meeting list with calendar integration.',
    ),
    'start_airplay_manually?': type('boolean').describe('Start AirPlay service manually.'),
    'ultrasonic?': type('boolean').describe(
      'Automatic direct sharing using an ultrasonic proximity signal.',
    ),
    'upcoming_meeting_alert?': type('boolean').describe('Upcoming meeting alert.'),
    'weekly_system_restart?': type('boolean').describe('Weekly system restart.'),
    'zr_post_meeting_feedback?': type('boolean').describe('Zoom Room post meeting feedback.'),
  }).describe('Account Settings: Zoom Rooms.'),
}).configure({ ref: 'AccountUpdateSettings' })

export type AccountUpdateSettings = typeof AccountUpdateSettingsSchema.infer

export const BillingContactSchema = type({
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
})
  .describe('Billing Contact object.')
  .configure({ ref: 'BillingContact' })

export type BillingContact = typeof BillingContactSchema.infer

export const BillingContactRequiredSchema = type({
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
})
  .describe('Billing Contact object.')
  .configure({ ref: 'BillingContactRequired' })

export type BillingContactRequired = typeof BillingContactRequiredSchema.infer

export const ChannelSchema = type({
  'id?': type('string').describe('Channel Id.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Name of the channel.'),
  'type?': type('1 | 2 | 3').describe(
    'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
  ),
})
  .describe(
    'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
  )
  .configure({ ref: 'Channel' })

export type Channel = typeof ChannelSchema.infer

export const CloudArchivedFilesSchema = type({
  archive_files: type(
    type({
      download_url: type('string').describe(
        'The URL where the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example. Example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`.<br>If a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token(https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.<br>For example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`.',
      ),
      file_extension: type('string').describe('The file extension of the recording.'),
      file_size: type('number.integer').describe('The file size of the recording.'),
      file_type: type('string').describe(
        'The file type of the recording. The value of this field could be one of the following:`MP4`: Video file of the recording.<br>`M4A`: Audio-only file of the recording.<br>`TRANSCRIPT`: Transcription file of the recording in VTT format.<br>`CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
      ),
      id: type('string').describe('The unique identifier of the archived file.'),
      recording_type: type('string').describe(
        'The value of this field can be one of the following:* `shared_screen_with_speaker_view(CC)`* `shared_screen_with_speaker_view`* `shared_screen_with_gallery_view`* `speaker_view`* `gallery_view`* `shared_screen`* `audio_only`* `audio_transcript`* `chat_file`,* `active_speaker`* `host_video`. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
      ),
      status: type('string').describe('Status of the archived file.'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('An explanation about the purpose of this instance.'),
  duration: type('number.integer').describe('The duration.'),
  host_id: type('string').describe('The ID of the user who set as the host of the meeting.'),
  id: type('number.integer').describe(
    'The Meeting ID, also known as the meeting number in long (int64) format.',
  ),
  recording_count: type('number.integer').describe(
    'Number of recording files returned in the response of this API call.',
  ),
  start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Meeting start time.'),
  timezone: type('string').describe('Timezone to format the meeting start time.'),
  topic: type('string').describe('The meeting topic.'),
  total_size: type('number.integer').describe('Total size of the archive.'),
  type: type('1 | 2 | 3 | 8').describe(
    'The meeting type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
  ),
  uuid: type('string').describe(
    'The Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
  ),
  '+': 'reject',
}).configure({ ref: 'CloudArchivedFiles' })

export type CloudArchivedFiles = typeof CloudArchivedFilesSchema.infer

export const CreateWebinarSettingsSchema = type({
  'allow_multiple_devices?': type('boolean').describe(
    'Allow attendees to join from multiple devices.',
  ),
  'alternative_hosts?': type('string').describe(
    'Alternative host emails or IDs. Multiple values separated by comma.',
  ),
  'approval_type?': type('0 | 1 | 2').describe(
    'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
  ),
  'attendees_and_panelists_reminder_email_notification?': type({
    'enable?': type('boolean').describe(
      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
    ),
    'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
    ),
  }).describe('Send reminder email to attendees and panelists.'),
  'audio?': type("'both' | 'telephony' | 'voip'").describe(
    'Determine how participants can join the audio portion of the meeting.',
  ),
  'authentication_domains?': type('string').describe(
    'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
  ),
  'authentication_option?': type('string').describe(
    'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
  ),
  'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
  ),
  'close_registration?': type('boolean').describe('Close registration after event date.'),
  'contact_email?': type('string').describe('Contact email for registration'),
  'contact_name?': type('string').describe('Contact name for registration'),
  'email_language?': type('string').describe(
    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
  ),
  'enforce_login?': type('boolean').describe(
    'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
  ),
  'enforce_login_domains?': type('string').describe(
    'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
  ),
  'follow_up_absentees_email_notification?': type({
    'enable?': type('boolean').describe(
      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
    ),
    'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
    ),
  }).describe('Send follow-up email to absentees.'),
  'follow_up_attendees_email_notification?': type({
    'enable?': type('boolean').describe(
      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
    ),
    'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
    ),
  }).describe('Send follow-up email to attendees.'),
  'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
  'hd_video?': type('boolean').describe('Default to HD video.'),
  'host_video?': type('boolean').describe('Start video when host joins webinar.'),
  'meeting_authentication?': type('boolean').describe(
    'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
  ),
  'on_demand?': type('boolean').describe('Make the webinar on-demand'),
  'panelists_invitation_email_notification?': type('boolean').describe(
    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
  ),
  'panelists_video?': type('boolean').describe('Start video when panelists join webinar.'),
  'post_webinar_survey?': type('boolean').describe(
    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
  ),
  'practice_session?': type('boolean').describe('Enable practice session.'),
  'question_and_answer?': type({
    'allow_anonymous_questions?': type('boolean').describe(
      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
    ),
    'answer_questions?': type("'only' | 'all'").describe(
      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
    ),
    'attendees_can_comment?': type('boolean').describe(
      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
    ),
    'attendees_can_upvote?': type('boolean').describe(
      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
    ),
    'enable?': type('boolean').describe(
      "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
    ),
  }).describe(
    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
  ),
  'registrants_email_notification?': type('boolean').describe(
    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
  ),
  'registrants_restrict_number?': type('number.integer >= 0 & number.integer <= 20000').describe(
    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
  ),
  'registration_type?': type('1 | 2 | 3').describe(
    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
  ),
  'show_share_button?': type('boolean').describe(
    'Show social share buttons on the registration page.',
  ),
  'survey_url?': type('string').describe('Survey url for post webinar survey'),
})
  .describe('Create Webinar settings.')
  .configure({ ref: 'CreateWebinarSettings' })

export type CreateWebinarSettings = typeof CreateWebinarSettingsSchema.infer

export const CustomQuestionSchema = type({ 'title?': 'string', 'value?': 'string' })
  .describe('Custom Question.')
  .configure({ ref: 'CustomQuestion' })

export type CustomQuestion = typeof CustomQuestionSchema.infer

export const DateTimeSchema = type({
  'from?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Start Date.'),
  'to?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End Date.'),
})
  .describe('DateTime Object.')
  .configure({ ref: 'DateTime' })

export type DateTime = typeof DateTimeSchema.infer

export const DeviceSchema = type({
  encryption: type("'auto' | 'yes' | 'no'").describe(
    'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
  ),
  ip: type('string').describe('Device IP.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Device name.'),
  protocol: type("'H.323' | 'SIP'").describe(
    'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
  ),
})
  .describe('The H.323/SIP device object.')
  .configure({ ref: 'Device' })

export type Device = typeof DeviceSchema.infer

export const DeviceListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'devices?': type(
        type(type({ 'id?': type('string').describe('Device ID.') })).and(
          type({
            encryption: type("'auto' | 'yes' | 'no'").describe(
              'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
            ),
            ip: type('string').describe('Device IP.'),
            name: type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('Device name.'),
            protocol: type("'H.323' | 'SIP'").describe(
              'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
            ),
          }).describe('The H.323/SIP device object.'),
        ),
      )
        .array()
        .describe('List of H.323/SIP Device objects.'),
    }),
  )
  .describe('List of H.323/SIP Devices.')
  .configure({ ref: 'DeviceList' })

export type DeviceList = typeof DeviceListSchema.infer

export const DomainsListSchema = type({
  'domains?': type(
    type({
      'domain?': type('string').describe('Domain name.'),
      'status?': type('string').describe('Domain status.'),
    }),
  )
    .array()
    .describe('List of managed domain objects.'),
  'total_records?': type('number.integer').describe('Total records.'),
})
  .describe('List of managed domains.')
  .configure({ ref: 'DomainsList' })

export type DomainsList = typeof DomainsListSchema.infer

export const GroupSchema = type({
  'name?': type('string').describe('Group name.'),
  'total_members?': type('number.integer').describe('Total number of members in this group.'),
})
  .describe('Group object.')
  .configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const GroupListSchema = type({
  'groups?': type(
    type(type({ 'id?': type('string').describe('Group ID.') })).and(
      type({
        'name?': type('string').describe('Group name.'),
        'total_members?': type('number.integer').describe('Total number of members in this group.'),
      }).describe('Group object.'),
    ),
  )
    .array()
    .describe('List of Group objects.'),
  'total_records?': type('number.integer').describe('Total records.'),
})
  .describe('List of Groups.')
  .configure({ ref: 'GroupList' })

export type GroupList = typeof GroupListSchema.infer

export const GroupMemberSchema = type({
  'email?': type('string').describe('User email.'),
  'first_name?': type('string').describe('User first name.'),
  'id?': type('string').describe('User ID.'),
  'last_name?': type('string').describe('User last name.'),
  'type?': type('number.integer').describe(
    'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
  ),
})
  .describe('Group member object.')
  .configure({ ref: 'GroupMember' })

export type GroupMember = typeof GroupMemberSchema.infer

export const GroupMemberListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'members?': type(
        type({
          'email?': type('string').describe('User email.'),
          'first_name?': type('string').describe('User first name.'),
          'id?': type('string').describe('User ID.'),
          'last_name?': type('string').describe('User last name.'),
          'type?': type('number.integer').describe(
            'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
          ),
        }).describe('Group member object.'),
      )
        .array()
        .describe('List of Group member objects.'),
    }),
  )
  .describe('List of Group Members.')
  .configure({ ref: 'GroupMemberList' })

export type GroupMemberList = typeof GroupMemberListSchema.infer

export const GroupUserSettingsAuthenticationSchema = type(
  type({
    'authentication_options?': type(
      type({
        'default_option?': type('boolean').describe('Authentication default option'),
        'domains?': type('string').describe('Authentication domains'),
        'id?': type('string').describe('Authentication id'),
        'name?': type('string').describe('Authentication name'),
        'type?': type(
          "'enforce_login' | 'enforce_login_with_same_account' | 'enforce_login_with_domains'",
        ).describe(
          ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
        ),
        'visible?': type('boolean').describe('Authentication visible'),
      }),
    )
      .array()
      .describe('Meeting Authentication Options'),
    'meeting_authentication?': type('boolean').describe(
      'Only authenticated users can join meetings',
    ),
  }),
)
  .or(
    type({
      'authentication_options?': type(
        type({
          'default_option?': type('boolean').describe('Authentication default option'),
          'domains?': type('string').describe('Authentication domians'),
          'id?': type('string').describe('Authentication id'),
          'name?': type('string').describe('Authentication name'),
          'type?': type("'internally' | 'enforce_login' | 'enforce_login_with_domains'").describe(
            'Authentication type',
          ),
          'visible?': type('boolean').describe('Authentication visible'),
        }),
      )
        .array()
        .describe('Authentication Options'),
      'recording_authentication?': type('boolean').describe(
        'Only authenticated users can view cloud recordings',
      ),
    }),
  )
  .configure({ ref: 'GroupUserSettingsAuthentication' })

export type GroupUserSettingsAuthentication = typeof GroupUserSettingsAuthenticationSchema.infer

export const GroupUserSettingsAuthenticationUpdateSchema = type(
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
)
  .or(
    type({
      'authentication_option?': type({
        'action?': type("'update' | 'show' | 'hide'").describe('Authentication action'),
        'default_option?': type('boolean').describe('Authentication default option'),
        'domians?': type('string').describe('Authentication domians'),
        'id?': type('string').describe('Authentication id'),
        'name?': type('string').describe('Authentication name'),
        'type?': type("'internally' | 'enforce_login' | 'enforce_login_with_domains'").describe(
          'Authentication type',
        ),
      }).describe('Authentication Options'),
      'recording_authentication?': type('boolean').describe(
        'Only authenticated users can view cloud recordings',
      ),
    }),
  )
  .configure({ ref: 'GroupUserSettingsAuthenticationUpdate' })

export type GroupUserSettingsAuthenticationUpdate =
  typeof GroupUserSettingsAuthenticationUpdateSchema.infer

export const IMGroupSchema = type(
  type({
    'name?': type('string').describe('Group name.'),
    'total_members?': type('number.integer').describe('Total number of members in this group.'),
  }).describe('Group object.'),
)
  .and(
    type({
      'search_by_account?': type('boolean').describe(
        'Members can search for others under same account.',
      ),
      'search_by_domain?': type('boolean').describe(
        'Members can search for others in the same email domain.',
      ),
      'search_by_ma_account?': type('boolean').describe(
        'Members can search for others under same master account - including all sub accounts.',
      ),
      'type?': type("'normal' | 'shared' | 'restricted'").describe(
        'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
      ),
    }),
  )
  .describe('IM group object.')
  .configure({ ref: 'IMGroup' })

export type IMGroup = typeof IMGroupSchema.infer

export const IMGroupListSchema = type(
  type({ 'total_records?': type('number.integer').describe('Total number of records returned.') }),
)
  .and(
    type({
      'groups?': type(
        type(type({ 'id?': type('string').describe('IM group ID.') })).and(
          type(
            type({
              'name?': type('string').describe('Group name.'),
              'total_members?': type('number.integer').describe(
                'Total number of members in this group.',
              ),
            }).describe('Group object.'),
          )
            .and(
              type({
                'search_by_account?': type('boolean').describe(
                  'Members can search for others under same account.',
                ),
                'search_by_domain?': type('boolean').describe(
                  'Members can search for others in the same email domain.',
                ),
                'search_by_ma_account?': type('boolean').describe(
                  'Members can search for others under same master account - including all sub accounts.',
                ),
                'type?': type("'normal' | 'shared' | 'restricted'").describe(
                  'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                ),
              }),
            )
            .describe('IM group object.'),
        ),
      )
        .array()
        .describe('List of group objects.'),
    }),
  )
  .describe('List of IM Groups.')
  .configure({ ref: 'IMGroupList' })

export type IMGroupList = typeof IMGroupListSchema.infer

export const MeetingSchema = type({
  'agenda?': type('string').describe('Meeting description.'),
  'duration?': type('number.integer').describe(
    'Meeting duration (minutes). Used for scheduled meetings only.',
  ),
  'password?': type('string').describe(
    'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
  ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    ),
  }).describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  ),
  'settings?': type({
    'allow_multiple_devices?': type('boolean').describe(
      'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    ),
    'alternative_hosts?': type('string').describe(
      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
    ),
    'alternative_hosts_email_notification?': type('boolean').describe(
      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    ),
    'approval_type?': type('0 | 1 | 2').describe(
      'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    ),
    'approved_or_denied_countries_or_regions?': type({
      'approved_list?': type('string[]').describe(
        'List of countries/regions from where participants can join this meeting. ',
      ),
      'denied_list?': type('string[]').describe(
        'List of countries/regions from where participants can not join this meeting. ',
      ),
      'enable?': type('boolean').describe(
        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
      ),
      'method?': type("'approve' | 'deny'").describe(
        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
      ),
    }).describe(
      'Approve or block users from specific regions/countries from joining this meeting. \n',
    ),
    'audio?': type("'both' | 'telephony' | 'voip'").describe(
      'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
    ),
    'authentication_domains?': type('string').describe(
      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
    ),
    'authentication_exception?': type(
      type({
        'email?': type('string.email').describe('Email address of the participant.'),
        'name?': type('string').describe('Name of the participant.'),
      }),
    )
      .array()
      .describe(
        'The participants added here will receive unique meeting invite links and bypass authentication.',
      ),
    'authentication_name?': type('string').describe(
      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
    ),
    'authentication_option?': type('string').describe('Meeting authentication option id.'),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    ),
    'breakout_room?': type({
      'enable?': type('boolean').describe(
        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
      ),
      'rooms?': type(
        type({
          'name?': type('string').describe('Name of the breakout room.'),
          'participants?': type('string[]').describe(
            'Email addresses of the participants who are to be assigned to the breakout room.',
          ),
        }),
      )
        .array()
        .describe('Create room(s).'),
    }).describe(
      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
    ),
    'close_registration?': type('boolean').describe('Close registration after event date'),
    'cn_meeting?': type('boolean').describe('Host meeting in China.'),
    'contact_email?': type('string').describe('Contact email for registration'),
    'contact_name?': type('string').describe('Contact name for registration'),
    'custom_keys?': type(
      type(
        type({
          'key?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Custom key associated with the user.'),
          'value?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Value of the custom key associated with the user.'),
        }),
      ).array(),
    )
      .and(type('unknown[] <= 10'))
      .describe('Custom keys and values assigned to the meeting.'),
    'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
    ),
    'enforce_login?': type('boolean').describe(
      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    ),
    'enforce_login_domains?': type('string').describe(
      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    ),
    'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
    'global_dial_in_numbers?': type(
      type({
        'city?': type('string').describe('City of the number, if any. For example, Chicago.'),
        'country?': type('string').describe('Country code. For example, BR.'),
        'country_name?': type('string').describe('Full name of country. For example, Brazil.'),
        'number?': type('string').describe('Phone number. For example, +1 2332357613.'),
        'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
      }),
    )
      .array()
      .describe('Global Dial-in Countries/Regions'),
    'host_video?': type('boolean').describe('Start video when the host joins the meeting.'),
    'in_meeting?': type('boolean').describe('Host meeting in India.'),
    'jbh_time?': type('0 | 5 | 10').describe(
      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
    ),
    'join_before_host?': type('boolean').describe(
      'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
    ),
    'language_interpretation?': type({
      'enable?': 'boolean',
      'interpreters?': type(
        type({
          'email?': type('string.email').describe('Email address of the interpreter.'),
          'languages?': type('string').describe(
            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
          ),
        }),
      )
        .array()
        .describe('Information associated with the interpreter.'),
    }),
    'meeting_authentication?': type('boolean').describe(
      '`true`- Only authenticated users can join meetings.',
    ),
    'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
    'participant_video?': type('boolean').describe(
      'Start video when participants join the meeting.',
    ),
    'registrants_confirmation_email?': type('boolean').describe(
      'Send confirmation email to registrants upon successful registration.',
    ),
    'registrants_email_notification?': type('boolean').describe(
      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    ),
    'registration_type?': type('1 | 2 | 3').describe(
      'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
    ),
    'show_share_button?': type('boolean').describe(
      'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    ),
    'use_pmi?': type('boolean').describe(
      'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
    ),
    'waiting_room?': type('boolean').describe('Enable waiting room'),
    'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
  }).describe('Meeting settings.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Meeting topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('1 | 2 | 3 | 8').describe(
    'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
  ),
})
  .describe('Base object for sessions.')
  .describe('Meeting object.')
  .configure({ ref: 'Meeting' })

export type Meeting = typeof MeetingSchema.infer

export const MeetingCreateSchema = type({
  'agenda?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Meeting description.'),
  'duration?': type('number.integer').describe(
    'Meeting duration (minutes). Used for scheduled meetings only.',
  ),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
    ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    ),
  }).describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  ),
  'schedule_for?': type('string').describe(
    'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
  ),
  'settings?': type({
    'additional_data_center_regions?': type('string[]').describe(
      'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
    ),
    'allow_multiple_devices?': type('boolean').describe(
      'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
    ),
    'alternative_hosts?': type('string').describe(
      "Alternative host's emails or IDs: multiple values separated by a comma.",
    ),
    'alternative_hosts_email_notification?': type('boolean').describe(
      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    ),
    'approval_type?': type('0 | 1 | 2').describe(
      'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    ),
    'approved_or_denied_countries_or_regions?': type({
      'approved_list?': type('string[]').describe(
        'List of countries/regions from where participants can join this meeting. ',
      ),
      'denied_list?': type('string[]').describe(
        'List of countries/regions from where participants can not join this meeting. ',
      ),
      'enable?': type('boolean').describe(
        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
      ),
      'method?': type("'approve' | 'deny'").describe(
        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
      ),
    }).describe(
      'Approve or block users from specific regions/countries from joining this meeting. \n',
    ),
    'audio?': type("'both' | 'telephony' | 'voip'").describe(
      'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
    ),
    'authentication_domains?': type('string').describe(
      'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
    ),
    'authentication_option?': type('string').describe(
      'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
    ),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    ),
    'breakout_room?': type({
      'enable?': type('boolean').describe(
        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
      ),
      'rooms?': type(
        type({
          'name?': type('string').describe('Name of the breakout room.'),
          'participants?': type('string[]').describe(
            'Email addresses of the participants who are to be assigned to the breakout room.',
          ),
        }),
      )
        .array()
        .describe('Create room(s).'),
    }).describe(
      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
    ),
    'close_registration?': type('boolean').describe('Close registration after event date'),
    'cn_meeting?': type('boolean').describe('Host meeting in China.'),
    'contact_email?': type('string').describe('Contact email for registration'),
    'contact_name?': type('string').describe('Contact name for registration'),
    'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
    ),
    'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
    'host_video?': type('boolean').describe('Start video when the host joins the meeting.'),
    'in_meeting?': type('boolean').describe('Host meeting in India.'),
    'jbh_time?': type('0 | 5 | 10').describe(
      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
    ),
    'join_before_host?': type('boolean').describe(
      'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
    ),
    'language_interpretation?': type({
      'enable?': type('boolean').describe(
        'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
      ),
      'interpreters?': type(
        type({
          'email?': type('string.email').describe('Email address of the interpreter.'),
          'languages?': type('string').describe(
            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
          ),
        }),
      )
        .array()
        .describe('Information associated with the interpreter.'),
    }).describe(
      "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
    ),
    'meeting_authentication?': type('boolean').describe(
      'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
    ),
    'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
    'participant_video?': type('boolean').describe(
      'Start video when participants join the meeting.',
    ),
    'registrants_email_notification?': type('boolean').describe(
      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    ),
    'registration_type?': type('1 | 2 | 3').describe(
      'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
    ),
    'show_share_button?': type('boolean').describe(
      'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
    ),
    'use_pmi?': type('boolean').describe(
      'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
    ),
    'waiting_room?': type('boolean').describe(
      'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
    ),
    'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
  }).describe('Meeting settings.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
  ),
  'template_id?': type('string').describe(
    'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Meeting topic.'),
  'tracking_fields?': type(
    type({
      field: type('string').describe('Label of the tracking field.'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('1 | 2 | 3 | 8').describe(
    'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
  ),
})
  .describe('Base object for meeting.')
  .configure({ ref: 'MeetingCreate' })

export type MeetingCreate = typeof MeetingCreateSchema.infer

export const MeetingInfoSchema = type({
  'agenda?': type('string').describe('Agenda'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which this meeting was created.'),
  'duration?': type('number.integer').describe('Meeting duration.'),
  'h323_password?': type('string').describe('H.323/SIP room system password'),
  'join_url?': type('string').describe(
    'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
  ),
  'occurrences?': type(
    type({
      'duration?': type('number.integer').describe('Duration.'),
      'occurrence_id?': type('string').describe(
        'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time.'),
      'status?': type('string').describe('Occurrence status.'),
    }).describe('Occurence object. This object is only returned for Recurring Webinars.'),
  )
    .array()
    .describe('Array of occurrence objects.'),
  'password?': type('string').describe(
    'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
  ),
  'pmi?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
    ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    ),
  }).describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  ),
  'settings?': type({
    'allow_multiple_devices?': type('boolean').describe(
      'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    ),
    'alternative_hosts?': type('string').describe(
      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
    ),
    'alternative_hosts_email_notification?': type('boolean').describe(
      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    ),
    'approval_type?': type('0 | 1 | 2').describe(
      'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    ),
    'approved_or_denied_countries_or_regions?': type({
      'approved_list?': type('string[]').describe(
        'List of countries/regions from where participants can join this meeting. ',
      ),
      'denied_list?': type('string[]').describe(
        'List of countries/regions from where participants can not join this meeting. ',
      ),
      'enable?': type('boolean').describe(
        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
      ),
      'method?': type("'approve' | 'deny'").describe(
        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
      ),
    }).describe(
      'Approve or block users from specific regions/countries from joining this meeting. \n',
    ),
    'audio?': type("'both' | 'telephony' | 'voip'").describe(
      'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
    ),
    'authentication_domains?': type('string').describe(
      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
    ),
    'authentication_exception?': type(
      type({
        'email?': type('string.email').describe('Email address of the participant.'),
        'name?': type('string').describe('Name of the participant.'),
      }),
    )
      .array()
      .describe(
        'The participants added here will receive unique meeting invite links and bypass authentication.',
      ),
    'authentication_name?': type('string').describe(
      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
    ),
    'authentication_option?': type('string').describe('Meeting authentication option id.'),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    ),
    'breakout_room?': type({
      'enable?': type('boolean').describe(
        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
      ),
      'rooms?': type(
        type({
          'name?': type('string').describe('Name of the breakout room.'),
          'participants?': type('string[]').describe(
            'Email addresses of the participants who are to be assigned to the breakout room.',
          ),
        }),
      )
        .array()
        .describe('Create room(s).'),
    }).describe(
      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
    ),
    'close_registration?': type('boolean').describe('Close registration after event date'),
    'cn_meeting?': type('boolean').describe('Host meeting in China.'),
    'contact_email?': type('string').describe('Contact email for registration'),
    'contact_name?': type('string').describe('Contact name for registration'),
    'custom_keys?': type(
      type(
        type({
          'key?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Custom key associated with the user.'),
          'value?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Value of the custom key associated with the user.'),
        }),
      ).array(),
    )
      .and(type('unknown[] <= 10'))
      .describe('Custom keys and values assigned to the meeting.'),
    'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
    ),
    'enforce_login?': type('boolean').describe(
      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    ),
    'enforce_login_domains?': type('string').describe(
      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    ),
    'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
    'global_dial_in_numbers?': type(
      type({
        'city?': type('string').describe('City of the number, if any. For example, Chicago.'),
        'country?': type('string').describe('Country code. For example, BR.'),
        'country_name?': type('string').describe('Full name of country. For example, Brazil.'),
        'number?': type('string').describe('Phone number. For example, +1 2332357613.'),
        'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
      }),
    )
      .array()
      .describe('Global Dial-in Countries/Regions'),
    'host_video?': type('boolean').describe('Start video when the host joins the meeting.'),
    'in_meeting?': type('boolean').describe('Host meeting in India.'),
    'jbh_time?': type('0 | 5 | 10').describe(
      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
    ),
    'join_before_host?': type('boolean').describe(
      'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
    ),
    'language_interpretation?': type({
      'enable?': 'boolean',
      'interpreters?': type(
        type({
          'email?': type('string.email').describe('Email address of the interpreter.'),
          'languages?': type('string').describe(
            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
          ),
        }),
      )
        .array()
        .describe('Information associated with the interpreter.'),
    }),
    'meeting_authentication?': type('boolean').describe(
      '`true`- Only authenticated users can join meetings.',
    ),
    'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
    'participant_video?': type('boolean').describe(
      'Start video when participants join the meeting.',
    ),
    'registrants_confirmation_email?': type('boolean').describe(
      'Send confirmation email to registrants upon successful registration.',
    ),
    'registrants_email_notification?': type('boolean').describe(
      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    ),
    'registration_type?': type('1 | 2 | 3').describe(
      'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
    ),
    'show_share_button?': type('boolean').describe(
      'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    ),
    'use_pmi?': type('boolean').describe(
      'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
    ),
    'waiting_room?': type('boolean').describe('Enable waiting room'),
    'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
  }).describe('Meeting settings.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"'),
  'start_url?': type('string').describe(
    'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
  ),
  'timezone?': type('string').describe('Timezone to format start_time'),
  'topic?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Meeting topic'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Label of the tracking field.'),
      'value?': type('string').describe('Value for the field.'),
      'visible?': type('boolean').describe(
        'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
      ),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('1 | 2 | 3 | 8').describe('Meeting Type'),
})
  .describe('Meeting object')
  .configure({ ref: 'MeetingInfo' })

export type MeetingInfo = typeof MeetingInfoSchema.infer

export const MeetingInfoGetSchema = type({
  'agenda?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Meeting description'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time of creation. '),
  'duration?': type('number.integer').describe('Meeting duration.'),
  'encrypted_password?': type('string').describe(
    'Encrypted passcode for third party endpoints (H323/SIP).',
  ),
  'h323_password?': type('string').describe('H.323/SIP room system passcode.'),
  'join_url?': type('string').describe(
    'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
  ),
  'occurrences?': type(
    type({
      'duration?': type('number.integer').describe('Duration.'),
      'occurrence_id?': type('string').describe(
        'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time.'),
      'status?': type('string').describe('Occurrence status.'),
    }).describe('Occurence object. This object is only returned for Recurring Webinars.'),
  )
    .array()
    .describe('Array of occurrence objects.'),
  'password?': type('string').describe('Meeting passcode.'),
  'pmi?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
    ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    ),
  }).describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  ),
  'settings?': type({
    'allow_multiple_devices?': type('boolean').describe(
      'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    ),
    'alternative_hosts?': type('string').describe(
      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
    ),
    'alternative_hosts_email_notification?': type('boolean').describe(
      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    ),
    'approval_type?': type('0 | 1 | 2').describe(
      'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    ),
    'approved_or_denied_countries_or_regions?': type({
      'approved_list?': type('string[]').describe(
        'List of countries/regions from where participants can join this meeting. ',
      ),
      'denied_list?': type('string[]').describe(
        'List of countries/regions from where participants can not join this meeting. ',
      ),
      'enable?': type('boolean').describe(
        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
      ),
      'method?': type("'approve' | 'deny'").describe(
        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
      ),
    }).describe(
      'Approve or block users from specific regions/countries from joining this meeting. \n',
    ),
    'audio?': type("'both' | 'telephony' | 'voip'").describe(
      'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
    ),
    'authentication_domains?': type('string').describe(
      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
    ),
    'authentication_exception?': type(
      type({
        'email?': type('string.email').describe('Email address of the participant.'),
        'name?': type('string').describe('Name of the participant.'),
      }),
    )
      .array()
      .describe(
        'The participants added here will receive unique meeting invite links and bypass authentication.',
      ),
    'authentication_name?': type('string').describe(
      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
    ),
    'authentication_option?': type('string').describe('Meeting authentication option id.'),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    ),
    'breakout_room?': type({
      'enable?': type('boolean').describe(
        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
      ),
      'rooms?': type(
        type({
          'name?': type('string').describe('Name of the breakout room.'),
          'participants?': type('string[]').describe(
            'Email addresses of the participants who are to be assigned to the breakout room.',
          ),
        }),
      )
        .array()
        .describe('Create room(s).'),
    }).describe(
      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
    ),
    'close_registration?': type('boolean').describe('Close registration after event date'),
    'cn_meeting?': type('boolean').describe('Host meeting in China.'),
    'contact_email?': type('string').describe('Contact email for registration'),
    'contact_name?': type('string').describe('Contact name for registration'),
    'custom_keys?': type(
      type(
        type({
          'key?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Custom key associated with the user.'),
          'value?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Value of the custom key associated with the user.'),
        }),
      ).array(),
    )
      .and(type('unknown[] <= 10'))
      .describe('Custom keys and values assigned to the meeting.'),
    'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
    ),
    'enforce_login?': type('boolean').describe(
      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    ),
    'enforce_login_domains?': type('string').describe(
      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    ),
    'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
    'global_dial_in_numbers?': type(
      type({
        'city?': type('string').describe('City of the number, if any. For example, Chicago.'),
        'country?': type('string').describe('Country code. For example, BR.'),
        'country_name?': type('string').describe('Full name of country. For example, Brazil.'),
        'number?': type('string').describe('Phone number. For example, +1 2332357613.'),
        'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
      }),
    )
      .array()
      .describe('Global Dial-in Countries/Regions'),
    'host_video?': type('boolean').describe('Start video when the host joins the meeting.'),
    'in_meeting?': type('boolean').describe('Host meeting in India.'),
    'jbh_time?': type('0 | 5 | 10').describe(
      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
    ),
    'join_before_host?': type('boolean').describe(
      'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
    ),
    'language_interpretation?': type({
      'enable?': 'boolean',
      'interpreters?': type(
        type({
          'email?': type('string.email').describe('Email address of the interpreter.'),
          'languages?': type('string').describe(
            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
          ),
        }),
      )
        .array()
        .describe('Information associated with the interpreter.'),
    }),
    'meeting_authentication?': type('boolean').describe(
      '`true`- Only authenticated users can join meetings.',
    ),
    'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
    'participant_video?': type('boolean').describe(
      'Start video when participants join the meeting.',
    ),
    'registrants_confirmation_email?': type('boolean').describe(
      'Send confirmation email to registrants upon successful registration.',
    ),
    'registrants_email_notification?': type('boolean').describe(
      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    ),
    'registration_type?': type('1 | 2 | 3').describe(
      'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
    ),
    'show_share_button?': type('boolean').describe(
      'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    ),
    'use_pmi?': type('boolean').describe(
      'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
    ),
    'waiting_room?': type('boolean').describe('Enable waiting room'),
    'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
  }).describe('Meeting settings.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
  ),
  'start_url?': type('string').describe(
    '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
  ),
  'status?': type("'waiting' | 'started'").describe('Meeting status'),
  'timezone?': type('string').describe('Timezone to format the meeting start time on the .'),
  'topic?': type('string').describe('Meeting topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Label of the tracking field.'),
      'value?': type('string').describe('Value for the field.'),
      'visible?': type('boolean').describe(
        'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
      ),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('1 | 2 | 3 | 8').describe(
    'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
  ),
})
  .describe('Meeting object.')
  .configure({ ref: 'MeetingInfoGet' })

export type MeetingInfoGet = typeof MeetingInfoGetSchema.infer

export const MeetingInstancesSchema = type({
  'meetings?': type(
    type({
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time'),
      'uuid?': type('string').describe(
        "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
      ),
    }),
  )
    .array()
    .describe('List of ended meeting instances.'),
})
  .describe('List of Meetings')
  .configure({ ref: 'MeetingInstances' })

export type MeetingInstances = typeof MeetingInstancesSchema.infer

export const MeetingInvitationSchema = type({
  'invitation?': type('string').describe('Meeting invitation.'),
})
  .describe('Meeting invitation details.')
  .configure({ ref: 'MeetingInvitation' })

export type MeetingInvitation = typeof MeetingInvitationSchema.infer

export const MeetingListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'meetings?': type(
        type({
          'agenda?': type('string').describe(
            'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
          ),
          'created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time of creation. '),
          'duration?': type('number.integer').describe('Meeting duration.'),
          'host_id?': type('string').describe(
            'ID of the user who is set as the host of the meeting.',
          ),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Meeting ID - also known as the meeting number in double (int64) format.'),
          'join_url?': type('string').describe('Join URL.'),
          'start_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Meeting start time.'),
          'timezone?': type('string').describe('Timezone to format the meeting start time. '),
          'topic?': type('string').describe('Meeting topic.'),
          'type?': type('1 | 2 | 3 | 8').describe(
            'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
          ),
          'uuid?': type('string').describe(
            'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
          ),
        }),
      )
        .array()
        .describe('List of Meeting objects.'),
    }),
  )
  .describe('List of meetings.')
  .configure({ ref: 'MeetingList' })

export type MeetingList = typeof MeetingListSchema.infer

export const MeetingLiveStreamSchema = type({
  'page_url?': type('string.url')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The livestream page URL.'),
  stream_key: type('string')
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe('Stream name and key.'),
  stream_url: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Streaming URL.'),
})
  .describe('Meeting live stream.')
  .configure({ ref: 'MeetingLiveStream' })

export type MeetingLiveStream = typeof MeetingLiveStreamSchema.infer

export const MeetingLiveStreamStatusSchema = type({
  'action?': type("'start' | 'stop'").describe(
    'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
  ),
  'settings?': type({
    'active_speaker_name?': type('boolean').describe(
      'Display the name of the active speaker during a live stream.',
    ),
    'display_name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Display name of the live stream.'),
  }).describe(
    'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
  ),
})
  .describe('Meeting live stream status.')
  .configure({ ref: 'MeetingLiveStreamStatus' })

export type MeetingLiveStreamStatus = typeof MeetingLiveStreamStatusSchema.infer

export const MeetingMetricSchema = type({
  'custom_keys?': type(
    type(
      type({
        'key?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Custom key associated with the meetinh.'),
        'value?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Value of the custom key associated with the meeting.'),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 10'))
    .describe('Custom keys and values assigned to the meeting.'),
  'dept?': type('string').describe('Department of the host.'),
  'duration?': type('string').describe('Meeting duration.'),
  'email?': type('string').describe('Email address of the host.'),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Meeting end time.'),
  'has_3rd_party_audio?': type('boolean').describe(
    'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
  ),
  'has_pstn?': type('boolean').describe(
    'Indicates whether or not the PSTN was used in the meeting.',
  ),
  'has_recording?': type('boolean').describe(
    'Indicates whether or not the recording feature was used in the meeting. ',
  ),
  'has_screen_share?': type('boolean').describe(
    'Indicates whether or not screenshare feature was used in the meeting.',
  ),
  'has_sip?': type('boolean').describe(
    'Indicates whether or not someone joined the meeting using SIP.',
  ),
  'has_video?': type('boolean').describe('Indicates whether or not video was used in the meeting.'),
  'has_voip?': type('boolean').describe('Indicates whether or not VoIP was used in the meeting.'),
  'host?': type('string').describe('Host display name.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
    ),
  'in_room_participants?': type('number.integer').describe(
    'The number of Zoom Room participants in the meeting.',
  ),
  'participants?': type('number.integer').describe('Meeting participant count.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Meeting start time.'),
  'topic?': type('string').describe('Meeting topic.'),
  'user_type?': type('string').describe('License type of the user.'),
  'uuid?': type('string.uuid').describe(
    "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
  ),
})
  .describe('Meeting metric details.')
  .configure({ ref: 'MeetingMetric' })

export type MeetingMetric = typeof MeetingMetricSchema.infer

export const MeetingRecordingRegistrantListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'registrants?': type(
        type(type({ 'id?': 'string' })).and(
          type({
            'address?': type('string').describe("Registrant's address."),
            'city?': type('string').describe("Registrant's city."),
            'comments?': type('string').describe(
              'A field that allows registrants to provide any questions or comments that they might have.',
            ),
            'country?': type('string').describe(
              "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            ),
            'custom_questions?': type(
              type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
            )
              .array()
              .describe('Custom questions.'),
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              )
              .describe('A valid email address of the registrant.'),
            first_name: type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe("Registrant's first name."),
            'industry?': type('string').describe("Registrant's Industry."),
            'job_title?': type('string').describe("Registrant's job title."),
            'last_name?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe("Registrant's last name."),
            'no_of_employees?': type('string').describe(
              'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            ),
            'org?': type('string').describe("Registrant's Organization."),
            'phone?': type('string').describe("Registrant's Phone number."),
            'purchasing_time_frame?': type('string').describe(
              'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            ),
            'role_in_purchase_process?': type('string').describe(
              'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            ),
            'state?': type('string').describe("Registrant's State/Province."),
            'zip?': type('string').describe("Registrant's Zip/Postal Code."),
          })
            .describe('Registrant base object.')
            .describe(' Registrant.'),
        ),
      )
        .array()
        .describe('List of Registrant objects'),
    }),
  )
  .describe('List of Recording Registration')
  .describe('List of meeting recording registrant')
  .configure({ ref: 'MeetingRecordingRegistrantList' })

export type MeetingRecordingRegistrantList = typeof MeetingRecordingRegistrantListSchema.infer

export const MeetingRegistrantSchema = type({
  'address?': type('string').describe("Registrant's address."),
  'city?': type('string').describe("Registrant's city."),
  'comments?': type('string').describe(
    'A field that allows registrants to provide any questions or comments that they might have.',
  ),
  'country?': type('string').describe(
    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
  ),
  'custom_questions?': type(
    type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
  )
    .array()
    .describe('Custom questions.'),
  email: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('A valid email address of the registrant.'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Registrant's first name."),
  'industry?': type('string').describe("Registrant's Industry."),
  'job_title?': type('string').describe("Registrant's job title."),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Registrant's last name."),
  'no_of_employees?': type('string').describe(
    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
  ),
  'org?': type('string').describe("Registrant's Organization."),
  'phone?': type('string').describe("Registrant's Phone number."),
  'purchasing_time_frame?': type('string').describe(
    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
  ),
  'role_in_purchase_process?': type('string').describe(
    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
  ),
  'state?': type('string').describe("Registrant's State/Province."),
  'zip?': type('string').describe("Registrant's Zip/Postal Code."),
})
  .describe('Registrant base object.')
  .describe(' Registrant.')
  .configure({ ref: 'MeetingRegistrant' })

export type MeetingRegistrant = typeof MeetingRegistrantSchema.infer

export const MeetingRegistrantListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'registrants?': type(
        type(
          type(type({ 'id?': type('string').describe('Registrant ID.') })).and(
            type({
              'address?': type('string').describe("Registrant's address."),
              'city?': type('string').describe("Registrant's city."),
              'comments?': type('string').describe(
                'A field that allows registrants to provide any questions or comments that they might have.',
              ),
              'country?': type('string').describe(
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              ),
              'custom_questions?': type(
                type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
              )
                .array()
                .describe('Custom questions.'),
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                )
                .describe('A valid email address of the registrant.'),
              first_name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe("Registrant's first name."),
              'industry?': type('string').describe("Registrant's Industry."),
              'job_title?': type('string').describe("Registrant's job title."),
              'last_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe("Registrant's last name."),
              'no_of_employees?': type('string').describe(
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              ),
              'org?': type('string').describe("Registrant's Organization."),
              'phone?': type('string').describe("Registrant's Phone number."),
              'purchasing_time_frame?': type('string').describe(
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              ),
              'role_in_purchase_process?': type('string').describe(
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              ),
              'state?': type('string').describe("Registrant's State/Province."),
              'zip?': type('string').describe("Registrant's Zip/Postal Code."),
            })
              .describe('Registrant base object.')
              .describe(' Registrant.'),
          ),
        ).and(
          type({
            'create_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time at which the registrant registered.'),
            'join_url?': type('string').describe(
              'The URL using which an approved registrant can join the webinar.',
            ),
            'status?': type('string').describe(
              "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
            ),
          }),
        ),
      )
        .array()
        .describe('List of registrant objects.'),
    }),
  )
  .describe('List of users.')
  .describe('List of users.')
  .configure({ ref: 'MeetingRegistrantList' })

export type MeetingRegistrantList = typeof MeetingRegistrantListSchema.infer

export const MeetingRegistrantQuestionsSchema = type({
  'custom_questions?': type(
    type({
      'answers?': type('string[]').describe(
        'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
      ),
      'required?': type('boolean').describe(
        'Indicates whether or not the custom question is required to be answered by participants or not.',
      ),
      'title?': type('string').describe('Title of the custom question.'),
      'type?': type("'short' | 'single'").describe('Type of the question being asked.'),
    }),
  )
    .array()
    .describe('Array of Registrant Custom Questions'),
  'questions?': type(
    type({
      'field_name?': type(
        "'address' | 'city' | 'country' | 'zip' | 'state' | 'phone' | 'industry' | 'org' | 'job_title' | 'purchasing_time_frame' | 'role_in_purchase_process' | 'no_of_employees' | 'comments'",
      ).describe('Field name of the question.'),
      'required?': type('boolean').describe(
        'Indicates whether or not the displayed fields are required to be filled out by registrants.',
      ),
    }),
  )
    .array()
    .describe('Array of Registrant Questions'),
})
  .describe('Meeting Registrant Questions')
  .configure({ ref: 'MeetingRegistrantQuestions' })

export type MeetingRegistrantQuestions = typeof MeetingRegistrantQuestionsSchema.infer

export const MeetingSecuritySettingsSchema = type({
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
      'users_who_can_admit_participants_from_waiting_room?': type('number.integer').describe(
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
}).configure({ ref: 'MeetingSecuritySettings' })

export type MeetingSecuritySettings = typeof MeetingSecuritySettingsSchema.infer

export const MeetingSettingsSchema = type({
  'allow_multiple_devices?': type('boolean').describe(
    'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
  ),
  'alternative_hosts?': type('string').describe(
    "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
  ),
  'alternative_hosts_email_notification?': type('boolean').describe(
    'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
  ),
  'approval_type?': type('0 | 1 | 2').describe(
    'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
  ),
  'approved_or_denied_countries_or_regions?': type({
    'approved_list?': type('string[]').describe(
      'List of countries/regions from where participants can join this meeting. ',
    ),
    'denied_list?': type('string[]').describe(
      'List of countries/regions from where participants can not join this meeting. ',
    ),
    'enable?': type('boolean').describe(
      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
    ),
    'method?': type("'approve' | 'deny'").describe(
      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
    ),
  }).describe(
    'Approve or block users from specific regions/countries from joining this meeting. \n',
  ),
  'audio?': type("'both' | 'telephony' | 'voip'").describe(
    'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
  ),
  'authentication_domains?': type('string').describe(
    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
  ),
  'authentication_exception?': type(
    type({
      'email?': type('string.email').describe('Email address of the participant.'),
      'name?': type('string').describe('Name of the participant.'),
    }),
  )
    .array()
    .describe(
      'The participants added here will receive unique meeting invite links and bypass authentication.',
    ),
  'authentication_name?': type('string').describe(
    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
  ),
  'authentication_option?': type('string').describe('Meeting authentication option id.'),
  'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
  ),
  'breakout_room?': type({
    'enable?': type('boolean').describe(
      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
    ),
    'rooms?': type(
      type({
        'name?': type('string').describe('Name of the breakout room.'),
        'participants?': type('string[]').describe(
          'Email addresses of the participants who are to be assigned to the breakout room.',
        ),
      }),
    )
      .array()
      .describe('Create room(s).'),
  }).describe(
    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
  ),
  'close_registration?': type('boolean').describe('Close registration after event date'),
  'cn_meeting?': type('boolean').describe('Host meeting in China.'),
  'contact_email?': type('string').describe('Contact email for registration'),
  'contact_name?': type('string').describe('Contact name for registration'),
  'custom_keys?': type(
    type(
      type({
        'key?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Custom key associated with the user.'),
        'value?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Value of the custom key associated with the user.'),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 10'))
    .describe('Custom keys and values assigned to the meeting.'),
  'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
    'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
  ),
  'enforce_login?': type('boolean').describe(
    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
  ),
  'enforce_login_domains?': type('string').describe(
    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
  ),
  'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
  'global_dial_in_numbers?': type(
    type({
      'city?': type('string').describe('City of the number, if any. For example, Chicago.'),
      'country?': type('string').describe('Country code. For example, BR.'),
      'country_name?': type('string').describe('Full name of country. For example, Brazil.'),
      'number?': type('string').describe('Phone number. For example, +1 2332357613.'),
      'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
    }),
  )
    .array()
    .describe('Global Dial-in Countries/Regions'),
  'host_video?': type('boolean').describe('Start video when the host joins the meeting.'),
  'in_meeting?': type('boolean').describe('Host meeting in India.'),
  'jbh_time?': type('0 | 5 | 10').describe(
    'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
  ),
  'join_before_host?': type('boolean').describe(
    'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
  ),
  'language_interpretation?': type({
    'enable?': 'boolean',
    'interpreters?': type(
      type({
        'email?': type('string.email').describe('Email address of the interpreter.'),
        'languages?': type('string').describe(
          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
        ),
      }),
    )
      .array()
      .describe('Information associated with the interpreter.'),
  }),
  'meeting_authentication?': type('boolean').describe(
    '`true`- Only authenticated users can join meetings.',
  ),
  'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
  'participant_video?': type('boolean').describe('Start video when participants join the meeting.'),
  'registrants_confirmation_email?': type('boolean').describe(
    'Send confirmation email to registrants upon successful registration.',
  ),
  'registrants_email_notification?': type('boolean').describe(
    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
  ),
  'registration_type?': type('1 | 2 | 3').describe(
    'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
  ),
  'show_share_button?': type('boolean').describe(
    'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
  ),
  'use_pmi?': type('boolean').describe(
    'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
  ),
  'waiting_room?': type('boolean').describe('Enable waiting room'),
  'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
})
  .describe('Meeting settings.')
  .configure({ ref: 'MeetingSettings' })

export type MeetingSettings = typeof MeetingSettingsSchema.infer

export const MeetingUpdateSchema = type({
  'agenda?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Meeting description.'),
  'duration?': type('number.integer').describe(
    'Meeting duration (minutes). Used for scheduled meetings only.',
  ),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
    ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    ),
  }).describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  ),
  'settings?': type(
    type({
      'allow_multiple_devices?': type('boolean').describe(
        'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      ),
      'alternative_hosts?': type('string').describe(
        "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
      ),
      'alternative_hosts_email_notification?': type('boolean').describe(
        'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
      ),
      'approval_type?': type('0 | 1 | 2').describe(
        'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      ),
      'approved_or_denied_countries_or_regions?': type({
        'approved_list?': type('string[]').describe(
          'List of countries/regions from where participants can join this meeting. ',
        ),
        'denied_list?': type('string[]').describe(
          'List of countries/regions from where participants can not join this meeting. ',
        ),
        'enable?': type('boolean').describe(
          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
        ),
        'method?': type("'approve' | 'deny'").describe(
          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
        ),
      }).describe(
        'Approve or block users from specific regions/countries from joining this meeting. \n',
      ),
      'audio?': type("'both' | 'telephony' | 'voip'").describe(
        'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
      ),
      'authentication_domains?': type('string').describe(
        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      ),
      'authentication_exception?': type(
        type({
          'email?': type('string.email').describe('Email address of the participant.'),
          'name?': type('string').describe('Name of the participant.'),
        }),
      )
        .array()
        .describe(
          'The participants added here will receive unique meeting invite links and bypass authentication.',
        ),
      'authentication_name?': type('string').describe(
        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      ),
      'authentication_option?': type('string').describe('Meeting authentication option id.'),
      'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      ),
      'breakout_room?': type({
        'enable?': type('boolean').describe(
          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
        ),
        'rooms?': type(
          type({
            'name?': type('string').describe('Name of the breakout room.'),
            'participants?': type('string[]').describe(
              'Email addresses of the participants who are to be assigned to the breakout room.',
            ),
          }),
        )
          .array()
          .describe('Create room(s).'),
      }).describe(
        'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
      ),
      'close_registration?': type('boolean').describe('Close registration after event date'),
      'cn_meeting?': type('boolean').describe('Host meeting in China.'),
      'contact_email?': type('string').describe('Contact email for registration'),
      'contact_name?': type('string').describe('Contact name for registration'),
      'custom_keys?': type(
        type(
          type({
            'key?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('Custom key associated with the user.'),
            'value?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Value of the custom key associated with the user.'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Custom keys and values assigned to the meeting.'),
      'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
        'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
      ),
      'enforce_login?': type('boolean').describe(
        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      ),
      'enforce_login_domains?': type('string').describe(
        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      ),
      'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
      'global_dial_in_numbers?': type(
        type({
          'city?': type('string').describe('City of the number, if any. For example, Chicago.'),
          'country?': type('string').describe('Country code. For example, BR.'),
          'country_name?': type('string').describe('Full name of country. For example, Brazil.'),
          'number?': type('string').describe('Phone number. For example, +1 2332357613.'),
          'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
        }),
      )
        .array()
        .describe('Global Dial-in Countries/Regions'),
      'host_video?': type('boolean').describe('Start video when the host joins the meeting.'),
      'in_meeting?': type('boolean').describe('Host meeting in India.'),
      'jbh_time?': type('0 | 5 | 10').describe(
        'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
      ),
      'join_before_host?': type('boolean').describe(
        'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
      ),
      'language_interpretation?': type({
        'enable?': 'boolean',
        'interpreters?': type(
          type({
            'email?': type('string.email').describe('Email address of the interpreter.'),
            'languages?': type('string').describe(
              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
            ),
          }),
        )
          .array()
          .describe('Information associated with the interpreter.'),
      }),
      'meeting_authentication?': type('boolean').describe(
        '`true`- Only authenticated users can join meetings.',
      ),
      'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
      'participant_video?': type('boolean').describe(
        'Start video when participants join the meeting.',
      ),
      'registrants_confirmation_email?': type('boolean').describe(
        'Send confirmation email to registrants upon successful registration.',
      ),
      'registrants_email_notification?': type('boolean').describe(
        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      ),
      'registration_type?': type('1 | 2 | 3').describe(
        'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
      ),
      'show_share_button?': type('boolean').describe(
        'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      ),
      'use_pmi?': type('boolean').describe(
        'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
      ),
      'waiting_room?': type('boolean').describe('Enable waiting room'),
      'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
    }).describe('Meeting settings.'),
  ).and(
    type({
      'registrants_confirmation_email?': type('boolean').describe(
        'Send confirmation Email to Registrants',
      ),
    }),
  ),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
  ),
  'template_id?': type('string').describe(
    'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Meeting topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('1 | 2 | 3 | 8').describe(
    'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
  ),
})
  .describe('Base object for sessions.')
  .describe('Meeting object')
  .configure({ ref: 'MeetingUpdate' })

export type MeetingUpdate = typeof MeetingUpdateSchema.infer

export const OccurrenceSchema = type({
  'duration?': type('number.integer').describe('Duration.'),
  'occurrence_id?': type('string').describe(
    'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
  ),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start time.'),
  'status?': type('string').describe('Occurrence status.'),
})
  .describe('Occurence object. This object is only returned for Recurring Webinars.')
  .configure({ ref: 'Occurrence' })

export type Occurrence = typeof OccurrenceSchema.infer

export const OccurrencesSchema = type(
  type({
    'duration?': type('number.integer').describe('Duration.'),
    'occurrence_id?': type('string').describe(
      'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
    ),
    'start_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Start time.'),
    'status?': type('string').describe('Occurrence status.'),
  }).describe('Occurence object. This object is only returned for Recurring Webinars.'),
)
  .array()
  .describe('Array of occurrence objects.')
  .configure({ ref: 'Occurrences' })

export type Occurrences = typeof OccurrencesSchema.infer

export const PACSchema = type({
  'conference_id?': type('number.integer').describe('Conference ID.'),
  'dedicated_dial_in_number?': type(
    type({
      'country?': type('string').describe('Country code.'),
      'number?': type('string').describe('Dial-in number: length is less than 16.'),
    }),
  )
    .array()
    .describe('List of dedicated dial-in numbers.'),
  'global_dial_in_numbers?': type(
    type({
      'country?': type('string').describe('Country code.'),
      'number?': type('string').describe('Dial-in number: length is less than 16.'),
    }),
  )
    .array()
    .describe('List of global dial-in numbers.'),
  'listen_only_password?': type('string')
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('Listen-Only passcode: numeric value - length is less than 6.'),
  'participant_password?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
    .describe('Participant passcode: numeric value - length is less than 6.'),
})
  .describe('List of PAC accounts.')
  .configure({ ref: 'PAC' })

export type PAC = typeof PACSchema.infer

export const PaginationSchema = type({
  'next_page_token?': type('string').describe(
    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
  ),
  'page_count?': type('number.integer').describe(
    'The number of pages returned for the request made.',
  ),
  'page_number?': type('number.integer').describe(
    '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
  ),
  'page_size?': type('number.integer <= 300').describe(
    'The number of records returned with a single API call.',
  ),
  'total_records?': type('number.integer').describe(
    'The total number of all the records available across pages.',
  ),
})
  .describe('Pagination Object.')
  .configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const PaginationTokenSchema = type({
  'next_page_token?': type('string').describe(
    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
  ),
  'page_count?': type('number.integer').describe(
    'The number of pages returned for the request made.',
  ),
  'page_size?': type('number.integer <= 300').describe(
    'The number of records returned within a single API call.',
  ),
  'total_records?': type('number.integer').describe(
    'The number of all records available across pages.',
  ),
})
  .describe('Pagination object.')
  .configure({ ref: 'PaginationToken' })

export type PaginationToken = typeof PaginationTokenSchema.infer

export const PaginationToken4IMChatSchema = type({
  'next_page_token?': type('string').describe(
    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
  ),
  'page_size?': type('number.integer <= 300').describe(
    'The amount of records returns within a single API call. ',
  ),
})
  .describe('Pagination object.')
  .configure({ ref: 'PaginationToken4IMChat' })

export type PaginationToken4IMChat = typeof PaginationToken4IMChatSchema.infer

export const PaginationToken4QosSchema = type({
  'next_page_token?': type('string').describe(
    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
  ),
  'page_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of pages returned for the request made.'),
  'page_size?': type('number.integer <= 10').describe('The number of items per page.'),
  'total_records?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of all records available across pages.'),
})
  .describe('Pagination object.')
  .configure({ ref: 'PaginationToken4Qos' })

export type PaginationToken4Qos = typeof PaginationToken4QosSchema.infer

export const PanelistSchema = type({
  'email?': type('string.email').describe("Panelist's email."),
  'name?': type('string').describe("Panelist's full name."),
})
  .describe('Panelist base object.')
  .configure({ ref: 'Panelist' })

export type Panelist = typeof PanelistSchema.infer

export const PanelistListSchema = type({
  'panelists?': type(
    type(
      type(type({ 'id?': type('string').describe("Panelist's ID.") })).and(
        type({
          'email?': type('string.email').describe("Panelist's email."),
          'name?': type('string').describe("Panelist's full name."),
        }).describe('Panelist base object.'),
      ),
    ).and(type({ 'join_url?': type('string').describe('Join URL.') })),
  )
    .array()
    .describe('List of panelist objects.'),
  'total_records?': type('number.integer').describe('Total records.'),
})
  .describe('List of panelists.')
  .configure({ ref: 'PanelistList' })

export type PanelistList = typeof PanelistListSchema.infer

export const PhonePlanSchema = type({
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
})
  .describe('Phone Plan Object')
  .configure({ ref: 'PhonePlan' })

export type PhonePlan = typeof PhonePlanSchema.infer

export const PollSchema = type({
  'questions?': type(
    type({
      'answers?': type('string[]').describe('Answers to the questions'),
      'name?': type('string').describe('Question to be asked to the attendees.'),
      'type?': type("'single' | 'multiple'").describe(
        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
      ),
    }),
  )
    .array()
    .describe('Array of Polls'),
  'title?': type('string').describe('Title for the poll.'),
})
  .describe('Poll')
  .configure({ ref: 'Poll' })

export type Poll = typeof PollSchema.infer

export const PollListSchema = type({
  'polls?': type(
    type(
      type({
        'id?': type('string').describe('ID of Poll'),
        'status?': type("'notstart' | 'started' | 'ended' | 'sharing'").describe(
          'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
        ),
      }),
    ).and(
      type({
        'questions?': type(
          type({
            'answers?': type('string[]').describe('Answers to the questions'),
            'name?': type('string').describe('Question to be asked to the attendees.'),
            'type?': type("'single' | 'multiple'").describe(
              'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
            ),
          }),
        )
          .array()
          .describe('Array of Polls'),
        'title?': type('string').describe('Title for the poll.'),
      }).describe('Poll'),
    ),
  )
    .array()
    .describe('Array of Polls'),
  'total_records?': type('number.integer').describe(
    'The number of all records available across pages',
  ),
})
  .describe('Poll List')
  .configure({ ref: 'PollList' })

export type PollList = typeof PollListSchema.infer

export const ProfileSchema = type({
  'recording_storage_location?': type({
    'allowed_values?': type('string[]').describe(
      'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
    ),
    'value?': type('string').describe('Abbreviated country code.'),
  }),
}).configure({ ref: 'Profile' })

export type Profile = typeof ProfileSchema.infer

export const QOSAudioSchema = type({
  'avg_loss?': type('string').describe(
    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
  ),
  'bitrate?': type('string').describe(
    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
  ),
  'jitter?': type('string').describe(
    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
  ),
  'latency?': type('string').describe(
    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
  ),
  'max_loss?': type('string').describe(
    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
  ),
})
  .describe('Quality of Service object.')
  .configure({ ref: 'QOSAudio' })

export type QOSAudio = typeof QOSAudioSchema.infer

export const QOSParticipantSchema = type({
  'device?': type('string').describe(
    'The type of device using which the participant joined the meeting.',
  ),
  'domain?': type('string').describe("Participant's PC domain."),
  'harddisk_id?': type('string').describe("Participant's hard disk ID."),
  'ip_address?': type('string').describe("Participant's IP address."),
  'join_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which participant joined the meeting.'),
  'leave_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which participant left the meeting.'),
  'location?': type('string').describe("Participant's location."),
  'mac_addr?': type('string').describe("Participant's MAC address."),
  'pc_name?': type('string').describe("Participant's PC name."),
  'user_id?': type('string.uuid').describe('Participant ID.'),
  'user_name?': type('string').describe('Participant display name.'),
  'user_qos?': type(
    type({
      'as_device_from_crc?': type({
        'avg_loss?': type('string').describe(
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
        ),
        'bitrate?': type('string').describe(
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
        ),
        'jitter?': type('string').describe(
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
        ),
        'latency?': type('string').describe(
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
        ),
        'max_loss?': type('string').describe(
          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
        ),
      }).describe(
        'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
      ),
      'as_device_to_crc?': type({
        'avg_loss?': type('string').describe(
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
        ),
        'bitrate?': type('string').describe(
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
        ),
        'jitter?': type('string').describe(
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
        ),
        'latency?': type('string').describe(
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
        ),
        'max_loss?': type('string').describe(
          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
        ),
      }).describe(
        'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
      ),
      'as_input?': type(
        type({
          'avg_loss?': type('string').describe(
            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
          ),
          'bitrate?': type('string').describe(
            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
          ),
          'jitter?': type('string').describe(
            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
          ),
          'latency?': type('string').describe(
            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
          ),
          'max_loss?': type('string').describe(
            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
          ),
        }).describe('Quality of Service object.'),
      )
        .and(
          type({
            'frame_rate?': type('string').describe(
              'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
            ),
            'resolution?': type('string').describe(
              'The number of pixels in each dimension that can be displayed by your video camera.',
            ),
          }),
        )
        .describe('Quality of service object.'),
      'as_output?': type(
        type({
          'avg_loss?': type('string').describe(
            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
          ),
          'bitrate?': type('string').describe(
            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
          ),
          'jitter?': type('string').describe(
            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
          ),
          'latency?': type('string').describe(
            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
          ),
          'max_loss?': type('string').describe(
            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
          ),
        }).describe('Quality of Service object.'),
      )
        .and(
          type({
            'frame_rate?': type('string').describe(
              'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
            ),
            'resolution?': type('string').describe(
              'The number of pixels in each dimension that can be displayed by your video camera.',
            ),
          }),
        )
        .describe('Quality of service object.'),
      'audio_device_from_crc?': type({
        'avg_loss?': type('string').describe(
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
        ),
        'bitrate?': type('string').describe(
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
        ),
        'jitter?': type('string').describe(
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
        ),
        'latency?': type('string').describe(
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
        ),
        'max_loss?': type('string').describe(
          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
        ),
      }).describe(
        'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
      ),
      'audio_device_to_crc?': type({
        'avg_loss?': type('string').describe(
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
        ),
        'bitrate?': type('string').describe(
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
        ),
        'jitter?': type('string').describe(
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
        ),
        'latency?': type('string').describe(
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
        ),
        'max_loss?': type('string').describe(
          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
        ),
      }).describe(
        'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
      ),
      'audio_input?': type({
        'avg_loss?': type('string').describe(
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
        ),
        'bitrate?': type('string').describe(
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
        ),
        'jitter?': type('string').describe(
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
        ),
        'latency?': type('string').describe(
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
        ),
        'max_loss?': type('string').describe(
          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
        ),
      }).describe('Quality of Service object.'),
      'audio_output?': type({
        'avg_loss?': type('string').describe(
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
        ),
        'bitrate?': type('string').describe(
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
        ),
        'jitter?': type('string').describe(
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
        ),
        'latency?': type('string').describe(
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
        ),
        'max_loss?': type('string').describe(
          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
        ),
      }).describe('Quality of Service object.'),
      'cpu_usage?': type({
        'system_max_cpu_usage?': type('string').describe('System Maximum CPU Usage'),
        'zoom_avg_cpu_usage?': type('string').describe('Zoom Average CPU Usage'),
        'zoom_max_cpu_usage?': type('string').describe('Zoom Maximum CPU Usage'),
        'zoom_min_cpu_usage?': type('string').describe('Zoom Minimum CPU Usage'),
      }),
      'date_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date-time of QOS'),
      'video_device_from_crc?': type({
        'avg_loss?': type('string').describe(
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
        ),
        'bitrate?': type('string').describe(
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
        ),
        'jitter?': type('string').describe(
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
        ),
        'latency?': type('string').describe(
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
        ),
        'max_loss?': type('string').describe(
          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
        ),
      }).describe(
        'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
      ),
      'video_device_to_crc?': type({
        'avg_loss?': type('string').describe(
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
        ),
        'bitrate?': type('string').describe(
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
        ),
        'jitter?': type('string').describe(
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
        ),
        'latency?': type('string').describe(
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
        ),
        'max_loss?': type('string').describe(
          'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
        ),
      }).describe(
        'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
      ),
      'video_input?': type(
        type({
          'avg_loss?': type('string').describe(
            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
          ),
          'bitrate?': type('string').describe(
            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
          ),
          'jitter?': type('string').describe(
            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
          ),
          'latency?': type('string').describe(
            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
          ),
          'max_loss?': type('string').describe(
            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
          ),
        }).describe('Quality of Service object.'),
      )
        .and(
          type({
            'frame_rate?': type('string').describe(
              'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
            ),
            'resolution?': type('string').describe(
              'The number of pixels in each dimension that can be displayed by your video camera.',
            ),
          }),
        )
        .describe('Quality of service object.'),
      'video_output?': type(
        type({
          'avg_loss?': type('string').describe(
            'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
          ),
          'bitrate?': type('string').describe(
            'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
          ),
          'jitter?': type('string').describe(
            'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
          ),
          'latency?': type('string').describe(
            'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
          ),
          'max_loss?': type('string').describe(
            'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
          ),
        }).describe('Quality of Service object.'),
      )
        .and(
          type({
            'frame_rate?': type('string').describe(
              'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
            ),
            'resolution?': type('string').describe(
              'The number of pixels in each dimension that can be displayed by your video camera.',
            ),
          }),
        )
        .describe('Quality of service object.'),
    }),
  )
    .array()
    .describe('Quality of service provided to the user.'),
  'version?': type('string').describe("Participant's Zoom Client version."),
})
  .describe('Participant QOS.')
  .configure({ ref: 'QOSParticipant' })

export type QOSParticipant = typeof QOSParticipantSchema.infer

export const QOSParticipantListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of pages returned for the request made.'),
    'page_size?': type('number.integer <= 10').describe('The number of items per page.'),
    'total_records?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The number of all records available across pages.'),
  }).describe('Pagination object.'),
)
  .and(
    type({
      'participants?': type(
        type({
          'device?': type('string').describe(
            'The type of device using which the participant joined the meeting.',
          ),
          'domain?': type('string').describe("Participant's PC domain."),
          'harddisk_id?': type('string').describe("Participant's hard disk ID."),
          'ip_address?': type('string').describe("Participant's IP address."),
          'join_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time at which participant joined the meeting.'),
          'leave_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The time at which participant left the meeting.'),
          'location?': type('string').describe("Participant's location."),
          'mac_addr?': type('string').describe("Participant's MAC address."),
          'pc_name?': type('string').describe("Participant's PC name."),
          'user_id?': type('string.uuid').describe('Participant ID.'),
          'user_name?': type('string').describe('Participant display name.'),
          'user_qos?': type(
            type({
              'as_device_from_crc?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                ),
                'latency?': type('string').describe(
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                ),
              }).describe(
                'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
              ),
              'as_device_to_crc?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                ),
                'latency?': type('string').describe(
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                ),
              }).describe(
                'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
              ),
              'as_input?': type(
                type({
                  'avg_loss?': type('string').describe(
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  ),
                  'bitrate?': type('string').describe(
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  ),
                  'jitter?': type('string').describe(
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  ),
                  'latency?': type('string').describe(
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  ),
                  'max_loss?': type('string').describe(
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  ),
                }).describe('Quality of Service object.'),
              )
                .and(
                  type({
                    'frame_rate?': type('string').describe(
                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    ),
                    'resolution?': type('string').describe(
                      'The number of pixels in each dimension that can be displayed by your video camera.',
                    ),
                  }),
                )
                .describe('Quality of service object.'),
              'as_output?': type(
                type({
                  'avg_loss?': type('string').describe(
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  ),
                  'bitrate?': type('string').describe(
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  ),
                  'jitter?': type('string').describe(
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  ),
                  'latency?': type('string').describe(
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  ),
                  'max_loss?': type('string').describe(
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  ),
                }).describe('Quality of Service object.'),
              )
                .and(
                  type({
                    'frame_rate?': type('string').describe(
                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    ),
                    'resolution?': type('string').describe(
                      'The number of pixels in each dimension that can be displayed by your video camera.',
                    ),
                  }),
                )
                .describe('Quality of service object.'),
              'audio_device_from_crc?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                ),
                'latency?': type('string').describe(
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                ),
              }).describe(
                'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
              ),
              'audio_device_to_crc?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                ),
                'latency?': type('string').describe(
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                ),
              }).describe(
                'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
              ),
              'audio_input?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                ),
                'latency?': type('string').describe(
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                ),
                'max_loss?': type('string').describe(
                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                ),
              }).describe('Quality of Service object.'),
              'audio_output?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                ),
                'latency?': type('string').describe(
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                ),
                'max_loss?': type('string').describe(
                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                ),
              }).describe('Quality of Service object.'),
              'cpu_usage?': type({
                'system_max_cpu_usage?': type('string').describe('System Maximum CPU Usage'),
                'zoom_avg_cpu_usage?': type('string').describe('Zoom Average CPU Usage'),
                'zoom_max_cpu_usage?': type('string').describe('Zoom Maximum CPU Usage'),
                'zoom_min_cpu_usage?': type('string').describe('Zoom Minimum CPU Usage'),
              }),
              'date_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date-time of QOS'),
              'video_device_from_crc?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                ),
                'latency?': type('string').describe(
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                ),
              }).describe(
                'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
              ),
              'video_device_to_crc?': type({
                'avg_loss?': type('string').describe(
                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                ),
                'bitrate?': type('string').describe(
                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                ),
                'jitter?': type('string').describe(
                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                ),
                'latency?': type('string').describe(
                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                ),
                'max_loss?': type('string').describe(
                  'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                ),
              }).describe(
                'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
              ),
              'video_input?': type(
                type({
                  'avg_loss?': type('string').describe(
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  ),
                  'bitrate?': type('string').describe(
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  ),
                  'jitter?': type('string').describe(
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  ),
                  'latency?': type('string').describe(
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  ),
                  'max_loss?': type('string').describe(
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  ),
                }).describe('Quality of Service object.'),
              )
                .and(
                  type({
                    'frame_rate?': type('string').describe(
                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    ),
                    'resolution?': type('string').describe(
                      'The number of pixels in each dimension that can be displayed by your video camera.',
                    ),
                  }),
                )
                .describe('Quality of service object.'),
              'video_output?': type(
                type({
                  'avg_loss?': type('string').describe(
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  ),
                  'bitrate?': type('string').describe(
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  ),
                  'jitter?': type('string').describe(
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  ),
                  'latency?': type('string').describe(
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  ),
                  'max_loss?': type('string').describe(
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  ),
                }).describe('Quality of Service object.'),
              )
                .and(
                  type({
                    'frame_rate?': type('string').describe(
                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    ),
                    'resolution?': type('string').describe(
                      'The number of pixels in each dimension that can be displayed by your video camera.',
                    ),
                  }),
                )
                .describe('Quality of service object.'),
            }),
          )
            .array()
            .describe('Quality of service provided to the user.'),
          'version?': type('string').describe("Participant's Zoom Client version."),
        }).describe('Participant QOS.'),
      )
        .array()
        .describe('Array of user objects.'),
    }),
  )
  .describe('Participant QOS list.')
  .configure({ ref: 'QOSParticipantList' })

export type QOSParticipantList = typeof QOSParticipantListSchema.infer

export const QOSVideoSchema = type(
  type({
    'avg_loss?': type('string').describe(
      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
    ),
    'bitrate?': type('string').describe(
      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
    ),
    'jitter?': type('string').describe(
      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
    ),
    'latency?': type('string').describe(
      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
    ),
    'max_loss?': type('string').describe(
      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
    ),
  }).describe('Quality of Service object.'),
)
  .and(
    type({
      'frame_rate?': type('string').describe(
        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
      ),
      'resolution?': type('string').describe(
        'The number of pixels in each dimension that can be displayed by your video camera.',
      ),
    }),
  )
  .describe('Quality of service object.')
  .configure({ ref: 'QOSVideo' })

export type QOSVideo = typeof QOSVideoSchema.infer

export const QoSPhoneSchema = type({
  'avg_loss?': type('string').describe(
    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
  ),
  'bitrate?': type('string').describe(
    'The number of bits per second that can be transmitted along a digital network.',
  ),
  'jitter?': type('string').describe('The variation in the delay of received packets.'),
  'max_loss?': type('string').describe(
    'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
  ),
  'mos?': type('string').describe(
    'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
  ),
  'network_delay?': type('string').describe(
    'The amount of time it takes for a VoIP packet to travel from one point to another.',
  ),
})
  .describe('Quality of Service object.')
  .configure({ ref: 'QoSPhone' })

export type QoSPhone = typeof QoSPhoneSchema.infer

export const RecordingSchema = type({
  'deleted_time?': type('string').describe(
    'The time at which recording was deleted. Returned in the response only for trash query.',
  ),
  'download_url?': type('string').describe(
    "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
  ),
  'file_size?': type('number').describe('The recording file size.'),
  'file_type?': type('string').describe(
    'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
  ),
  'id?': type('string').describe(
    'The recording file ID. Included in the response of general query.',
  ),
  'meeting_id?': type('string').describe('The meeting ID. '),
  'play_url?': type('string').describe('The URL using which a recording file can be played.'),
  'recording_end?': type('string').describe('The recording end time. Response in general query.'),
  'recording_start?': type('string').describe('The recording start time.'),
  'recording_type?': type('string').describe(
    'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
  ),
  'status?': type("'completed'").describe('The recording status.'),
})
  .describe('Recording file object.')
  .configure({ ref: 'Recording' })

export type Recording = typeof RecordingSchema.infer

export const RecordingListSchema = type({
  'recording_files?': type(
    type({
      'deleted_time?': type('string').describe(
        'The time at which recording was deleted. Returned in the response only for trash query.',
      ),
      'download_url?': type('string').describe(
        "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
      ),
      'file_size?': type('number').describe('The recording file size.'),
      'file_type?': type('string').describe(
        'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
      ),
      'id?': type('string').describe(
        'The recording file ID. Included in the response of general query.',
      ),
      'meeting_id?': type('string').describe('The meeting ID. '),
      'play_url?': type('string').describe('The URL using which a recording file can be played.'),
      'recording_end?': type('string').describe(
        'The recording end time. Response in general query.',
      ),
      'recording_start?': type('string').describe('The recording start time.'),
      'recording_type?': type('string').describe(
        'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
      ),
      'status?': type("'completed'").describe('The recording status.'),
    }).describe('Recording file object.'),
  )
    .array()
    .describe('List of recording file.'),
})
  .describe('List of recording file.')
  .configure({ ref: 'RecordingList' })

export type RecordingList = typeof RecordingListSchema.infer

export const RecordingMeetingSchema = type(
  type({
    'account_id?': type('string').describe('Unique Identifier of the user account.'),
    'duration?': type('number.integer').describe('Meeting duration.'),
    'host_id?': type('string').describe('ID of the user set as host of meeting.'),
    'id?': type('string').describe('Meeting ID - also known as the meeting number.'),
    'recording_count?': type('string').describe(
      'Number of recording files returned in the response of this API call.',
    ),
    'start_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The time at which the meeting started.'),
    'topic?': type('string').describe('Meeting topic.'),
    'total_size?': type('string').describe('Total size of the recording.'),
    'type?': type('string').describe(
      'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
    ),
    'uuid?': type('string').describe(
      'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
    ),
  }),
)
  .and(
    type({
      'recording_files?': type(
        type({
          'deleted_time?': type('string').describe(
            'The time at which recording was deleted. Returned in the response only for trash query.',
          ),
          'download_url?': type('string').describe(
            "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
          ),
          'file_size?': type('number').describe('The recording file size.'),
          'file_type?': type('string').describe(
            'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
          ),
          'id?': type('string').describe(
            'The recording file ID. Included in the response of general query.',
          ),
          'meeting_id?': type('string').describe('The meeting ID. '),
          'play_url?': type('string').describe(
            'The URL using which a recording file can be played.',
          ),
          'recording_end?': type('string').describe(
            'The recording end time. Response in general query.',
          ),
          'recording_start?': type('string').describe('The recording start time.'),
          'recording_type?': type('string').describe(
            'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
          ),
          'status?': type("'completed'").describe('The recording status.'),
        }).describe('Recording file object.'),
      )
        .array()
        .describe('List of recording file.'),
    }).describe('List of recording file.'),
  )
  .describe('The recording meeting object.')
  .configure({ ref: 'RecordingMeeting' })

export type RecordingMeeting = typeof RecordingMeetingSchema.infer

export const RecordingMeetingListSchema = type(
  type(
    type({
      'from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Start Date.'),
      'to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('End Date.'),
    }).describe('DateTime Object.'),
  ).and(
    type({
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      ),
      'page_count?': type('number.integer').describe(
        'The number of pages returned for the request made.',
      ),
      'page_size?': type('number.integer <= 300').describe(
        'The number of records returned within a single API call.',
      ),
      'total_records?': type('number.integer').describe(
        'The number of all records available across pages.',
      ),
    }).describe('Pagination object.'),
  ),
)
  .and(
    type({
      'meetings?': type(
        type(
          type({
            'account_id?': type('string').describe('Unique Identifier of the user account.'),
            'duration?': type('number.integer').describe('Meeting duration.'),
            'host_id?': type('string').describe('ID of the user set as host of meeting.'),
            'id?': type('string').describe('Meeting ID - also known as the meeting number.'),
            'recording_count?': type('string').describe(
              'Number of recording files returned in the response of this API call.',
            ),
            'start_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time at which the meeting started.'),
            'topic?': type('string').describe('Meeting topic.'),
            'total_size?': type('string').describe('Total size of the recording.'),
            'type?': type('string').describe(
              'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
            ),
            'uuid?': type('string').describe(
              'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
            ),
          }),
        )
          .and(
            type({
              'recording_files?': type(
                type({
                  'deleted_time?': type('string').describe(
                    'The time at which recording was deleted. Returned in the response only for trash query.',
                  ),
                  'download_url?': type('string').describe(
                    "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                  ),
                  'file_size?': type('number').describe('The recording file size.'),
                  'file_type?': type('string').describe(
                    'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                  ),
                  'id?': type('string').describe(
                    'The recording file ID. Included in the response of general query.',
                  ),
                  'meeting_id?': type('string').describe('The meeting ID. '),
                  'play_url?': type('string').describe(
                    'The URL using which a recording file can be played.',
                  ),
                  'recording_end?': type('string').describe(
                    'The recording end time. Response in general query.',
                  ),
                  'recording_start?': type('string').describe('The recording start time.'),
                  'recording_type?': type('string').describe(
                    'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                  ),
                  'status?': type("'completed'").describe('The recording status.'),
                }).describe('Recording file object.'),
              )
                .array()
                .describe('List of recording file.'),
            }).describe('List of recording file.'),
          )
          .describe('The recording meeting object.'),
      )
        .array()
        .describe('List of recordings.'),
    }),
  )
  .describe('List of recordings.')
  .configure({ ref: 'RecordingMeetingList' })

export type RecordingMeetingList = typeof RecordingMeetingListSchema.infer

export const RecordingRegistrantListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'registrants?': type(
        type(type({ 'id?': 'string' })).and(
          type({
            'address?': type('string').describe("Registrant's address."),
            'city?': type('string').describe("Registrant's city."),
            'comments?': type('string').describe(
              'A field that allows registrants to provide any questions or comments that they might have.',
            ),
            'country?': type('string').describe(
              "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
            ),
            'custom_questions?': type(
              type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
            )
              .array()
              .describe('Custom questions.'),
            email: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
              )
              .describe('A valid email address of the registrant.'),
            first_name: type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe("Registrant's first name."),
            'industry?': type('string').describe("Registrant's Industry."),
            'job_title?': type('string').describe("Registrant's job title."),
            'last_name?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe("Registrant's last name."),
            'no_of_employees?': type('string').describe(
              'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
            ),
            'org?': type('string').describe("Registrant's Organization."),
            'phone?': type('string').describe("Registrant's Phone number."),
            'purchasing_time_frame?': type('string').describe(
              'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
            ),
            'role_in_purchase_process?': type('string').describe(
              'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
            ),
            'state?': type('string').describe("Registrant's State/Province."),
            'zip?': type('string').describe("Registrant's Zip/Postal Code."),
          })
            .describe('Registrant base object.')
            .describe(' Registrant.'),
        ),
      )
        .array()
        .describe('List of Registrant objects'),
    }),
  )
  .describe('List of Recording Registration')
  .configure({ ref: 'RecordingRegistrantList' })

export type RecordingRegistrantList = typeof RecordingRegistrantListSchema.infer

export const RecordingRegistrantQuestionsSchema = type({
  'custom_questions?': type(
    type({
      'answers?': type('string[]').describe(
        'Answer choices for the question. Can not be used with Short answer type.',
      ),
      'required?': type('boolean').describe(
        'State whether registrants are required to answer custom questions or not.',
      ),
      'title?': type('string').describe('Title of the question.'),
      'type?': type("'short' | 'single' | 'multiple'").describe(
        'The type of registration question and answers.',
      ),
    }),
  )
    .array()
    .describe('Array of Registrant Custom Questions'),
  'questions?': type(
    type({
      'field_name?': type(
        "'last_name' | 'address' | 'city' | 'country' | 'zip' | 'state' | 'phone' | 'industry' | 'org' | 'job_title' | 'purchasing_time_frame' | 'role_in_purchase_process' | 'no_of_employees' | 'comments'",
      ).describe('Field name.'),
      'required?': type('boolean').describe(
        'State whether the field is required to be answered by the registrant or not.',
      ),
    }),
  )
    .array()
    .describe('Array of Registrant Questions'),
})
  .describe('Recording Registrant Questions')
  .configure({ ref: 'RecordingRegistrantQuestions' })

export type RecordingRegistrantQuestions = typeof RecordingRegistrantQuestionsSchema.infer

export const RecordingRegistrantStatusSchema = type({
  action: "'approve' | 'deny'",
  'registrants?': type(type({ 'id?': 'string' }))
    .array()
    .describe('List of registrants'),
})
  .describe('Registrant Status')
  .configure({ ref: 'RecordingRegistrantStatus' })

export type RecordingRegistrantStatus = typeof RecordingRegistrantStatusSchema.infer

export const RecordingSettingsSchema = type({
  'approval_type?': type('0 | 1 | 2').describe(
    'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
  ),
  'authentication_domains?': type('string').describe('Authentication domains.'),
  'authentication_option?': type('string').describe('Authentication Options.'),
  'on_demand?': type('boolean').describe(
    'Determine whether registration  isrequired to view the recording.',
  ),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
    ),
  'recording_authentication?': type('boolean').describe('Only authenticated users can view.'),
  'send_email_to_host?': type('boolean').describe(
    'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
  ),
  'share_recording?': type("'publicly' | 'internally' | 'none'").describe(
    'Determine how the meeting recording is shared.',
  ),
  'show_social_share_buttons?': type('boolean').describe(
    'Show social share buttons on registration page. This applies for On-demand recordings only.',
  ),
  'topic?': type('string').describe('Name of the recording.'),
  'viewer_download?': type('boolean').describe(
    'Determine whether a viewer can download the recording file or not.',
  ),
}).configure({ ref: 'RecordingSettings' })

export type RecordingSettings = typeof RecordingSettingsSchema.infer

export const RecurrenceSchema = type({
  'end_date_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
  ),
  'end_times?': type('number.integer <= 365').describe(
    'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
  ),
  'monthly_day?': type('number.integer').describe(
    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
  ),
  'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
  ),
  'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
    "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
  ),
  'repeat_interval?': type('number.integer').describe(
    'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
  ),
  type: type('1 | 2 | 3').describe(
    'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
  ),
  'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
    'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
  ),
})
  .describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  )
  .configure({ ref: 'Recurrence' })

export type Recurrence = typeof RecurrenceSchema.infer

export const RegistrantSchema = type({
  'address?': type('string').describe("Registrant's address."),
  'city?': type('string').describe("Registrant's city."),
  'comments?': type('string').describe(
    'A field that allows registrants to provide any questions or comments that they might have.',
  ),
  'country?': type('string').describe(
    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
  ),
  'custom_questions?': type(
    type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
  )
    .array()
    .describe('Custom questions.'),
  email: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('A valid email address of the registrant.'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Registrant's first name."),
  'industry?': type('string').describe("Registrant's Industry."),
  'job_title?': type('string').describe("Registrant's job title."),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Registrant's last name."),
  'no_of_employees?': type('string').describe(
    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
  ),
  'org?': type('string').describe("Registrant's Organization."),
  'phone?': type('string').describe("Registrant's Phone number."),
  'purchasing_time_frame?': type('string').describe(
    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
  ),
  'role_in_purchase_process?': type('string').describe(
    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
  ),
  'state?': type('string').describe("Registrant's State/Province."),
  'zip?': type('string').describe("Registrant's Zip/Postal Code."),
})
  .describe('Registrant base object.')
  .configure({ ref: 'Registrant' })

export type Registrant = typeof RegistrantSchema.infer

export const RegistrantListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'registrants?': type(
        type(
          type(type({ 'id?': type('string').describe('Registrant ID.') })).and(
            type({
              'address?': type('string').describe("Registrant's address."),
              'city?': type('string').describe("Registrant's city."),
              'comments?': type('string').describe(
                'A field that allows registrants to provide any questions or comments that they might have.',
              ),
              'country?': type('string').describe(
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              ),
              'custom_questions?': type(
                type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
              )
                .array()
                .describe('Custom questions.'),
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                )
                .describe('A valid email address of the registrant.'),
              first_name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe("Registrant's first name."),
              'industry?': type('string').describe("Registrant's Industry."),
              'job_title?': type('string').describe("Registrant's job title."),
              'last_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe("Registrant's last name."),
              'no_of_employees?': type('string').describe(
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              ),
              'org?': type('string').describe("Registrant's Organization."),
              'phone?': type('string').describe("Registrant's Phone number."),
              'purchasing_time_frame?': type('string').describe(
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              ),
              'role_in_purchase_process?': type('string').describe(
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              ),
              'state?': type('string').describe("Registrant's State/Province."),
              'zip?': type('string').describe("Registrant's Zip/Postal Code."),
            })
              .describe('Registrant base object.')
              .describe(' Registrant.'),
          ),
        ).and(
          type({
            'create_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time at which the registrant registered.'),
            'join_url?': type('string').describe(
              'The URL using which an approved registrant can join the webinar.',
            ),
            'status?': type('string').describe(
              "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
            ),
          }),
        ),
      )
        .array()
        .describe('List of registrant objects.'),
    }),
  )
  .describe('List of users.')
  .configure({ ref: 'RegistrantList' })

export type RegistrantList = typeof RegistrantListSchema.infer

export const RegistrantStatusSchema = type({
  action: type("'approve' | 'cancel' | 'deny'").describe(
    "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
  ),
  'registrants?': type(type({ 'email?': 'string', 'id?': 'string' }))
    .array()
    .describe('List of registrants.'),
}).configure({ ref: 'RegistrantStatus' })

export type RegistrantStatus = typeof RegistrantStatusSchema.infer

export const RoleListSchema = type({
  'roles?': type(
    type({
      'description?': type('string').describe('Role Description'),
      'id?': type('string').describe('Role Id'),
      'name?': type('string').describe('Role Name'),
      'total_members?': type('number.integer').describe('Total members in this role'),
    }),
  )
    .array()
    .describe('List of Roles objects'),
  'total_records?': type('number.integer').describe(
    'The number of all records available across pages',
  ),
})
  .describe('List of Roles')
  .configure({ ref: 'RoleList' })

export type RoleList = typeof RoleListSchema.infer

export const RoleMembersAddSchema = type({
  'members?': type(
    type({
      'email?': type('string').describe(
        'User email address. Must have id or email, if given id, the email is ignored.',
      ),
      'id?': type('string').describe('User ID'),
    }),
  )
    .array()
    .describe("List of Role's members"),
})
  .describe('Add Role Members')
  .configure({ ref: 'RoleMembersAdd' })

export type RoleMembersAdd = typeof RoleMembersAddSchema.infer

export const RoleMembersListSchema = type({
  'members?': type(
    type({
      'department?': type('string').describe('Member Department'),
      'email?': type('string').describe('Member Email'),
      'first_name?': type('string').describe('Member First Name'),
      'id?': type('string').describe('Member ID'),
      'last_name?': type('string').describe('Member Last Name'),
      'type?': type('number.integer').describe('Member Type'),
    }),
  )
    .array()
    .describe('List of a Role Members'),
  'next_page_token?': type('string').describe(
    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
  ),
  'page_count?': type('number.integer').describe(
    'The number of pages returned for the request made.',
  ),
  'page_number?': type('number.integer').describe('The page number of the current results.'),
  'page_size?': type('number.integer <= 300').describe(
    'The number of records returned within a single API call.',
  ),
  'total_records?': type('number.integer').describe(
    'The total number of all the records available across pages.',
  ),
})
  .describe('List of a Role Members')
  .configure({ ref: 'RoleMembersList' })

export type RoleMembersList = typeof RoleMembersListSchema.infer

export const SessionSchema = type({
  'agenda?': type('string').describe('Meeting description.'),
  'duration?': type('number.integer').describe(
    'Meeting duration (minutes). Used for scheduled meetings only.',
  ),
  'password?': type('string').describe(
    'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
  ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    ),
  }).describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  ),
  'settings?': type({
    'allow_multiple_devices?': type('boolean').describe(
      'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    ),
    'alternative_hosts?': type('string').describe(
      "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
    ),
    'alternative_hosts_email_notification?': type('boolean').describe(
      'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
    ),
    'approval_type?': type('0 | 1 | 2').describe(
      'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    ),
    'approved_or_denied_countries_or_regions?': type({
      'approved_list?': type('string[]').describe(
        'List of countries/regions from where participants can join this meeting. ',
      ),
      'denied_list?': type('string[]').describe(
        'List of countries/regions from where participants can not join this meeting. ',
      ),
      'enable?': type('boolean').describe(
        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
      ),
      'method?': type("'approve' | 'deny'").describe(
        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
      ),
    }).describe(
      'Approve or block users from specific regions/countries from joining this meeting. \n',
    ),
    'audio?': type("'both' | 'telephony' | 'voip'").describe(
      'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
    ),
    'authentication_domains?': type('string').describe(
      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
    ),
    'authentication_exception?': type(
      type({
        'email?': type('string.email').describe('Email address of the participant.'),
        'name?': type('string').describe('Name of the participant.'),
      }),
    )
      .array()
      .describe(
        'The participants added here will receive unique meeting invite links and bypass authentication.',
      ),
    'authentication_name?': type('string').describe(
      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
    ),
    'authentication_option?': type('string').describe('Meeting authentication option id.'),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    ),
    'breakout_room?': type({
      'enable?': type('boolean').describe(
        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
      ),
      'rooms?': type(
        type({
          'name?': type('string').describe('Name of the breakout room.'),
          'participants?': type('string[]').describe(
            'Email addresses of the participants who are to be assigned to the breakout room.',
          ),
        }),
      )
        .array()
        .describe('Create room(s).'),
    }).describe(
      'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
    ),
    'close_registration?': type('boolean').describe('Close registration after event date'),
    'cn_meeting?': type('boolean').describe('Host meeting in China.'),
    'contact_email?': type('string').describe('Contact email for registration'),
    'contact_name?': type('string').describe('Contact name for registration'),
    'custom_keys?': type(
      type(
        type({
          'key?': type('string')
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
            .describe('Custom key associated with the user.'),
          'value?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Value of the custom key associated with the user.'),
        }),
      ).array(),
    )
      .and(type('unknown[] <= 10'))
      .describe('Custom keys and values assigned to the meeting.'),
    'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
      'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
    ),
    'enforce_login?': type('boolean').describe(
      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    ),
    'enforce_login_domains?': type('string').describe(
      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
    ),
    'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
    'global_dial_in_numbers?': type(
      type({
        'city?': type('string').describe('City of the number, if any. For example, Chicago.'),
        'country?': type('string').describe('Country code. For example, BR.'),
        'country_name?': type('string').describe('Full name of country. For example, Brazil.'),
        'number?': type('string').describe('Phone number. For example, +1 2332357613.'),
        'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
      }),
    )
      .array()
      .describe('Global Dial-in Countries/Regions'),
    'host_video?': type('boolean').describe('Start video when the host joins the meeting.'),
    'in_meeting?': type('boolean').describe('Host meeting in India.'),
    'jbh_time?': type('0 | 5 | 10').describe(
      'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
    ),
    'join_before_host?': type('boolean').describe(
      'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
    ),
    'language_interpretation?': type({
      'enable?': 'boolean',
      'interpreters?': type(
        type({
          'email?': type('string.email').describe('Email address of the interpreter.'),
          'languages?': type('string').describe(
            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
          ),
        }),
      )
        .array()
        .describe('Information associated with the interpreter.'),
    }),
    'meeting_authentication?': type('boolean').describe(
      '`true`- Only authenticated users can join meetings.',
    ),
    'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
    'participant_video?': type('boolean').describe(
      'Start video when participants join the meeting.',
    ),
    'registrants_confirmation_email?': type('boolean').describe(
      'Send confirmation email to registrants upon successful registration.',
    ),
    'registrants_email_notification?': type('boolean').describe(
      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    ),
    'registration_type?': type('1 | 2 | 3').describe(
      'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
    ),
    'show_share_button?': type('boolean').describe(
      'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
    ),
    'use_pmi?': type('boolean').describe(
      'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
    ),
    'waiting_room?': type('boolean').describe('Enable waiting room'),
    'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
  }).describe('Meeting settings.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Meeting topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('1 | 2 | 3 | 8').describe(
    'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
  ),
})
  .describe('Base object for sessions.')
  .configure({ ref: 'Session' })

export type Session = typeof SessionSchema.infer

export const SessionUpdateSchema = type({
  'agenda?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Meeting description.'),
  'duration?': type('number.integer').describe(
    'Meeting duration (minutes). Used for scheduled meetings only.',
  ),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
    ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    ),
  }).describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  ),
  'settings?': type(
    type({
      'allow_multiple_devices?': type('boolean').describe(
        'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      ),
      'alternative_hosts?': type('string').describe(
        "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
      ),
      'alternative_hosts_email_notification?': type('boolean').describe(
        'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
      ),
      'approval_type?': type('0 | 1 | 2').describe(
        'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      ),
      'approved_or_denied_countries_or_regions?': type({
        'approved_list?': type('string[]').describe(
          'List of countries/regions from where participants can join this meeting. ',
        ),
        'denied_list?': type('string[]').describe(
          'List of countries/regions from where participants can not join this meeting. ',
        ),
        'enable?': type('boolean').describe(
          '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
        ),
        'method?': type("'approve' | 'deny'").describe(
          'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
        ),
      }).describe(
        'Approve or block users from specific regions/countries from joining this meeting. \n',
      ),
      'audio?': type("'both' | 'telephony' | 'voip'").describe(
        'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
      ),
      'authentication_domains?': type('string').describe(
        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      ),
      'authentication_exception?': type(
        type({
          'email?': type('string.email').describe('Email address of the participant.'),
          'name?': type('string').describe('Name of the participant.'),
        }),
      )
        .array()
        .describe(
          'The participants added here will receive unique meeting invite links and bypass authentication.',
        ),
      'authentication_name?': type('string').describe(
        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      ),
      'authentication_option?': type('string').describe('Meeting authentication option id.'),
      'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      ),
      'breakout_room?': type({
        'enable?': type('boolean').describe(
          'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
        ),
        'rooms?': type(
          type({
            'name?': type('string').describe('Name of the breakout room.'),
            'participants?': type('string[]').describe(
              'Email addresses of the participants who are to be assigned to the breakout room.',
            ),
          }),
        )
          .array()
          .describe('Create room(s).'),
      }).describe(
        'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
      ),
      'close_registration?': type('boolean').describe('Close registration after event date'),
      'cn_meeting?': type('boolean').describe('Host meeting in China.'),
      'contact_email?': type('string').describe('Contact email for registration'),
      'contact_name?': type('string').describe('Contact name for registration'),
      'custom_keys?': type(
        type(
          type({
            'key?': type('string')
              .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
              .describe('Custom key associated with the user.'),
            'value?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe('Value of the custom key associated with the user.'),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 10'))
        .describe('Custom keys and values assigned to the meeting.'),
      'encryption_type?': type("'enhanced_encryption' | 'e2ee'").describe(
        'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
      ),
      'enforce_login?': type('boolean').describe(
        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      ),
      'enforce_login_domains?': type('string').describe(
        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      ),
      'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
      'global_dial_in_numbers?': type(
        type({
          'city?': type('string').describe('City of the number, if any. For example, Chicago.'),
          'country?': type('string').describe('Country code. For example, BR.'),
          'country_name?': type('string').describe('Full name of country. For example, Brazil.'),
          'number?': type('string').describe('Phone number. For example, +1 2332357613.'),
          'type?': type("'toll' | 'tollfree'").describe('Type of number. '),
        }),
      )
        .array()
        .describe('Global Dial-in Countries/Regions'),
      'host_video?': type('boolean').describe('Start video when the host joins the meeting.'),
      'in_meeting?': type('boolean').describe('Host meeting in India.'),
      'jbh_time?': type('0 | 5 | 10').describe(
        'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
      ),
      'join_before_host?': type('boolean').describe(
        'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
      ),
      'language_interpretation?': type({
        'enable?': 'boolean',
        'interpreters?': type(
          type({
            'email?': type('string.email').describe('Email address of the interpreter.'),
            'languages?': type('string').describe(
              'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
            ),
          }),
        )
          .array()
          .describe('Information associated with the interpreter.'),
      }),
      'meeting_authentication?': type('boolean').describe(
        '`true`- Only authenticated users can join meetings.',
      ),
      'mute_upon_entry?': type('boolean').describe('Mute participants upon entry.'),
      'participant_video?': type('boolean').describe(
        'Start video when participants join the meeting.',
      ),
      'registrants_confirmation_email?': type('boolean').describe(
        'Send confirmation email to registrants upon successful registration.',
      ),
      'registrants_email_notification?': type('boolean').describe(
        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      ),
      'registration_type?': type('1 | 2 | 3').describe(
        'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
      ),
      'show_share_button?': type('boolean').describe(
        'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      ),
      'use_pmi?': type('boolean').describe(
        'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
      ),
      'waiting_room?': type('boolean').describe('Enable waiting room'),
      'watermark?': type('boolean').describe('Add watermark when viewing a shared screen.'),
    }).describe('Meeting settings.'),
  ).and(
    type({
      'registrants_confirmation_email?': type('boolean').describe(
        'Send confirmation Email to Registrants',
      ),
    }),
  ),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
  ),
  'template_id?': type('string').describe(
    'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Meeting topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('1 | 2 | 3 | 8').describe(
    'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
  ),
})
  .describe('Base object for sessions.')
  .configure({ ref: 'SessionUpdate' })

export type SessionUpdate = typeof SessionUpdateSchema.infer

export const SessionWebinarSchema = type({
  'agenda?': type('string').describe('Webinar description.'),
  'duration?': type('number.integer').describe(
    'Webinar duration (minutes). Used for scheduled webinars only.',
  ),
  'password?': type('string').describe(
    'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
  ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type('string').describe(
      'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
    ),
  }).describe(
    'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  ),
  'settings?': type({
    'allow_multiple_devices?': type('boolean').describe(
      'Allow attendees to join from multiple devices.',
    ),
    'alternative_hosts?': type('string').describe(
      'Alternative host emails or IDs. Multiple values separated by comma.',
    ),
    'approval_type?': type('0 | 1 | 2').describe(
      '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    ),
    'attendees_and_panelists_reminder_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
      ),
    }).describe('Send reminder email to attendees and panelists.'),
    'audio?': type("'both' | 'telephony' | 'voip'").describe(
      'Determine how participants can join the audio portion of the webinar.',
    ),
    'authentication_domains?': type('string').describe(
      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
    ),
    'authentication_name?': type('string').describe(
      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
    ),
    'authentication_option?': type('string').describe('Webinar authentication option id.'),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    ),
    'close_registration?': type('boolean').describe('Close registration after event date.'),
    'contact_email?': type('string').describe('Contact email for registration'),
    'contact_name?': type('string').describe('Contact name for registration'),
    'email_language?': type('string').describe(
      'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
    ),
    'enforce_login?': type('boolean').describe(
      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
    ),
    'enforce_login_domains?': type('string').describe(
      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
    ),
    'follow_up_absentees_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
      ),
    }).describe('Send follow-up email to absentees.'),
    'follow_up_attendees_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
      ),
    }).describe('Send follow-up email to attendees.'),
    'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
    'hd_video?': type('boolean').describe('Default to HD video.'),
    'host_video?': type('boolean').describe('Start video when host joins webinar.'),
    'meeting_authentication?': type('boolean').describe(
      '`true`- Only authenticated users can join Webinar.',
    ),
    'notify_registrants?': type('boolean').describe(
      'Send notification email to registrants when the host updates a webinar.',
    ),
    'on_demand?': type('boolean').describe('Make the webinar on-demand'),
    'panelists_invitation_email_notification?': type('boolean').describe(
      '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
    ),
    'panelists_video?': type('boolean').describe('Start video when panelists join webinar.'),
    'post_webinar_survey?': type('boolean').describe(
      "Zoom will open a survey page in attendees' browsers after leaving the webinar",
    ),
    'practice_session?': type('boolean').describe('Enable practice session.'),
    'question_and_answer?': type({
      'allow_anonymous_questions?': type('boolean').describe(
        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
      ),
      'answer_questions?': type("'only' | 'all'").describe(
        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
      ),
      'attendees_can_comment?': type('boolean').describe(
        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
      ),
      'attendees_can_upvote?': type('boolean').describe(
        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
      ),
      'enable?': type('boolean').describe(
        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
      ),
    }).describe(
      "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
    ),
    'registrants_confirmation_email?': type('boolean').describe(
      'Send confirmation email to registrants',
    ),
    'registrants_email_notification?': type('boolean').describe(
      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    ),
    'registrants_restrict_number?': type('number.integer >= 0 & number.integer <= 20000').describe(
      'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
    ),
    'registration_type?': type('1 | 2 | 3').describe(
      'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
    ),
    'show_share_button?': type('boolean').describe(
      'Show social share buttons on the registration page.',
    ),
    'survey_url?': type('string').describe('Survey url for post webinar survey'),
  }).describe('Webinar settings.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Webinar topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('5 | 6 | 9').describe(
    'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
  ),
})
  .describe('Base webinar object for sessions.')
  .configure({ ref: 'SessionWebinar' })

export type SessionWebinar = typeof SessionWebinarSchema.infer

export const SessionWebinarUpdateSchema = type({
  'agenda?': type('string').describe('Webinar description.'),
  'duration?': type('number.integer').describe(
    'Webinar duration (minutes). Used for scheduled webinar only.',
  ),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
    ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    ),
  }).describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  ),
  'settings?': type(
    type({
      'allow_multiple_devices?': type('boolean').describe(
        'Allow attendees to join from multiple devices.',
      ),
      'alternative_hosts?': type('string').describe(
        'Alternative host emails or IDs. Multiple values separated by comma.',
      ),
      'approval_type?': type('0 | 1 | 2').describe(
        '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      ),
      'attendees_and_panelists_reminder_email_notification?': type({
        'enable?': type('boolean').describe(
          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
        ),
        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
        ),
      }).describe('Send reminder email to attendees and panelists.'),
      'audio?': type("'both' | 'telephony' | 'voip'").describe(
        'Determine how participants can join the audio portion of the webinar.',
      ),
      'authentication_domains?': type('string').describe(
        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      ),
      'authentication_name?': type('string').describe(
        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      ),
      'authentication_option?': type('string').describe('Webinar authentication option id.'),
      'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      ),
      'close_registration?': type('boolean').describe('Close registration after event date.'),
      'contact_email?': type('string').describe('Contact email for registration'),
      'contact_name?': type('string').describe('Contact name for registration'),
      'email_language?': type('string').describe(
        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      ),
      'enforce_login?': type('boolean').describe(
        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      ),
      'enforce_login_domains?': type('string').describe(
        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      ),
      'follow_up_absentees_email_notification?': type({
        'enable?': type('boolean').describe(
          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
        ),
        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
        ),
      }).describe('Send follow-up email to absentees.'),
      'follow_up_attendees_email_notification?': type({
        'enable?': type('boolean').describe(
          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
        ),
        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
        ),
      }).describe('Send follow-up email to attendees.'),
      'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
      'hd_video?': type('boolean').describe('Default to HD video.'),
      'host_video?': type('boolean').describe('Start video when host joins webinar.'),
      'meeting_authentication?': type('boolean').describe(
        '`true`- Only authenticated users can join Webinar.',
      ),
      'notify_registrants?': type('boolean').describe(
        'Send notification email to registrants when the host updates a webinar.',
      ),
      'on_demand?': type('boolean').describe('Make the webinar on-demand'),
      'panelists_invitation_email_notification?': type('boolean').describe(
        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      ),
      'panelists_video?': type('boolean').describe('Start video when panelists join webinar.'),
      'post_webinar_survey?': type('boolean').describe(
        "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      ),
      'practice_session?': type('boolean').describe('Enable practice session.'),
      'question_and_answer?': type({
        'allow_anonymous_questions?': type('boolean').describe(
          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
        ),
        'answer_questions?': type("'only' | 'all'").describe(
          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
        ),
        'attendees_can_comment?': type('boolean').describe(
          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
        ),
        'attendees_can_upvote?': type('boolean').describe(
          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
        ),
        'enable?': type('boolean').describe(
          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
        ),
      }).describe(
        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
      ),
      'registrants_confirmation_email?': type('boolean').describe(
        'Send confirmation email to registrants',
      ),
      'registrants_email_notification?': type('boolean').describe(
        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      ),
      'registrants_restrict_number?': type(
        'number.integer >= 0 & number.integer <= 20000',
      ).describe(
        'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
      ),
      'registration_type?': type('1 | 2 | 3').describe(
        'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
      ),
      'show_share_button?': type('boolean').describe(
        'Show social share buttons on the registration page.',
      ),
      'survey_url?': type('string').describe('Survey url for post webinar survey'),
    }).describe('Webinar settings.'),
  ).and(
    type({
      'registrants_confirmation_email?': type('boolean').describe(
        'Send confirmation email to registrants.',
      ),
    }),
  ),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Webinar topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('5 | 6 | 9').describe(
    'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
  ),
})
  .describe('Base webinar object for sessions.')
  .configure({ ref: 'SessionWebinarUpdate' })

export type SessionWebinarUpdate = typeof SessionWebinarUpdateSchema.infer

export const SettingsUpdateTelephonySchema = type({
  'audio_conference_info?': type('string')
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Third party audio conference info.'),
  'show_international_numbers_link?': type('boolean').describe(
    'Show the international numbers link on the invitation email.',
  ),
  'telephony_regions?': type({
    'selection_values?': type('string[]').describe(
      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
    ),
  }).describe('Indicates where most of the participants call into or call from duriing a meeting.'),
  'third_party_audio?': type('boolean').describe('Third party audio conference.'),
}).configure({ ref: 'SettingsUpdateTelephony' })

export type SettingsUpdateTelephony = typeof SettingsUpdateTelephonySchema.infer

export const TSPSchema = type({
  conference_code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('Conference code: numeric value, length is less than 16.'),
  'dial_in_numbers?': type(
    type({
      'code?': type('string')
        .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
        .describe('Country code.'),
      'country_label?': type('string')
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe('Country Label, if passed, will display in place of code.'),
      'number?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
        .describe('Dial-in number: length is less than 16.'),
      'type?': type("'toll' | 'tollfree' | 'media_link'").describe(
        'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
      ),
    }),
  )
    .array()
    .describe('List of dial in numbers.'),
  leader_pin: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('Leader PIN: numeric value, length is less than 16.'),
  'tsp_bridge?': type("'US_TSP_TB' | 'EU_TSP_TB'").describe('Telephony bridge'),
})
  .describe('List of TSP accounts.')
  .configure({ ref: 'TSP' })

export type TSP = typeof TSPSchema.infer

export const TrackingFieldSchema = type({
  'field?': type('string').describe('Label/ Name for the tracking field.'),
  'recommended_values?': type('string[]').describe('Array of recommended values'),
  'required?': type('boolean').describe('Tracking Field Required'),
  'visible?': type('boolean').describe('Tracking Field Visible'),
})
  .describe('Tracking Field')
  .configure({ ref: 'TrackingField' })

export type TrackingField = typeof TrackingFieldSchema.infer

export const TrackingFieldListSchema = type({
  'total_records?': type('number.integer').describe(
    'The number of all records available across pages',
  ),
  'tracking_fields?': type(
    type(type({ 'id?': type('string').describe('ID of Tracking Field') })).and(
      type({
        'field?': type('string').describe('Label/ Name for the tracking field.'),
        'recommended_values?': type('string[]').describe('Array of recommended values'),
        'required?': type('boolean').describe('Tracking Field Required'),
        'visible?': type('boolean').describe('Tracking Field Visible'),
      }).describe('Tracking Field'),
    ),
  )
    .array()
    .describe('Array of Tracking Fields'),
})
  .describe('Tracking Field List')
  .configure({ ref: 'TrackingFieldList' })

export type TrackingFieldList = typeof TrackingFieldListSchema.infer

export const UserSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User create time.'),
  'dept?': type('string').describe('Department.'),
  email: type('string').describe("User's email address."),
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("User's first name."),
  'last_client_version?': type('string').describe('User last login client version.'),
  'last_login_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('User last login time.'),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("User's last name."),
  'pmi?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Personal meeting ID.'),
  'role_name?': type('string').describe(
    "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
  ),
  'timezone?': type('string').describe('The time zone of the user.'),
  type: type('1 | 2 | 3 | 99').describe(
    "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
  ),
  'use_pmi?': type('boolean').describe('Use Personal Meeting ID for instant meetings.'),
})
  .describe('The user object represents a specific user on Zoom.')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserAssistantsListSchema = type({
  'assistants?': type(
    type({
      'email?': type('string').describe("Assistant's email address."),
      'id?': type('string').describe("Assistant's user ID."),
    }),
  )
    .array()
    .describe("List of User's assistants."),
})
  .describe("List of user's assistants.")
  .configure({ ref: 'UserAssistantsList' })

export type UserAssistantsList = typeof UserAssistantsListSchema.infer

export const UserListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'users?': type(
        type(
          type(type({ 'id?': type('string').describe('User ID.') })).and(
            type({
              'created_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('User create time.'),
              'dept?': type('string').describe('Department.'),
              email: type('string').describe("User's email address."),
              'first_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe("User's first name."),
              'last_client_version?': type('string').describe('User last login client version.'),
              'last_login_time?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('User last login time.'),
              'last_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe("User's last name."),
              'pmi?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Personal meeting ID.'),
              'role_name?': type('string').describe(
                "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
              ),
              'timezone?': type('string').describe('The time zone of the user.'),
              type: type('1 | 2 | 3 | 99').describe(
                "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
              ),
              'use_pmi?': type('boolean').describe('Use Personal Meeting ID for instant meetings.'),
            }).describe('The user object represents a specific user on Zoom.'),
          ),
        ).and(type({ 'group_ids?': 'string[]', 'im_group_ids?': 'string[]' })),
      )
        .array()
        .describe('List of user objects.'),
    }),
  )
  .describe('List of users.')
  .configure({ ref: 'UserList' })

export type UserList = typeof UserListSchema.infer

export const UserPermissionsSchema = type({
  'permissions?': type('string[]').describe('List of user permissions.'),
})
  .describe('')
  .configure({ ref: 'UserPermissions' })

export type UserPermissions = typeof UserPermissionsSchema.infer

export const UserSchedulersListSchema = type({
  'schedulers?': type(
    type({
      'email?': type('string').describe('Email address of the scheduler.'),
      'id?': type('string').describe('Unique Identifier (User ID) of the Scheduler.'),
      'pmi?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('PMI of the meeting host in long (int64) format.'),
    }),
  )
    .array()
    .describe('List of users for whom the current user can schedule meetings.'),
})
  .describe("List of user's schedulers.")
  .configure({ ref: 'UserSchedulersList' })

export type UserSchedulersList = typeof UserSchedulersListSchema.infer

export const UserSettingsSchema = type({
  'email_notification?': type({
    'alternative_host_reminder?': type('boolean').describe(
      'When an alternative host is set or removed from a meeting.',
    ),
    'cancel_meeting_reminder?': type('boolean').describe('When a meeting is cancelled.'),
    'jbh_reminder?': type('boolean').describe('When attendees join meeting before host.'),
    'schedule_for_reminder?': type('boolean').describe(
      'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
    ),
  }).describe(''),
  'feature?': type({
    'cn_meeting?': type('boolean').describe('Host meeting in China.'),
    'in_meeting?': type('boolean').describe('Host meeting in India.'),
    'large_meeting?': type('boolean').describe('Large meeting feature.'),
    'large_meeting_capacity?': type('number.integer').describe(
      'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
    ),
    'meeting_capacity?': type('number.integer').describe('User’s meeting capacity.'),
    'webinar?': type('boolean').describe('Webinar feature.'),
    'webinar_capacity?': type('number.integer').describe(
      'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
    ),
    'zoom_phone?': type('boolean').describe('Zoom phone feature.'),
  }).describe(''),
  'in_meeting?': type({
    'allow_live_streaming?': type('boolean').describe('Allow live streaming.'),
    'annotation?': type('boolean').describe('Allow participants to use annotation tools.'),
    'attendee_on_hold?': type('boolean').describe(
      'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
    ),
    'auto_saving_chat?': type('boolean').describe('Auto save all in-meeting chats.'),
    'breakout_room?': type('boolean').describe(
      'Allow host to split meeting participants into separate breakout rooms.',
    ),
    'chat?': type('boolean').describe('Enable chat during meeting for all participants.'),
    'closed_caption?': type('boolean').describe('Enable closed captions.'),
    'co_host?': type('boolean').describe('Allow the host to add co-hosts.'),
    'custom_data_center_regions?': type('boolean').describe(
      'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
    ),
    'custom_live_streaming_service?': type('boolean').describe('Allow custom live streaming.'),
    'custom_service_instructions?': type('string').describe('Custom service instructions.'),
    'data_center_regions?': type(
      "'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA' | 'DE' | 'NL' | 'LA'",
    ).describe(
      'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
    ),
    'e2e_encryption?': type('boolean').describe(
      'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
    ),
    'entry_exit_chime?': type("'host' | 'all' | 'none'").describe(
      'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
    ),
    'far_end_camera_control?': type('boolean').describe(
      'Allow another user to take control of the camera.',
    ),
    'feedback?': type('boolean').describe(
      'Enable option to send feedback to Zoom at the end of the meeting.',
    ),
    'file_transfer?': type('boolean').describe(
      'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
    ),
    'group_hd?': type('boolean').describe('Enable group HD video.'),
    'non_verbal_feedback?': type('boolean').describe('Enable non-verbal feedback through screens.'),
    'polling?': type('boolean').describe('Add polls to the meeting controls.'),
    'private_chat?': type('boolean').describe(
      'Enable 1:1 private chat between participants during meetings.',
    ),
    'record_play_voice?': type('boolean').describe('Record and play their own voice.'),
    'remote_control?': type('boolean').describe('Enable remote control during screensharing.'),
    'remote_support?': type('boolean').describe(
      'Allow host to provide 1:1 remote support to a participant.',
    ),
    'request_permission_to_unmute?': type('boolean').describe(
      'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
    ),
    'screen_sharing?': type('boolean').describe(
      'Allow host and participants to share their screen or content during meetings\n',
    ),
    'share_dual_camera?': type('boolean').describe('Share dual camera (deprecated).'),
    'show_meeting_control_toolbar?': type('boolean').describe(
      'Always show meeting controls during a meeting.',
    ),
    'virtual_background?': type('boolean').describe('Enable virtual background.'),
    'virtual_background_settings?': type({
      'allow_upload_custom?': type('boolean').describe('Allow user to upload custom backgrounds.'),
      'allow_videos?': type('boolean').describe('Allow use of videos for virtual backgrounds.'),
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
    'waiting_room?': type('boolean').describe(
      'Enable Waiting room - if enabled, attendees can only join after host approves.',
    ),
    'who_can_share_screen?': type("'host' | 'all'").describe(
      'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
    ),
    'who_can_share_screen_when_someone_is_sharing?': type("'host' | 'all'").describe(
      'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
    ),
    'workplace_by_facebook?': type('boolean').describe(
      'Allow livestreaming by host through Workplace by Facebook.',
    ),
  }).describe(''),
  'profile?': type({
    'recording_storage_location?': type({
      'allowed_values?': type('string[]').describe(
        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
      ),
      'value?': type('string').describe('Abbreviated country code.'),
    }),
  }),
  'recording?': type({
    'ask_host_to_confirm_disclaimer?': type('boolean').describe(
      'Ask host to confirm the disclaimer.',
    ),
    'ask_participants_to_consent_disclaimer?': type('boolean').describe(
      'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
    ),
    'auto_delete_cmr?': type('boolean').describe('Auto delete cloud recordings.'),
    'auto_delete_cmr_days?': type('number.integer >= 1 & number.integer <= 60').describe(
      'A specified number of days of auto delete cloud recordings.',
    ),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
    ),
    'cloud_recording?': type('boolean').describe('Cloud recording.'),
    'host_pause_stop_recording?': type('boolean').describe(
      'Host can pause/stop the auto recording in the cloud.',
    ),
    'ip_address_access_control?': type({
      'enable?': type('boolean').describe(
        'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
      ),
      'ip_addresses_or_ranges?': type('string').describe(
        'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
      ),
    }).describe('Setting to allow cloud recording access only from specific IP address ranges.\n'),
    'local_recording?': type('boolean').describe('Local recording.'),
    'record_audio_file?': type('boolean').describe('Record an audio only file.'),
    'record_gallery_view?': type('boolean').describe('Record the gallery view.'),
    'record_speaker_view?': type('boolean').describe('Record the active speaker view.'),
    'recording_audio_transcript?': type('boolean').describe('Audio transcript.'),
    'recording_disclaimer?': type('boolean').describe(
      'Show a disclaimer to participants before a recording starts\n',
    ),
    'recording_password_requirement?': type({
      'have_letter?': type('boolean').describe(
        'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
      ),
      'have_number?': type('boolean').describe(
        'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
      ),
      'have_special_character?': type('boolean').describe(
        'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
      ),
      'length?': type('number.integer <= 10').describe('Minimum required length for the passcode.'),
      'only_allow_numeric?': type('boolean').describe(
        'Indicates whether or not passcode must contain only numeric characters.',
      ),
    }).describe(
      'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
    ),
    'save_chat_text?': type('boolean').describe('Save chat text from the meeting.'),
    'show_timestamp?': type('boolean').describe('Show timestamp on video.'),
  }).describe(''),
  'schedule_meeting?': type({
    'audio_type?': type("'both' | 'telephony' | 'voip' | 'thirdParty'").describe(
      'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
    ),
    'default_password_for_scheduled_meetings?': type('string').describe(
      'Passcode for already scheduled meetings\n',
    ),
    'embed_password_in_join_link?': type('boolean').describe(
      'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
    ),
    'force_pmi_jbh_password?': type('boolean').describe(
      'Require a passcode for personal meetings if attendees can join before host.',
    ),
    'host_video?': type('boolean').describe('Start meetings with host video on.'),
    'join_before_host?': type('boolean').describe('Join the meeting before host arrives.'),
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
      'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
    ),
    'participants_video?': type('boolean').describe('Start meetings with participants video on.'),
    'personal_meeting?': type('boolean').describe(
      'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
    ),
    'pmi_password?': type('string').describe('PMI passcode\n'),
    'pstn_password_protected?': type('boolean').describe(
      'Generate and require passcode for participants joining by phone.',
    ),
    'require_password_for_instant_meetings?': type('boolean').describe(
      'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    ),
    'require_password_for_pmi_meetings?': type("'jbh_only' | 'all' | 'none'").describe(
      'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    ),
    'require_password_for_scheduled_meetings?': type('boolean').describe(
      'Require a passcode for meetings which have already been scheduled\n',
    ),
    'require_password_for_scheduling_new_meetings?': type('boolean').describe(
      'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    ),
    'use_pmi_for_instant_meetings?': type('boolean').describe(
      'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
    ),
    'use_pmi_for_scheduled_meetings?': type('boolean').describe(
      'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
    ),
  }).describe(''),
  'telephony?': type({
    'audio_conference_info?': type('string')
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
      .describe('Third party audio conference info.'),
    'show_international_numbers_link?': type('boolean').describe(
      'Show the international numbers link on the invitation email.',
    ),
    'telephony_regions?': type({
      'allowed_values?': type('string[]').describe(
        'Telephony region options provided by Zoom to select from.',
      ),
      'selection_values?': type('string[]').describe(
        'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
      ),
    }).describe(
      'Indicates where most of the participants call into or call from duriing a meeting.',
    ),
    'third_party_audio?': type('boolean').describe('Third party audio conference.'),
  }),
  'tsp?': type({
    'call_out?': type('boolean').describe('Call Out'),
    'call_out_countries?': type('unknown[]').describe('Call Out Countries/Regions'),
    'show_international_numbers_link?': type('boolean').describe(
      'Show international numbers link on the invitation email',
    ),
  }).describe('Account Settings: TSP.'),
}).configure({ ref: 'UserSettings' })

export type UserSettings = typeof UserSettingsSchema.infer

export const UserSettingsEmailNotificationSchema = type({
  'alternative_host_reminder?': type('boolean').describe(
    'When an alternative host is set or removed from a meeting.',
  ),
  'cancel_meeting_reminder?': type('boolean').describe('When a meeting is cancelled.'),
  'jbh_reminder?': type('boolean').describe('When attendees join meeting before host.'),
  'schedule_for_reminder?': type('boolean').describe(
    'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
  ),
})
  .describe('')
  .configure({ ref: 'UserSettingsEmailNotification' })

export type UserSettingsEmailNotification = typeof UserSettingsEmailNotificationSchema.infer

export const UserSettingsFeatureSchema = type({
  'cn_meeting?': type('boolean').describe('Host meeting in China.'),
  'in_meeting?': type('boolean').describe('Host meeting in India.'),
  'large_meeting?': type('boolean').describe('Large meeting feature.'),
  'large_meeting_capacity?': type('number.integer').describe(
    'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
  ),
  'meeting_capacity?': type('number.integer').describe('User’s meeting capacity.'),
  'webinar?': type('boolean').describe('Webinar feature.'),
  'webinar_capacity?': type('number.integer').describe(
    'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
  ),
  'zoom_phone?': type('boolean').describe('Zoom phone feature.'),
})
  .describe('')
  .configure({ ref: 'UserSettingsFeature' })

export type UserSettingsFeature = typeof UserSettingsFeatureSchema.infer

export const UserSettingsFeatureUpdateSchema = type({
  'large_meeting?': type('boolean').describe(
    'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
  ),
  'large_meeting_capacity?': type('number.integer').describe(
    'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
  ),
  'meeting_capacity?': type('number.integer').describe(
    "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
  ),
  'webinar?': type('boolean').describe('Enable Webinar feature for the user.'),
  'webinar_capacity?': type('number.integer').describe(
    'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
  ),
  'zoom_phone?': type('boolean').describe('Zoom phone feature.'),
})
  .describe('')
  .configure({ ref: 'UserSettingsFeatureUpdate' })

export type UserSettingsFeatureUpdate = typeof UserSettingsFeatureUpdateSchema.infer

export const UserSettingsInMeetingSchema = type({
  'allow_live_streaming?': type('boolean').describe('Allow live streaming.'),
  'annotation?': type('boolean').describe('Allow participants to use annotation tools.'),
  'attendee_on_hold?': type('boolean').describe(
    'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
  ),
  'auto_saving_chat?': type('boolean').describe('Auto save all in-meeting chats.'),
  'breakout_room?': type('boolean').describe(
    'Allow host to split meeting participants into separate breakout rooms.',
  ),
  'chat?': type('boolean').describe('Enable chat during meeting for all participants.'),
  'closed_caption?': type('boolean').describe('Enable closed captions.'),
  'co_host?': type('boolean').describe('Allow the host to add co-hosts.'),
  'custom_data_center_regions?': type('boolean').describe(
    'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
  ),
  'custom_live_streaming_service?': type('boolean').describe('Allow custom live streaming.'),
  'custom_service_instructions?': type('string').describe('Custom service instructions.'),
  'data_center_regions?': type(
    "'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA' | 'DE' | 'NL' | 'LA'",
  ).describe(
    'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
  ),
  'e2e_encryption?': type('boolean').describe(
    'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
  ),
  'entry_exit_chime?': type("'host' | 'all' | 'none'").describe(
    'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
  ),
  'far_end_camera_control?': type('boolean').describe(
    'Allow another user to take control of the camera.',
  ),
  'feedback?': type('boolean').describe(
    'Enable option to send feedback to Zoom at the end of the meeting.',
  ),
  'file_transfer?': type('boolean').describe(
    'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
  ),
  'group_hd?': type('boolean').describe('Enable group HD video.'),
  'non_verbal_feedback?': type('boolean').describe('Enable non-verbal feedback through screens.'),
  'polling?': type('boolean').describe('Add polls to the meeting controls.'),
  'private_chat?': type('boolean').describe(
    'Enable 1:1 private chat between participants during meetings.',
  ),
  'record_play_voice?': type('boolean').describe('Record and play their own voice.'),
  'remote_control?': type('boolean').describe('Enable remote control during screensharing.'),
  'remote_support?': type('boolean').describe(
    'Allow host to provide 1:1 remote support to a participant.',
  ),
  'request_permission_to_unmute?': type('boolean').describe(
    'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
  ),
  'screen_sharing?': type('boolean').describe(
    'Allow host and participants to share their screen or content during meetings\n',
  ),
  'share_dual_camera?': type('boolean').describe('Share dual camera (deprecated).'),
  'show_meeting_control_toolbar?': type('boolean').describe(
    'Always show meeting controls during a meeting.',
  ),
  'virtual_background?': type('boolean').describe('Enable virtual background.'),
  'virtual_background_settings?': type({
    'allow_upload_custom?': type('boolean').describe('Allow user to upload custom backgrounds.'),
    'allow_videos?': type('boolean').describe('Allow use of videos for virtual backgrounds.'),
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
  'waiting_room?': type('boolean').describe(
    'Enable Waiting room - if enabled, attendees can only join after host approves.',
  ),
  'who_can_share_screen?': type("'host' | 'all'").describe(
    'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
  ),
  'who_can_share_screen_when_someone_is_sharing?': type("'host' | 'all'").describe(
    'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
  ),
  'workplace_by_facebook?': type('boolean').describe(
    'Allow livestreaming by host through Workplace by Facebook.',
  ),
})
  .describe('')
  .configure({ ref: 'UserSettingsInMeeting' })

export type UserSettingsInMeeting = typeof UserSettingsInMeetingSchema.infer

export const UserSettingsRecordingSchema = type({
  'ask_host_to_confirm_disclaimer?': type('boolean').describe(
    'Ask host to confirm the disclaimer.',
  ),
  'ask_participants_to_consent_disclaimer?': type('boolean').describe(
    'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
  ),
  'auto_delete_cmr?': type('boolean').describe('Auto delete cloud recordings.'),
  'auto_delete_cmr_days?': type('number.integer >= 1 & number.integer <= 60').describe(
    'A specified number of days of auto delete cloud recordings.',
  ),
  'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
    'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
  ),
  'cloud_recording?': type('boolean').describe('Cloud recording.'),
  'host_pause_stop_recording?': type('boolean').describe(
    'Host can pause/stop the auto recording in the cloud.',
  ),
  'ip_address_access_control?': type({
    'enable?': type('boolean').describe(
      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
    ),
    'ip_addresses_or_ranges?': type('string').describe(
      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
    ),
  }).describe('Setting to allow cloud recording access only from specific IP address ranges.\n'),
  'local_recording?': type('boolean').describe('Local recording.'),
  'record_audio_file?': type('boolean').describe('Record an audio only file.'),
  'record_gallery_view?': type('boolean').describe('Record the gallery view.'),
  'record_speaker_view?': type('boolean').describe('Record the active speaker view.'),
  'recording_audio_transcript?': type('boolean').describe('Audio transcript.'),
  'recording_disclaimer?': type('boolean').describe(
    'Show a disclaimer to participants before a recording starts\n',
  ),
  'recording_password_requirement?': type({
    'have_letter?': type('boolean').describe(
      'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
    ),
    'have_number?': type('boolean').describe(
      'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
    ),
    'have_special_character?': type('boolean').describe(
      'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
    ),
    'length?': type('number.integer <= 10').describe('Minimum required length for the passcode.'),
    'only_allow_numeric?': type('boolean').describe(
      'Indicates whether or not passcode must contain only numeric characters.',
    ),
  }).describe(
    'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
  ),
  'save_chat_text?': type('boolean').describe('Save chat text from the meeting.'),
  'show_timestamp?': type('boolean').describe('Show timestamp on video.'),
})
  .describe('')
  .configure({ ref: 'UserSettingsRecording' })

export type UserSettingsRecording = typeof UserSettingsRecordingSchema.infer

export const UserSettingsScheduleMeetingSchema = type({
  'audio_type?': type("'both' | 'telephony' | 'voip' | 'thirdParty'").describe(
    'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
  ),
  'default_password_for_scheduled_meetings?': type('string').describe(
    'Passcode for already scheduled meetings\n',
  ),
  'embed_password_in_join_link?': type('boolean').describe(
    'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
  ),
  'force_pmi_jbh_password?': type('boolean').describe(
    'Require a passcode for personal meetings if attendees can join before host.',
  ),
  'host_video?': type('boolean').describe('Start meetings with host video on.'),
  'join_before_host?': type('boolean').describe('Join the meeting before host arrives.'),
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
    'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
  ),
  'participants_video?': type('boolean').describe('Start meetings with participants video on.'),
  'personal_meeting?': type('boolean').describe(
    'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
  ),
  'pmi_password?': type('string').describe('PMI passcode\n'),
  'pstn_password_protected?': type('boolean').describe(
    'Generate and require passcode for participants joining by phone.',
  ),
  'require_password_for_instant_meetings?': type('boolean').describe(
    'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
  ),
  'require_password_for_pmi_meetings?': type("'jbh_only' | 'all' | 'none'").describe(
    'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
  ),
  'require_password_for_scheduled_meetings?': type('boolean').describe(
    'Require a passcode for meetings which have already been scheduled\n',
  ),
  'require_password_for_scheduling_new_meetings?': type('boolean').describe(
    'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
  ),
  'use_pmi_for_instant_meetings?': type('boolean').describe(
    'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
  ),
  'use_pmi_for_scheduled_meetings?': type('boolean').describe(
    'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
  ),
})
  .describe('')
  .configure({ ref: 'UserSettingsScheduleMeeting' })

export type UserSettingsScheduleMeeting = typeof UserSettingsScheduleMeetingSchema.infer

export const UserSettingsTSPSchema = type({
  'call_out?': type('boolean').describe('Call Out'),
  'call_out_countries?': type('unknown[]').describe('Call Out Countries/Regions'),
  'show_international_numbers_link?': type('boolean').describe(
    'Show international numbers link on the invitation email',
  ),
})
  .describe('Account Settings: TSP.')
  .configure({ ref: 'UserSettingsTSP' })

export type UserSettingsTSP = typeof UserSettingsTSPSchema.infer

export const UserSettingsTelephonySchema = type({
  'audio_conference_info?': type('string')
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Third party audio conference info.'),
  'show_international_numbers_link?': type('boolean').describe(
    'Show the international numbers link on the invitation email.',
  ),
  'telephony_regions?': type({
    'allowed_values?': type('string[]').describe(
      'Telephony region options provided by Zoom to select from.',
    ),
    'selection_values?': type('string[]').describe(
      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
    ),
  }).describe('Indicates where most of the participants call into or call from duriing a meeting.'),
  'third_party_audio?': type('boolean').describe('Third party audio conference.'),
}).configure({ ref: 'UserSettingsTelephony' })

export type UserSettingsTelephony = typeof UserSettingsTelephonySchema.infer

export const UserSettingsUpdateSchema = type({
  'email_notification?': type({
    'alternative_host_reminder?': type('boolean').describe(
      'When an alternative host is set or removed from a meeting.',
    ),
    'cancel_meeting_reminder?': type('boolean').describe('When a meeting is cancelled.'),
    'jbh_reminder?': type('boolean').describe('When attendees join meeting before host.'),
    'schedule_for_reminder?': type('boolean').describe(
      'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
    ),
  }).describe(''),
  'feature?': type({
    'large_meeting?': type('boolean').describe(
      'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
    ),
    'large_meeting_capacity?': type('number.integer').describe(
      'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
    ),
    'meeting_capacity?': type('number.integer').describe(
      "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
    ),
    'webinar?': type('boolean').describe('Enable Webinar feature for the user.'),
    'webinar_capacity?': type('number.integer').describe(
      'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
    ),
    'zoom_phone?': type('boolean').describe('Zoom phone feature.'),
  }).describe(''),
  'in_meeting?': type({
    'allow_live_streaming?': type('boolean').describe('Allow live streaming.'),
    'annotation?': type('boolean').describe('Allow participants to use annotation tools.'),
    'attendee_on_hold?': type('boolean').describe(
      'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
    ),
    'auto_saving_chat?': type('boolean').describe('Auto save all in-meeting chats.'),
    'breakout_room?': type('boolean').describe(
      'Allow host to split meeting participants into separate breakout rooms.',
    ),
    'chat?': type('boolean').describe('Enable chat during meeting for all participants.'),
    'closed_caption?': type('boolean').describe('Enable closed captions.'),
    'co_host?': type('boolean').describe('Allow the host to add co-hosts.'),
    'custom_data_center_regions?': type('boolean').describe(
      'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
    ),
    'custom_live_streaming_service?': type('boolean').describe('Allow custom live streaming.'),
    'custom_service_instructions?': type('string').describe('Custom service instructions.'),
    'data_center_regions?': type(
      "'HK' | 'AU' | 'IN' | 'TY' | 'CN' | 'US' | 'CA' | 'DE' | 'NL' | 'LA'",
    ).describe(
      'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
    ),
    'e2e_encryption?': type('boolean').describe(
      'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
    ),
    'entry_exit_chime?': type("'host' | 'all' | 'none'").describe(
      'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
    ),
    'far_end_camera_control?': type('boolean').describe(
      'Allow another user to take control of the camera.',
    ),
    'feedback?': type('boolean').describe(
      'Enable option to send feedback to Zoom at the end of the meeting.',
    ),
    'file_transfer?': type('boolean').describe(
      'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
    ),
    'group_hd?': type('boolean').describe('Enable group HD video.'),
    'non_verbal_feedback?': type('boolean').describe('Enable non-verbal feedback through screens.'),
    'polling?': type('boolean').describe('Add polls to the meeting controls.'),
    'private_chat?': type('boolean').describe(
      'Enable 1:1 private chat between participants during meetings.',
    ),
    'record_play_voice?': type('boolean').describe('Record and play their own voice.'),
    'remote_control?': type('boolean').describe('Enable remote control during screensharing.'),
    'remote_support?': type('boolean').describe(
      'Allow host to provide 1:1 remote support to a participant.',
    ),
    'request_permission_to_unmute?': type('boolean').describe(
      'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
    ),
    'screen_sharing?': type('boolean').describe(
      'Allow host and participants to share their screen or content during meetings\n',
    ),
    'share_dual_camera?': type('boolean').describe('Share dual camera (deprecated).'),
    'show_meeting_control_toolbar?': type('boolean').describe(
      'Always show meeting controls during a meeting.',
    ),
    'virtual_background?': type('boolean').describe('Enable virtual background.'),
    'virtual_background_settings?': type({
      'allow_upload_custom?': type('boolean').describe('Allow user to upload custom backgrounds.'),
      'allow_videos?': type('boolean').describe('Allow use of videos for virtual backgrounds.'),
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
    'waiting_room?': type('boolean').describe(
      'Enable Waiting room - if enabled, attendees can only join after host approves.',
    ),
    'who_can_share_screen?': type("'host' | 'all'").describe(
      'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
    ),
    'who_can_share_screen_when_someone_is_sharing?': type("'host' | 'all'").describe(
      'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
    ),
    'workplace_by_facebook?': type('boolean').describe(
      'Allow livestreaming by host through Workplace by Facebook.',
    ),
  }).describe(''),
  'profile?': type({
    'recording_storage_location?': type({
      'allowed_values?': type('string[]').describe(
        'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
      ),
      'value?': type('string').describe('Abbreviated country code.'),
    }),
  }),
  'recording?': type({
    'ask_host_to_confirm_disclaimer?': type('boolean').describe(
      'Ask host to confirm the disclaimer.',
    ),
    'ask_participants_to_consent_disclaimer?': type('boolean').describe(
      'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
    ),
    'auto_delete_cmr?': type('boolean').describe('Auto delete cloud recordings.'),
    'auto_delete_cmr_days?': type('number.integer >= 1 & number.integer <= 60').describe(
      'A specified number of days of auto delete cloud recordings.',
    ),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
    ),
    'cloud_recording?': type('boolean').describe('Cloud recording.'),
    'host_pause_stop_recording?': type('boolean').describe(
      'Host can pause/stop the auto recording in the cloud.',
    ),
    'ip_address_access_control?': type({
      'enable?': type('boolean').describe(
        'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
      ),
      'ip_addresses_or_ranges?': type('string').describe(
        'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
      ),
    }).describe('Setting to allow cloud recording access only from specific IP address ranges.\n'),
    'local_recording?': type('boolean').describe('Local recording.'),
    'record_audio_file?': type('boolean').describe('Record an audio only file.'),
    'record_gallery_view?': type('boolean').describe('Record the gallery view.'),
    'record_speaker_view?': type('boolean').describe('Record the active speaker view.'),
    'recording_audio_transcript?': type('boolean').describe('Audio transcript.'),
    'recording_disclaimer?': type('boolean').describe(
      'Show a disclaimer to participants before a recording starts\n',
    ),
    'recording_password_requirement?': type({
      'have_letter?': type('boolean').describe(
        'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
      ),
      'have_number?': type('boolean').describe(
        'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
      ),
      'have_special_character?': type('boolean').describe(
        'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
      ),
      'length?': type('number.integer <= 10').describe('Minimum required length for the passcode.'),
      'only_allow_numeric?': type('boolean').describe(
        'Indicates whether or not passcode must contain only numeric characters.',
      ),
    }).describe(
      'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
    ),
    'save_chat_text?': type('boolean').describe('Save chat text from the meeting.'),
    'show_timestamp?': type('boolean').describe('Show timestamp on video.'),
  }).describe(''),
  'schedule_meeting?': type({
    'audio_type?': type("'both' | 'telephony' | 'voip' | 'thirdParty'").describe(
      'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
    ),
    'default_password_for_scheduled_meetings?': type('string').describe(
      'Passcode for already scheduled meetings\n',
    ),
    'embed_password_in_join_link?': type('boolean').describe(
      'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
    ),
    'force_pmi_jbh_password?': type('boolean').describe(
      'Require a passcode for personal meetings if attendees can join before host.',
    ),
    'host_video?': type('boolean').describe('Start meetings with host video on.'),
    'join_before_host?': type('boolean').describe('Join the meeting before host arrives.'),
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
      'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
    ),
    'participants_video?': type('boolean').describe('Start meetings with participants video on.'),
    'personal_meeting?': type('boolean').describe(
      'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
    ),
    'pmi_password?': type('string').describe('PMI passcode\n'),
    'pstn_password_protected?': type('boolean').describe(
      'Generate and require passcode for participants joining by phone.',
    ),
    'require_password_for_instant_meetings?': type('boolean').describe(
      'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    ),
    'require_password_for_pmi_meetings?': type("'jbh_only' | 'all' | 'none'").describe(
      'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    ),
    'require_password_for_scheduled_meetings?': type('boolean').describe(
      'Require a passcode for meetings which have already been scheduled\n',
    ),
    'require_password_for_scheduling_new_meetings?': type('boolean').describe(
      'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
    ),
    'use_pmi_for_instant_meetings?': type('boolean').describe(
      'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
    ),
    'use_pmi_for_scheduled_meetings?': type('boolean').describe(
      'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
    ),
  }).describe(''),
  'telephony?': type({
    'audio_conference_info?': type('string')
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
      .describe('Third party audio conference info.'),
    'show_international_numbers_link?': type('boolean').describe(
      'Show the international numbers link on the invitation email.',
    ),
    'telephony_regions?': type({
      'selection_values?': type('string[]').describe(
        'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
      ),
    }).describe(
      'Indicates where most of the participants call into or call from duriing a meeting.',
    ),
    'third_party_audio?': type('boolean').describe('Third party audio conference.'),
  }),
  'tsp?': type({
    'call_out?': type('boolean').describe('Call Out'),
    'call_out_countries?': type('unknown[]').describe('Call Out Countries/Regions'),
    'show_international_numbers_link?': type('boolean').describe(
      'Show international numbers link on the invitation email',
    ),
  }).describe('Account Settings: TSP.'),
}).configure({ ref: 'UserSettingsUpdate' })

export type UserSettingsUpdate = typeof UserSettingsUpdateSchema.infer

export const UserUpdateSchema = type({
  'cms_user_id?': type('string').describe('Kaltura user ID.'),
  'company?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe("User's company."),
  'custom_attributes?': type({
    'key?': type('string').describe('Identifier for the custom attribute.'),
    'name?': type('string').describe('Name of the custom attribute.'),
    'value?': type('string').describe('Value of the custom attribute.'),
  }).describe('Custom attribute(s) of the user.'),
  'dept?': type('string').describe('Department for user profile: use for report.'),
  'first_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("User's first name. Cannot contain more than 5 Chinese characters."),
  'group_id?': type('string').describe(
    'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
  ),
  'host_key?': type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('Host key. It should be a 6-10 digit number.'),
  'job_title?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe("User's job title."),
  'language?': type('string').describe('language'),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("User's last name. Cannot contain more than 5 Chinese characters."),
  'location?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe("User's location."),
  'manager?': type('string.email').describe('The manager for the user.'),
  'phone_country?': type('string').describe(
    '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
  ),
  'phone_number?': type('string').describe(
    '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
  ),
  'phone_numbers?': type({
    'code?': type('string').describe(
      'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
    ),
    'country?': type('string').describe(
      '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
    ),
    'number?': type('string').describe('Phone number of the user.'),
  }),
  'pmi?': type('number.integer').describe('Personal meeting ID: length must be 10.'),
  'timezone?': type('string').describe(
    'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
  ),
  'type?': type('1 | 2 | 3 | 99').describe(
    'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
  ),
  'use_pmi?': type('boolean').describe('Use Personal Meeting ID for instant meetings.'),
  'vanity_name?': type('string').describe('Personal meeting room name.'),
})
  .describe('The user update object represents a user on Zoom.')
  .configure({ ref: 'UserUpdate' })

export type UserUpdate = typeof UserUpdateSchema.infer

export const WebinarSchema = type({
  'agenda?': type('string').describe('Webinar description.'),
  'duration?': type('number.integer').describe(
    'Webinar duration (minutes). Used for scheduled webinars only.',
  ),
  'password?': type('string').describe(
    'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
  ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type('string').describe(
      'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
    ),
  }).describe(
    'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  ),
  'settings?': type({
    'allow_multiple_devices?': type('boolean').describe(
      'Allow attendees to join from multiple devices.',
    ),
    'alternative_hosts?': type('string').describe(
      'Alternative host emails or IDs. Multiple values separated by comma.',
    ),
    'approval_type?': type('0 | 1 | 2').describe(
      '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    ),
    'attendees_and_panelists_reminder_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
      ),
    }).describe('Send reminder email to attendees and panelists.'),
    'audio?': type("'both' | 'telephony' | 'voip'").describe(
      'Determine how participants can join the audio portion of the webinar.',
    ),
    'authentication_domains?': type('string').describe(
      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
    ),
    'authentication_name?': type('string').describe(
      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
    ),
    'authentication_option?': type('string').describe('Webinar authentication option id.'),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    ),
    'close_registration?': type('boolean').describe('Close registration after event date.'),
    'contact_email?': type('string').describe('Contact email for registration'),
    'contact_name?': type('string').describe('Contact name for registration'),
    'email_language?': type('string').describe(
      'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
    ),
    'enforce_login?': type('boolean').describe(
      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
    ),
    'enforce_login_domains?': type('string').describe(
      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
    ),
    'follow_up_absentees_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
      ),
    }).describe('Send follow-up email to absentees.'),
    'follow_up_attendees_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
      ),
    }).describe('Send follow-up email to attendees.'),
    'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
    'hd_video?': type('boolean').describe('Default to HD video.'),
    'host_video?': type('boolean').describe('Start video when host joins webinar.'),
    'meeting_authentication?': type('boolean').describe(
      '`true`- Only authenticated users can join Webinar.',
    ),
    'notify_registrants?': type('boolean').describe(
      'Send notification email to registrants when the host updates a webinar.',
    ),
    'on_demand?': type('boolean').describe('Make the webinar on-demand'),
    'panelists_invitation_email_notification?': type('boolean').describe(
      '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
    ),
    'panelists_video?': type('boolean').describe('Start video when panelists join webinar.'),
    'post_webinar_survey?': type('boolean').describe(
      "Zoom will open a survey page in attendees' browsers after leaving the webinar",
    ),
    'practice_session?': type('boolean').describe('Enable practice session.'),
    'question_and_answer?': type({
      'allow_anonymous_questions?': type('boolean').describe(
        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
      ),
      'answer_questions?': type("'only' | 'all'").describe(
        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
      ),
      'attendees_can_comment?': type('boolean').describe(
        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
      ),
      'attendees_can_upvote?': type('boolean').describe(
        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
      ),
      'enable?': type('boolean').describe(
        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
      ),
    }).describe(
      "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
    ),
    'registrants_confirmation_email?': type('boolean').describe(
      'Send confirmation email to registrants',
    ),
    'registrants_email_notification?': type('boolean').describe(
      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    ),
    'registrants_restrict_number?': type('number.integer >= 0 & number.integer <= 20000').describe(
      'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
    ),
    'registration_type?': type('1 | 2 | 3').describe(
      'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
    ),
    'show_share_button?': type('boolean').describe(
      'Show social share buttons on the registration page.',
    ),
    'survey_url?': type('string').describe('Survey url for post webinar survey'),
  }).describe('Webinar settings.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Webinar topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('5 | 6 | 9').describe(
    'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
  ),
})
  .describe('Base webinar object for sessions.')
  .describe('Webinar object.')
  .configure({ ref: 'Webinar' })

export type Webinar = typeof WebinarSchema.infer

export const WebinarInfoSchema = type({
  'agenda?': type('string').describe('Webinar agenda.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Create time.'),
  'duration?': type('number.integer').describe('Webinar duration.'),
  'join_url?': type('string').describe(
    'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
  ),
  'occurrences?': type(
    type({
      'duration?': type('number.integer').describe('Duration.'),
      'occurrence_id?': type('string').describe(
        'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time.'),
      'status?': type('string').describe('Occurrence status.'),
    }).describe('Occurence object. This object is only returned for Recurring Webinars.'),
  )
    .array()
    .describe('Array of occurrence objects.'),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
    ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type('string').describe(
      'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
    ),
  }).describe(
    'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  ),
  'settings?': type({
    'allow_multiple_devices?': type('boolean').describe(
      'Allow attendees to join from multiple devices.',
    ),
    'alternative_hosts?': type('string').describe(
      'Alternative host emails or IDs. Multiple values separated by comma.',
    ),
    'approval_type?': type('0 | 1 | 2').describe(
      '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    ),
    'attendees_and_panelists_reminder_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
      ),
    }).describe('Send reminder email to attendees and panelists.'),
    'audio?': type("'both' | 'telephony' | 'voip'").describe(
      'Determine how participants can join the audio portion of the webinar.',
    ),
    'authentication_domains?': type('string').describe(
      'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
    ),
    'authentication_name?': type('string').describe(
      'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
    ),
    'authentication_option?': type('string').describe('Webinar authentication option id.'),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    ),
    'close_registration?': type('boolean').describe('Close registration after event date.'),
    'contact_email?': type('string').describe('Contact email for registration'),
    'contact_name?': type('string').describe('Contact name for registration'),
    'email_language?': type('string').describe(
      'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
    ),
    'enforce_login?': type('boolean').describe(
      'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
    ),
    'enforce_login_domains?': type('string').describe(
      'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
    ),
    'follow_up_absentees_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
      ),
    }).describe('Send follow-up email to absentees.'),
    'follow_up_attendees_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
      ),
    }).describe('Send follow-up email to attendees.'),
    'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
    'hd_video?': type('boolean').describe('Default to HD video.'),
    'host_video?': type('boolean').describe('Start video when host joins webinar.'),
    'meeting_authentication?': type('boolean').describe(
      '`true`- Only authenticated users can join Webinar.',
    ),
    'notify_registrants?': type('boolean').describe(
      'Send notification email to registrants when the host updates a webinar.',
    ),
    'on_demand?': type('boolean').describe('Make the webinar on-demand'),
    'panelists_invitation_email_notification?': type('boolean').describe(
      '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
    ),
    'panelists_video?': type('boolean').describe('Start video when panelists join webinar.'),
    'post_webinar_survey?': type('boolean').describe(
      "Zoom will open a survey page in attendees' browsers after leaving the webinar",
    ),
    'practice_session?': type('boolean').describe('Enable practice session.'),
    'question_and_answer?': type({
      'allow_anonymous_questions?': type('boolean').describe(
        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
      ),
      'answer_questions?': type("'only' | 'all'").describe(
        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
      ),
      'attendees_can_comment?': type('boolean').describe(
        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
      ),
      'attendees_can_upvote?': type('boolean').describe(
        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
      ),
      'enable?': type('boolean').describe(
        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
      ),
    }).describe(
      "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
    ),
    'registrants_confirmation_email?': type('boolean').describe(
      'Send confirmation email to registrants',
    ),
    'registrants_email_notification?': type('boolean').describe(
      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    ),
    'registrants_restrict_number?': type('number.integer >= 0 & number.integer <= 20000').describe(
      'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
    ),
    'registration_type?': type('1 | 2 | 3').describe(
      'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
    ),
    'show_share_button?': type('boolean').describe(
      'Show social share buttons on the registration page.',
    ),
    'survey_url?': type('string').describe('Survey url for post webinar survey'),
  }).describe('Webinar settings.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Webinar start time in GMT/UTC.'),
  'start_url?': type('string').describe(
    '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
  ),
  'timezone?': type('string').describe('Time zone to format start_time.'),
  'topic?': type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('Webinar topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('5 | 6 | 9').describe(
    'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
  ),
})
  .describe('Webinar object.')
  .configure({ ref: 'WebinarInfo' })

export type WebinarInfo = typeof WebinarInfoSchema.infer

export const WebinarInstancesSchema = type({
  'webinars?': type(
    type({
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start time.'),
      'uuid?': type('string').describe('Webinar UUID.'),
    }),
  )
    .array()
    .describe('List of ended webinar instances.'),
})
  .describe('List of webinars.')
  .configure({ ref: 'WebinarInstances' })

export type WebinarInstances = typeof WebinarInstancesSchema.infer

export const WebinarListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'webinars?': type(
        type({
          'agenda?': type('string').describe(
            'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
          ),
          'created_at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Time of webinar creation.'),
          'duration?': type('number.integer').describe('Meeting duration.'),
          'host_id?': type('string').describe('ID of the host of the webinar.'),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
            ),
          'join_url?': type('string').describe(
            'Join URL of the webinar (using which others can join the webinar).',
          ),
          'start_time?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Scheduled start time of the Webinar.'),
          'timezone?': type('string').describe(
            '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
          ),
          'topic?': type('string').describe('Meeting topic.'),
          'type?': type('string').describe(
            'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
          ),
          'uuid?': type('string').describe(
            'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
          ),
        }),
      )
        .array()
        .describe('List of webinar objects.'),
    }),
  )
  .describe('List of webinars.')
  .configure({ ref: 'WebinarList' })

export type WebinarList = typeof WebinarListSchema.infer

export const WebinarMetricSchema = type({
  'custom_keys?': type(
    type(
      type({
        'key?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Custom key associated with the Webinar.'),
        'value?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Value of the custom key associated with the Webinar.'),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 10'))
    .describe('Custom keys and values assigned to the Webinar.'),
  'dept?': type('string').describe('Department of the host.'),
  'duration?': type('string').describe(
    'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
  ),
  'email?': type('string').describe('User email.'),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Webinar end time.'),
  'has_3rd_party_audio?': type('boolean').describe(
    'Indicates whether or not TSP was used for the Webinar.',
  ),
  'has_pstn?': type('boolean').describe('Indicates whether or not PSTN was used for the Webinar.'),
  'has_recording?': type('boolean').describe(
    'Indicates whether or not recording was used for the Webinar.',
  ),
  'has_screen_share?': type('boolean').describe(
    'Indicates whether or not screen sharing was used for the Webinar.',
  ),
  'has_sip?': type('boolean').describe('Indicates whether or not SIP was used for the Webinar.'),
  'has_video?': type('boolean').describe(
    'Indicates whether or not video was used for the Webinar.',
  ),
  'has_voip?': type('boolean').describe('Indicates whether or not VoIP was used for the Webinar.'),
  'host?': type('string').describe('User display name.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
    ),
  'participants?': type('number.integer').describe('Webinar participant count.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Webinar start time.'),
  'topic?': type('string').describe('Webinar topic.'),
  'user_type?': type('string').describe('User type.'),
  'uuid?': type('string.uuid').describe('Webinar UUID.'),
})
  .describe('Webinar metric details.')
  .configure({ ref: 'WebinarMetric' })

export type WebinarMetric = typeof WebinarMetricSchema.infer

export const WebinarPanelistSchema = type({
  'panelists?': type(
    type({
      'email?': type('string.email').describe("Panelist's email."),
      'name?': type('string').describe("Panelist's full name."),
    }).describe('Panelist base object.'),
  )
    .array()
    .describe('List of panelist objects.'),
})
  .describe('Webinar panelist.')
  .configure({ ref: 'WebinarPanelist' })

export type WebinarPanelist = typeof WebinarPanelistSchema.infer

export const WebinarPanelistListSchema = type({
  'panelists?': type(
    type(
      type(type({ 'id?': type('string').describe("Panelist's ID.") })).and(
        type({
          'email?': type('string.email').describe("Panelist's email."),
          'name?': type('string').describe("Panelist's full name."),
        }).describe('Panelist base object.'),
      ),
    ).and(type({ 'join_url?': type('string').describe('Join URL.') })),
  )
    .array()
    .describe('List of panelist objects.'),
  'total_records?': type('number.integer').describe('Total records.'),
})
  .describe('List of panelists.')
  .describe('Webinar panelist.')
  .configure({ ref: 'WebinarPanelistList' })

export type WebinarPanelistList = typeof WebinarPanelistListSchema.infer

export const WebinarRegistrantSchema = type({
  'address?': type('string').describe("Registrant's address."),
  'city?': type('string').describe("Registrant's city."),
  'comments?': type('string').describe(
    'A field that allows registrants to provide any questions or comments that they might have.',
  ),
  'country?': type('string').describe(
    "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
  ),
  'custom_questions?': type(
    type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
  )
    .array()
    .describe('Custom questions.'),
  email: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('A valid email address of the registrant.'),
  first_name: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Registrant's first name."),
  'industry?': type('string').describe("Registrant's Industry."),
  'job_title?': type('string').describe("Registrant's job title."),
  'last_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Registrant's last name."),
  'no_of_employees?': type('string').describe(
    'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
  ),
  'org?': type('string').describe("Registrant's Organization."),
  'phone?': type('string').describe("Registrant's Phone number."),
  'purchasing_time_frame?': type('string').describe(
    'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
  ),
  'role_in_purchase_process?': type('string').describe(
    'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
  ),
  'state?': type('string').describe("Registrant's State/Province."),
  'zip?': type('string').describe("Registrant's Zip/Postal Code."),
})
  .describe('Registrant base object.')
  .describe('Webinar registrant.')
  .configure({ ref: 'WebinarRegistrant' })

export type WebinarRegistrant = typeof WebinarRegistrantSchema.infer

export const WebinarRegistrantListSchema = type(
  type({
    'next_page_token?': type('string').describe(
      'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
    ),
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe(
      '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
    ),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'registrants?': type(
        type(
          type(type({ 'id?': type('string').describe('Registrant ID.') })).and(
            type({
              'address?': type('string').describe("Registrant's address."),
              'city?': type('string').describe("Registrant's city."),
              'comments?': type('string').describe(
                'A field that allows registrants to provide any questions or comments that they might have.',
              ),
              'country?': type('string').describe(
                "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
              ),
              'custom_questions?': type(
                type({ 'title?': 'string', 'value?': 'string' }).describe('Custom Question.'),
              )
                .array()
                .describe('Custom questions.'),
              email: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
                )
                .describe('A valid email address of the registrant.'),
              first_name: type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe("Registrant's first name."),
              'industry?': type('string').describe("Registrant's Industry."),
              'job_title?': type('string').describe("Registrant's job title."),
              'last_name?': type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                )
                .describe("Registrant's last name."),
              'no_of_employees?': type('string').describe(
                'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
              ),
              'org?': type('string').describe("Registrant's Organization."),
              'phone?': type('string').describe("Registrant's Phone number."),
              'purchasing_time_frame?': type('string').describe(
                'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
              ),
              'role_in_purchase_process?': type('string').describe(
                'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
              ),
              'state?': type('string').describe("Registrant's State/Province."),
              'zip?': type('string').describe("Registrant's Zip/Postal Code."),
            })
              .describe('Registrant base object.')
              .describe(' Registrant.'),
          ),
        ).and(
          type({
            'create_time?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('The time at which the registrant registered.'),
            'join_url?': type('string').describe(
              'The URL using which an approved registrant can join the webinar.',
            ),
            'status?': type('string').describe(
              "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
            ),
          }),
        ),
      )
        .array()
        .describe('List of registrant objects.'),
    }),
  )
  .describe('List of users.')
  .describe('List of users.')
  .configure({ ref: 'WebinarRegistrantList' })

export type WebinarRegistrantList = typeof WebinarRegistrantListSchema.infer

export const WebinarRegistrantQuestionsSchema = type({
  'custom_questions?': type(
    type({
      'answers?': type('string[]').describe(
        "An array of answer choices. Can't be used for short answer type.",
      ),
      'required?': type('boolean').describe(
        'State whether or not the custom question is required to be answered by a registrant.',
      ),
      'title?': type('string').describe('Custom question.'),
      'type?': type("'short' | 'single_radio' | 'single_dropdown' | 'multiple'").describe(
        'The question-answer type.',
      ),
    }),
  )
    .array()
    .describe('Array of Registrant Custom Questions.'),
  'questions?': type(
    type({
      'field_name?': type(
        "'last_name' | 'address' | 'city' | 'country' | 'zip' | 'state' | 'phone' | 'industry' | 'org' | 'job_title' | 'purchasing_time_frame' | 'role_in_purchase_process' | 'no_of_employees' | 'comments'",
      ).describe('Field name'),
      'required?': type('boolean').describe(
        'State whether the selected fields are required or optional.',
      ),
    }),
  )
    .array()
    .describe(
      'Array of registration fields whose values should be provided by registrants during registration.',
    ),
})
  .describe('Webinar Registrant Questions')
  .configure({ ref: 'WebinarRegistrantQuestions' })

export type WebinarRegistrantQuestions = typeof WebinarRegistrantQuestionsSchema.infer

export const WebinarSettingsSchema = type({
  'allow_multiple_devices?': type('boolean').describe(
    'Allow attendees to join from multiple devices.',
  ),
  'alternative_hosts?': type('string').describe(
    'Alternative host emails or IDs. Multiple values separated by comma.',
  ),
  'approval_type?': type('0 | 1 | 2').describe(
    '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
  ),
  'attendees_and_panelists_reminder_email_notification?': type({
    'enable?': type('boolean').describe(
      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
    ),
    'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
    ),
  }).describe('Send reminder email to attendees and panelists.'),
  'audio?': type("'both' | 'telephony' | 'voip'").describe(
    'Determine how participants can join the audio portion of the webinar.',
  ),
  'authentication_domains?': type('string').describe(
    'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
  ),
  'authentication_name?': type('string').describe(
    'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
  ),
  'authentication_option?': type('string').describe('Webinar authentication option id.'),
  'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
    'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
  ),
  'close_registration?': type('boolean').describe('Close registration after event date.'),
  'contact_email?': type('string').describe('Contact email for registration'),
  'contact_name?': type('string').describe('Contact name for registration'),
  'email_language?': type('string').describe(
    'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
  ),
  'enforce_login?': type('boolean').describe(
    'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
  ),
  'enforce_login_domains?': type('string').describe(
    'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
  ),
  'follow_up_absentees_email_notification?': type({
    'enable?': type('boolean').describe(
      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
    ),
    'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
    ),
  }).describe('Send follow-up email to absentees.'),
  'follow_up_attendees_email_notification?': type({
    'enable?': type('boolean').describe(
      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
    ),
    'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
    ),
  }).describe('Send follow-up email to attendees.'),
  'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
  'hd_video?': type('boolean').describe('Default to HD video.'),
  'host_video?': type('boolean').describe('Start video when host joins webinar.'),
  'meeting_authentication?': type('boolean').describe(
    '`true`- Only authenticated users can join Webinar.',
  ),
  'notify_registrants?': type('boolean').describe(
    'Send notification email to registrants when the host updates a webinar.',
  ),
  'on_demand?': type('boolean').describe('Make the webinar on-demand'),
  'panelists_invitation_email_notification?': type('boolean').describe(
    '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
  ),
  'panelists_video?': type('boolean').describe('Start video when panelists join webinar.'),
  'post_webinar_survey?': type('boolean').describe(
    "Zoom will open a survey page in attendees' browsers after leaving the webinar",
  ),
  'practice_session?': type('boolean').describe('Enable practice session.'),
  'question_and_answer?': type({
    'allow_anonymous_questions?': type('boolean').describe(
      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
    ),
    'answer_questions?': type("'only' | 'all'").describe(
      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
    ),
    'attendees_can_comment?': type('boolean').describe(
      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
    ),
    'attendees_can_upvote?': type('boolean').describe(
      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
    ),
    'enable?': type('boolean').describe(
      "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
    ),
  }).describe(
    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
  ),
  'registrants_confirmation_email?': type('boolean').describe(
    'Send confirmation email to registrants',
  ),
  'registrants_email_notification?': type('boolean').describe(
    'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
  ),
  'registrants_restrict_number?': type('number.integer >= 0 & number.integer <= 20000').describe(
    'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
  ),
  'registration_type?': type('1 | 2 | 3').describe(
    'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
  ),
  'show_share_button?': type('boolean').describe(
    'Show social share buttons on the registration page.',
  ),
  'survey_url?': type('string').describe('Survey url for post webinar survey'),
})
  .describe('Webinar settings.')
  .configure({ ref: 'WebinarSettings' })

export type WebinarSettings = typeof WebinarSettingsSchema.infer

export const WebinarUpdateSchema = type({
  'agenda?': type('string').describe('Webinar description.'),
  'duration?': type('number.integer').describe(
    'Webinar duration (minutes). Used for scheduled webinar only.',
  ),
  'password?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
    ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type("'1' | '2' | '3' | '4' | '5' | '6' | '7'").describe(
      'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
    ),
  }).describe(
    'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  ),
  'settings?': type(
    type({
      'allow_multiple_devices?': type('boolean').describe(
        'Allow attendees to join from multiple devices.',
      ),
      'alternative_hosts?': type('string').describe(
        'Alternative host emails or IDs. Multiple values separated by comma.',
      ),
      'approval_type?': type('0 | 1 | 2').describe(
        '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      ),
      'attendees_and_panelists_reminder_email_notification?': type({
        'enable?': type('boolean').describe(
          '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
        ),
        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
        ),
      }).describe('Send reminder email to attendees and panelists.'),
      'audio?': type("'both' | 'telephony' | 'voip'").describe(
        'Determine how participants can join the audio portion of the webinar.',
      ),
      'authentication_domains?': type('string').describe(
        'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      ),
      'authentication_name?': type('string').describe(
        'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      ),
      'authentication_option?': type('string').describe('Webinar authentication option id.'),
      'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
        'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      ),
      'close_registration?': type('boolean').describe('Close registration after event date.'),
      'contact_email?': type('string').describe('Contact email for registration'),
      'contact_name?': type('string').describe('Contact name for registration'),
      'email_language?': type('string').describe(
        'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      ),
      'enforce_login?': type('boolean').describe(
        'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      ),
      'enforce_login_domains?': type('string').describe(
        'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      ),
      'follow_up_absentees_email_notification?': type({
        'enable?': type('boolean').describe(
          '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
        ),
        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
        ),
      }).describe('Send follow-up email to absentees.'),
      'follow_up_attendees_email_notification?': type({
        'enable?': type('boolean').describe(
          '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
        ),
        'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
        ),
      }).describe('Send follow-up email to attendees.'),
      'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
      'hd_video?': type('boolean').describe('Default to HD video.'),
      'host_video?': type('boolean').describe('Start video when host joins webinar.'),
      'meeting_authentication?': type('boolean').describe(
        '`true`- Only authenticated users can join Webinar.',
      ),
      'notify_registrants?': type('boolean').describe(
        'Send notification email to registrants when the host updates a webinar.',
      ),
      'on_demand?': type('boolean').describe('Make the webinar on-demand'),
      'panelists_invitation_email_notification?': type('boolean').describe(
        '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      ),
      'panelists_video?': type('boolean').describe('Start video when panelists join webinar.'),
      'post_webinar_survey?': type('boolean').describe(
        "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      ),
      'practice_session?': type('boolean').describe('Enable practice session.'),
      'question_and_answer?': type({
        'allow_anonymous_questions?': type('boolean').describe(
          '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
        ),
        'answer_questions?': type("'only' | 'all'").describe(
          'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
        ),
        'attendees_can_comment?': type('boolean').describe(
          '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
        ),
        'attendees_can_upvote?': type('boolean').describe(
          '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
        ),
        'enable?': type('boolean').describe(
          "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
        ),
      }).describe(
        "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
      ),
      'registrants_confirmation_email?': type('boolean').describe(
        'Send confirmation email to registrants',
      ),
      'registrants_email_notification?': type('boolean').describe(
        'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      ),
      'registrants_restrict_number?': type(
        'number.integer >= 0 & number.integer <= 20000',
      ).describe(
        'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
      ),
      'registration_type?': type('1 | 2 | 3').describe(
        'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
      ),
      'show_share_button?': type('boolean').describe(
        'Show social share buttons on the registration page.',
      ),
      'survey_url?': type('string').describe('Survey url for post webinar survey'),
    }).describe('Webinar settings.'),
  ).and(
    type({
      'registrants_confirmation_email?': type('boolean').describe(
        'Send confirmation email to registrants.',
      ),
    }),
  ),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Webinar topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('5 | 6 | 9').describe(
    'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
  ),
})
  .describe('Base webinar object for sessions.')
  .describe('Webinar object')
  .configure({ ref: 'WebinarUpdate' })

export type WebinarUpdate = typeof WebinarUpdateSchema.infer

export const ZoomRoomSchema = type({
  'account_type?': type('string').describe('Zoom room email type.'),
  'calender_name?': type('string').describe('Zoom calendar name.'),
  'camera?': type('string').describe('Zoom room camera.'),
  'device_ip?': type('string').describe('Zoom room device IP.'),
  'email?': type('string').describe('Zoom room email.'),
  'health?': 'string',
  'id?': type('string').describe('Zoom room ID.'),
  'issues?': type('string[]').describe('Zoom Room issues.'),
  'last_start_time?': type('string').describe('Zoom room last start time.'),
  'location?': type('string').describe('Zoom room location.'),
  'microphone?': type('string').describe('Zoom room microphone.'),
  'room_name?': type('string').describe('Zoom room name.'),
  'speaker?': type('string').describe('Zoom room speaker.'),
  'status?': type('string').describe('Zoom room status.'),
})
  .describe('Zoom room.')
  .configure({ ref: 'ZoomRoom' })

export type ZoomRoom = typeof ZoomRoomSchema.infer

export const ZoomRoomListSchema = type(
  type({
    'next_page_token?': 'string',
    'page_count?': type('number.integer').describe(
      'The number of pages returned for the request made.',
    ),
    'page_number?': type('number.integer').describe('The page number of the current results.'),
    'page_size?': type('number.integer <= 300').describe(
      'The number of records returned with a single API call.',
    ),
    'total_records?': type('number.integer').describe(
      'The total number of all the records available across pages.',
    ),
  }).describe('Pagination Object.'),
)
  .and(
    type({
      'zoom_rooms?': type(
        type({
          'account_type?': type('string').describe('Zoom room email type.'),
          'calender_name?': type('string').describe('Zoom calendar name.'),
          'camera?': type('string').describe('Zoom room camera.'),
          'device_ip?': type('string').describe('Zoom room device IP.'),
          'email?': type('string').describe('Zoom room email.'),
          'health?': 'string',
          'id?': type('string').describe('Zoom room ID.'),
          'issues?': type('string[]').describe('Zoom Room issues.'),
          'last_start_time?': type('string').describe('Zoom room last start time.'),
          'location?': type('string').describe('Zoom room location.'),
          'microphone?': type('string').describe('Zoom room microphone.'),
          'room_name?': type('string').describe('Zoom room name.'),
          'speaker?': type('string').describe('Zoom room speaker.'),
          'status?': type('string').describe('Zoom room status.'),
        }).describe('Zoom room.'),
      )
        .array()
        .describe('Array of Zoom Rooms'),
    }),
  )
  .describe('Zoom Room List')
  .configure({ ref: 'ZoomRoomList' })

export type ZoomRoomList = typeof ZoomRoomListSchema.infer

export const AuthenticationusersettingsSchema = type(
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
        ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `meeting_authentication`.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update.',
      ),
      'name?': type('string').describe('Unique name for the authentication option.'),
      'type?': type("'enforce_login' | 'enforce_login_with_domains'").describe(
        ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.',
      ),
    }).describe('Meeting Authentication Options'),
    'meeting_authentication?': type('boolean').describe(
      'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
    ),
  }).describe(
    'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
  ),
)
  .or(
    type({
      'authentication_option?': type({
        'action?': type("'update' | 'delete' | 'add'").describe(
          'Specify the action that you would like to take via this API request:<br>\n\n* `update`: Choose this value if you are updating an existing authentication option.\n* `show` : Choose this value if you would like this option to be one of the authentication options that the host can use for sharing the recording settings. \n* `hide`:  Choose this value if you would like this option to not be made available to the host for recording sharing settings.  ',
        ),
        'default_option?': type('boolean').describe(
          'Specify whether you would like to set this authentication option as the default option or not.',
        ),
        'domains?': type('string').describe(
          'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
        ),
        'id?': type('string').describe(
          ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `recording_authentication`.<br><br>\n\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
        ),
        'name?': type('string').describe('Unique name for the authentication option.'),
        'type?': type("'internally' | 'enforce_login' | 'enforce_login_with_domains'").describe(
          'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
        ),
      }).describe('Specify the authentication options for this account.'),
      'recording_authentication?': type('boolean').describe(
        'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      ),
    }).describe(
      'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
    ),
  )
  .configure({ ref: 'authenticationusersettings' })

export type Authenticationusersettings = typeof AuthenticationusersettingsSchema.infer

export const CreateWebinarSchema = type({
  'agenda?': type('string').describe('Webinar description.'),
  'duration?': type('number.integer').describe(
    'Webinar duration (minutes). Used for scheduled webinars only.',
  ),
  'password?': type('string').describe(
    'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
  ),
  'recurrence?': type({
    'end_date_time?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
    ),
    'end_times?': type('number.integer <= 365').describe(
      'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
    ),
    'monthly_day?': type('number.integer').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
    ),
    'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
    ),
    'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
      "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
    ),
    'repeat_interval?': type('number.integer').describe(
      'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
    ),
    type: type('1 | 2 | 3').describe(
      'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    ),
    'weekly_days?': type('string').describe(
      'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
    ),
  }).describe(
    'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  ),
  'settings?': type({
    'allow_multiple_devices?': type('boolean').describe(
      'Allow attendees to join from multiple devices.',
    ),
    'alternative_hosts?': type('string').describe(
      'Alternative host emails or IDs. Multiple values separated by comma.',
    ),
    'approval_type?': type('0 | 1 | 2').describe(
      'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
    ),
    'attendees_and_panelists_reminder_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
      ),
    }).describe('Send reminder email to attendees and panelists.'),
    'audio?': type("'both' | 'telephony' | 'voip'").describe(
      'Determine how participants can join the audio portion of the meeting.',
    ),
    'authentication_domains?': type('string').describe(
      'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
    ),
    'authentication_option?': type('string').describe(
      'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
    ),
    'auto_recording?': type("'local' | 'cloud' | 'none'").describe(
      'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
    ),
    'close_registration?': type('boolean').describe('Close registration after event date.'),
    'contact_email?': type('string').describe('Contact email for registration'),
    'contact_name?': type('string').describe('Contact name for registration'),
    'email_language?': type('string').describe(
      'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
    ),
    'enforce_login?': type('boolean').describe(
      'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
    ),
    'enforce_login_domains?': type('string').describe(
      'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
    ),
    'follow_up_absentees_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
      ),
    }).describe('Send follow-up email to absentees.'),
    'follow_up_attendees_email_notification?': type({
      'enable?': type('boolean').describe(
        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
      ),
      'type?': type('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
      ),
    }).describe('Send follow-up email to attendees.'),
    'global_dial_in_countries?': type('string[]').describe('List of global dial-in countries'),
    'hd_video?': type('boolean').describe('Default to HD video.'),
    'host_video?': type('boolean').describe('Start video when host joins webinar.'),
    'meeting_authentication?': type('boolean').describe(
      'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
    ),
    'on_demand?': type('boolean').describe('Make the webinar on-demand'),
    'panelists_invitation_email_notification?': type('boolean').describe(
      '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
    ),
    'panelists_video?': type('boolean').describe('Start video when panelists join webinar.'),
    'post_webinar_survey?': type('boolean').describe(
      "Zoom will open a survey page in attendees' browsers after leaving the webinar",
    ),
    'practice_session?': type('boolean').describe('Enable practice session.'),
    'question_and_answer?': type({
      'allow_anonymous_questions?': type('boolean').describe(
        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
      ),
      'answer_questions?': type("'only' | 'all'").describe(
        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
      ),
      'attendees_can_comment?': type('boolean').describe(
        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
      ),
      'attendees_can_upvote?': type('boolean').describe(
        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
      ),
      'enable?': type('boolean').describe(
        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
      ),
    }).describe(
      "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
    ),
    'registrants_email_notification?': type('boolean').describe(
      'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
    ),
    'registrants_restrict_number?': type('number.integer >= 0 & number.integer <= 20000').describe(
      'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
    ),
    'registration_type?': type('1 | 2 | 3').describe(
      'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
    ),
    'show_share_button?': type('boolean').describe(
      'Show social share buttons on the registration page.',
    ),
    'survey_url?': type('string').describe('Survey url for post webinar survey'),
  }).describe('Create Webinar settings.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
  ),
  'timezone?': type('string').describe(
    'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
  ),
  'topic?': type('string').describe('Webinar topic.'),
  'tracking_fields?': type(
    type({
      field: type('string').describe('Tracking fields type'),
      'value?': type('string').describe('Tracking fields value'),
    }),
  )
    .array()
    .describe('Tracking fields'),
  'type?': type('5 | 6 | 9').describe(
    'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
  ),
})
  .describe('Base webinar object for sessions.')
  .configure({ ref: 'create_webinar' })

export type CreateWebinar = typeof CreateWebinarSchema.infer

export const ListmeetingmetricsSchema = type({
  'custom_keys?': type(
    type(
      type({
        'key?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('Custom key associated with the meeting.'),
        'value?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Value of the custom key associated with the meeting.'),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 10'))
    .describe('Custom keys and values assigned to the meeting.'),
  'dept?': type('string').describe('Department of the host.'),
  'duration?': type('string').describe(
    'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
  ),
  'email?': type('string').describe('Email address of the host.'),
  'end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Meeting end time.'),
  'has_3rd_party_audio?': type('boolean').describe(
    'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
  ),
  'has_pstn?': type('boolean').describe(
    'Indicates whether or not the PSTN was used in the meeting.',
  ),
  'has_recording?': type('boolean').describe(
    'Indicates whether or not the recording feature was used in the meeting. ',
  ),
  'has_screen_share?': type('boolean').describe(
    'Indicates whether or not screenshare feature was used in the meeting.',
  ),
  'has_sip?': type('boolean').describe(
    'Indicates whether or not someone joined the meeting using SIP.',
  ),
  'has_video?': type('boolean').describe('Indicates whether or not video was used in the meeting.'),
  'has_voip?': type('boolean').describe('Indicates whether or not VoIP was used in the meeting.'),
  'host?': type('string').describe('Host display name.'),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
    ),
  'in_room_participants?': type('number.integer').describe(
    'The number of Zoom Room participants in the meeting.',
  ),
  'participants?': type('number.integer').describe('Meeting participant count.'),
  'start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Meeting start time.'),
  'topic?': type('string').describe('Meeting topic.'),
  'tracking_fields?': type(
    type({
      'field?': type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Label of the tracking field.'),
      'value?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Value of the tracking field.'),
    }),
  )
    .array()
    .describe('Tracking fields and values assigned to the meeting.'),
  'user_type?': type('string').describe('License type of the user.'),
  'uuid?': type('string.uuid').describe(
    "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
  ),
})
  .describe('Meeting metric details.')
  .configure({ ref: 'listmeetingmetrics' })

export type Listmeetingmetrics = typeof ListmeetingmetricsSchema.infer

export const RecurrenceWebinarSchema = type({
  'end_date_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
  ),
  'end_times?': type('number.integer <= 365').describe(
    'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
  ),
  'monthly_day?': type('number.integer').describe(
    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
  ),
  'monthly_week?': type('-1 | 1 | 2 | 3 | 4').describe(
    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
  ),
  'monthly_week_day?': type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
    "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
  ),
  'repeat_interval?': type('number.integer').describe(
    'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
  ),
  type: type('1 | 2 | 3').describe(
    'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
  ),
  'weekly_days?': type('string').describe(
    'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
  ),
})
  .describe(
    'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  )
  .configure({ ref: 'recurrence-webinar' })

export type RecurrenceWebinar = typeof RecurrenceWebinarSchema.infer

export const TspGlobalDialInSchema = type({
  'audio_url?': type('string')
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe(
      'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
    ),
}).configure({ ref: 'tsp-global-dial-in' })

export type TspGlobalDialIn = typeof TspGlobalDialInSchema.infer

export const AccountIdParamsSchema = resolver(type('string'))
export const DeviceIdParamsSchema = resolver(type('string'))
export const FeedbackIdParamsSchema = resolver(type('string'))
export const FromDateParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const GroupIdParamsSchema = resolver(type('string'))
export const LoginTypeParamsSchema = resolver(type("'0' | '1' | '99' | '100' | '101'"))
export const McParamsSchema = resolver(type('string'))
export const MeetingIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const MeetingId4MetricsParamsSchema = resolver(type('string'))
export const MeetingId4RecordingParamsSchema = resolver(type('string'))
export const MeetingIdNumberParamsSchema = resolver(type('string'))
export const MeetingTypeParamsSchema = resolver(type("'scheduled' | 'live' | 'upcoming'"))
export const MeetingTypePastParamsSchema = resolver(type("'past' | 'pastOne' | 'live'"))
export const MeetingTypePast2ParamsSchema = resolver(type("'past' | 'pastOne' | 'live'"))
export const MeetingTypePast3ParamsSchema = resolver(type("'past' | 'pastOne' | 'live'"))
export const MeetingUUIDParamsSchema = resolver(type('string'))
export const MemberIdParamsSchema = resolver(type('string'))
export const NextPageTokenParamsSchema = resolver(type('string'))
export const OccurrenceIdParamsSchema = resolver(type('string'))
export const PageNumberParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const PageSizeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer <= 300'),
)
export const PageSize4QosParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer <= 10'),
)
export const PageTokenParamsSchema = resolver(type('string'))
export const ParticipantIdParamsSchema = resolver(type('string'))
export const RecordingDeleteActionParamsSchema = resolver(type("'trash' | 'delete'"))
export const RecordingIdParamsSchema = resolver(type('string'))
export const RegistrantIdParamsSchema = resolver(type('string'))
export const RegistrantStatusParamsSchema = resolver(type("'pending' | 'approved' | 'denied'"))
export const RoleIdParamsSchema = resolver(type('string'))
export const SessionIdParamsSchema = resolver(type('string'))
export const TSPIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('1 | 2'),
)
export const ToDateParamsSchema = resolver(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const TrackingSourceIdParamsSchema = resolver(type('string'))
export const TransferEmailParamsSchema = resolver(type('string'))
export const TransferMeetingParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const TransferRecordingParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const TransferWebinarParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const TrashParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const UserIdParamsSchema = resolver(type('string'))
export const WebhookIdParamsSchema = resolver(type('string'))
export const WebinarIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const WebinarId4MetricsParamsSchema = resolver(type('string'))
export const WebinarTypePastParamsSchema = resolver(type("'past' | 'live'"))
export const WebinarTypePast2ParamsSchema = resolver(type("'past' | 'live'"))
export const WebinarUUIDParamsSchema = resolver(type('string'))
export const ZoomRoomIdParamsSchema = resolver(type('string'))
export const TrashTypeParamsSchema = resolver(type('string'))

export const BearerSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const ClientCredentialsSecurityScheme = {
  description: 'Client Credentials Flow for ChatBots',
  flows: { clientCredentials: { scopes: {}, tokenUrl: 'https://api.zoom.us/oauth/token' } },
  type: 'oauth2',
}
export const OAuthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://zoom.us/oauth/authorize',
      scopes: {},
      tokenUrl: 'https://zoom.us/oauth/token',
    },
  },
  type: 'oauth2',
}

export const RecordingStatusUpdateBodyRequestBody = {
  content: {
    'application/json': { schema: resolver(type({ 'action?': "'recover'" })) },
    'multipart/form-data': { schema: resolver(type({ 'action?': "'recover'" })) },
  },
  required: true,
  'x-examples': { 'application/json': { action: 'recover' } },
}
export const UpdateChannelBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(type({ name: type('string').describe('A new name for the channel.') })),
    },
    'multipart/form-data': {
      schema: resolver(type({ name: type('string').describe('A new name for the channel.') })),
    },
  },
  'x-examples': { 'application/json': { name: 'Share happiness channel' } },
}
export const UploadVBRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(type({ 'file?': type('string').describe("Provide the file's path here.") })),
    },
  },
}
