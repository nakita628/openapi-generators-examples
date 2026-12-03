import { t } from 'elysia'

export const AccountSchema = t.Object(
  {
    email: t.String({ description: "User's email address." }),
    first_name: t.String({ description: "User's first name." }),
    last_name: t.String({ description: "User's last name." }),
    options: t.Optional(
      t.Object(
        {
          billing_auto_renew: t.Optional(
            t.Boolean({ description: 'Toggle whether automatic billing renewal is on or off.' }),
          ),
          meeting_connector_list: t.Optional(
            t.Array(t.String(), {
              description:
                'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
            }),
          ),
          pay_mode: t.Optional(
            t.UnionEnum(['master', 'sub'], {
              description:
                'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
              default: 'master',
            }),
          ),
          room_connector_list: t.Optional(
            t.Array(t.String(), {
              description:
                'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
            }),
          ),
          share_mc: t.Optional(
            t.Boolean({
              description:
                'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
              default: false,
            }),
          ),
          share_rc: t.Optional(
            t.Boolean({
              description:
                'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
              default: false,
            }),
          ),
        },
        { description: 'Account options object.' },
      ),
    ),
    password: t.String({ description: "User's password." }),
    vanity_url: t.Optional(t.String({ description: 'Account Vanity URL' })),
  },
  {
    description:
      "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
  },
)

export const AccountListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object(
      {
        accounts: t.Optional(
          t.Array(
            t.Object({
              account_name: t.Optional(t.String({ description: 'Account name.' })),
              account_number: t.Optional(
                t.String({ description: 'Account Number of the account.' }),
              ),
              account_type: t.Optional(t.String({ description: 'Account type.' })),
              created_at: t.Optional(t.Date({ description: 'Account creation date and time.' })),
              id: t.Optional(t.String({ description: 'Account ID.' })),
              owner_email: t.Optional(
                t.String({ example: 'john.doe@zoom.us', description: 'Account owner email.' }),
              ),
              seats: t.Optional(
                t.Integer({ maximum: 9007199254740991, description: 'Account seats.' }),
              ),
              subscription_end_time: t.Optional(
                t.Date({ description: 'Account subscription end date and time.' }),
              ),
              subscription_start_time: t.Optional(
                t.Date({ description: 'Account subscription start date and time.' }),
              ),
            }),
            { description: 'List of Account objects.' },
          ),
        ),
      },
      { description: 'Account object in the account list.' },
    ),
  ],
  { title: 'Account List', description: 'List of Accounts.' },
)

export const AccountListItemSchema = t.Object(
  {
    accounts: t.Optional(
      t.Array(
        t.Object({
          account_name: t.Optional(t.String({ description: 'Account name.' })),
          account_number: t.Optional(t.String({ description: 'Account Number of the account.' })),
          account_type: t.Optional(t.String({ description: 'Account type.' })),
          created_at: t.Optional(t.Date({ description: 'Account creation date and time.' })),
          id: t.Optional(t.String({ description: 'Account ID.' })),
          owner_email: t.Optional(
            t.String({ example: 'john.doe@zoom.us', description: 'Account owner email.' }),
          ),
          seats: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Account seats.' }),
          ),
          subscription_end_time: t.Optional(
            t.Date({ description: 'Account subscription end date and time.' }),
          ),
          subscription_start_time: t.Optional(
            t.Date({ description: 'Account subscription start date and time.' }),
          ),
        }),
        { description: 'List of Account objects.' },
      ),
    ),
  },
  { description: 'Account object in the account list.' },
)

export const AccountOptionsSchema = t.Object(
  {
    billing_auto_renew: t.Optional(
      t.Boolean({ description: 'Toggle whether automatic billing renewal is on or off.' }),
    ),
    meeting_connector_list: t.Optional(
      t.Array(t.String(), {
        description:
          'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
      }),
    ),
    pay_mode: t.Optional(
      t.UnionEnum(['master', 'sub'], {
        description:
          'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
        default: 'master',
      }),
    ),
    room_connector_list: t.Optional(
      t.Array(t.String(), {
        description:
          'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
      }),
    ),
    share_mc: t.Optional(
      t.Boolean({
        description:
          'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
        default: false,
      }),
    ),
    share_rc: t.Optional(
      t.Boolean({
        description:
          'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
        default: false,
      }),
    ),
  },
  { description: 'Account options object.' },
)

export const AccountPlanSchema = t.Object(
  {
    hosts: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Account plan number of hosts.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
      }),
    ),
  },
  { description: 'Account plan object.' },
)

export const AccountPlanBaseRequiredSchema = t.Object(
  {
    hosts: t.Integer({
      maximum: 9007199254740991,
      description:
        'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
    }),
    type: t.String({
      description:
        'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
    }),
  },
  { description: 'Account base plan object.' },
)

export const AccountPlanRequiredSchema = t.Object(
  {
    hosts: t.Integer({ maximum: 9007199254740991, description: 'Number of hosts for this plan.' }),
    type: t.String({
      description:
        'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
    }),
  },
  { description: 'Account plan object.' },
)

export const AccountPlansSchema = t.Object(
  {
    plan_audio: t.Optional(
      t.Object(
        {
          callout_countries: t.Optional(
            t.String({
              description:
                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
            }),
          ),
          ddi_numbers: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Dedicated dial-In numbers.' }),
          ),
          premium_countries: t.Optional(
            t.String({
              description:
                'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
            }),
          ),
          tollfree_countries: t.Optional(
            t.String({
              description:
                'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
            }),
          ),
          type: t.Optional(
            t.String({
              description:
                'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
            }),
          ),
        },
        {
          description:
            'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
        },
      ),
    ),
    plan_base: t.Object(
      {
        hosts: t.Integer({
          maximum: 9007199254740991,
          description:
            'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
        }),
        type: t.String({
          description:
            'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        }),
      },
      { description: 'Account base plan object.' },
    ),
    plan_large_meeting: t.Optional(
      t.Array(
        t.Object(
          {
            hosts: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Account plan number of hosts.',
              }),
            ),
            type: t.Optional(
              t.String({
                description:
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              }),
            ),
          },
          { description: 'Account plan object.' },
        ),
        { description: 'Additional large meeting Plans.' },
      ),
    ),
    plan_phone: t.Optional(
      t.Object(
        {
          plan_base: t.Optional(
            t.Object(
              {
                callout_countries: t.Optional(
                  t.String({
                    description:
                      'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                  }),
                ),
                type: t.Optional(
                  t.String({
                    description:
                      'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                  }),
                ),
              },
              { description: 'Additional phone base plans.' },
            ),
          ),
          plan_calling: t.Optional(
            t.Array(
              t.Object({
                hosts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                type: t.Optional(
                  t.String({
                    description:
                      'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                  }),
                ),
              }),
              { description: 'Additional phone calling plans.' },
            ),
          ),
          plan_number: t.Optional(
            t.Array(
              t.Object({
                hosts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                type: t.Optional(
                  t.String({
                    description:
                      'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                  }),
                ),
              }),
              { description: 'Additional phone number plans.' },
            ),
          ),
        },
        { title: 'PhonePlan', description: 'Phone Plan Object' },
      ),
    ),
    plan_recording: t.Optional(t.String({ description: 'Additional cloud recording plan.' })),
    plan_room_connector: t.Optional(
      t.Object(
        {
          hosts: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Account plan number of hosts.' }),
          ),
          type: t.Optional(
            t.String({
              description:
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
          ),
        },
        { description: 'Account plan object.' },
      ),
    ),
    plan_webinar: t.Optional(
      t.Array(
        t.Object(
          {
            hosts: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Account plan number of hosts.',
              }),
            ),
            type: t.Optional(
              t.String({
                description:
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              }),
            ),
          },
          { description: 'Account plan object.' },
        ),
        { description: 'Additional webinar plans.' },
      ),
    ),
    plan_zoom_rooms: t.Optional(
      t.Object(
        {
          hosts: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Account plan number of hosts.' }),
          ),
          type: t.Optional(
            t.String({
              description:
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
          ),
        },
        { description: 'Account plan object.' },
      ),
    ),
  },
  { description: 'Account Plans object.' },
)

export const AccountSettingsSchema = t.Object(
  {
    email_notification: t.Optional(
      t.Object(
        {
          alternative_host_reminder: t.Optional(
            t.Boolean({
              description: 'Notify when an alternative host is set or removed from a meeting.',
            }),
          ),
          cancel_meeting_reminder: t.Optional(
            t.Boolean({
              description: 'Notify the host and participants when a meeting is cancelled.',
            }),
          ),
          cloud_recording_avaliable_reminder: t.Optional(
            t.Boolean({ description: 'Notify host when cloud recording is available.' }),
          ),
          jbh_reminder: t.Optional(
            t.Boolean({
              description: 'Notify the host when participants join the meeting before them.',
            }),
          ),
          low_host_count_reminder: t.Optional(
            t.Boolean({ description: 'Notify user when host licenses are running low.' }),
          ),
          schedule_for_reminder: t.Optional(
            t.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            }),
          ),
        },
        { description: 'Account Settings: Notification.' },
      ),
    ),
    feature: t.Optional(
      t.Object(
        {
          meeting_capacity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Set the maximum number of participants a host can have in a single meeting.',
            }),
          ),
        },
        { description: 'Account Settings: Feature.' },
      ),
    ),
    in_meeting: t.Optional(
      t.Object(
        {
          alert_guest_join: t.Optional(
            t.Boolean({ description: 'Identify guest participants in a meeting or webinar.' }),
          ),
          allow_live_streaming: t.Optional(t.Boolean({ description: 'Allow live streaming.' })),
          allow_participants_to_rename: t.Optional(
            t.Boolean({
              description:
                'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
            }),
          ),
          allow_show_zoom_windows: t.Optional(
            t.Boolean({ description: 'Show the Zoom desktop application when sharing screens. ' }),
          ),
          annotation: t.Optional(
            t.Boolean({
              description:
                'Allow participants to use annotation tools to add information to shared screens.',
            }),
          ),
          anonymous_question_answer: t.Optional(
            t.Boolean({ description: 'Allow an anonymous Q&A in a webinar.' }),
          ),
          attendee_on_hold: t.Optional(
            t.Boolean({
              description:
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              default: false,
            }),
          ),
          auto_answer: t.Optional(
            t.Boolean({
              description:
                'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
            }),
          ),
          auto_saving_chat: t.Optional(
            t.Boolean({
              description:
                'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
            }),
          ),
          breakout_room: t.Optional(
            t.Boolean({
              description: 'Allow host to split meeting participants into separate, smaller rooms.',
            }),
          ),
          chat: t.Optional(
            t.Boolean({
              description:
                'Allow meeting participants to send a message that is visible to all participants.',
            }),
          ),
          closed_caption: t.Optional(
            t.Boolean({
              description:
                'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
            }),
          ),
          co_host: t.Optional(t.Boolean({ description: 'Allow the host to add co-hosts.' })),
          custom_data_center_regions: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
            }),
          ),
          custom_live_streaming_service: t.Optional(
            t.Boolean({ description: 'Custom live streaming.' }),
          ),
          custom_service_instructions: t.Optional(
            t.String({ description: 'Custom service instructions.' }),
          ),
          data_center_regions: t.Optional(
            t.UnionEnum(['EU', 'HK', 'AU', 'IN', 'TY', 'CN', 'US', 'CA'], {
              description:
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              default: undefined,
            }),
          ),
          dscp_audio: t.Optional(
            t.Integer({ minimum: 1, maximum: 63, description: 'DSCP audio.' }),
          ),
          dscp_marking: t.Optional(t.Boolean({ description: 'DSCP marking.' })),
          dscp_video: t.Optional(
            t.Integer({ minimum: 1, maximum: 63, description: 'DSCP video.' }),
          ),
          e2e_encryption: t.Optional(
            t.Boolean({
              description:
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
            }),
          ),
          entry_exit_chime: t.Optional(
            t.UnionEnum(['host', 'all', 'none'], {
              description:
                'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
              default: undefined,
            }),
          ),
          far_end_camera_control: t.Optional(
            t.Boolean({
              description: 'Allow another user to take control of your camera during a meeting.',
            }),
          ),
          feedback: t.Optional(
            t.Boolean({
              description:
                'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
            }),
          ),
          file_transfer: t.Optional(
            t.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
            }),
          ),
          group_hd: t.Optional(
            t.Boolean({
              description:
                'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
            }),
          ),
          meeting_reactions: t.Optional(
            t.Boolean({
              description:
                'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
            }),
          ),
          original_audio: t.Optional(
            t.Boolean({
              description: 'Allow users to select original sound in their client settings.',
            }),
          ),
          p2p_connetion: t.Optional(
            t.Boolean({
              description: 'Peer to peer connection while only two people are in a meeting.',
            }),
          ),
          p2p_ports: t.Optional(t.Boolean({ description: 'Peer to peer listening ports range.' })),
          polling: t.Optional(t.Boolean({ description: 'Add "Polls" to the meeting controls.' })),
          ports_range: t.Optional(
            t.String({
              description:
                'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
              default: '',
            }),
          ),
          post_meeting_feedback: t.Optional(
            t.Boolean({
              description: 'Display a thumbs up or down survey at the end of each meeting.',
            }),
          ),
          private_chat: t.Optional(
            t.Boolean({
              description:
                'Allow a meeting participant to send a private message to another participant.',
            }),
          ),
          record_play_own_voice: t.Optional(
            t.Boolean({ description: 'Record and play their own voice.' }),
          ),
          remote_control: t.Optional(
            t.Boolean({ description: 'Allow users to request remote control.' }),
          ),
          request_permission_to_unmute: t.Optional(
            t.Boolean({
              description:
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
            }),
          ),
          screen_sharing: t.Optional(t.Boolean({ description: 'Allow screen sharing.' })),
          sending_default_email_invites: t.Optional(
            t.Boolean({ description: 'Only show the default email when sending email invites.' }),
          ),
          show_a_join_from_your_browser_link: t.Optional(
            t.Boolean({
              description:
                'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
            }),
          ),
          show_meeting_control_toolbar: t.Optional(
            t.Boolean({ description: 'Always show the meeting control toolbar.' }),
          ),
          stereo_audio: t.Optional(
            t.Boolean({
              description: 'Allow users to select stereo audio in their client settings.',
            }),
          ),
          use_html_format_email: t.Optional(
            t.Boolean({ description: 'Use HTML formatted email for the Outlook plugin.' }),
          ),
          virtual_background: t.Optional(
            t.Boolean({
              description:
                'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
            }),
          ),
          virtual_background_settings: t.Optional(
            t.Object(
              {
                allow_upload_custom: t.Optional(
                  t.Boolean({ description: 'Allow users to upload custom backgrounds.' }),
                ),
                allow_videos: t.Optional(
                  t.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                ),
                enable: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
                files: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.Optional(t.String({ description: 'Unique identifier of the file.' })),
                      is_default: t.Optional(
                        t.Boolean({
                          description:
                            'Indicates whether or not this file is the default virtual background file.',
                        }),
                      ),
                      name: t.Optional(t.String({ description: 'File name.' })),
                      size: t.Optional(t.String({ description: 'File size.' })),
                      type: t.Optional(t.String({ description: 'File type.' })),
                    }),
                  ),
                ),
              },
              { description: 'Settings to manage virtual background.' },
            ),
          ),
          watermark: t.Optional(
            t.Boolean({ description: 'Add a watermark when viewing a shared screen.' }),
          ),
          webinar_question_answer: t.Optional(
            t.Boolean({ description: 'Allow a Q&A in a webinar.' }),
          ),
          whiteboard: t.Optional(
            t.Boolean({
              description:
                'Allow participants to share a whiteboard that includes annotation tools.',
            }),
          ),
          who_can_share_screen: t.Optional(
            t.UnionEnum(['host', 'all'], {
              description:
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              default: undefined,
            }),
          ),
          who_can_share_screen_when_someone_is_sharing: t.Optional(
            t.UnionEnum(['host', 'all'], {
              description:
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              default: undefined,
            }),
          ),
          workplace_by_facebook: t.Optional(t.Boolean({ description: 'Workplace by facebook.' })),
        },
        { description: 'Account Settings: In Meeting.' },
      ),
    ),
    integration: t.Optional(
      t.Object(
        {
          box: t.Optional(
            t.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Box account.',
            }),
          ),
          dropbox: t.Optional(
            t.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
            }),
          ),
          google_calendar: t.Optional(
            t.Boolean({ description: 'Enable meetings to be scheduled using Google Calendar.' }),
          ),
          google_drive: t.Optional(
            t.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
            }),
          ),
          kubi: t.Optional(
            t.Boolean({
              description:
                'Enable users to control a connected Kubi device from within a Zoom meeting.',
            }),
          ),
          microsoft_one_drive: t.Optional(
            t.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
            }),
          ),
        },
        { description: 'Account Settings: Integration.' },
      ),
    ),
    profile: t.Optional(
      t.Object(
        {
          recording_storage_location: t.Optional(
            t.Object({
              allowed_values: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                }),
              ),
              value: t.Optional(t.String({ description: 'Abbreviated country code.' })),
            }),
          ),
        },
        { title: 'Profile' },
      ),
    ),
    recording: t.Optional(
      t.Object(
        {
          account_user_access_recording: t.Optional(
            t.Boolean({
              description:
                'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
            }),
          ),
          allow_recovery_deleted_cloud_recordings: t.Optional(
            t.Boolean({
              description:
                'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
            }),
          ),
          archive: t.Optional(
            t.Object(
              {
                enable: t.Optional(t.Boolean({ description: 'Enable the archiving feature.' })),
                settings: t.Optional(
                  t.Object({
                    audio_file: t.Optional(
                      t.Boolean({
                        description: 'Include in-meeting and/or in-webinar audio in the archive.',
                      }),
                    ),
                    cc_transcript_file: t.Optional(
                      t.Boolean({
                        description: 'Include closed caption or transcript in the archive.',
                      }),
                    ),
                    chat_file: t.Optional(
                      t.Boolean({ description: 'Include in-meeting chat in the archive.' }),
                    ),
                    chat_with_sender_email: t.Optional(
                      t.Boolean({ description: 'Include user email in in-meeting chat file.' }),
                    ),
                    video_file: t.Optional(
                      t.Boolean({
                        description: 'Include in-meeting and/or in-webinar video in the archive.',
                      }),
                    ),
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([1, 2, 3], {
                    description:
                      'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
              },
            ),
          ),
          auto_delete_cmr: t.Optional(
            t.Boolean({
              description:
                'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
            }),
          ),
          auto_delete_cmr_days: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
            }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: undefined,
            }),
          ),
          cloud_recording: t.Optional(
            t.Boolean({ description: 'Allow hosts to record and save the meeting in the cloud.' }),
          ),
          cloud_recording_download: t.Optional(
            t.Boolean({ description: 'Cloud recording downloads.' }),
          ),
          cloud_recording_download_host: t.Optional(
            t.Boolean({ description: 'Only the host can download cloud recordings.' }),
          ),
          host_delete_cloud_recording: t.Optional(
            t.Boolean({
              description:
                'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
            }),
          ),
          ip_address_access_control: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  }),
                ),
                ip_addresses_or_ranges: t.Optional(
                  t.String({
                    description:
                      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                  }),
                ),
              },
              {
                description:
                  'Setting to allow cloud recording access only from specific IP address ranges.\n',
              },
            ),
          ),
          local_recording: t.Optional(
            t.Boolean({
              description: 'Allow hosts and participants to record the meeting using a local file.',
            }),
          ),
          prevent_host_access_recording: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
            }),
          ),
          record_audio_file: t.Optional(t.Boolean({ description: 'Record an audio only file.' })),
          record_gallery_view: t.Optional(
            t.Boolean({ description: 'Record the gallery view with a shared screen.' }),
          ),
          record_speaker_view: t.Optional(
            t.Boolean({ description: 'Record the active speaker with a shared screen.' }),
          ),
          recording_audio_transcript: t.Optional(
            t.Boolean({
              description:
                'Automatically transcribe the audio of the meeting or webinar to the cloud.',
            }),
          ),
          recording_disclaimer: t.Optional(
            t.Boolean({
              description: 'Show a disclaimer to participants before a recording starts\n',
            }),
          ),
          recording_password_requirement: t.Optional(
            t.Object(
              {
                have_letter: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                  }),
                ),
                have_number: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one special character(!, @, #..).',
                  }),
                ),
                length: t.Optional(
                  t.Integer({
                    maximum: 10,
                    description: 'Minimum required length for the password.',
                  }),
                ),
                only_allow_numeric: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not password must contain only numeric characters.',
                  }),
                ),
              },
              {
                description:
                  'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
              },
            ),
          ),
          required_password_for_existing_cloud_recordings: t.Optional(
            t.Boolean({ description: 'Require a passcode to access existing cloud recordings.' }),
          ),
          save_chat_text: t.Optional(
            t.Boolean({ description: 'Save the chat text from the meeting.' }),
          ),
          show_timestamp: t.Optional(
            t.Boolean({ description: 'Add a timestamp to the recording.' }),
          ),
        },
        { description: 'Account Settings: Recording.' },
      ),
    ),
    schedule_meeting: t.Optional(
      t.Object(
        {
          audio_type: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip', 'thirdParty'], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
              default: 'both',
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({ description: 'Only Zoom users who are signed in can join meetings.' }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description: 'Only signed in users with a specified domain can join the meeting. ',
            }),
          ),
          enforce_login_with_domains: t.Optional(
            t.Boolean({
              description: 'Only signed in users with a specific domain can join meetings.',
            }),
          ),
          force_pmi_jbh_password: t.Optional(
            t.Boolean({
              description:
                'Require a password for Personal Meetings if attendees can join before host.',
            }),
          ),
          host_video: t.Optional(
            t.Boolean({ description: 'Start meetings with the host video on.' }),
          ),
          join_before_host: t.Optional(
            t.Boolean({
              description: 'Allow participants to join the meeting before the host arrives.',
            }),
          ),
          meeting_password_requirement: t.Optional(
            t.Object(
              {
                consecutive_characters_length: t.Optional(
                  t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
                ),
                have_letter: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                  }),
                ),
                have_number: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                  }),
                ),
                have_upper_and_lower_characters: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must include both uppercase and lowercase characters.',
                  }),
                ),
                length: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The minimum length that the meeting/webinar password needs to have.',
                  }),
                ),
                only_allow_numeric: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must only contain numbers and no other characters.',
                  }),
                ),
                weak_enhance_detection: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, users will be informed if the provided password is weak.',
                  }),
                ),
              },
              {
                description:
                  'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              },
            ),
          ),
          not_store_meeting_topic: t.Optional(
            t.Boolean({ description: 'Always display "Zoom Meeting" as the meeting topic.' }),
          ),
          participant_video: t.Optional(
            t.Boolean({
              description:
                'Start meetings with the participant video on. Participants can change this setting during the meeting.',
            }),
          ),
          personal_meeting: t.Optional(
            t.Boolean({
              description:
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            }),
          ),
          require_password_for_instant_meetings: t.Optional(
            t.Boolean({
              description:
                'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_pmi_meetings: t.Optional(
            t.UnionEnum(['jbh_only', 'all', 'none'], {
              description:
                'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              default: undefined,
            }),
          ),
          require_password_for_scheduled_meetings: t.Optional(
            t.Boolean({
              description: 'Require a password for meetings which have already been scheduled\n',
            }),
          ),
          require_password_for_scheduling_new_meetings: t.Optional(
            t.Boolean({
              description:
                'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
          use_pmi_for_instant_meetings: t.Optional(
            t.Boolean({
              description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
            }),
          ),
          use_pmi_for_scheduled_meetings: t.Optional(
            t.Boolean({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' }),
          ),
        },
        { description: 'Account Settings: Schedule Meeting.' },
      ),
    ),
    security: t.Optional(
      t.Object(
        {
          admin_change_name_pic: t.Optional(
            t.Boolean({
              description: "Only account administrators can change a user's username and picture.",
            }),
          ),
          hide_billing_info: t.Optional(t.Boolean({ description: 'Hide billing information.' })),
          import_photos_from_devices: t.Optional(
            t.Boolean({
              description: 'Allow users to import photos from a photo library on a  device.',
            }),
          ),
          password_requirement: t.Optional(
            t.Object(
              {
                consecutive_characters_length: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                  }),
                ),
                minimum_password_length: t.Optional(
                  t.Integer({
                    minimum: 8,
                    maximum: 14,
                    description:
                      'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                  }),
                ),
                weak_enhance_detection: t.Optional(
                  t.Boolean({
                    description:
                      'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                  }),
                ),
              },
              {
                description:
                  "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
              },
            ),
          ),
          sign_again_period_for_inactivity_on_client: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
            }),
          ),
          sign_again_period_for_inactivity_on_web: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
            }),
          ),
          sign_in_with_two_factor_auth: t.Optional(
            t.UnionEnum(['all', 'group', 'role', 'none'], {
              description:
                'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
              default: undefined,
            }),
          ),
          sign_in_with_two_factor_auth_groups: t.Optional(
            t.Array(t.String(), {
              description:
                'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
            }),
          ),
          sign_in_with_two_factor_auth_roles: t.Optional(
            t.Array(t.String(), {
              description:
                'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
            }),
          ),
        },
        {
          description:
            '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
        },
      ),
    ),
    telephony: t.Optional(
      t.Object(
        {
          audio_conference_info: t.Optional(
            t.String({ description: 'Third party audio conference info.' }),
          ),
          telephony_regions: t.Optional(
            t.Object(
              {
                allowed_values: t.Optional(
                  t.Array(t.String(), {
                    description: 'Telephony region options provided by Zoom to select from.',
                  }),
                ),
                selection_values: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                  }),
                ),
              },
              {
                description:
                  'Indicates where most of the participants call into or call from duriing a meeting.',
              },
            ),
          ),
          third_party_audio: t.Optional(
            t.Boolean({
              description:
                'Users can join the meeting using the existing third party audio configuration.',
            }),
          ),
        },
        { description: 'Account Settings: Telephony.' },
      ),
    ),
    tsp: t.Optional(
      t.Object(
        {
          call_out: t.Optional(t.Boolean({ description: 'Call Out' })),
          call_out_countries: t.Optional(
            t.Array(t.Unknown(), { description: 'Call Out Countries/Regions' }),
          ),
          display_toll_free_numbers: t.Optional(
            t.Boolean({ description: 'Display toll-free numbers' }),
          ),
          show_international_numbers_link: t.Optional(
            t.Boolean({ description: 'Show international numbers link on the invitation email' }),
          ),
        },
        { description: 'Account Settings: TSP.' },
      ),
    ),
    zoom_rooms: t.Optional(
      t.Object(
        {
          auto_start_stop_scheduled_meetings: t.Optional(
            t.Boolean({ description: 'Automatic start and stop for scheduled meetings.' }),
          ),
          cmr_for_instant_meeting: t.Optional(
            t.Boolean({ description: 'Cloud recording for instant meetings.' }),
          ),
          force_private_meeting: t.Optional(
            t.Boolean({ description: 'Shift all meetings to private.' }),
          ),
          hide_host_information: t.Optional(
            t.Boolean({ description: 'Hide host and meeting ID from private meetings.' }),
          ),
          list_meetings_with_calendar: t.Optional(
            t.Boolean({ description: 'Display meeting list with calendar integration.' }),
          ),
          start_airplay_manually: t.Optional(
            t.Boolean({ description: 'Start AirPlay service manually.' }),
          ),
          ultrasonic: t.Optional(
            t.Boolean({
              description: 'Automatic direct sharing using an ultrasonic proximity signal.',
            }),
          ),
          upcoming_meeting_alert: t.Optional(t.Boolean({ description: 'Upcoming meeting alert.' })),
          weekly_system_restart: t.Optional(t.Boolean({ description: 'Weekly system restart.' })),
          zr_post_meeting_feedback: t.Optional(
            t.Boolean({ description: 'Zoom Room post meeting feedback.' }),
          ),
        },
        { description: 'Account Settings: Zoom Rooms.' },
      ),
    ),
  },
  { title: 'Account settings' },
)

export const AccountSettingsAuthenticationSchema = t.Union(
  [
    t.Object({
      authentication_options: t.Optional(
        t.Array(
          t.Object({
            default_option: t.Optional(t.Boolean({ description: 'Authentication default option' })),
            domains: t.Optional(t.String({ description: 'Authentication domians' })),
            id: t.Optional(t.String({ description: 'Authentication id' })),
            name: t.Optional(t.String({ description: 'Authentication name' })),
            type: t.Optional(
              t.UnionEnum(
                ['enforce_login', 'enforce_login_with_same_account', 'enforce_login_with_domains'],
                {
                  description:
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  default: undefined,
                },
              ),
            ),
            visible: t.Optional(t.Boolean({ description: 'Authentication visible' })),
          }),
          { description: 'Meeting Authentication Options' },
        ),
      ),
      meeting_authentication: t.Optional(
        t.Boolean({ description: 'Only authenticated users can join meetings' }),
      ),
    }),
    t.Object({
      authentication_options: t.Optional(
        t.Array(
          t.Object({
            default_option: t.Optional(t.Boolean({ description: 'Authentication default option' })),
            domains: t.Optional(t.String({ description: 'Authentication domians' })),
            id: t.Optional(t.String({ description: 'Authentication id' })),
            name: t.Optional(t.String({ description: 'Authentication name' })),
            type: t.Optional(
              t.UnionEnum(['internally', 'enforce_login', 'enforce_login_with_domains'], {
                description: 'Authentication type',
                default: undefined,
              }),
            ),
            visible: t.Optional(t.Boolean({ description: 'Authentication visible' })),
          }),
        ),
      ),
      recording_authentication: t.Optional(
        t.Boolean({ description: 'Only authenticated users can view cloud recordings' }),
      ),
    }),
  ],
  { title: 'AccountSettingsAuthentication' },
)

export const AccountSettingsAuthenticationUpdateSchema = t.Union(
  [
    t.Object(
      {
        authentication_option: t.Optional(
          t.Object(
            {
              action: t.Optional(
                t.UnionEnum(['update', 'delete', 'add'], {
                  description:
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                  default: undefined,
                }),
              ),
              default_option: t.Optional(
                t.Boolean({
                  description:
                    'Specify whether you would like to set this authentication option as the default option or not.',
                }),
              ),
              domains: t.Optional(
                t.String({
                  description:
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                }),
              ),
              id: t.Optional(
                t.String({
                  description:
                    ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                }),
              ),
              name: t.Optional(
                t.String({ description: 'Unique name for the authentication option.' }),
              ),
              type: t.Optional(
                t.UnionEnum(
                  [
                    'enforce_login',
                    'enforce_login_with_same_account',
                    'enforce_login_with_domains',
                  ],
                  {
                    description:
                      ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                    default: undefined,
                  },
                ),
              ),
            },
            { description: 'Meeting Authentication Options' },
          ),
        ),
        meeting_authentication: t.Optional(
          t.Boolean({
            description:
              'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
          }),
        ),
      },
      {
        description:
          'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      },
    ),
    t.Object(
      {
        authentication_option: t.Optional(
          t.Object(
            {
              action: t.Optional(
                t.UnionEnum(['update', 'delete', 'add'], {
                  description:
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                  default: undefined,
                }),
              ),
              default_option: t.Optional(
                t.Boolean({
                  description:
                    'Specify whether you would like to set this authentication option as the default option or not.',
                }),
              ),
              domains: t.Optional(
                t.String({
                  description:
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                }),
              ),
              id: t.Optional(
                t.String({
                  description:
                    ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                }),
              ),
              name: t.Optional(
                t.String({ description: 'Unique name for the authentication option.' }),
              ),
              type: t.Optional(
                t.UnionEnum(['internally', 'enforce_login', 'enforce_login_with_domains'], {
                  description:
                    'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                  default: undefined,
                }),
              ),
            },
            { description: 'Specify the authentication options for this account.' },
          ),
        ),
        recording_authentication: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
          }),
        ),
      },
      {
        description:
          'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
      },
    ),
  ],
  { title: 'AccountSettingsAuthenticationUpdate' },
)

export const AccountSettingsEmailNotificationSchema = t.Object(
  {
    alternative_host_reminder: t.Optional(
      t.Boolean({
        description: 'Notify when an alternative host is set or removed from a meeting.',
      }),
    ),
    cancel_meeting_reminder: t.Optional(
      t.Boolean({ description: 'Notify the host and participants when a meeting is cancelled.' }),
    ),
    cloud_recording_avaliable_reminder: t.Optional(
      t.Boolean({ description: 'Notify host when cloud recording is available.' }),
    ),
    jbh_reminder: t.Optional(
      t.Boolean({ description: 'Notify the host when participants join the meeting before them.' }),
    ),
    low_host_count_reminder: t.Optional(
      t.Boolean({ description: 'Notify user when host licenses are running low.' }),
    ),
    schedule_for_reminder: t.Optional(
      t.Boolean({
        description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
      }),
    ),
  },
  { description: 'Account Settings: Notification.' },
)

export const AccountSettingsFeatureSchema = t.Object(
  {
    meeting_capacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Set the maximum number of participants a host can have in a single meeting.',
      }),
    ),
  },
  { description: 'Account Settings: Feature.' },
)

export const AccountSettingsInMeetingSchema = t.Object(
  {
    alert_guest_join: t.Optional(
      t.Boolean({ description: 'Identify guest participants in a meeting or webinar.' }),
    ),
    allow_live_streaming: t.Optional(t.Boolean({ description: 'Allow live streaming.' })),
    allow_participants_to_rename: t.Optional(
      t.Boolean({
        description:
          'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
      }),
    ),
    allow_show_zoom_windows: t.Optional(
      t.Boolean({ description: 'Show the Zoom desktop application when sharing screens. ' }),
    ),
    annotation: t.Optional(
      t.Boolean({
        description:
          'Allow participants to use annotation tools to add information to shared screens.',
      }),
    ),
    anonymous_question_answer: t.Optional(
      t.Boolean({ description: 'Allow an anonymous Q&A in a webinar.' }),
    ),
    attendee_on_hold: t.Optional(
      t.Boolean({
        description:
          'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
        default: false,
      }),
    ),
    auto_answer: t.Optional(
      t.Boolean({
        description:
          'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
      }),
    ),
    auto_saving_chat: t.Optional(
      t.Boolean({
        description:
          'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
      }),
    ),
    breakout_room: t.Optional(
      t.Boolean({
        description: 'Allow host to split meeting participants into separate, smaller rooms.',
      }),
    ),
    chat: t.Optional(
      t.Boolean({
        description:
          'Allow meeting participants to send a message that is visible to all participants.',
      }),
    ),
    closed_caption: t.Optional(
      t.Boolean({
        description:
          'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
      }),
    ),
    co_host: t.Optional(t.Boolean({ description: 'Allow the host to add co-hosts.' })),
    custom_data_center_regions: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      }),
    ),
    custom_live_streaming_service: t.Optional(t.Boolean({ description: 'Custom live streaming.' })),
    custom_service_instructions: t.Optional(
      t.String({ description: 'Custom service instructions.' }),
    ),
    data_center_regions: t.Optional(
      t.UnionEnum(['EU', 'HK', 'AU', 'IN', 'TY', 'CN', 'US', 'CA'], {
        description:
          'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
        default: undefined,
      }),
    ),
    dscp_audio: t.Optional(t.Integer({ minimum: 1, maximum: 63, description: 'DSCP audio.' })),
    dscp_marking: t.Optional(t.Boolean({ description: 'DSCP marking.' })),
    dscp_video: t.Optional(t.Integer({ minimum: 1, maximum: 63, description: 'DSCP video.' })),
    e2e_encryption: t.Optional(
      t.Boolean({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      }),
    ),
    entry_exit_chime: t.Optional(
      t.UnionEnum(['host', 'all', 'none'], {
        description:
          'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
        default: undefined,
      }),
    ),
    far_end_camera_control: t.Optional(
      t.Boolean({
        description: 'Allow another user to take control of your camera during a meeting.',
      }),
    ),
    feedback: t.Optional(
      t.Boolean({
        description:
          'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
      }),
    ),
    file_transfer: t.Optional(
      t.Boolean({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
      }),
    ),
    group_hd: t.Optional(
      t.Boolean({
        description:
          'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
      }),
    ),
    meeting_reactions: t.Optional(
      t.Boolean({
        description:
          'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
      }),
    ),
    original_audio: t.Optional(
      t.Boolean({ description: 'Allow users to select original sound in their client settings.' }),
    ),
    p2p_connetion: t.Optional(
      t.Boolean({ description: 'Peer to peer connection while only two people are in a meeting.' }),
    ),
    p2p_ports: t.Optional(t.Boolean({ description: 'Peer to peer listening ports range.' })),
    polling: t.Optional(t.Boolean({ description: 'Add "Polls" to the meeting controls.' })),
    ports_range: t.Optional(
      t.String({
        description:
          'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
        default: '',
      }),
    ),
    post_meeting_feedback: t.Optional(
      t.Boolean({ description: 'Display a thumbs up or down survey at the end of each meeting.' }),
    ),
    private_chat: t.Optional(
      t.Boolean({
        description:
          'Allow a meeting participant to send a private message to another participant.',
      }),
    ),
    record_play_own_voice: t.Optional(
      t.Boolean({ description: 'Record and play their own voice.' }),
    ),
    remote_control: t.Optional(
      t.Boolean({ description: 'Allow users to request remote control.' }),
    ),
    request_permission_to_unmute: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
      }),
    ),
    screen_sharing: t.Optional(t.Boolean({ description: 'Allow screen sharing.' })),
    sending_default_email_invites: t.Optional(
      t.Boolean({ description: 'Only show the default email when sending email invites.' }),
    ),
    show_a_join_from_your_browser_link: t.Optional(
      t.Boolean({
        description:
          'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
      }),
    ),
    show_meeting_control_toolbar: t.Optional(
      t.Boolean({ description: 'Always show the meeting control toolbar.' }),
    ),
    stereo_audio: t.Optional(
      t.Boolean({ description: 'Allow users to select stereo audio in their client settings.' }),
    ),
    use_html_format_email: t.Optional(
      t.Boolean({ description: 'Use HTML formatted email for the Outlook plugin.' }),
    ),
    virtual_background: t.Optional(
      t.Boolean({
        description:
          'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
      }),
    ),
    virtual_background_settings: t.Optional(
      t.Object(
        {
          allow_upload_custom: t.Optional(
            t.Boolean({ description: 'Allow users to upload custom backgrounds.' }),
          ),
          allow_videos: t.Optional(
            t.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
          ),
          enable: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
          files: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ description: 'Unique identifier of the file.' })),
                is_default: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not this file is the default virtual background file.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'File name.' })),
                size: t.Optional(t.String({ description: 'File size.' })),
                type: t.Optional(t.String({ description: 'File type.' })),
              }),
            ),
          ),
        },
        { description: 'Settings to manage virtual background.' },
      ),
    ),
    watermark: t.Optional(
      t.Boolean({ description: 'Add a watermark when viewing a shared screen.' }),
    ),
    webinar_question_answer: t.Optional(t.Boolean({ description: 'Allow a Q&A in a webinar.' })),
    whiteboard: t.Optional(
      t.Boolean({
        description: 'Allow participants to share a whiteboard that includes annotation tools.',
      }),
    ),
    who_can_share_screen: t.Optional(
      t.UnionEnum(['host', 'all'], {
        description:
          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
        default: undefined,
      }),
    ),
    who_can_share_screen_when_someone_is_sharing: t.Optional(
      t.UnionEnum(['host', 'all'], {
        description:
          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
        default: undefined,
      }),
    ),
    workplace_by_facebook: t.Optional(t.Boolean({ description: 'Workplace by facebook.' })),
  },
  { description: 'Account Settings: In Meeting.' },
)

export const AccountSettingsIntegrationSchema = t.Object(
  {
    box: t.Optional(
      t.Boolean({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Box account.',
      }),
    ),
    dropbox: t.Optional(
      t.Boolean({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
      }),
    ),
    google_calendar: t.Optional(
      t.Boolean({ description: 'Enable meetings to be scheduled using Google Calendar.' }),
    ),
    google_drive: t.Optional(
      t.Boolean({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
      }),
    ),
    kubi: t.Optional(
      t.Boolean({
        description: 'Enable users to control a connected Kubi device from within a Zoom meeting.',
      }),
    ),
    microsoft_one_drive: t.Optional(
      t.Boolean({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
      }),
    ),
  },
  { description: 'Account Settings: Integration.' },
)

export const AccountSettingsRecordingSchema = t.Object(
  {
    account_user_access_recording: t.Optional(
      t.Boolean({
        description:
          'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
      }),
    ),
    allow_recovery_deleted_cloud_recordings: t.Optional(
      t.Boolean({
        description:
          'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
      }),
    ),
    archive: t.Optional(
      t.Object(
        {
          enable: t.Optional(t.Boolean({ description: 'Enable the archiving feature.' })),
          settings: t.Optional(
            t.Object({
              audio_file: t.Optional(
                t.Boolean({
                  description: 'Include in-meeting and/or in-webinar audio in the archive.',
                }),
              ),
              cc_transcript_file: t.Optional(
                t.Boolean({ description: 'Include closed caption or transcript in the archive.' }),
              ),
              chat_file: t.Optional(
                t.Boolean({ description: 'Include in-meeting chat in the archive.' }),
              ),
              chat_with_sender_email: t.Optional(
                t.Boolean({ description: 'Include user email in in-meeting chat file.' }),
              ),
              video_file: t.Optional(
                t.Boolean({
                  description: 'Include in-meeting and/or in-webinar video in the archive.',
                }),
              ),
            }),
          ),
          type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
              default: undefined,
            }),
          ),
        },
        {
          description:
            '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
        },
      ),
    ),
    auto_delete_cmr: t.Optional(
      t.Boolean({
        description:
          'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
      }),
    ),
    auto_delete_cmr_days: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
      }),
    ),
    auto_recording: t.Optional(
      t.UnionEnum(['local', 'cloud', 'none'], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        default: undefined,
      }),
    ),
    cloud_recording: t.Optional(
      t.Boolean({ description: 'Allow hosts to record and save the meeting in the cloud.' }),
    ),
    cloud_recording_download: t.Optional(t.Boolean({ description: 'Cloud recording downloads.' })),
    cloud_recording_download_host: t.Optional(
      t.Boolean({ description: 'Only the host can download cloud recordings.' }),
    ),
    host_delete_cloud_recording: t.Optional(
      t.Boolean({
        description:
          'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
      }),
    ),
    ip_address_access_control: t.Optional(
      t.Object(
        {
          enable: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
            }),
          ),
          ip_addresses_or_ranges: t.Optional(
            t.String({
              description:
                'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
            }),
          ),
        },
        {
          description:
            'Setting to allow cloud recording access only from specific IP address ranges.\n',
        },
      ),
    ),
    local_recording: t.Optional(
      t.Boolean({
        description: 'Allow hosts and participants to record the meeting using a local file.',
      }),
    ),
    prevent_host_access_recording: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
      }),
    ),
    record_audio_file: t.Optional(t.Boolean({ description: 'Record an audio only file.' })),
    record_gallery_view: t.Optional(
      t.Boolean({ description: 'Record the gallery view with a shared screen.' }),
    ),
    record_speaker_view: t.Optional(
      t.Boolean({ description: 'Record the active speaker with a shared screen.' }),
    ),
    recording_audio_transcript: t.Optional(
      t.Boolean({
        description: 'Automatically transcribe the audio of the meeting or webinar to the cloud.',
      }),
    ),
    recording_disclaimer: t.Optional(
      t.Boolean({ description: 'Show a disclaimer to participants before a recording starts\n' }),
    ),
    recording_password_requirement: t.Optional(
      t.Object(
        {
          have_letter: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
            }),
          ),
          have_number: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not password must contain at least one number(1, 2, 3..).',
            }),
          ),
          have_special_character: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not password must contain at least one special character(!, @, #..).',
            }),
          ),
          length: t.Optional(
            t.Integer({ maximum: 10, description: 'Minimum required length for the password.' }),
          ),
          only_allow_numeric: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not password must contain only numeric characters.',
            }),
          ),
        },
        {
          description:
            'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
        },
      ),
    ),
    required_password_for_existing_cloud_recordings: t.Optional(
      t.Boolean({ description: 'Require a passcode to access existing cloud recordings.' }),
    ),
    save_chat_text: t.Optional(t.Boolean({ description: 'Save the chat text from the meeting.' })),
    show_timestamp: t.Optional(t.Boolean({ description: 'Add a timestamp to the recording.' })),
  },
  { description: 'Account Settings: Recording.' },
)

export const AccountSettingsRecordingAuthenticationUpdateSchema = t.Object(
  {
    authentication_option: t.Optional(
      t.Object({
        action: t.Optional(t.UnionEnum(['update', 'add', 'delete'], { default: undefined })),
        default_option: t.Optional(t.Boolean()),
        domains: t.Optional(t.String()),
        id: t.Optional(t.String()),
        name: t.Optional(t.String()),
        type: t.Optional(
          t.UnionEnum(['internally', 'enforce_login', 'enforce_login_with_domains'], {
            default: undefined,
          }),
        ),
      }),
    ),
    recording_authentication: t.Optional(t.Boolean()),
  },
  {
    title: 'AccountSettingsRecordingAuthenticationUpdate',
    description:
      'Only authenticated users can view cloud recordings\nThe viewers need to authenticate prior to viewing the cloud recordings, hosts can choose one of the authentication methods when sharing a cloud recording.',
  },
)

export const AccountSettingsScheduleMeetingSchema = t.Object(
  {
    audio_type: t.Optional(
      t.UnionEnum(['both', 'telephony', 'voip', 'thirdParty'], {
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
        default: 'both',
      }),
    ),
    enforce_login: t.Optional(
      t.Boolean({ description: 'Only Zoom users who are signed in can join meetings.' }),
    ),
    enforce_login_domains: t.Optional(
      t.String({
        description: 'Only signed in users with a specified domain can join the meeting. ',
      }),
    ),
    enforce_login_with_domains: t.Optional(
      t.Boolean({ description: 'Only signed in users with a specific domain can join meetings.' }),
    ),
    force_pmi_jbh_password: t.Optional(
      t.Boolean({
        description: 'Require a password for Personal Meetings if attendees can join before host.',
      }),
    ),
    host_video: t.Optional(t.Boolean({ description: 'Start meetings with the host video on.' })),
    join_before_host: t.Optional(
      t.Boolean({ description: 'Allow participants to join the meeting before the host arrives.' }),
    ),
    meeting_password_requirement: t.Optional(
      t.Object(
        {
          consecutive_characters_length: t.Optional(
            t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
          ),
          have_letter: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
            }),
          ),
          have_number: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
            }),
          ),
          have_special_character: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the password must have at least 1 special character (!,@,#...).',
            }),
          ),
          have_upper_and_lower_characters: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the password must include both uppercase and lowercase characters.',
            }),
          ),
          length: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The minimum length that the meeting/webinar password needs to have.',
            }),
          ),
          only_allow_numeric: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the password must only contain numbers and no other characters.',
            }),
          ),
          weak_enhance_detection: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, users will be informed if the provided password is weak.',
            }),
          ),
        },
        {
          description:
            'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
        },
      ),
    ),
    not_store_meeting_topic: t.Optional(
      t.Boolean({ description: 'Always display "Zoom Meeting" as the meeting topic.' }),
    ),
    participant_video: t.Optional(
      t.Boolean({
        description:
          'Start meetings with the participant video on. Participants can change this setting during the meeting.',
      }),
    ),
    personal_meeting: t.Optional(
      t.Boolean({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      }),
    ),
    require_password_for_instant_meetings: t.Optional(
      t.Boolean({
        description:
          'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_pmi_meetings: t.Optional(
      t.UnionEnum(['jbh_only', 'all', 'none'], {
        description:
          'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
        default: undefined,
      }),
    ),
    require_password_for_scheduled_meetings: t.Optional(
      t.Boolean({
        description: 'Require a password for meetings which have already been scheduled\n',
      }),
    ),
    require_password_for_scheduling_new_meetings: t.Optional(
      t.Boolean({
        description:
          'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
      }),
    ),
    use_pmi_for_instant_meetings: t.Optional(
      t.Boolean({
        description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
      }),
    ),
    use_pmi_for_scheduled_meetings: t.Optional(
      t.Boolean({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' }),
    ),
  },
  { description: 'Account Settings: Schedule Meeting.' },
)

export const AccountSettingsSecuritySchema = t.Object(
  {
    admin_change_name_pic: t.Optional(
      t.Boolean({
        description: "Only account administrators can change a user's username and picture.",
      }),
    ),
    hide_billing_info: t.Optional(t.Boolean({ description: 'Hide billing information.' })),
    import_photos_from_devices: t.Optional(
      t.Boolean({ description: 'Allow users to import photos from a photo library on a  device.' }),
    ),
    password_requirement: t.Optional(
      t.Object(
        {
          consecutive_characters_length: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
            }),
          ),
          have_special_character: t.Optional(
            t.Boolean({
              description:
                'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
            }),
          ),
          minimum_password_length: t.Optional(
            t.Integer({
              minimum: 8,
              maximum: 14,
              description:
                'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
            }),
          ),
          weak_enhance_detection: t.Optional(
            t.Boolean({
              description:
                'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
            }),
          ),
        },
        {
          description:
            "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
        },
      ),
    ),
    sign_again_period_for_inactivity_on_client: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
      }),
    ),
    sign_again_period_for_inactivity_on_web: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
      }),
    ),
    sign_in_with_two_factor_auth: t.Optional(
      t.UnionEnum(['all', 'group', 'role', 'none'], {
        description:
          'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
        default: undefined,
      }),
    ),
    sign_in_with_two_factor_auth_groups: t.Optional(
      t.Array(t.String(), {
        description:
          'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
      }),
    ),
    sign_in_with_two_factor_auth_roles: t.Optional(
      t.Array(t.String(), {
        description:
          'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
      }),
    ),
  },
  {
    description:
      '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
  },
)

export const AccountSettingsTSPSchema = t.Object(
  {
    call_out: t.Optional(t.Boolean({ description: 'Call Out' })),
    call_out_countries: t.Optional(
      t.Array(t.Unknown(), { description: 'Call Out Countries/Regions' }),
    ),
    display_toll_free_numbers: t.Optional(t.Boolean({ description: 'Display toll-free numbers' })),
    show_international_numbers_link: t.Optional(
      t.Boolean({ description: 'Show international numbers link on the invitation email' }),
    ),
  },
  { description: 'Account Settings: TSP.' },
)

export const AccountSettingsTelephonySchema = t.Object(
  {
    audio_conference_info: t.Optional(
      t.String({ description: 'Third party audio conference info.' }),
    ),
    telephony_regions: t.Optional(
      t.Object(
        {
          allowed_values: t.Optional(
            t.Array(t.String(), {
              description: 'Telephony region options provided by Zoom to select from.',
            }),
          ),
          selection_values: t.Optional(
            t.Array(t.String(), {
              description:
                'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
            }),
          ),
        },
        {
          description:
            'Indicates where most of the participants call into or call from duriing a meeting.',
        },
      ),
    ),
    third_party_audio: t.Optional(
      t.Boolean({
        description:
          'Users can join the meeting using the existing third party audio configuration.',
      }),
    ),
  },
  { description: 'Account Settings: Telephony.' },
)

export const AccountSettingsUpdateTelephonySchema = t.Object(
  {
    audio_conference_info: t.Optional(
      t.String({ description: 'Third party audio conference info.' }),
    ),
    telephony_regions: t.Optional(
      t.Object(
        {
          selection_values: t.Optional(
            t.Array(t.String(), {
              description:
                'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
            }),
          ),
        },
        {
          description:
            'Indicates where most of the participants call into or call from duriing a meeting.',
        },
      ),
    ),
    third_party_audio: t.Optional(
      t.Boolean({
        description:
          'Users can join the meeting using the existing third party audio configuration.',
      }),
    ),
  },
  { description: 'Account Settings Update: Telephony.' },
)

export const AccountSettingsZoomRoomsSchema = t.Object(
  {
    auto_start_stop_scheduled_meetings: t.Optional(
      t.Boolean({ description: 'Automatic start and stop for scheduled meetings.' }),
    ),
    cmr_for_instant_meeting: t.Optional(
      t.Boolean({ description: 'Cloud recording for instant meetings.' }),
    ),
    force_private_meeting: t.Optional(t.Boolean({ description: 'Shift all meetings to private.' })),
    hide_host_information: t.Optional(
      t.Boolean({ description: 'Hide host and meeting ID from private meetings.' }),
    ),
    list_meetings_with_calendar: t.Optional(
      t.Boolean({ description: 'Display meeting list with calendar integration.' }),
    ),
    start_airplay_manually: t.Optional(
      t.Boolean({ description: 'Start AirPlay service manually.' }),
    ),
    ultrasonic: t.Optional(
      t.Boolean({ description: 'Automatic direct sharing using an ultrasonic proximity signal.' }),
    ),
    upcoming_meeting_alert: t.Optional(t.Boolean({ description: 'Upcoming meeting alert.' })),
    weekly_system_restart: t.Optional(t.Boolean({ description: 'Weekly system restart.' })),
    zr_post_meeting_feedback: t.Optional(
      t.Boolean({ description: 'Zoom Room post meeting feedback.' }),
    ),
  },
  { description: 'Account Settings: Zoom Rooms.' },
)

export const AccountUpdateSettingsSchema = t.Object(
  {
    email_notification: t.Optional(
      t.Object(
        {
          alternative_host_reminder: t.Optional(
            t.Boolean({
              description: 'Notify when an alternative host is set or removed from a meeting.',
            }),
          ),
          cancel_meeting_reminder: t.Optional(
            t.Boolean({
              description: 'Notify the host and participants when a meeting is cancelled.',
            }),
          ),
          cloud_recording_avaliable_reminder: t.Optional(
            t.Boolean({ description: 'Notify host when cloud recording is available.' }),
          ),
          jbh_reminder: t.Optional(
            t.Boolean({
              description: 'Notify the host when participants join the meeting before them.',
            }),
          ),
          low_host_count_reminder: t.Optional(
            t.Boolean({ description: 'Notify user when host licenses are running low.' }),
          ),
          schedule_for_reminder: t.Optional(
            t.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            }),
          ),
        },
        { description: 'Account Settings: Notification.' },
      ),
    ),
    feature: t.Optional(
      t.Object(
        {
          meeting_capacity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Set the maximum number of participants a host can have in a single meeting.',
            }),
          ),
        },
        { description: 'Account Settings: Feature.' },
      ),
    ),
    in_meeting: t.Optional(
      t.Object(
        {
          alert_guest_join: t.Optional(
            t.Boolean({ description: 'Identify guest participants in a meeting or webinar.' }),
          ),
          allow_live_streaming: t.Optional(t.Boolean({ description: 'Allow live streaming.' })),
          allow_participants_to_rename: t.Optional(
            t.Boolean({
              description:
                'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
            }),
          ),
          allow_show_zoom_windows: t.Optional(
            t.Boolean({ description: 'Show the Zoom desktop application when sharing screens. ' }),
          ),
          annotation: t.Optional(
            t.Boolean({
              description:
                'Allow participants to use annotation tools to add information to shared screens.',
            }),
          ),
          anonymous_question_answer: t.Optional(
            t.Boolean({ description: 'Allow an anonymous Q&A in a webinar.' }),
          ),
          attendee_on_hold: t.Optional(
            t.Boolean({
              description:
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              default: false,
            }),
          ),
          auto_answer: t.Optional(
            t.Boolean({
              description:
                'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
            }),
          ),
          auto_saving_chat: t.Optional(
            t.Boolean({
              description:
                'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
            }),
          ),
          breakout_room: t.Optional(
            t.Boolean({
              description: 'Allow host to split meeting participants into separate, smaller rooms.',
            }),
          ),
          chat: t.Optional(
            t.Boolean({
              description:
                'Allow meeting participants to send a message that is visible to all participants.',
            }),
          ),
          closed_caption: t.Optional(
            t.Boolean({
              description:
                'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
            }),
          ),
          co_host: t.Optional(t.Boolean({ description: 'Allow the host to add co-hosts.' })),
          custom_data_center_regions: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
            }),
          ),
          custom_live_streaming_service: t.Optional(
            t.Boolean({ description: 'Custom live streaming.' }),
          ),
          custom_service_instructions: t.Optional(
            t.String({ description: 'Custom service instructions.' }),
          ),
          data_center_regions: t.Optional(
            t.UnionEnum(['EU', 'HK', 'AU', 'IN', 'TY', 'CN', 'US', 'CA'], {
              description:
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              default: undefined,
            }),
          ),
          dscp_audio: t.Optional(
            t.Integer({ minimum: 1, maximum: 63, description: 'DSCP audio.' }),
          ),
          dscp_marking: t.Optional(t.Boolean({ description: 'DSCP marking.' })),
          dscp_video: t.Optional(
            t.Integer({ minimum: 1, maximum: 63, description: 'DSCP video.' }),
          ),
          e2e_encryption: t.Optional(
            t.Boolean({
              description:
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
            }),
          ),
          entry_exit_chime: t.Optional(
            t.UnionEnum(['host', 'all', 'none'], {
              description:
                'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
              default: undefined,
            }),
          ),
          far_end_camera_control: t.Optional(
            t.Boolean({
              description: 'Allow another user to take control of your camera during a meeting.',
            }),
          ),
          feedback: t.Optional(
            t.Boolean({
              description:
                'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
            }),
          ),
          file_transfer: t.Optional(
            t.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
            }),
          ),
          group_hd: t.Optional(
            t.Boolean({
              description:
                'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
            }),
          ),
          meeting_reactions: t.Optional(
            t.Boolean({
              description:
                'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
            }),
          ),
          original_audio: t.Optional(
            t.Boolean({
              description: 'Allow users to select original sound in their client settings.',
            }),
          ),
          p2p_connetion: t.Optional(
            t.Boolean({
              description: 'Peer to peer connection while only two people are in a meeting.',
            }),
          ),
          p2p_ports: t.Optional(t.Boolean({ description: 'Peer to peer listening ports range.' })),
          polling: t.Optional(t.Boolean({ description: 'Add "Polls" to the meeting controls.' })),
          ports_range: t.Optional(
            t.String({
              description:
                'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
              default: '',
            }),
          ),
          post_meeting_feedback: t.Optional(
            t.Boolean({
              description: 'Display a thumbs up or down survey at the end of each meeting.',
            }),
          ),
          private_chat: t.Optional(
            t.Boolean({
              description:
                'Allow a meeting participant to send a private message to another participant.',
            }),
          ),
          record_play_own_voice: t.Optional(
            t.Boolean({ description: 'Record and play their own voice.' }),
          ),
          remote_control: t.Optional(
            t.Boolean({ description: 'Allow users to request remote control.' }),
          ),
          request_permission_to_unmute: t.Optional(
            t.Boolean({
              description:
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
            }),
          ),
          screen_sharing: t.Optional(t.Boolean({ description: 'Allow screen sharing.' })),
          sending_default_email_invites: t.Optional(
            t.Boolean({ description: 'Only show the default email when sending email invites.' }),
          ),
          show_a_join_from_your_browser_link: t.Optional(
            t.Boolean({
              description:
                'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
            }),
          ),
          show_meeting_control_toolbar: t.Optional(
            t.Boolean({ description: 'Always show the meeting control toolbar.' }),
          ),
          stereo_audio: t.Optional(
            t.Boolean({
              description: 'Allow users to select stereo audio in their client settings.',
            }),
          ),
          use_html_format_email: t.Optional(
            t.Boolean({ description: 'Use HTML formatted email for the Outlook plugin.' }),
          ),
          virtual_background: t.Optional(
            t.Boolean({
              description:
                'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
            }),
          ),
          virtual_background_settings: t.Optional(
            t.Object(
              {
                allow_upload_custom: t.Optional(
                  t.Boolean({ description: 'Allow users to upload custom backgrounds.' }),
                ),
                allow_videos: t.Optional(
                  t.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                ),
                enable: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
                files: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.Optional(t.String({ description: 'Unique identifier of the file.' })),
                      is_default: t.Optional(
                        t.Boolean({
                          description:
                            'Indicates whether or not this file is the default virtual background file.',
                        }),
                      ),
                      name: t.Optional(t.String({ description: 'File name.' })),
                      size: t.Optional(t.String({ description: 'File size.' })),
                      type: t.Optional(t.String({ description: 'File type.' })),
                    }),
                  ),
                ),
              },
              { description: 'Settings to manage virtual background.' },
            ),
          ),
          watermark: t.Optional(
            t.Boolean({ description: 'Add a watermark when viewing a shared screen.' }),
          ),
          webinar_question_answer: t.Optional(
            t.Boolean({ description: 'Allow a Q&A in a webinar.' }),
          ),
          whiteboard: t.Optional(
            t.Boolean({
              description:
                'Allow participants to share a whiteboard that includes annotation tools.',
            }),
          ),
          who_can_share_screen: t.Optional(
            t.UnionEnum(['host', 'all'], {
              description:
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              default: undefined,
            }),
          ),
          who_can_share_screen_when_someone_is_sharing: t.Optional(
            t.UnionEnum(['host', 'all'], {
              description:
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              default: undefined,
            }),
          ),
          workplace_by_facebook: t.Optional(t.Boolean({ description: 'Workplace by facebook.' })),
        },
        { description: 'Account Settings: In Meeting.' },
      ),
    ),
    integration: t.Optional(
      t.Object(
        {
          box: t.Optional(
            t.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Box account.',
            }),
          ),
          dropbox: t.Optional(
            t.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
            }),
          ),
          google_calendar: t.Optional(
            t.Boolean({ description: 'Enable meetings to be scheduled using Google Calendar.' }),
          ),
          google_drive: t.Optional(
            t.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
            }),
          ),
          kubi: t.Optional(
            t.Boolean({
              description:
                'Enable users to control a connected Kubi device from within a Zoom meeting.',
            }),
          ),
          microsoft_one_drive: t.Optional(
            t.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
            }),
          ),
        },
        { description: 'Account Settings: Integration.' },
      ),
    ),
    profile: t.Optional(
      t.Object(
        {
          recording_storage_location: t.Optional(
            t.Object({
              allowed_values: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                }),
              ),
              value: t.Optional(t.String({ description: 'Abbreviated country code.' })),
            }),
          ),
        },
        { title: 'Profile' },
      ),
    ),
    recording: t.Optional(
      t.Object(
        {
          account_user_access_recording: t.Optional(
            t.Boolean({
              description:
                'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
            }),
          ),
          allow_recovery_deleted_cloud_recordings: t.Optional(
            t.Boolean({
              description:
                'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
            }),
          ),
          archive: t.Optional(
            t.Object(
              {
                enable: t.Optional(t.Boolean({ description: 'Enable the archiving feature.' })),
                settings: t.Optional(
                  t.Object({
                    audio_file: t.Optional(
                      t.Boolean({
                        description: 'Include in-meeting and/or in-webinar audio in the archive.',
                      }),
                    ),
                    cc_transcript_file: t.Optional(
                      t.Boolean({
                        description: 'Include closed caption or transcript in the archive.',
                      }),
                    ),
                    chat_file: t.Optional(
                      t.Boolean({ description: 'Include in-meeting chat in the archive.' }),
                    ),
                    chat_with_sender_email: t.Optional(
                      t.Boolean({ description: 'Include user email in in-meeting chat file.' }),
                    ),
                    video_file: t.Optional(
                      t.Boolean({
                        description: 'Include in-meeting and/or in-webinar video in the archive.',
                      }),
                    ),
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([1, 2, 3], {
                    description:
                      'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
              },
            ),
          ),
          auto_delete_cmr: t.Optional(
            t.Boolean({
              description:
                'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
            }),
          ),
          auto_delete_cmr_days: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
            }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: undefined,
            }),
          ),
          cloud_recording: t.Optional(
            t.Boolean({ description: 'Allow hosts to record and save the meeting in the cloud.' }),
          ),
          cloud_recording_download: t.Optional(
            t.Boolean({ description: 'Cloud recording downloads.' }),
          ),
          cloud_recording_download_host: t.Optional(
            t.Boolean({ description: 'Only the host can download cloud recordings.' }),
          ),
          host_delete_cloud_recording: t.Optional(
            t.Boolean({
              description:
                'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
            }),
          ),
          ip_address_access_control: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  }),
                ),
                ip_addresses_or_ranges: t.Optional(
                  t.String({
                    description:
                      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                  }),
                ),
              },
              {
                description:
                  'Setting to allow cloud recording access only from specific IP address ranges.\n',
              },
            ),
          ),
          local_recording: t.Optional(
            t.Boolean({
              description: 'Allow hosts and participants to record the meeting using a local file.',
            }),
          ),
          prevent_host_access_recording: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
            }),
          ),
          record_audio_file: t.Optional(t.Boolean({ description: 'Record an audio only file.' })),
          record_gallery_view: t.Optional(
            t.Boolean({ description: 'Record the gallery view with a shared screen.' }),
          ),
          record_speaker_view: t.Optional(
            t.Boolean({ description: 'Record the active speaker with a shared screen.' }),
          ),
          recording_audio_transcript: t.Optional(
            t.Boolean({
              description:
                'Automatically transcribe the audio of the meeting or webinar to the cloud.',
            }),
          ),
          recording_disclaimer: t.Optional(
            t.Boolean({
              description: 'Show a disclaimer to participants before a recording starts\n',
            }),
          ),
          recording_password_requirement: t.Optional(
            t.Object(
              {
                have_letter: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                  }),
                ),
                have_number: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one special character(!, @, #..).',
                  }),
                ),
                length: t.Optional(
                  t.Integer({
                    maximum: 10,
                    description: 'Minimum required length for the password.',
                  }),
                ),
                only_allow_numeric: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not password must contain only numeric characters.',
                  }),
                ),
              },
              {
                description:
                  'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
              },
            ),
          ),
          required_password_for_existing_cloud_recordings: t.Optional(
            t.Boolean({ description: 'Require a passcode to access existing cloud recordings.' }),
          ),
          save_chat_text: t.Optional(
            t.Boolean({ description: 'Save the chat text from the meeting.' }),
          ),
          show_timestamp: t.Optional(
            t.Boolean({ description: 'Add a timestamp to the recording.' }),
          ),
        },
        { description: 'Account Settings: Recording.' },
      ),
    ),
    schedule_meeting: t.Optional(
      t.Object(
        {
          audio_type: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip', 'thirdParty'], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
              default: 'both',
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({ description: 'Only Zoom users who are signed in can join meetings.' }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description: 'Only signed in users with a specified domain can join the meeting. ',
            }),
          ),
          enforce_login_with_domains: t.Optional(
            t.Boolean({
              description: 'Only signed in users with a specific domain can join meetings.',
            }),
          ),
          force_pmi_jbh_password: t.Optional(
            t.Boolean({
              description:
                'Require a password for Personal Meetings if attendees can join before host.',
            }),
          ),
          host_video: t.Optional(
            t.Boolean({ description: 'Start meetings with the host video on.' }),
          ),
          join_before_host: t.Optional(
            t.Boolean({
              description: 'Allow participants to join the meeting before the host arrives.',
            }),
          ),
          meeting_password_requirement: t.Optional(
            t.Object(
              {
                consecutive_characters_length: t.Optional(
                  t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
                ),
                have_letter: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                  }),
                ),
                have_number: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                  }),
                ),
                have_upper_and_lower_characters: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must include both uppercase and lowercase characters.',
                  }),
                ),
                length: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The minimum length that the meeting/webinar password needs to have.',
                  }),
                ),
                only_allow_numeric: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the password must only contain numbers and no other characters.',
                  }),
                ),
                weak_enhance_detection: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, users will be informed if the provided password is weak.',
                  }),
                ),
              },
              {
                description:
                  'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              },
            ),
          ),
          not_store_meeting_topic: t.Optional(
            t.Boolean({ description: 'Always display "Zoom Meeting" as the meeting topic.' }),
          ),
          participant_video: t.Optional(
            t.Boolean({
              description:
                'Start meetings with the participant video on. Participants can change this setting during the meeting.',
            }),
          ),
          personal_meeting: t.Optional(
            t.Boolean({
              description:
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            }),
          ),
          require_password_for_instant_meetings: t.Optional(
            t.Boolean({
              description:
                'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_pmi_meetings: t.Optional(
            t.UnionEnum(['jbh_only', 'all', 'none'], {
              description:
                'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              default: undefined,
            }),
          ),
          require_password_for_scheduled_meetings: t.Optional(
            t.Boolean({
              description: 'Require a password for meetings which have already been scheduled\n',
            }),
          ),
          require_password_for_scheduling_new_meetings: t.Optional(
            t.Boolean({
              description:
                'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
          use_pmi_for_instant_meetings: t.Optional(
            t.Boolean({
              description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
            }),
          ),
          use_pmi_for_scheduled_meetings: t.Optional(
            t.Boolean({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' }),
          ),
        },
        { description: 'Account Settings: Schedule Meeting.' },
      ),
    ),
    security: t.Optional(
      t.Object(
        {
          admin_change_name_pic: t.Optional(
            t.Boolean({
              description: "Only account administrators can change a user's username and picture.",
            }),
          ),
          hide_billing_info: t.Optional(t.Boolean({ description: 'Hide billing information.' })),
          import_photos_from_devices: t.Optional(
            t.Boolean({
              description: 'Allow users to import photos from a photo library on a  device.',
            }),
          ),
          password_requirement: t.Optional(
            t.Object(
              {
                consecutive_characters_length: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                  }),
                ),
                minimum_password_length: t.Optional(
                  t.Integer({
                    minimum: 8,
                    maximum: 14,
                    description:
                      'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                  }),
                ),
                weak_enhance_detection: t.Optional(
                  t.Boolean({
                    description:
                      'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
                  }),
                ),
              },
              {
                description:
                  "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
              },
            ),
          ),
          sign_again_period_for_inactivity_on_client: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
            }),
          ),
          sign_again_period_for_inactivity_on_web: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
            }),
          ),
          sign_in_with_two_factor_auth: t.Optional(
            t.UnionEnum(['all', 'group', 'role', 'none'], {
              description:
                'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
              default: undefined,
            }),
          ),
          sign_in_with_two_factor_auth_groups: t.Optional(
            t.Array(t.String(), {
              description:
                'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
            }),
          ),
          sign_in_with_two_factor_auth_roles: t.Optional(
            t.Array(t.String(), {
              description:
                'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
            }),
          ),
        },
        {
          description:
            '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
        },
      ),
    ),
    telephony: t.Optional(
      t.Object(
        {
          audio_conference_info: t.Optional(
            t.String({ description: 'Third party audio conference info.' }),
          ),
          telephony_regions: t.Optional(
            t.Object(
              {
                selection_values: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                  }),
                ),
              },
              {
                description:
                  'Indicates where most of the participants call into or call from duriing a meeting.',
              },
            ),
          ),
          third_party_audio: t.Optional(
            t.Boolean({
              description:
                'Users can join the meeting using the existing third party audio configuration.',
            }),
          ),
        },
        { description: 'Account Settings Update: Telephony.' },
      ),
    ),
    tsp: t.Optional(
      t.Object(
        {
          call_out: t.Optional(t.Boolean({ description: 'Call Out' })),
          call_out_countries: t.Optional(
            t.Array(t.Unknown(), { description: 'Call Out Countries/Regions' }),
          ),
          display_toll_free_numbers: t.Optional(
            t.Boolean({ description: 'Display toll-free numbers' }),
          ),
          show_international_numbers_link: t.Optional(
            t.Boolean({ description: 'Show international numbers link on the invitation email' }),
          ),
        },
        { description: 'Account Settings: TSP.' },
      ),
    ),
    zoom_rooms: t.Optional(
      t.Object(
        {
          auto_start_stop_scheduled_meetings: t.Optional(
            t.Boolean({ description: 'Automatic start and stop for scheduled meetings.' }),
          ),
          cmr_for_instant_meeting: t.Optional(
            t.Boolean({ description: 'Cloud recording for instant meetings.' }),
          ),
          force_private_meeting: t.Optional(
            t.Boolean({ description: 'Shift all meetings to private.' }),
          ),
          hide_host_information: t.Optional(
            t.Boolean({ description: 'Hide host and meeting ID from private meetings.' }),
          ),
          list_meetings_with_calendar: t.Optional(
            t.Boolean({ description: 'Display meeting list with calendar integration.' }),
          ),
          start_airplay_manually: t.Optional(
            t.Boolean({ description: 'Start AirPlay service manually.' }),
          ),
          ultrasonic: t.Optional(
            t.Boolean({
              description: 'Automatic direct sharing using an ultrasonic proximity signal.',
            }),
          ),
          upcoming_meeting_alert: t.Optional(t.Boolean({ description: 'Upcoming meeting alert.' })),
          weekly_system_restart: t.Optional(t.Boolean({ description: 'Weekly system restart.' })),
          zr_post_meeting_feedback: t.Optional(
            t.Boolean({ description: 'Zoom Room post meeting feedback.' }),
          ),
        },
        { description: 'Account Settings: Zoom Rooms.' },
      ),
    ),
  },
  { title: 'Update account settings' },
)

export const BillingContactSchema = t.Object(
  {
    address: t.Optional(t.String({ description: "Billing Contact's address." })),
    apt: t.Optional(t.String({ description: "Billing Contact's apartment/suite." })),
    city: t.Optional(t.String({ description: "Billing Contact's city." })),
    country: t.Optional(t.String({ description: "Billing Contact's country." })),
    email: t.Optional(t.String({ description: "Billing Contact's email address." })),
    first_name: t.Optional(t.String({ description: "Billing Contact's first name." })),
    last_name: t.Optional(t.String({ description: "Billing Contact's last name." })),
    phone_number: t.Optional(t.String({ description: "Billing Contact's phone number." })),
    state: t.Optional(t.String({ description: "Billing Contact's state." })),
    zip: t.Optional(t.String({ description: "Billing Contact's zip/postal code." })),
  },
  { description: 'Billing Contact object.' },
)

export const BillingContactRequiredSchema = t.Object(
  {
    address: t.String({ description: "Billing Contact's address." }),
    apt: t.Optional(t.String({ description: "Billing Contact's apartment/suite." })),
    city: t.String({ description: "Billing Contact's city." }),
    country: t.String({
      description:
        "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
    }),
    email: t.String({ description: "Billing Contact's email address." }),
    first_name: t.String({ description: "Billing Contact's first name." }),
    last_name: t.String({ description: "Billing Contact's last name." }),
    phone_number: t.String({ description: "Billing Contact's phone number." }),
    state: t.String({ description: "Billing Contact's state." }),
    zip: t.String({ description: "Billing Contact's zip/postal code." }),
  },
  { description: 'Billing Contact object.' },
)

export const ChannelSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Channel Id.' })),
    name: t.Optional(t.String({ maxLength: 128, description: 'Name of the channel.' })),
    type: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description:
          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
  },
)

export const CloudArchivedFilesSchema = t.Object(
  {
    archive_files: t.Array(
      t.Object(
        {
          download_url: t.String({
            description:
              'The URL where the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example. Example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`.<br>If a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token(https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.<br>For example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`.',
          }),
          file_extension: t.String({ description: 'The file extension of the recording.' }),
          file_size: t.Integer({
            maximum: 9007199254740991,
            description: 'The file size of the recording.',
          }),
          file_type: t.String({
            description:
              'The file type of the recording. The value of this field could be one of the following:`MP4`: Video file of the recording.<br>`M4A`: Audio-only file of the recording.<br>`TRANSCRIPT`: Transcription file of the recording in VTT format.<br>`CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
          }),
          id: t.String({ description: 'The unique identifier of the archived file.' }),
          recording_type: t.String({
            description:
              'The value of this field can be one of the following:* `shared_screen_with_speaker_view(CC)`* `shared_screen_with_speaker_view`* `shared_screen_with_gallery_view`* `speaker_view`* `gallery_view`* `shared_screen`* `audio_only`* `audio_transcript`* `chat_file`,* `active_speaker`* `host_video`. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
          }),
          status: t.String({ description: 'Status of the archived file.' }),
        },
        { additionalProperties: false },
      ),
      { description: 'An explanation about the purpose of this instance.' },
    ),
    duration: t.Integer({ maximum: 9007199254740991, description: 'The duration.' }),
    host_id: t.String({ description: 'The ID of the user who set as the host of the meeting.' }),
    id: t.Integer({
      maximum: 9007199254740991,
      description: 'The Meeting ID, also known as the meeting number in long (int64) format.',
    }),
    recording_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of recording files returned in the response of this API call.',
    }),
    start_time: t.Date({ description: 'Meeting start time.' }),
    timezone: t.String({ description: 'Timezone to format the meeting start time.' }),
    topic: t.String({ description: 'The meeting topic.' }),
    total_size: t.Integer({ maximum: 9007199254740991, description: 'Total size of the archive.' }),
    type: t.UnionEnum([1, 2, 3, 8], {
      description:
        'The meeting type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
      default: undefined,
    }),
    uuid: t.String({
      description:
        'The Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
    }),
  },
  { additionalProperties: false },
)

export const CreateWebinarSettingsSchema = t.Object(
  {
    allow_multiple_devices: t.Optional(
      t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
    ),
    alternative_hosts: t.Optional(
      t.String({
        description: 'Alternative host emails or IDs. Multiple values separated by comma.',
      }),
    ),
    approval_type: t.Optional(
      t.UnionEnum([0, 1, 2], {
        description:
          'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        default: 2,
      }),
    ),
    attendees_and_panelists_reminder_email_notification: t.Optional(
      t.Object(
        {
          enable: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
              description:
                '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
              default: undefined,
            }),
          ),
        },
        { description: 'Send reminder email to attendees and panelists.' },
      ),
    ),
    audio: t.Optional(
      t.UnionEnum(['both', 'telephony', 'voip'], {
        description: 'Determine how participants can join the audio portion of the meeting.',
        default: 'both',
      }),
    ),
    authentication_domains: t.Optional(
      t.String({
        description:
          'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
      }),
    ),
    authentication_option: t.Optional(
      t.String({
        description:
          'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
      }),
    ),
    auto_recording: t.Optional(
      t.UnionEnum(['local', 'cloud', 'none'], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        default: 'none',
      }),
    ),
    close_registration: t.Optional(
      t.Boolean({ description: 'Close registration after event date.' }),
    ),
    contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
    contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
    email_language: t.Optional(
      t.String({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      }),
    ),
    enforce_login: t.Optional(
      t.Boolean({
        description:
          'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
      }),
    ),
    enforce_login_domains: t.Optional(
      t.String({
        description:
          'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
      }),
    ),
    follow_up_absentees_email_notification: t.Optional(
      t.Object(
        {
          enable: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
              description:
                '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              default: undefined,
            }),
          ),
        },
        { description: 'Send follow-up email to absentees.' },
      ),
    ),
    follow_up_attendees_email_notification: t.Optional(
      t.Object(
        {
          enable: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
              description:
                '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              default: undefined,
            }),
          ),
        },
        { description: 'Send follow-up email to attendees.' },
      ),
    ),
    global_dial_in_countries: t.Optional(
      t.Array(t.String(), { description: 'List of global dial-in countries' }),
    ),
    hd_video: t.Optional(t.Boolean({ description: 'Default to HD video.', default: false })),
    host_video: t.Optional(t.Boolean({ description: 'Start video when host joins webinar.' })),
    meeting_authentication: t.Optional(
      t.Boolean({
        description:
          'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
      }),
    ),
    on_demand: t.Optional(t.Boolean({ description: 'Make the webinar on-demand', default: false })),
    panelists_invitation_email_notification: t.Optional(
      t.Boolean({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      }),
    ),
    panelists_video: t.Optional(
      t.Boolean({ description: 'Start video when panelists join webinar.' }),
    ),
    post_webinar_survey: t.Optional(
      t.Boolean({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      }),
    ),
    practice_session: t.Optional(
      t.Boolean({ description: 'Enable practice session.', default: false }),
    ),
    question_and_answer: t.Optional(
      t.Object(
        {
          allow_anonymous_questions: t.Optional(
            t.Boolean({
              description:
                '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
            }),
          ),
          answer_questions: t.Optional(
            t.UnionEnum(['only', 'all'], {
              description:
                'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
              default: undefined,
            }),
          ),
          attendees_can_comment: t.Optional(
            t.Boolean({
              description:
                '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
            }),
          ),
          attendees_can_upvote: t.Optional(
            t.Boolean({
              description:
                '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
            }),
          ),
          enable: t.Optional(
            t.Boolean({
              description:
                "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
            }),
          ),
        },
        {
          description:
            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
        },
      ),
    ),
    registrants_email_notification: t.Optional(
      t.Boolean({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registrants_restrict_number: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 20000,
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
        default: 0,
      }),
    ),
    registration_type: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
        default: 1,
      }),
    ),
    show_share_button: t.Optional(
      t.Boolean({ description: 'Show social share buttons on the registration page.' }),
    ),
    survey_url: t.Optional(t.String({ description: 'Survey url for post webinar survey' })),
  },
  { description: 'Create Webinar settings.' },
)

export const CustomQuestionSchema = t.Object(
  { title: t.Optional(t.String()), value: t.Optional(t.String()) },
  { description: 'Custom Question.' },
)

export const DateTimeSchema = t.Object(
  {
    from: t.Optional(t.Date({ description: 'Start Date.' })),
    to: t.Optional(t.Date({ description: 'End Date.' })),
  },
  { description: 'DateTime Object.' },
)

export const DeviceSchema = t.Object(
  {
    encryption: t.UnionEnum(['auto', 'yes', 'no'], {
      description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
      default: undefined,
    }),
    ip: t.String({ description: 'Device IP.' }),
    name: t.String({ maxLength: 64, description: 'Device name.' }),
    protocol: t.UnionEnum(['H.323', 'SIP'], {
      description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
      default: undefined,
    }),
  },
  { title: 'The H.323/SIP device object.', description: 'The H.323/SIP device object.' },
)

export const DeviceListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      devices: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ id: t.Optional(t.String({ description: 'Device ID.' })) }),
            t.Object(
              {
                encryption: t.UnionEnum(['auto', 'yes', 'no'], {
                  description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                  default: undefined,
                }),
                ip: t.String({ description: 'Device IP.' }),
                name: t.String({ maxLength: 64, description: 'Device name.' }),
                protocol: t.UnionEnum(['H.323', 'SIP'], {
                  description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                  default: undefined,
                }),
              },
              {
                title: 'The H.323/SIP device object.',
                description: 'The H.323/SIP device object.',
              },
            ),
          ]),
          { description: 'List of H.323/SIP Device objects.' },
        ),
      ),
    }),
  ],
  { title: 'H.323/SIP Device List', description: 'List of H.323/SIP Devices.' },
)

export const DomainsListSchema = t.Object(
  {
    domains: t.Optional(
      t.Array(
        t.Object({
          domain: t.Optional(t.String({ description: 'Domain name.' })),
          status: t.Optional(t.String({ description: 'Domain status.' })),
        }),
        { description: 'List of managed domain objects.' },
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total records.' }),
    ),
  },
  { description: 'List of managed domains.' },
)

export const GroupSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Group name.' })),
    total_members: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of members in this group.',
      }),
    ),
  },
  { description: 'Group object.' },
)

export const GroupListSchema = t.Object(
  {
    groups: t.Optional(
      t.Array(
        t.Intersect([
          t.Object({ id: t.Optional(t.String({ description: 'Group ID.' })) }),
          t.Object(
            {
              name: t.Optional(t.String({ description: 'Group name.' })),
              total_members: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Total number of members in this group.',
                }),
              ),
            },
            { description: 'Group object.' },
          ),
        ]),
        { description: 'List of Group objects.' },
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total records.' }),
    ),
  },
  { description: 'List of Groups.' },
)

export const GroupMemberSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'User email.' })),
    first_name: t.Optional(t.String({ description: 'User first name.' })),
    id: t.Optional(t.String({ description: 'User ID.' })),
    last_name: t.Optional(t.String({ description: 'User last name.' })),
    type: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
      }),
    ),
  },
  { description: 'Group member object.' },
)

export const GroupMemberListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      members: t.Optional(
        t.Array(
          t.Object(
            {
              email: t.Optional(t.String({ description: 'User email.' })),
              first_name: t.Optional(t.String({ description: 'User first name.' })),
              id: t.Optional(t.String({ description: 'User ID.' })),
              last_name: t.Optional(t.String({ description: 'User last name.' })),
              type: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                }),
              ),
            },
            { description: 'Group member object.' },
          ),
          { description: 'List of Group member objects.' },
        ),
      ),
    }),
  ],
  { title: 'Group Member List', description: 'List of Group Members.' },
)

export const GroupUserSettingsAuthenticationSchema = t.Union([
  t.Object({
    authentication_options: t.Optional(
      t.Array(
        t.Object({
          default_option: t.Optional(t.Boolean({ description: 'Authentication default option' })),
          domains: t.Optional(t.String({ description: 'Authentication domains' })),
          id: t.Optional(t.String({ description: 'Authentication id' })),
          name: t.Optional(t.String({ description: 'Authentication name' })),
          type: t.Optional(
            t.UnionEnum(
              ['enforce_login', 'enforce_login_with_same_account', 'enforce_login_with_domains'],
              {
                description:
                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                default: undefined,
              },
            ),
          ),
          visible: t.Optional(t.Boolean({ description: 'Authentication visible' })),
        }),
        { description: 'Meeting Authentication Options' },
      ),
    ),
    meeting_authentication: t.Optional(
      t.Boolean({ description: 'Only authenticated users can join meetings' }),
    ),
  }),
  t.Object({
    authentication_options: t.Optional(
      t.Array(
        t.Object({
          default_option: t.Optional(t.Boolean({ description: 'Authentication default option' })),
          domains: t.Optional(t.String({ description: 'Authentication domians' })),
          id: t.Optional(t.String({ description: 'Authentication id' })),
          name: t.Optional(t.String({ description: 'Authentication name' })),
          type: t.Optional(
            t.UnionEnum(['internally', 'enforce_login', 'enforce_login_with_domains'], {
              description: 'Authentication type',
              default: undefined,
            }),
          ),
          visible: t.Optional(t.Boolean({ description: 'Authentication visible' })),
        }),
        { description: 'Authentication Options' },
      ),
    ),
    recording_authentication: t.Optional(
      t.Boolean({ description: 'Only authenticated users can view cloud recordings' }),
    ),
  }),
])

export const GroupUserSettingsAuthenticationUpdateSchema = t.Union(
  [
    t.Object({
      authentication_option: t.Optional(
        t.Object(
          {
            action: t.Optional(
              t.UnionEnum(['update', 'show', 'hide'], {
                description: 'Authentication action',
                default: undefined,
              }),
            ),
            default_option: t.Optional(t.Boolean({ description: 'Authentication default option' })),
            domains: t.Optional(t.String({ description: 'Authentication domains' })),
            id: t.Optional(t.String({ description: 'Authentication id' })),
            name: t.Optional(t.String({ description: 'Authentication name' })),
            type: t.Optional(
              t.UnionEnum(
                ['enforce_login', 'enforce_login_with_same_account', 'enforce_login_with_domains'],
                {
                  description:
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  default: undefined,
                },
              ),
            ),
          },
          { description: 'Meeting Authentication Options' },
        ),
      ),
      meeting_authentication: t.Optional(
        t.Boolean({ description: 'Only authenticated users can join meetings' }),
      ),
    }),
    t.Object({
      authentication_option: t.Optional(
        t.Object(
          {
            action: t.Optional(
              t.UnionEnum(['update', 'show', 'hide'], {
                description: 'Authentication action',
                default: undefined,
              }),
            ),
            default_option: t.Optional(t.Boolean({ description: 'Authentication default option' })),
            domians: t.Optional(t.String({ description: 'Authentication domians' })),
            id: t.Optional(t.String({ description: 'Authentication id' })),
            name: t.Optional(t.String({ description: 'Authentication name' })),
            type: t.Optional(
              t.UnionEnum(['internally', 'enforce_login', 'enforce_login_with_domains'], {
                description: 'Authentication type',
                default: undefined,
              }),
            ),
          },
          { description: 'Authentication Options' },
        ),
      ),
      recording_authentication: t.Optional(
        t.Boolean({ description: 'Only authenticated users can view cloud recordings' }),
      ),
    }),
  ],
  { title: 'GroupSettingsAuthenticationUpdate' },
)

export const IMGroupSchema = t.Intersect(
  [
    t.Object(
      {
        name: t.Optional(t.String({ description: 'Group name.' })),
        total_members: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Total number of members in this group.',
          }),
        ),
      },
      { description: 'Group object.' },
    ),
    t.Object({
      search_by_account: t.Optional(
        t.Boolean({ description: 'Members can search for others under same account.' }),
      ),
      search_by_domain: t.Optional(
        t.Boolean({ description: 'Members can search for others in the same email domain.' }),
      ),
      search_by_ma_account: t.Optional(
        t.Boolean({
          description:
            'Members can search for others under same master account - including all sub accounts.',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(['normal', 'shared', 'restricted'], {
          description:
            'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
          default: 'normal',
        }),
      ),
    }),
  ],
  { description: 'IM group object.' },
)

export const IMGroupListSchema = t.Intersect(
  [
    t.Object({
      total_records: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total number of records returned.' }),
      ),
    }),
    t.Object({
      groups: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ id: t.Optional(t.String({ description: 'IM group ID.' })) }),
            t.Intersect(
              [
                t.Object(
                  {
                    name: t.Optional(t.String({ description: 'Group name.' })),
                    total_members: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Total number of members in this group.',
                      }),
                    ),
                  },
                  { description: 'Group object.' },
                ),
                t.Object({
                  search_by_account: t.Optional(
                    t.Boolean({ description: 'Members can search for others under same account.' }),
                  ),
                  search_by_domain: t.Optional(
                    t.Boolean({
                      description: 'Members can search for others in the same email domain.',
                    }),
                  ),
                  search_by_ma_account: t.Optional(
                    t.Boolean({
                      description:
                        'Members can search for others under same master account - including all sub accounts.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum(['normal', 'shared', 'restricted'], {
                      description:
                        'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                      default: 'normal',
                    }),
                  ),
                }),
              ],
              { description: 'IM group object.' },
            ),
          ]),
          { description: 'List of group objects.' },
        ),
      ),
    }),
  ],
  { title: 'IM Group List', description: 'List of IM Groups.' },
)

export const MeetingSchema = t.Object(
  {
    agenda: t.Optional(t.String({ description: 'Meeting description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              default: '1',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          allow_multiple_devices: t.Optional(
            t.Boolean({
              description:
                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          alternative_hosts: t.Optional(
            t.String({
              description:
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
            }),
          ),
          alternative_hosts_email_notification: t.Optional(
            t.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: t.Optional(
            t.UnionEnum([0, 1, 2], {
              description:
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: t.Optional(
            t.Object(
              {
                approved_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: t.Optional(
                  t.UnionEnum(['approve', 'deny'], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip'], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: t.Optional(
            t.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_exception: t.Optional(
            t.Array(
              t.Object({
                email: t.Optional(
                  t.String({ format: 'email', description: 'Email address of the participant.' }),
                ),
                name: t.Optional(t.String({ description: 'Name of the participant.' })),
              }),
              {
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              },
            ),
          ),
          authentication_name: t.Optional(
            t.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: t.Optional(
            t.String({ description: 'Meeting authentication option id.' }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: t.Optional(
                  t.Array(
                    t.Object({
                      name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                      participants: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'Email addresses of the participants who are to be assigned to the breakout room.',
                        }),
                      ),
                    }),
                    { description: 'Create room(s).' },
                  ),
                ),
              },
              {
                description:
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
              },
            ),
          ),
          close_registration: t.Optional(
            t.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
          contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
          custom_keys: t.Optional(
            t.Array(
              t.Object({
                key: t.Optional(
                  t.String({ maxLength: 64, description: 'Custom key associated with the user.' }),
                ),
                value: t.Optional(
                  t.String({
                    maxLength: 256,
                    description: 'Value of the custom key associated with the user.',
                  }),
                ),
              }),
              { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
            ),
          ),
          encryption_type: t.Optional(
            t.UnionEnum(['enhanced_encryption', 'e2ee'], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              default: undefined,
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          global_dial_in_countries: t.Optional(
            t.Array(t.String(), { description: 'List of global dial-in countries' }),
          ),
          global_dial_in_numbers: t.Optional(
            t.Array(
              t.Object({
                city: t.Optional(
                  t.String({ description: 'City of the number, if any. For example, Chicago.' }),
                ),
                country: t.Optional(t.String({ description: 'Country code. For example, BR.' })),
                country_name: t.Optional(
                  t.String({ description: 'Full name of country. For example, Brazil.' }),
                ),
                number: t.Optional(
                  t.String({ description: 'Phone number. For example, +1 2332357613.' }),
                ),
                type: t.Optional(
                  t.UnionEnum(['toll', 'tollfree'], {
                    description: 'Type of number. ',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'Global Dial-in Countries/Regions' },
            ),
          ),
          host_video: t.Optional(
            t.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: t.Optional(
            t.UnionEnum([0, 5, 10], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              default: undefined,
            }),
          ),
          join_before_host: t.Optional(
            t.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              default: false,
            }),
          ),
          language_interpretation: t.Optional(
            t.Object({
              enable: t.Optional(t.Boolean()),
              interpreters: t.Optional(
                t.Array(
                  t.Object({
                    email: t.Optional(
                      t.String({
                        format: 'email',
                        description: 'Email address of the interpreter.',
                      }),
                    ),
                    languages: t.Optional(
                      t.String({
                        description:
                          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                      }),
                    ),
                  }),
                  { description: 'Information associated with the interpreter.' },
                ),
              ),
            }),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
          ),
          mute_upon_entry: t.Optional(
            t.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: t.Optional(
            t.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_confirmation_email: t.Optional(
            t.Boolean({
              description: 'Send confirmation email to registrants upon successful registration.',
            }),
          ),
          registrants_email_notification: t.Optional(
            t.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: t.Optional(
            t.Boolean({
              description:
                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          use_pmi: t.Optional(
            t.Boolean({
              description:
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: t.Optional(
            t.Boolean({ description: 'Enable waiting room', default: false }),
          ),
          watermark: t.Optional(
            t.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type' })),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([1, 2, 3, 8], {
        description:
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        default: 2,
      }),
    ),
  },
  { description: 'Base object for sessions.' },
)

export const MeetingCreateSchema = t.Object(
  {
    agenda: t.Optional(t.String({ maxLength: 2000, description: 'Meeting description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: t.Optional(
      t.String({
        maxLength: 10,
        description:
          'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              default: '1',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    schedule_for: t.Optional(
      t.String({
        description:
          'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
      }),
    ),
    settings: t.Optional(
      t.Object(
        {
          additional_data_center_regions: t.Optional(
            t.Array(t.String(), {
              description:
                'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
            }),
          ),
          allow_multiple_devices: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
            }),
          ),
          alternative_hosts: t.Optional(
            t.String({
              description:
                "Alternative host's emails or IDs: multiple values separated by a comma.",
            }),
          ),
          alternative_hosts_email_notification: t.Optional(
            t.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: t.Optional(
            t.UnionEnum([0, 1, 2], {
              description:
                'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: t.Optional(
            t.Object(
              {
                approved_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: t.Optional(
                  t.UnionEnum(['approve', 'deny'], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip'], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: t.Optional(
            t.String({
              description:
                'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
            }),
          ),
          authentication_option: t.Optional(
            t.String({
              description:
                'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
            }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: t.Optional(
                  t.Array(
                    t.Object({
                      name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                      participants: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'Email addresses of the participants who are to be assigned to the breakout room.',
                        }),
                      ),
                    }),
                    { description: 'Create room(s).' },
                  ),
                ),
              },
              {
                description:
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
              },
            ),
          ),
          close_registration: t.Optional(
            t.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
          contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
          encryption_type: t.Optional(
            t.UnionEnum(['enhanced_encryption', 'e2ee'], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              default: undefined,
            }),
          ),
          global_dial_in_countries: t.Optional(
            t.Array(t.String(), { description: 'List of global dial-in countries' }),
          ),
          host_video: t.Optional(
            t.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: t.Optional(
            t.UnionEnum([0, 5, 10], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              default: undefined,
            }),
          ),
          join_before_host: t.Optional(
            t.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
              default: false,
            }),
          ),
          language_interpretation: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
                  }),
                ),
                interpreters: t.Optional(
                  t.Array(
                    t.Object({
                      email: t.Optional(
                        t.String({
                          format: 'email',
                          description: 'Email address of the interpreter.',
                        }),
                      ),
                      languages: t.Optional(
                        t.String({
                          description:
                            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                        }),
                      ),
                    }),
                    { description: 'Information associated with the interpreter.' },
                  ),
                ),
              },
              {
                description:
                  "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
              },
            ),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({
              description:
                'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
            }),
          ),
          mute_upon_entry: t.Optional(
            t.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: t.Optional(
            t.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_email_notification: t.Optional(
            t.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
            }),
          ),
          use_pmi: t.Optional(
            t.Boolean({
              description:
                'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: t.Optional(
            t.Boolean({
              description:
                'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
            }),
          ),
          watermark: t.Optional(
            t.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      }),
    ),
    template_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.String({ description: 'Label of the tracking field.' }),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([1, 2, 3, 8], {
        description:
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        default: 2,
      }),
    ),
  },
  { description: 'Base object for meeting.' },
)

export const MeetingInfoSchema = t.Object(
  {
    agenda: t.Optional(t.String({ description: 'Agenda' })),
    created_at: t.Optional(
      t.Date({ description: 'The date and time at which this meeting was created.' }),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
    ),
    h323_password: t.Optional(t.String({ description: 'H.323/SIP room system password' })),
    join_url: t.Optional(
      t.String({
        description:
          'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
      }),
    ),
    occurrences: t.Optional(
      t.Array(
        t.Object(
          {
            duration: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Duration.' }),
            ),
            occurrence_id: t.Optional(
              t.String({
                description:
                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              }),
            ),
            start_time: t.Optional(t.Date({ description: 'Start time.' })),
            status: t.Optional(t.String({ description: 'Occurrence status.' })),
          },
          { description: 'Occurence object. This object is only returned for Recurring Webinars.' },
        ),
        { description: 'Array of occurrence objects.' },
      ),
    ),
    password: t.Optional(
      t.String({
        description:
          'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
      }),
    ),
    pmi: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              default: '1',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          allow_multiple_devices: t.Optional(
            t.Boolean({
              description:
                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          alternative_hosts: t.Optional(
            t.String({
              description:
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
            }),
          ),
          alternative_hosts_email_notification: t.Optional(
            t.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: t.Optional(
            t.UnionEnum([0, 1, 2], {
              description:
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: t.Optional(
            t.Object(
              {
                approved_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: t.Optional(
                  t.UnionEnum(['approve', 'deny'], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip'], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: t.Optional(
            t.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_exception: t.Optional(
            t.Array(
              t.Object({
                email: t.Optional(
                  t.String({ format: 'email', description: 'Email address of the participant.' }),
                ),
                name: t.Optional(t.String({ description: 'Name of the participant.' })),
              }),
              {
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              },
            ),
          ),
          authentication_name: t.Optional(
            t.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: t.Optional(
            t.String({ description: 'Meeting authentication option id.' }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: t.Optional(
                  t.Array(
                    t.Object({
                      name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                      participants: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'Email addresses of the participants who are to be assigned to the breakout room.',
                        }),
                      ),
                    }),
                    { description: 'Create room(s).' },
                  ),
                ),
              },
              {
                description:
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
              },
            ),
          ),
          close_registration: t.Optional(
            t.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
          contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
          custom_keys: t.Optional(
            t.Array(
              t.Object({
                key: t.Optional(
                  t.String({ maxLength: 64, description: 'Custom key associated with the user.' }),
                ),
                value: t.Optional(
                  t.String({
                    maxLength: 256,
                    description: 'Value of the custom key associated with the user.',
                  }),
                ),
              }),
              { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
            ),
          ),
          encryption_type: t.Optional(
            t.UnionEnum(['enhanced_encryption', 'e2ee'], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              default: undefined,
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          global_dial_in_countries: t.Optional(
            t.Array(t.String(), { description: 'List of global dial-in countries' }),
          ),
          global_dial_in_numbers: t.Optional(
            t.Array(
              t.Object({
                city: t.Optional(
                  t.String({ description: 'City of the number, if any. For example, Chicago.' }),
                ),
                country: t.Optional(t.String({ description: 'Country code. For example, BR.' })),
                country_name: t.Optional(
                  t.String({ description: 'Full name of country. For example, Brazil.' }),
                ),
                number: t.Optional(
                  t.String({ description: 'Phone number. For example, +1 2332357613.' }),
                ),
                type: t.Optional(
                  t.UnionEnum(['toll', 'tollfree'], {
                    description: 'Type of number. ',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'Global Dial-in Countries/Regions' },
            ),
          ),
          host_video: t.Optional(
            t.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: t.Optional(
            t.UnionEnum([0, 5, 10], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              default: undefined,
            }),
          ),
          join_before_host: t.Optional(
            t.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              default: false,
            }),
          ),
          language_interpretation: t.Optional(
            t.Object({
              enable: t.Optional(t.Boolean()),
              interpreters: t.Optional(
                t.Array(
                  t.Object({
                    email: t.Optional(
                      t.String({
                        format: 'email',
                        description: 'Email address of the interpreter.',
                      }),
                    ),
                    languages: t.Optional(
                      t.String({
                        description:
                          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                      }),
                    ),
                  }),
                  { description: 'Information associated with the interpreter.' },
                ),
              ),
            }),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
          ),
          mute_upon_entry: t.Optional(
            t.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: t.Optional(
            t.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_confirmation_email: t.Optional(
            t.Boolean({
              description: 'Send confirmation email to registrants upon successful registration.',
            }),
          ),
          registrants_email_notification: t.Optional(
            t.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: t.Optional(
            t.Boolean({
              description:
                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          use_pmi: t.Optional(
            t.Boolean({
              description:
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: t.Optional(
            t.Boolean({ description: 'Enable waiting room', default: false }),
          ),
          watermark: t.Optional(
            t.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: t.Optional(
      t.Date({
        description: 'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"',
      }),
    ),
    start_url: t.Optional(
      t.String({
        description:
          'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
      }),
    ),
    timezone: t.Optional(t.String({ description: 'Timezone to format start_time' })),
    topic: t.Optional(t.String({ maxLength: 200, description: 'Meeting topic' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Label of the tracking field.' })),
          value: t.Optional(t.String({ description: 'Value for the field.' })),
          visible: t.Optional(
            t.Boolean({
              description:
                'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
            }),
          ),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(t.UnionEnum([1, 2, 3, 8], { description: 'Meeting Type', default: 2 })),
  },
  { description: 'Meeting object' },
)

export const MeetingInfoGetSchema = t.Object(
  {
    agenda: t.Optional(t.String({ maxLength: 2000, description: 'Meeting description' })),
    created_at: t.Optional(t.Date({ description: 'Time of creation. ' })),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
    ),
    encrypted_password: t.Optional(
      t.String({ description: 'Encrypted passcode for third party endpoints (H323/SIP).' }),
    ),
    h323_password: t.Optional(t.String({ description: 'H.323/SIP room system passcode.' })),
    join_url: t.Optional(
      t.String({
        description:
          'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
      }),
    ),
    occurrences: t.Optional(
      t.Array(
        t.Object(
          {
            duration: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Duration.' }),
            ),
            occurrence_id: t.Optional(
              t.String({
                description:
                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              }),
            ),
            start_time: t.Optional(t.Date({ description: 'Start time.' })),
            status: t.Optional(t.String({ description: 'Occurrence status.' })),
          },
          { description: 'Occurence object. This object is only returned for Recurring Webinars.' },
        ),
        { description: 'Array of occurrence objects.' },
      ),
    ),
    password: t.Optional(t.String({ description: 'Meeting passcode.' })),
    pmi: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              default: '1',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          allow_multiple_devices: t.Optional(
            t.Boolean({
              description:
                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          alternative_hosts: t.Optional(
            t.String({
              description:
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
            }),
          ),
          alternative_hosts_email_notification: t.Optional(
            t.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: t.Optional(
            t.UnionEnum([0, 1, 2], {
              description:
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: t.Optional(
            t.Object(
              {
                approved_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: t.Optional(
                  t.UnionEnum(['approve', 'deny'], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip'], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: t.Optional(
            t.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_exception: t.Optional(
            t.Array(
              t.Object({
                email: t.Optional(
                  t.String({ format: 'email', description: 'Email address of the participant.' }),
                ),
                name: t.Optional(t.String({ description: 'Name of the participant.' })),
              }),
              {
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              },
            ),
          ),
          authentication_name: t.Optional(
            t.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: t.Optional(
            t.String({ description: 'Meeting authentication option id.' }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: t.Optional(
                  t.Array(
                    t.Object({
                      name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                      participants: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'Email addresses of the participants who are to be assigned to the breakout room.',
                        }),
                      ),
                    }),
                    { description: 'Create room(s).' },
                  ),
                ),
              },
              {
                description:
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
              },
            ),
          ),
          close_registration: t.Optional(
            t.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
          contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
          custom_keys: t.Optional(
            t.Array(
              t.Object({
                key: t.Optional(
                  t.String({ maxLength: 64, description: 'Custom key associated with the user.' }),
                ),
                value: t.Optional(
                  t.String({
                    maxLength: 256,
                    description: 'Value of the custom key associated with the user.',
                  }),
                ),
              }),
              { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
            ),
          ),
          encryption_type: t.Optional(
            t.UnionEnum(['enhanced_encryption', 'e2ee'], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              default: undefined,
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          global_dial_in_countries: t.Optional(
            t.Array(t.String(), { description: 'List of global dial-in countries' }),
          ),
          global_dial_in_numbers: t.Optional(
            t.Array(
              t.Object({
                city: t.Optional(
                  t.String({ description: 'City of the number, if any. For example, Chicago.' }),
                ),
                country: t.Optional(t.String({ description: 'Country code. For example, BR.' })),
                country_name: t.Optional(
                  t.String({ description: 'Full name of country. For example, Brazil.' }),
                ),
                number: t.Optional(
                  t.String({ description: 'Phone number. For example, +1 2332357613.' }),
                ),
                type: t.Optional(
                  t.UnionEnum(['toll', 'tollfree'], {
                    description: 'Type of number. ',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'Global Dial-in Countries/Regions' },
            ),
          ),
          host_video: t.Optional(
            t.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: t.Optional(
            t.UnionEnum([0, 5, 10], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              default: undefined,
            }),
          ),
          join_before_host: t.Optional(
            t.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              default: false,
            }),
          ),
          language_interpretation: t.Optional(
            t.Object({
              enable: t.Optional(t.Boolean()),
              interpreters: t.Optional(
                t.Array(
                  t.Object({
                    email: t.Optional(
                      t.String({
                        format: 'email',
                        description: 'Email address of the interpreter.',
                      }),
                    ),
                    languages: t.Optional(
                      t.String({
                        description:
                          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                      }),
                    ),
                  }),
                  { description: 'Information associated with the interpreter.' },
                ),
              ),
            }),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
          ),
          mute_upon_entry: t.Optional(
            t.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: t.Optional(
            t.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_confirmation_email: t.Optional(
            t.Boolean({
              description: 'Send confirmation email to registrants upon successful registration.',
            }),
          ),
          registrants_email_notification: t.Optional(
            t.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: t.Optional(
            t.Boolean({
              description:
                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          use_pmi: t.Optional(
            t.Boolean({
              description:
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: t.Optional(
            t.Boolean({ description: 'Enable waiting room', default: false }),
          ),
          watermark: t.Optional(
            t.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
      }),
    ),
    start_url: t.Optional(
      t.String({
        description:
          '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['waiting', 'started'], { description: 'Meeting status', default: undefined }),
    ),
    timezone: t.Optional(
      t.String({ description: 'Timezone to format the meeting start time on the .' }),
    ),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Label of the tracking field.' })),
          value: t.Optional(t.String({ description: 'Value for the field.' })),
          visible: t.Optional(
            t.Boolean({
              description:
                'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
            }),
          ),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([1, 2, 3, 8], {
        description:
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
        default: 2,
      }),
    ),
  },
  { description: 'Meeting object.' },
)

export const MeetingInstancesSchema = t.Object({
  meetings: t.Optional(
    t.Array(
      t.Object({
        start_time: t.Optional(t.Date({ description: 'Start time' })),
        uuid: t.Optional(
          t.String({
            description:
              "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
          }),
        ),
      }),
      { description: 'List of ended meeting instances.' },
    ),
  ),
})

export const MeetingInvitationSchema = t.Object(
  { invitation: t.Optional(t.String({ description: 'Meeting invitation.' })) },
  { title: 'Meeting Invitation', description: 'Meeting invitation details.' },
)

export const MeetingListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      meetings: t.Optional(
        t.Array(
          t.Object({
            agenda: t.Optional(
              t.String({
                description:
                  'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
              }),
            ),
            created_at: t.Optional(t.Date({ description: 'Time of creation. ' })),
            duration: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
            ),
            host_id: t.Optional(
              t.String({ description: 'ID of the user who is set as the host of the meeting.' }),
            ),
            id: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'Meeting ID - also known as the meeting number in double (int64) format.',
              }),
            ),
            join_url: t.Optional(t.String({ description: 'Join URL.' })),
            start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
            timezone: t.Optional(
              t.String({ description: 'Timezone to format the meeting start time. ' }),
            ),
            topic: t.Optional(t.String({ description: 'Meeting topic.' })),
            type: t.Optional(
              t.UnionEnum([1, 2, 3, 8], {
                description:
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                default: undefined,
              }),
            ),
            uuid: t.Optional(
              t.String({
                description:
                  'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
              }),
            ),
          }),
          { description: 'List of Meeting objects.' },
        ),
      ),
    }),
  ],
  { title: 'Group List', description: 'List of meetings.' },
)

export const MeetingLiveStreamSchema = t.Object(
  {
    page_url: t.Optional(
      t.String({ format: 'uri', maxLength: 1024, description: 'The livestream page URL.' }),
    ),
    stream_key: t.String({ maxLength: 512, description: 'Stream name and key.' }),
    stream_url: t.String({ maxLength: 1024, description: 'Streaming URL.' }),
  },
  { description: 'Meeting live stream.' },
)

export const MeetingLiveStreamStatusSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['start', 'stop'], {
        description:
          'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
        default: undefined,
      }),
    ),
    settings: t.Optional(
      t.Object(
        {
          active_speaker_name: t.Optional(
            t.Boolean({
              description: 'Display the name of the active speaker during a live stream.',
            }),
          ),
          display_name: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 50,
              description: 'Display name of the live stream.',
            }),
          ),
        },
        {
          description:
            'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
        },
      ),
    ),
  },
  { description: 'Meeting live stream status.' },
)

export const MeetingMetricSchema = t.Object(
  {
    custom_keys: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(
            t.String({ maxLength: 64, description: 'Custom key associated with the meetinh.' }),
          ),
          value: t.Optional(
            t.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the meeting.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
      ),
    ),
    dept: t.Optional(t.String({ description: 'Department of the host.' })),
    duration: t.Optional(t.String({ description: 'Meeting duration.' })),
    email: t.Optional(t.String({ description: 'Email address of the host.' })),
    end_time: t.Optional(t.Date({ description: 'Meeting end time.' })),
    has_3rd_party_audio: t.Optional(
      t.Boolean({
        description:
          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
      }),
    ),
    has_pstn: t.Optional(
      t.Boolean({ description: 'Indicates whether or not the PSTN was used in the meeting.' }),
    ),
    has_recording: t.Optional(
      t.Boolean({
        description: 'Indicates whether or not the recording feature was used in the meeting. ',
      }),
    ),
    has_screen_share: t.Optional(
      t.Boolean({
        description: 'Indicates whether or not screenshare feature was used in the meeting.',
      }),
    ),
    has_sip: t.Optional(
      t.Boolean({ description: 'Indicates whether or not someone joined the meeting using SIP.' }),
    ),
    has_video: t.Optional(
      t.Boolean({ description: 'Indicates whether or not video was used in the meeting.' }),
    ),
    has_voip: t.Optional(
      t.Boolean({ description: 'Indicates whether or not VoIP was used in the meeting.' }),
    ),
    host: t.Optional(t.String({ description: 'Host display name.' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
    ),
    in_room_participants: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of Zoom Room participants in the meeting.',
      }),
    ),
    participants: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Meeting participant count.' }),
    ),
    start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    user_type: t.Optional(t.String({ description: 'License type of the user.' })),
    uuid: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
      }),
    ),
  },
  { title: 'Meeting Metrics', description: 'Meeting metric details.' },
)

export const MeetingRecordingRegistrantListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      registrants: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ id: t.Optional(t.String()) }),
            t.Object(
              {
                address: t.Optional(t.String({ description: "Registrant's address." })),
                city: t.Optional(t.String({ description: "Registrant's city." })),
                comments: t.Optional(
                  t.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: t.Optional(
                  t.Array(
                    t.Object(
                      { title: t.Optional(t.String()), value: t.Optional(t.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: t.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: t.Optional(t.String({ description: "Registrant's Industry." })),
                job_title: t.Optional(t.String({ description: "Registrant's job title." })),
                last_name: t.Optional(
                  t.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: t.Optional(
                  t.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: t.Optional(t.String({ description: "Registrant's Organization." })),
                phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: t.Optional(
                  t.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: t.Optional(
                  t.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: t.Optional(t.String({ description: "Registrant's State/Province." })),
                zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
          ]),
          { description: 'List of Registrant objects' },
        ),
      ),
    }),
  ],
  { title: 'Recording Registration List', description: 'List of Recording Registration' },
)

export const MeetingRegistrantSchema = t.Object(
  {
    address: t.Optional(t.String({ description: "Registrant's address." })),
    city: t.Optional(t.String({ description: "Registrant's city." })),
    comments: t.Optional(
      t.String({
        description:
          'A field that allows registrants to provide any questions or comments that they might have.',
      }),
    ),
    country: t.Optional(
      t.String({
        description:
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
      }),
    ),
    custom_questions: t.Optional(
      t.Array(
        t.Object(
          { title: t.Optional(t.String()), value: t.Optional(t.String()) },
          { description: 'Custom Question.' },
        ),
        { description: 'Custom questions.' },
      ),
    ),
    email: t.String({ maxLength: 128, description: 'A valid email address of the registrant.' }),
    first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
    industry: t.Optional(t.String({ description: "Registrant's Industry." })),
    job_title: t.Optional(t.String({ description: "Registrant's job title." })),
    last_name: t.Optional(t.String({ maxLength: 64, description: "Registrant's last name." })),
    no_of_employees: t.Optional(
      t.String({
        description:
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
      }),
    ),
    org: t.Optional(t.String({ description: "Registrant's Organization." })),
    phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
    purchasing_time_frame: t.Optional(
      t.String({
        description:
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
      }),
    ),
    role_in_purchase_process: t.Optional(
      t.String({
        description:
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
      }),
    ),
    state: t.Optional(t.String({ description: "Registrant's State/Province." })),
    zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
  },
  { description: 'Registrant base object.' },
)

export const MeetingRegistrantListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      registrants: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ id: t.Optional(t.String({ description: 'Registrant ID.' })) }),
            t.Object(
              {
                address: t.Optional(t.String({ description: "Registrant's address." })),
                city: t.Optional(t.String({ description: "Registrant's city." })),
                comments: t.Optional(
                  t.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: t.Optional(
                  t.Array(
                    t.Object(
                      { title: t.Optional(t.String()), value: t.Optional(t.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: t.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: t.Optional(t.String({ description: "Registrant's Industry." })),
                job_title: t.Optional(t.String({ description: "Registrant's job title." })),
                last_name: t.Optional(
                  t.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: t.Optional(
                  t.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: t.Optional(t.String({ description: "Registrant's Organization." })),
                phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: t.Optional(
                  t.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: t.Optional(
                  t.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: t.Optional(t.String({ description: "Registrant's State/Province." })),
                zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
            t.Object({
              create_time: t.Optional(
                t.Date({ description: 'The time at which the registrant registered.' }),
              ),
              join_url: t.Optional(
                t.String({
                  description: 'The URL using which an approved registrant can join the webinar.',
                }),
              ),
              status: t.Optional(
                t.String({
                  description:
                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                }),
              ),
            }),
          ]),
          { description: 'List of registrant objects.' },
        ),
      ),
    }),
  ],
  { title: 'Registration List', description: 'List of users.' },
)

export const MeetingRegistrantQuestionsSchema = t.Object(
  {
    custom_questions: t.Optional(
      t.Array(
        t.Object({
          answers: t.Optional(
            t.Array(t.String(), {
              description:
                'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
            }),
          ),
          required: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not the custom question is required to be answered by participants or not.',
            }),
          ),
          title: t.Optional(t.String({ description: 'Title of the custom question.' })),
          type: t.Optional(
            t.UnionEnum(['short', 'single'], {
              description: 'Type of the question being asked.',
              default: undefined,
            }),
          ),
        }),
        { description: 'Array of Registrant Custom Questions' },
      ),
    ),
    questions: t.Optional(
      t.Array(
        t.Object({
          field_name: t.Optional(
            t.UnionEnum(
              [
                'address',
                'city',
                'country',
                'zip',
                'state',
                'phone',
                'industry',
                'org',
                'job_title',
                'purchasing_time_frame',
                'role_in_purchase_process',
                'no_of_employees',
                'comments',
              ],
              { description: 'Field name of the question.', default: undefined },
            ),
          ),
          required: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not the displayed fields are required to be filled out by registrants.',
            }),
          ),
        }),
        { description: 'Array of Registrant Questions' },
      ),
    ),
  },
  { title: 'Meeting Registrant Questions', description: 'Meeting Registrant Questions' },
)

export const MeetingSecuritySettingsSchema = t.Object(
  {
    meeting_security: t.Optional(
      t.Object({
        auto_security: t.Optional(
          t.Boolean({
            description:
              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
          }),
        ),
        embed_password_in_join_link: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
          }),
        ),
        encryption_type: t.Optional(
          t.UnionEnum(['enhanced_encryption', 'e2ee'], {
            description:
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            default: undefined,
          }),
        ),
        end_to_end_encrypted_meetings: t.Optional(
          t.Boolean({
            description:
              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
          }),
        ),
        meeting_password: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
          }),
        ),
        meeting_password_requirement: t.Optional(
          t.Object(
            {
              consecutive_characters_length: t.Optional(
                t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
              ),
              have_letter: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                }),
              ),
              have_number: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                }),
              ),
              have_special_character: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                }),
              ),
              have_upper_and_lower_characters: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                }),
              ),
              length: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The minimum length that the meeting/webinar passcode needs to have.',
                }),
              ),
              only_allow_numeric: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                }),
              ),
              weak_enhance_detection: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, users will be informed if the provided passcode is weak.',
                }),
              ),
            },
            {
              description:
                'Meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
            },
          ),
        ),
        phone_password: t.Optional(
          t.Boolean({
            description:
              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
          }),
        ),
        pmi_password: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
          }),
        ),
        require_password_for_scheduled_meeting: t.Optional(
          t.Boolean({
            description: 'Require a passcode for meetings which have already been scheduled.\n',
          }),
        ),
        require_password_for_scheduled_webinar: t.Optional(
          t.Boolean({
            description: 'Require a passcode for webinars which have already been scheduled.\n',
          }),
        ),
        waiting_room: t.Optional(
          t.Boolean({
            description:
              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
          }),
        ),
        waiting_room_settings: t.Optional(
          t.Object(
            {
              participants_to_place_in_waiting_room: t.Optional(
                t.UnionEnum([0, 1, 2], {
                  description:
                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                  default: undefined,
                }),
              ),
              users_who_can_admit_participants_from_waiting_room: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                }),
              ),
              whitelisted_domains_for_waiting_room: t.Optional(
                t.String({
                  description:
                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                }),
              ),
            },
            { description: 'Specify the settings to be applied if waiting room is enabled.' },
          ),
        ),
        webinar_password: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
          }),
        ),
      }),
    ),
  },
  { title: 'Meeting/Webinar Security Settings' },
)

export const MeetingSettingsSchema = t.Object(
  {
    allow_multiple_devices: t.Optional(
      t.Boolean({
        description:
          'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    alternative_hosts: t.Optional(
      t.String({
        description:
          "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
      }),
    ),
    alternative_hosts_email_notification: t.Optional(
      t.Boolean({
        description:
          'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
        default: true,
      }),
    ),
    approval_type: t.Optional(
      t.UnionEnum([0, 1, 2], {
        description:
          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        default: 2,
      }),
    ),
    approved_or_denied_countries_or_regions: t.Optional(
      t.Object(
        {
          approved_list: t.Optional(
            t.Array(t.String(), {
              description:
                'List of countries/regions from where participants can join this meeting. ',
            }),
          ),
          denied_list: t.Optional(
            t.Array(t.String(), {
              description:
                'List of countries/regions from where participants can not join this meeting. ',
            }),
          ),
          enable: t.Optional(
            t.Boolean({
              description:
                '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
            }),
          ),
          method: t.Optional(
            t.UnionEnum(['approve', 'deny'], {
              description:
                'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
              default: undefined,
            }),
          ),
        },
        {
          description:
            'Approve or block users from specific regions/countries from joining this meeting. \n',
        },
      ),
    ),
    audio: t.Optional(
      t.UnionEnum(['both', 'telephony', 'voip'], {
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
        default: 'both',
      }),
    ),
    authentication_domains: t.Optional(
      t.String({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_exception: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({ format: 'email', description: 'Email address of the participant.' }),
          ),
          name: t.Optional(t.String({ description: 'Name of the participant.' })),
        }),
        {
          description:
            'The participants added here will receive unique meeting invite links and bypass authentication.',
        },
      ),
    ),
    authentication_name: t.Optional(
      t.String({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: t.Optional(
      t.String({ description: 'Meeting authentication option id.' }),
    ),
    auto_recording: t.Optional(
      t.UnionEnum(['local', 'cloud', 'none'], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        default: 'none',
      }),
    ),
    breakout_room: t.Optional(
      t.Object(
        {
          enable: t.Optional(
            t.Boolean({
              description:
                'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
            }),
          ),
          rooms: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                participants: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Email addresses of the participants who are to be assigned to the breakout room.',
                  }),
                ),
              }),
              { description: 'Create room(s).' },
            ),
          ),
        },
        {
          description:
            'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
        },
      ),
    ),
    close_registration: t.Optional(
      t.Boolean({ description: 'Close registration after event date', default: false }),
    ),
    cn_meeting: t.Optional(t.Boolean({ description: 'Host meeting in China.', default: false })),
    contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
    contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
    custom_keys: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(
            t.String({ maxLength: 64, description: 'Custom key associated with the user.' }),
          ),
          value: t.Optional(
            t.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the user.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
      ),
    ),
    encryption_type: t.Optional(
      t.UnionEnum(['enhanced_encryption', 'e2ee'], {
        description:
          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
        default: undefined,
      }),
    ),
    enforce_login: t.Optional(
      t.Boolean({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    enforce_login_domains: t.Optional(
      t.String({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    global_dial_in_countries: t.Optional(
      t.Array(t.String(), { description: 'List of global dial-in countries' }),
    ),
    global_dial_in_numbers: t.Optional(
      t.Array(
        t.Object({
          city: t.Optional(
            t.String({ description: 'City of the number, if any. For example, Chicago.' }),
          ),
          country: t.Optional(t.String({ description: 'Country code. For example, BR.' })),
          country_name: t.Optional(
            t.String({ description: 'Full name of country. For example, Brazil.' }),
          ),
          number: t.Optional(
            t.String({ description: 'Phone number. For example, +1 2332357613.' }),
          ),
          type: t.Optional(
            t.UnionEnum(['toll', 'tollfree'], {
              description: 'Type of number. ',
              default: undefined,
            }),
          ),
        }),
        { description: 'Global Dial-in Countries/Regions' },
      ),
    ),
    host_video: t.Optional(
      t.Boolean({ description: 'Start video when the host joins the meeting.' }),
    ),
    in_meeting: t.Optional(t.Boolean({ description: 'Host meeting in India.', default: false })),
    jbh_time: t.Optional(
      t.UnionEnum([0, 5, 10], {
        description:
          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
        default: undefined,
      }),
    ),
    join_before_host: t.Optional(
      t.Boolean({
        description:
          'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
        default: false,
      }),
    ),
    language_interpretation: t.Optional(
      t.Object({
        enable: t.Optional(t.Boolean()),
        interpreters: t.Optional(
          t.Array(
            t.Object({
              email: t.Optional(
                t.String({ format: 'email', description: 'Email address of the interpreter.' }),
              ),
              languages: t.Optional(
                t.String({
                  description:
                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                }),
              ),
            }),
            { description: 'Information associated with the interpreter.' },
          ),
        ),
      }),
    ),
    meeting_authentication: t.Optional(
      t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
    ),
    mute_upon_entry: t.Optional(
      t.Boolean({ description: 'Mute participants upon entry.', default: false }),
    ),
    participant_video: t.Optional(
      t.Boolean({ description: 'Start video when participants join the meeting.' }),
    ),
    registrants_confirmation_email: t.Optional(
      t.Boolean({
        description: 'Send confirmation email to registrants upon successful registration.',
      }),
    ),
    registrants_email_notification: t.Optional(
      t.Boolean({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registration_type: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description:
          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
        default: 1,
      }),
    ),
    show_share_button: t.Optional(
      t.Boolean({
        description:
          'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    use_pmi: t.Optional(
      t.Boolean({
        description:
          'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
        default: false,
      }),
    ),
    waiting_room: t.Optional(t.Boolean({ description: 'Enable waiting room', default: false })),
    watermark: t.Optional(
      t.Boolean({ description: 'Add watermark when viewing a shared screen.', default: false }),
    ),
  },
  { description: 'Meeting settings.' },
)

export const MeetingUpdateSchema = t.Object(
  {
    agenda: t.Optional(t.String({ maxLength: 2000, description: 'Meeting description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: t.Optional(
      t.String({
        maxLength: 10,
        description:
          'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              default: '1',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Intersect([
        t.Object(
          {
            allow_multiple_devices: t.Optional(
              t.Boolean({
                description:
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              }),
            ),
            alternative_hosts: t.Optional(
              t.String({
                description:
                  "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
              }),
            ),
            alternative_hosts_email_notification: t.Optional(
              t.Boolean({
                description:
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                default: true,
              }),
            ),
            approval_type: t.Optional(
              t.UnionEnum([0, 1, 2], {
                description:
                  'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            approved_or_denied_countries_or_regions: t.Optional(
              t.Object(
                {
                  approved_list: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'List of countries/regions from where participants can join this meeting. ',
                    }),
                  ),
                  denied_list: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'List of countries/regions from where participants can not join this meeting. ',
                    }),
                  ),
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                    }),
                  ),
                  method: t.Optional(
                    t.UnionEnum(['approve', 'deny'], {
                      description:
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      default: undefined,
                    }),
                  ),
                },
                {
                  description:
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                },
              ),
            ),
            audio: t.Optional(
              t.UnionEnum(['both', 'telephony', 'voip'], {
                description:
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                default: 'both',
              }),
            ),
            authentication_domains: t.Optional(
              t.String({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              }),
            ),
            authentication_exception: t.Optional(
              t.Array(
                t.Object({
                  email: t.Optional(
                    t.String({ format: 'email', description: 'Email address of the participant.' }),
                  ),
                  name: t.Optional(t.String({ description: 'Name of the participant.' })),
                }),
                {
                  description:
                    'The participants added here will receive unique meeting invite links and bypass authentication.',
                },
              ),
            ),
            authentication_name: t.Optional(
              t.String({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              }),
            ),
            authentication_option: t.Optional(
              t.String({ description: 'Meeting authentication option id.' }),
            ),
            auto_recording: t.Optional(
              t.UnionEnum(['local', 'cloud', 'none'], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            breakout_room: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                    }),
                  ),
                  rooms: t.Optional(
                    t.Array(
                      t.Object({
                        name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                        participants: t.Optional(
                          t.Array(t.String(), {
                            description:
                              'Email addresses of the participants who are to be assigned to the breakout room.',
                          }),
                        ),
                      }),
                      { description: 'Create room(s).' },
                    ),
                  ),
                },
                {
                  description:
                    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                },
              ),
            ),
            close_registration: t.Optional(
              t.Boolean({ description: 'Close registration after event date', default: false }),
            ),
            cn_meeting: t.Optional(
              t.Boolean({ description: 'Host meeting in China.', default: false }),
            ),
            contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
            contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
            custom_keys: t.Optional(
              t.Array(
                t.Object({
                  key: t.Optional(
                    t.String({
                      maxLength: 64,
                      description: 'Custom key associated with the user.',
                    }),
                  ),
                  value: t.Optional(
                    t.String({
                      maxLength: 256,
                      description: 'Value of the custom key associated with the user.',
                    }),
                  ),
                }),
                { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
              ),
            ),
            encryption_type: t.Optional(
              t.UnionEnum(['enhanced_encryption', 'e2ee'], {
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                default: undefined,
              }),
            ),
            enforce_login: t.Optional(
              t.Boolean({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              }),
            ),
            enforce_login_domains: t.Optional(
              t.String({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              }),
            ),
            global_dial_in_countries: t.Optional(
              t.Array(t.String(), { description: 'List of global dial-in countries' }),
            ),
            global_dial_in_numbers: t.Optional(
              t.Array(
                t.Object({
                  city: t.Optional(
                    t.String({ description: 'City of the number, if any. For example, Chicago.' }),
                  ),
                  country: t.Optional(t.String({ description: 'Country code. For example, BR.' })),
                  country_name: t.Optional(
                    t.String({ description: 'Full name of country. For example, Brazil.' }),
                  ),
                  number: t.Optional(
                    t.String({ description: 'Phone number. For example, +1 2332357613.' }),
                  ),
                  type: t.Optional(
                    t.UnionEnum(['toll', 'tollfree'], {
                      description: 'Type of number. ',
                      default: undefined,
                    }),
                  ),
                }),
                { description: 'Global Dial-in Countries/Regions' },
              ),
            ),
            host_video: t.Optional(
              t.Boolean({ description: 'Start video when the host joins the meeting.' }),
            ),
            in_meeting: t.Optional(
              t.Boolean({ description: 'Host meeting in India.', default: false }),
            ),
            jbh_time: t.Optional(
              t.UnionEnum([0, 5, 10], {
                description:
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                default: undefined,
              }),
            ),
            join_before_host: t.Optional(
              t.Boolean({
                description:
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                default: false,
              }),
            ),
            language_interpretation: t.Optional(
              t.Object({
                enable: t.Optional(t.Boolean()),
                interpreters: t.Optional(
                  t.Array(
                    t.Object({
                      email: t.Optional(
                        t.String({
                          format: 'email',
                          description: 'Email address of the interpreter.',
                        }),
                      ),
                      languages: t.Optional(
                        t.String({
                          description:
                            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                        }),
                      ),
                    }),
                    { description: 'Information associated with the interpreter.' },
                  ),
                ),
              }),
            ),
            meeting_authentication: t.Optional(
              t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
            ),
            mute_upon_entry: t.Optional(
              t.Boolean({ description: 'Mute participants upon entry.', default: false }),
            ),
            participant_video: t.Optional(
              t.Boolean({ description: 'Start video when participants join the meeting.' }),
            ),
            registrants_confirmation_email: t.Optional(
              t.Boolean({
                description: 'Send confirmation email to registrants upon successful registration.',
              }),
            ),
            registrants_email_notification: t.Optional(
              t.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registration_type: t.Optional(
              t.UnionEnum([1, 2, 3], {
                description:
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                default: 1,
              }),
            ),
            show_share_button: t.Optional(
              t.Boolean({
                description:
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              }),
            ),
            use_pmi: t.Optional(
              t.Boolean({
                description:
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                default: false,
              }),
            ),
            waiting_room: t.Optional(
              t.Boolean({ description: 'Enable waiting room', default: false }),
            ),
            watermark: t.Optional(
              t.Boolean({
                description: 'Add watermark when viewing a shared screen.',
                default: false,
              }),
            ),
          },
          { description: 'Meeting settings.' },
        ),
        t.Object({
          registrants_confirmation_email: t.Optional(
            t.Boolean({ description: 'Send confirmation Email to Registrants' }),
          ),
        }),
      ]),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
      }),
    ),
    template_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type' })),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([1, 2, 3, 8], {
        description:
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
        default: 2,
      }),
    ),
  },
  { description: 'Base object for sessions.' },
)

export const OccurrenceSchema = t.Object(
  {
    duration: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Duration.' })),
    occurrence_id: t.Optional(
      t.String({
        description:
          'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
      }),
    ),
    start_time: t.Optional(t.Date({ description: 'Start time.' })),
    status: t.Optional(t.String({ description: 'Occurrence status.' })),
  },
  { description: 'Occurence object. This object is only returned for Recurring Webinars.' },
)

export const OccurrencesSchema = t.Array(
  t.Object(
    {
      duration: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Duration.' })),
      occurrence_id: t.Optional(
        t.String({
          description:
            'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
        }),
      ),
      start_time: t.Optional(t.Date({ description: 'Start time.' })),
      status: t.Optional(t.String({ description: 'Occurrence status.' })),
    },
    { description: 'Occurence object. This object is only returned for Recurring Webinars.' },
  ),
  { description: 'Array of occurrence objects.' },
)

export const PACSchema = t.Object(
  {
    conference_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Conference ID.' }),
    ),
    dedicated_dial_in_number: t.Optional(
      t.Array(
        t.Object({
          country: t.Optional(t.String({ description: 'Country code.' })),
          number: t.Optional(t.String({ description: 'Dial-in number: length is less than 16.' })),
        }),
        { description: 'List of dedicated dial-in numbers.' },
      ),
    ),
    global_dial_in_numbers: t.Optional(
      t.Array(
        t.Object({
          country: t.Optional(t.String({ description: 'Country code.' })),
          number: t.Optional(t.String({ description: 'Dial-in number: length is less than 16.' })),
        }),
        { description: 'List of global dial-in numbers.' },
      ),
    ),
    listen_only_password: t.Optional(
      t.String({
        maxLength: 6,
        description: 'Listen-Only passcode: numeric value - length is less than 6.',
      }),
    ),
    participant_password: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 6,
        description: 'Participant passcode: numeric value - length is less than 6.',
      }),
    ),
  },
  { title: 'PAC Accounts List', description: 'List of PAC accounts.' },
)

export const PaginationSchema = t.Object(
  {
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 300,
        description: 'The number of records returned with a single API call.',
        default: 30,
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of all the records available across pages.',
      }),
    ),
  },
  { description: 'Pagination Object.' },
)

export const PaginationTokenSchema = t.Object(
  {
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 300,
        description: 'The number of records returned within a single API call.',
        default: 30,
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of all records available across pages.',
      }),
    ),
  },
  { description: 'Pagination object.' },
)

export const PaginationToken4IMChatSchema = t.Object(
  {
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 300,
        description: 'The amount of records returns within a single API call. ',
        default: 30,
      }),
    ),
  },
  { description: 'Pagination object.' },
)

export const PaginationToken4QosSchema = t.Object(
  {
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({ maximum: 10, description: 'The number of items per page.', default: 1 }),
    ),
    total_records: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of all records available across pages.',
      }),
    ),
  },
  { description: 'Pagination object.' },
)

export const PanelistSchema = t.Object(
  {
    email: t.Optional(t.String({ format: 'email', description: "Panelist's email." })),
    name: t.Optional(t.String({ description: "Panelist's full name." })),
  },
  { description: 'Panelist base object.' },
)

export const PanelistListSchema = t.Object(
  {
    panelists: t.Optional(
      t.Array(
        t.Intersect([
          t.Object({ id: t.Optional(t.String({ description: "Panelist's ID." })) }),
          t.Object(
            {
              email: t.Optional(t.String({ format: 'email', description: "Panelist's email." })),
              name: t.Optional(t.String({ description: "Panelist's full name." })),
            },
            { description: 'Panelist base object.' },
          ),
          t.Object({ join_url: t.Optional(t.String({ description: 'Join URL.' })) }),
        ]),
        { description: 'List of panelist objects.' },
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total records.' }),
    ),
  },
  { title: 'Panelist List', description: 'List of panelists.' },
)

export const PhonePlanSchema = t.Object(
  {
    plan_base: t.Optional(
      t.Object(
        {
          callout_countries: t.Optional(
            t.String({
              description:
                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
            }),
          ),
          type: t.Optional(
            t.String({
              description:
                'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
            }),
          ),
        },
        { description: 'Additional phone base plans.' },
      ),
    ),
    plan_calling: t.Optional(
      t.Array(
        t.Object({
          hosts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(
            t.String({
              description:
                'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
            }),
          ),
        }),
        { description: 'Additional phone calling plans.' },
      ),
    ),
    plan_number: t.Optional(
      t.Array(
        t.Object({
          hosts: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(
            t.String({
              description:
                'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
            }),
          ),
        }),
        { description: 'Additional phone number plans.' },
      ),
    ),
  },
  { title: 'PhonePlan', description: 'Phone Plan Object' },
)

export const PollSchema = t.Object(
  {
    questions: t.Optional(
      t.Array(
        t.Object({
          answers: t.Optional(t.Array(t.String(), { description: 'Answers to the questions' })),
          name: t.Optional(t.String({ description: 'Question to be asked to the attendees.' })),
          type: t.Optional(
            t.UnionEnum(['single', 'multiple'], {
              description:
                'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
              default: undefined,
            }),
          ),
        }),
        { description: 'Array of Polls' },
      ),
    ),
    title: t.Optional(t.String({ description: 'Title for the poll.' })),
  },
  { title: 'Poll', description: 'Poll' },
)

export const PollListSchema = t.Object({
  polls: t.Optional(
    t.Array(
      t.Intersect([
        t.Object({
          id: t.Optional(t.String({ description: 'ID of Poll' })),
          status: t.Optional(
            t.UnionEnum(['notstart', 'started', 'ended', 'sharing'], {
              description:
                'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
              default: undefined,
            }),
          ),
        }),
        t.Object(
          {
            questions: t.Optional(
              t.Array(
                t.Object({
                  answers: t.Optional(
                    t.Array(t.String(), { description: 'Answers to the questions' }),
                  ),
                  name: t.Optional(
                    t.String({ description: 'Question to be asked to the attendees.' }),
                  ),
                  type: t.Optional(
                    t.UnionEnum(['single', 'multiple'], {
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                      default: undefined,
                    }),
                  ),
                }),
                { description: 'Array of Polls' },
              ),
            ),
            title: t.Optional(t.String({ description: 'Title for the poll.' })),
          },
          { title: 'Poll', description: 'Poll' },
        ),
      ]),
      { description: 'Array of Polls' },
    ),
  ),
  total_records: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of all records available across pages',
    }),
  ),
})

export const ProfileSchema = t.Object(
  {
    recording_storage_location: t.Optional(
      t.Object({
        allowed_values: t.Optional(
          t.Array(t.String(), {
            description:
              'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
          }),
        ),
        value: t.Optional(t.String({ description: 'Abbreviated country code.' })),
      }),
    ),
  },
  { title: 'Profile' },
)

export const QOSAudioSchema = t.Object(
  {
    avg_loss: t.Optional(
      t.String({
        description:
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
      }),
    ),
    bitrate: t.Optional(
      t.String({
        description:
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
      }),
    ),
    jitter: t.Optional(
      t.String({
        description:
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
      }),
    ),
    latency: t.Optional(
      t.String({
        description:
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
      }),
    ),
    max_loss: t.Optional(
      t.String({
        description:
          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
      }),
    ),
  },
  { title: 'QOS Object', description: 'Quality of Service object.' },
)

export const QOSParticipantSchema = t.Object(
  {
    device: t.Optional(
      t.String({
        description: 'The type of device using which the participant joined the meeting.',
      }),
    ),
    domain: t.Optional(t.String({ description: "Participant's PC domain." })),
    harddisk_id: t.Optional(t.String({ description: "Participant's hard disk ID." })),
    ip_address: t.Optional(t.String({ description: "Participant's IP address." })),
    join_time: t.Optional(
      t.Date({ description: 'The time at which participant joined the meeting.' }),
    ),
    leave_time: t.Optional(
      t.Date({ description: 'The time at which participant left the meeting.' }),
    ),
    location: t.Optional(t.String({ description: "Participant's location." })),
    mac_addr: t.Optional(t.String({ description: "Participant's MAC address." })),
    pc_name: t.Optional(t.String({ description: "Participant's PC name." })),
    user_id: t.Optional(t.String({ format: 'uuid', description: 'Participant ID.' })),
    user_name: t.Optional(t.String({ description: 'Participant display name.' })),
    user_qos: t.Optional(
      t.Array(
        t.Object({
          as_device_from_crc: t.Optional(
            t.Object(
              {
                avg_loss: t.Optional(
                  t.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: t.Optional(
                  t.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: t.Optional(
                  t.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: t.Optional(
                  t.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: t.Optional(
                  t.String({
                    description:
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              {
                description:
                  'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
              },
            ),
          ),
          as_device_to_crc: t.Optional(
            t.Object(
              {
                avg_loss: t.Optional(
                  t.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: t.Optional(
                  t.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: t.Optional(
                  t.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: t.Optional(
                  t.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: t.Optional(
                  t.String({
                    description:
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              {
                description:
                  'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
              },
            ),
          ),
          as_input: t.Optional(
            t.Intersect(
              [
                t.Object(
                  {
                    avg_loss: t.Optional(
                      t.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: t.Optional(
                      t.String({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: t.Optional(
                      t.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: t.Optional(
                      t.String({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: t.Optional(
                      t.String({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  },
                  { title: 'QOS Object', description: 'Quality of Service object.' },
                ),
                t.Object({
                  frame_rate: t.Optional(
                    t.String({
                      description:
                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    }),
                  ),
                  resolution: t.Optional(
                    t.String({
                      description:
                        'The number of pixels in each dimension that can be displayed by your video camera.',
                    }),
                  ),
                }),
              ],
              { title: 'QOS Object', description: 'Quality of service object.' },
            ),
          ),
          as_output: t.Optional(
            t.Intersect(
              [
                t.Object(
                  {
                    avg_loss: t.Optional(
                      t.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: t.Optional(
                      t.String({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: t.Optional(
                      t.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: t.Optional(
                      t.String({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: t.Optional(
                      t.String({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  },
                  { title: 'QOS Object', description: 'Quality of Service object.' },
                ),
                t.Object({
                  frame_rate: t.Optional(
                    t.String({
                      description:
                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    }),
                  ),
                  resolution: t.Optional(
                    t.String({
                      description:
                        'The number of pixels in each dimension that can be displayed by your video camera.',
                    }),
                  ),
                }),
              ],
              { title: 'QOS Object', description: 'Quality of service object.' },
            ),
          ),
          audio_device_from_crc: t.Optional(
            t.Object(
              {
                avg_loss: t.Optional(
                  t.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: t.Optional(
                  t.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: t.Optional(
                  t.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: t.Optional(
                  t.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: t.Optional(
                  t.String({
                    description:
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              {
                description:
                  'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
              },
            ),
          ),
          audio_device_to_crc: t.Optional(
            t.Object(
              {
                avg_loss: t.Optional(
                  t.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: t.Optional(
                  t.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: t.Optional(
                  t.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: t.Optional(
                  t.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: t.Optional(
                  t.String({
                    description:
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              {
                description:
                  'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
              },
            ),
          ),
          audio_input: t.Optional(
            t.Object(
              {
                avg_loss: t.Optional(
                  t.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: t.Optional(
                  t.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: t.Optional(
                  t.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: t.Optional(
                  t.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: t.Optional(
                  t.String({
                    description:
                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              { title: 'QOS Object', description: 'Quality of Service object.' },
            ),
          ),
          audio_output: t.Optional(
            t.Object(
              {
                avg_loss: t.Optional(
                  t.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: t.Optional(
                  t.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: t.Optional(
                  t.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: t.Optional(
                  t.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: t.Optional(
                  t.String({
                    description:
                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              { title: 'QOS Object', description: 'Quality of Service object.' },
            ),
          ),
          cpu_usage: t.Optional(
            t.Object({
              system_max_cpu_usage: t.Optional(
                t.String({ description: 'System Maximum CPU Usage' }),
              ),
              zoom_avg_cpu_usage: t.Optional(t.String({ description: 'Zoom Average CPU Usage' })),
              zoom_max_cpu_usage: t.Optional(t.String({ description: 'Zoom Maximum CPU Usage' })),
              zoom_min_cpu_usage: t.Optional(t.String({ description: 'Zoom Minimum CPU Usage' })),
            }),
          ),
          date_time: t.Optional(t.Date({ description: 'Date-time of QOS' })),
          video_device_from_crc: t.Optional(
            t.Object(
              {
                avg_loss: t.Optional(
                  t.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: t.Optional(
                  t.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: t.Optional(
                  t.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: t.Optional(
                  t.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: t.Optional(
                  t.String({
                    description:
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              {
                description:
                  'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
              },
            ),
          ),
          video_device_to_crc: t.Optional(
            t.Object(
              {
                avg_loss: t.Optional(
                  t.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: t.Optional(
                  t.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: t.Optional(
                  t.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: t.Optional(
                  t.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: t.Optional(
                  t.String({
                    description:
                      'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              {
                description:
                  'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
              },
            ),
          ),
          video_input: t.Optional(
            t.Intersect(
              [
                t.Object(
                  {
                    avg_loss: t.Optional(
                      t.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: t.Optional(
                      t.String({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: t.Optional(
                      t.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: t.Optional(
                      t.String({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: t.Optional(
                      t.String({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  },
                  { title: 'QOS Object', description: 'Quality of Service object.' },
                ),
                t.Object({
                  frame_rate: t.Optional(
                    t.String({
                      description:
                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    }),
                  ),
                  resolution: t.Optional(
                    t.String({
                      description:
                        'The number of pixels in each dimension that can be displayed by your video camera.',
                    }),
                  ),
                }),
              ],
              { title: 'QOS Object', description: 'Quality of service object.' },
            ),
          ),
          video_output: t.Optional(
            t.Intersect(
              [
                t.Object(
                  {
                    avg_loss: t.Optional(
                      t.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: t.Optional(
                      t.String({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: t.Optional(
                      t.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: t.Optional(
                      t.String({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: t.Optional(
                      t.String({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  },
                  { title: 'QOS Object', description: 'Quality of Service object.' },
                ),
                t.Object({
                  frame_rate: t.Optional(
                    t.String({
                      description:
                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    }),
                  ),
                  resolution: t.Optional(
                    t.String({
                      description:
                        'The number of pixels in each dimension that can be displayed by your video camera.',
                    }),
                  ),
                }),
              ],
              { title: 'QOS Object', description: 'Quality of service object.' },
            ),
          ),
        }),
        { description: 'Quality of service provided to the user.' },
      ),
    ),
    version: t.Optional(t.String({ description: "Participant's Zoom Client version." })),
  },
  { title: 'Participant QOS', description: 'Participant QOS.' },
)

export const QOSParticipantListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_size: t.Optional(
          t.Integer({ maximum: 10, description: 'The number of items per page.', default: 1 }),
        ),
        total_records: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'The number of all records available across pages.',
          }),
        ),
      },
      { description: 'Pagination object.' },
    ),
    t.Object({
      participants: t.Optional(
        t.Array(
          t.Object(
            {
              device: t.Optional(
                t.String({
                  description: 'The type of device using which the participant joined the meeting.',
                }),
              ),
              domain: t.Optional(t.String({ description: "Participant's PC domain." })),
              harddisk_id: t.Optional(t.String({ description: "Participant's hard disk ID." })),
              ip_address: t.Optional(t.String({ description: "Participant's IP address." })),
              join_time: t.Optional(
                t.Date({ description: 'The time at which participant joined the meeting.' }),
              ),
              leave_time: t.Optional(
                t.Date({ description: 'The time at which participant left the meeting.' }),
              ),
              location: t.Optional(t.String({ description: "Participant's location." })),
              mac_addr: t.Optional(t.String({ description: "Participant's MAC address." })),
              pc_name: t.Optional(t.String({ description: "Participant's PC name." })),
              user_id: t.Optional(t.String({ format: 'uuid', description: 'Participant ID.' })),
              user_name: t.Optional(t.String({ description: 'Participant display name.' })),
              user_qos: t.Optional(
                t.Array(
                  t.Object({
                    as_device_from_crc: t.Optional(
                      t.Object(
                        {
                          avg_loss: t.Optional(
                            t.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: t.Optional(
                            t.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: t.Optional(
                            t.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: t.Optional(
                            t.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: t.Optional(
                            t.String({
                              description:
                                'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        {
                          description:
                            'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                        },
                      ),
                    ),
                    as_device_to_crc: t.Optional(
                      t.Object(
                        {
                          avg_loss: t.Optional(
                            t.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: t.Optional(
                            t.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: t.Optional(
                            t.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: t.Optional(
                            t.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: t.Optional(
                            t.String({
                              description:
                                'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        {
                          description:
                            'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                        },
                      ),
                    ),
                    as_input: t.Optional(
                      t.Intersect(
                        [
                          t.Object(
                            {
                              avg_loss: t.Optional(
                                t.String({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: t.Optional(
                                t.String({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: t.Optional(
                                t.String({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: t.Optional(
                                t.String({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: t.Optional(
                                t.String({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            },
                            { title: 'QOS Object', description: 'Quality of Service object.' },
                          ),
                          t.Object({
                            frame_rate: t.Optional(
                              t.String({
                                description:
                                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              }),
                            ),
                            resolution: t.Optional(
                              t.String({
                                description:
                                  'The number of pixels in each dimension that can be displayed by your video camera.',
                              }),
                            ),
                          }),
                        ],
                        { title: 'QOS Object', description: 'Quality of service object.' },
                      ),
                    ),
                    as_output: t.Optional(
                      t.Intersect(
                        [
                          t.Object(
                            {
                              avg_loss: t.Optional(
                                t.String({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: t.Optional(
                                t.String({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: t.Optional(
                                t.String({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: t.Optional(
                                t.String({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: t.Optional(
                                t.String({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            },
                            { title: 'QOS Object', description: 'Quality of Service object.' },
                          ),
                          t.Object({
                            frame_rate: t.Optional(
                              t.String({
                                description:
                                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              }),
                            ),
                            resolution: t.Optional(
                              t.String({
                                description:
                                  'The number of pixels in each dimension that can be displayed by your video camera.',
                              }),
                            ),
                          }),
                        ],
                        { title: 'QOS Object', description: 'Quality of service object.' },
                      ),
                    ),
                    audio_device_from_crc: t.Optional(
                      t.Object(
                        {
                          avg_loss: t.Optional(
                            t.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: t.Optional(
                            t.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: t.Optional(
                            t.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: t.Optional(
                            t.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: t.Optional(
                            t.String({
                              description:
                                'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        {
                          description:
                            'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                        },
                      ),
                    ),
                    audio_device_to_crc: t.Optional(
                      t.Object(
                        {
                          avg_loss: t.Optional(
                            t.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: t.Optional(
                            t.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: t.Optional(
                            t.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: t.Optional(
                            t.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: t.Optional(
                            t.String({
                              description:
                                'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        {
                          description:
                            'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                        },
                      ),
                    ),
                    audio_input: t.Optional(
                      t.Object(
                        {
                          avg_loss: t.Optional(
                            t.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: t.Optional(
                            t.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: t.Optional(
                            t.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: t.Optional(
                            t.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: t.Optional(
                            t.String({
                              description:
                                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        { title: 'QOS Object', description: 'Quality of Service object.' },
                      ),
                    ),
                    audio_output: t.Optional(
                      t.Object(
                        {
                          avg_loss: t.Optional(
                            t.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: t.Optional(
                            t.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: t.Optional(
                            t.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: t.Optional(
                            t.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: t.Optional(
                            t.String({
                              description:
                                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        { title: 'QOS Object', description: 'Quality of Service object.' },
                      ),
                    ),
                    cpu_usage: t.Optional(
                      t.Object({
                        system_max_cpu_usage: t.Optional(
                          t.String({ description: 'System Maximum CPU Usage' }),
                        ),
                        zoom_avg_cpu_usage: t.Optional(
                          t.String({ description: 'Zoom Average CPU Usage' }),
                        ),
                        zoom_max_cpu_usage: t.Optional(
                          t.String({ description: 'Zoom Maximum CPU Usage' }),
                        ),
                        zoom_min_cpu_usage: t.Optional(
                          t.String({ description: 'Zoom Minimum CPU Usage' }),
                        ),
                      }),
                    ),
                    date_time: t.Optional(t.Date({ description: 'Date-time of QOS' })),
                    video_device_from_crc: t.Optional(
                      t.Object(
                        {
                          avg_loss: t.Optional(
                            t.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: t.Optional(
                            t.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: t.Optional(
                            t.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: t.Optional(
                            t.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: t.Optional(
                            t.String({
                              description:
                                'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        {
                          description:
                            'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                        },
                      ),
                    ),
                    video_device_to_crc: t.Optional(
                      t.Object(
                        {
                          avg_loss: t.Optional(
                            t.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: t.Optional(
                            t.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: t.Optional(
                            t.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: t.Optional(
                            t.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: t.Optional(
                            t.String({
                              description:
                                'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        {
                          description:
                            'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                        },
                      ),
                    ),
                    video_input: t.Optional(
                      t.Intersect(
                        [
                          t.Object(
                            {
                              avg_loss: t.Optional(
                                t.String({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: t.Optional(
                                t.String({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: t.Optional(
                                t.String({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: t.Optional(
                                t.String({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: t.Optional(
                                t.String({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            },
                            { title: 'QOS Object', description: 'Quality of Service object.' },
                          ),
                          t.Object({
                            frame_rate: t.Optional(
                              t.String({
                                description:
                                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              }),
                            ),
                            resolution: t.Optional(
                              t.String({
                                description:
                                  'The number of pixels in each dimension that can be displayed by your video camera.',
                              }),
                            ),
                          }),
                        ],
                        { title: 'QOS Object', description: 'Quality of service object.' },
                      ),
                    ),
                    video_output: t.Optional(
                      t.Intersect(
                        [
                          t.Object(
                            {
                              avg_loss: t.Optional(
                                t.String({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: t.Optional(
                                t.String({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: t.Optional(
                                t.String({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: t.Optional(
                                t.String({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: t.Optional(
                                t.String({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            },
                            { title: 'QOS Object', description: 'Quality of Service object.' },
                          ),
                          t.Object({
                            frame_rate: t.Optional(
                              t.String({
                                description:
                                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              }),
                            ),
                            resolution: t.Optional(
                              t.String({
                                description:
                                  'The number of pixels in each dimension that can be displayed by your video camera.',
                              }),
                            ),
                          }),
                        ],
                        { title: 'QOS Object', description: 'Quality of service object.' },
                      ),
                    ),
                  }),
                  { description: 'Quality of service provided to the user.' },
                ),
              ),
              version: t.Optional(t.String({ description: "Participant's Zoom Client version." })),
            },
            { title: 'Participant QOS', description: 'Participant QOS.' },
          ),
          { description: 'Array of user objects.' },
        ),
      ),
    }),
  ],
  { title: 'Participant QOS List', description: 'Participant QOS list.' },
)

export const QOSVideoSchema = t.Intersect(
  [
    t.Object(
      {
        avg_loss: t.Optional(
          t.String({
            description:
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
          }),
        ),
        bitrate: t.Optional(
          t.String({
            description:
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
          }),
        ),
        jitter: t.Optional(
          t.String({
            description:
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
          }),
        ),
        latency: t.Optional(
          t.String({
            description:
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
          }),
        ),
        max_loss: t.Optional(
          t.String({
            description:
              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
          }),
        ),
      },
      { title: 'QOS Object', description: 'Quality of Service object.' },
    ),
    t.Object({
      frame_rate: t.Optional(
        t.String({
          description:
            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
        }),
      ),
      resolution: t.Optional(
        t.String({
          description:
            'The number of pixels in each dimension that can be displayed by your video camera.',
        }),
      ),
    }),
  ],
  { title: 'QOS Object', description: 'Quality of service object.' },
)

export const QoSPhoneSchema = t.Object(
  {
    avg_loss: t.Optional(
      t.String({
        description:
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
      }),
    ),
    bitrate: t.Optional(
      t.String({
        description:
          'The number of bits per second that can be transmitted along a digital network.',
      }),
    ),
    jitter: t.Optional(
      t.String({ description: 'The variation in the delay of received packets.' }),
    ),
    max_loss: t.Optional(
      t.String({
        description:
          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
      }),
    ),
    mos: t.Optional(
      t.String({
        description:
          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
      }),
    ),
    network_delay: t.Optional(
      t.String({
        description:
          'The amount of time it takes for a VoIP packet to travel from one point to another.',
      }),
    ),
  },
  { title: 'QoS Phone', description: 'Quality of Service object.' },
)

export const RecordingSchema = t.Object(
  {
    deleted_time: t.Optional(
      t.String({
        description:
          'The time at which recording was deleted. Returned in the response only for trash query.',
      }),
    ),
    download_url: t.Optional(
      t.String({
        description:
          "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
      }),
    ),
    file_size: t.Optional(t.Number({ description: 'The recording file size.' })),
    file_type: t.Optional(
      t.String({
        description:
          'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
      }),
    ),
    id: t.Optional(
      t.String({
        description: 'The recording file ID. Included in the response of general query.',
      }),
    ),
    meeting_id: t.Optional(t.String({ description: 'The meeting ID. ' })),
    play_url: t.Optional(
      t.String({ description: 'The URL using which a recording file can be played.' }),
    ),
    recording_end: t.Optional(
      t.String({ description: 'The recording end time. Response in general query.' }),
    ),
    recording_start: t.Optional(t.String({ description: 'The recording start time.' })),
    recording_type: t.Optional(
      t.String({
        description:
          'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
      }),
    ),
    status: t.Optional(t.Literal('completed', { description: 'The recording status.' })),
  },
  { description: 'Recording file object.' },
)

export const RecordingListSchema = t.Object({
  recording_files: t.Optional(
    t.Array(
      t.Object(
        {
          deleted_time: t.Optional(
            t.String({
              description:
                'The time at which recording was deleted. Returned in the response only for trash query.',
            }),
          ),
          download_url: t.Optional(
            t.String({
              description:
                "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
            }),
          ),
          file_size: t.Optional(t.Number({ description: 'The recording file size.' })),
          file_type: t.Optional(
            t.String({
              description:
                'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
            }),
          ),
          id: t.Optional(
            t.String({
              description: 'The recording file ID. Included in the response of general query.',
            }),
          ),
          meeting_id: t.Optional(t.String({ description: 'The meeting ID. ' })),
          play_url: t.Optional(
            t.String({ description: 'The URL using which a recording file can be played.' }),
          ),
          recording_end: t.Optional(
            t.String({ description: 'The recording end time. Response in general query.' }),
          ),
          recording_start: t.Optional(t.String({ description: 'The recording start time.' })),
          recording_type: t.Optional(
            t.String({
              description:
                'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
            }),
          ),
          status: t.Optional(t.Literal('completed', { description: 'The recording status.' })),
        },
        { description: 'Recording file object.' },
      ),
      { title: 'Recording file List', description: 'List of recording file.' },
    ),
  ),
})

export const RecordingMeetingSchema = t.Intersect(
  [
    t.Object({
      account_id: t.Optional(t.String({ description: 'Unique Identifier of the user account.' })),
      duration: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
      ),
      host_id: t.Optional(t.String({ description: 'ID of the user set as host of meeting.' })),
      id: t.Optional(t.String({ description: 'Meeting ID - also known as the meeting number.' })),
      recording_count: t.Optional(
        t.String({
          description: 'Number of recording files returned in the response of this API call.',
        }),
      ),
      start_time: t.Optional(t.Date({ description: 'The time at which the meeting started.' })),
      topic: t.Optional(t.String({ description: 'Meeting topic.' })),
      total_size: t.Optional(t.String({ description: 'Total size of the recording.' })),
      type: t.Optional(
        t.String({
          description:
            'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        }),
      ),
      uuid: t.Optional(
        t.String({
          description:
            'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
        }),
      ),
    }),
    t.Object({
      recording_files: t.Optional(
        t.Array(
          t.Object(
            {
              deleted_time: t.Optional(
                t.String({
                  description:
                    'The time at which recording was deleted. Returned in the response only for trash query.',
                }),
              ),
              download_url: t.Optional(
                t.String({
                  description:
                    "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                }),
              ),
              file_size: t.Optional(t.Number({ description: 'The recording file size.' })),
              file_type: t.Optional(
                t.String({
                  description:
                    'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                }),
              ),
              id: t.Optional(
                t.String({
                  description: 'The recording file ID. Included in the response of general query.',
                }),
              ),
              meeting_id: t.Optional(t.String({ description: 'The meeting ID. ' })),
              play_url: t.Optional(
                t.String({ description: 'The URL using which a recording file can be played.' }),
              ),
              recording_end: t.Optional(
                t.String({ description: 'The recording end time. Response in general query.' }),
              ),
              recording_start: t.Optional(t.String({ description: 'The recording start time.' })),
              recording_type: t.Optional(
                t.String({
                  description:
                    'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                }),
              ),
              status: t.Optional(t.Literal('completed', { description: 'The recording status.' })),
            },
            { description: 'Recording file object.' },
          ),
          { title: 'Recording file List', description: 'List of recording file.' },
        ),
      ),
    }),
  ],
  { description: 'The recording meeting object.' },
)

export const RecordingMeetingListSchema = t.Intersect(
  [
    t.Object(
      {
        from: t.Optional(t.Date({ description: 'Start Date.' })),
        to: t.Optional(t.Date({ description: 'End Date.' })),
      },
      { description: 'DateTime Object.' },
    ),
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned within a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of all records available across pages.',
          }),
        ),
      },
      { description: 'Pagination object.' },
    ),
    t.Object({
      meetings: t.Optional(
        t.Array(
          t.Intersect(
            [
              t.Object({
                account_id: t.Optional(
                  t.String({ description: 'Unique Identifier of the user account.' }),
                ),
                duration: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
                ),
                host_id: t.Optional(
                  t.String({ description: 'ID of the user set as host of meeting.' }),
                ),
                id: t.Optional(
                  t.String({ description: 'Meeting ID - also known as the meeting number.' }),
                ),
                recording_count: t.Optional(
                  t.String({
                    description:
                      'Number of recording files returned in the response of this API call.',
                  }),
                ),
                start_time: t.Optional(
                  t.Date({ description: 'The time at which the meeting started.' }),
                ),
                topic: t.Optional(t.String({ description: 'Meeting topic.' })),
                total_size: t.Optional(t.String({ description: 'Total size of the recording.' })),
                type: t.Optional(
                  t.String({
                    description:
                      'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                  }),
                ),
                uuid: t.Optional(
                  t.String({
                    description:
                      'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                  }),
                ),
              }),
              t.Object({
                recording_files: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        deleted_time: t.Optional(
                          t.String({
                            description:
                              'The time at which recording was deleted. Returned in the response only for trash query.',
                          }),
                        ),
                        download_url: t.Optional(
                          t.String({
                            description:
                              "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                          }),
                        ),
                        file_size: t.Optional(
                          t.Number({ description: 'The recording file size.' }),
                        ),
                        file_type: t.Optional(
                          t.String({
                            description:
                              'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                          }),
                        ),
                        id: t.Optional(
                          t.String({
                            description:
                              'The recording file ID. Included in the response of general query.',
                          }),
                        ),
                        meeting_id: t.Optional(t.String({ description: 'The meeting ID. ' })),
                        play_url: t.Optional(
                          t.String({
                            description: 'The URL using which a recording file can be played.',
                          }),
                        ),
                        recording_end: t.Optional(
                          t.String({
                            description: 'The recording end time. Response in general query.',
                          }),
                        ),
                        recording_start: t.Optional(
                          t.String({ description: 'The recording start time.' }),
                        ),
                        recording_type: t.Optional(
                          t.String({
                            description:
                              'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                          }),
                        ),
                        status: t.Optional(
                          t.Literal('completed', { description: 'The recording status.' }),
                        ),
                      },
                      { description: 'Recording file object.' },
                    ),
                    { title: 'Recording file List', description: 'List of recording file.' },
                  ),
                ),
              }),
            ],
            { description: 'The recording meeting object.' },
          ),
          { title: 'Recording List', description: 'List of recordings.' },
        ),
      ),
    }),
  ],
  { title: 'Recording List', description: 'List of recordings.' },
)

export const RecordingRegistrantListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      registrants: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ id: t.Optional(t.String()) }),
            t.Object(
              {
                address: t.Optional(t.String({ description: "Registrant's address." })),
                city: t.Optional(t.String({ description: "Registrant's city." })),
                comments: t.Optional(
                  t.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: t.Optional(
                  t.Array(
                    t.Object(
                      { title: t.Optional(t.String()), value: t.Optional(t.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: t.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: t.Optional(t.String({ description: "Registrant's Industry." })),
                job_title: t.Optional(t.String({ description: "Registrant's job title." })),
                last_name: t.Optional(
                  t.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: t.Optional(
                  t.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: t.Optional(t.String({ description: "Registrant's Organization." })),
                phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: t.Optional(
                  t.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: t.Optional(
                  t.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: t.Optional(t.String({ description: "Registrant's State/Province." })),
                zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
          ]),
          { description: 'List of Registrant objects' },
        ),
      ),
    }),
  ],
  { title: 'Recording Registration List', description: 'List of Recording Registration' },
)

export const RecordingRegistrantQuestionsSchema = t.Object(
  {
    custom_questions: t.Optional(
      t.Array(
        t.Object({
          answers: t.Optional(
            t.Array(t.String(), {
              description:
                'Answer choices for the question. Can not be used with Short answer type.',
            }),
          ),
          required: t.Optional(
            t.Boolean({
              description:
                'State whether registrants are required to answer custom questions or not.',
            }),
          ),
          title: t.Optional(t.String({ description: 'Title of the question.' })),
          type: t.Optional(
            t.UnionEnum(['short', 'single', 'multiple'], {
              description: 'The type of registration question and answers.',
              default: undefined,
            }),
          ),
        }),
        { description: 'Array of Registrant Custom Questions' },
      ),
    ),
    questions: t.Optional(
      t.Array(
        t.Object({
          field_name: t.Optional(
            t.UnionEnum(
              [
                'last_name',
                'address',
                'city',
                'country',
                'zip',
                'state',
                'phone',
                'industry',
                'org',
                'job_title',
                'purchasing_time_frame',
                'role_in_purchase_process',
                'no_of_employees',
                'comments',
              ],
              { description: 'Field name.', default: undefined },
            ),
          ),
          required: t.Optional(
            t.Boolean({
              description:
                'State whether the field is required to be answered by the registrant or not.',
            }),
          ),
        }),
        { description: 'Array of Registrant Questions' },
      ),
    ),
  },
  { title: 'Recording Registrant Questions', description: 'Recording Registrant Questions' },
)

export const RecordingRegistrantStatusSchema = t.Object(
  {
    action: t.UnionEnum(['approve', 'deny'], { default: undefined }),
    registrants: t.Optional(
      t.Array(t.Object({ id: t.Optional(t.String()) }), { description: 'List of registrants' }),
    ),
  },
  { description: 'Registrant Status' },
)

export const RecordingSettingsSchema = t.Object(
  {
    approval_type: t.Optional(
      t.UnionEnum([0, 1, 2], {
        description:
          'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
        default: undefined,
      }),
    ),
    authentication_domains: t.Optional(t.String({ description: 'Authentication domains.' })),
    authentication_option: t.Optional(t.String({ description: 'Authentication Options.' })),
    on_demand: t.Optional(
      t.Boolean({
        description: 'Determine whether registration  isrequired to view the recording.',
      }),
    ),
    password: t.Optional(
      t.String({
        minLength: 8,
        maxLength: 10,
        description:
          'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      }),
    ),
    recording_authentication: t.Optional(
      t.Boolean({ description: 'Only authenticated users can view.' }),
    ),
    send_email_to_host: t.Optional(
      t.Boolean({
        description:
          'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
      }),
    ),
    share_recording: t.Optional(
      t.UnionEnum(['publicly', 'internally', 'none'], {
        description: 'Determine how the meeting recording is shared.',
        default: undefined,
      }),
    ),
    show_social_share_buttons: t.Optional(
      t.Boolean({
        description:
          'Show social share buttons on registration page. This applies for On-demand recordings only.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Name of the recording.' })),
    viewer_download: t.Optional(
      t.Boolean({
        description: 'Determine whether a viewer can download the recording file or not.',
      }),
    ),
  },
  { title: 'Recording settings' },
)

export const RecurrenceSchema = t.Object(
  {
    end_date_time: t.Optional(
      t.Date({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: t.Optional(
      t.Integer({
        maximum: 365,
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
        default: 1,
      }),
    ),
    monthly_day: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
        default: 1,
      }),
    ),
    monthly_week: t.Optional(
      t.UnionEnum([-1, 1, 2, 3, 4], {
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
        default: undefined,
      }),
    ),
    monthly_week_day: t.Optional(
      t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
        default: undefined,
      }),
    ),
    repeat_interval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: t.UnionEnum([1, 2, 3], {
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
      default: undefined,
    }),
    weekly_days: t.Optional(
      t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
        default: '1',
      }),
    ),
  },
  {
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  },
)

export const RegistrantSchema = t.Object(
  {
    address: t.Optional(t.String({ description: "Registrant's address." })),
    city: t.Optional(t.String({ description: "Registrant's city." })),
    comments: t.Optional(
      t.String({
        description:
          'A field that allows registrants to provide any questions or comments that they might have.',
      }),
    ),
    country: t.Optional(
      t.String({
        description:
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
      }),
    ),
    custom_questions: t.Optional(
      t.Array(
        t.Object(
          { title: t.Optional(t.String()), value: t.Optional(t.String()) },
          { description: 'Custom Question.' },
        ),
        { description: 'Custom questions.' },
      ),
    ),
    email: t.String({ maxLength: 128, description: 'A valid email address of the registrant.' }),
    first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
    industry: t.Optional(t.String({ description: "Registrant's Industry." })),
    job_title: t.Optional(t.String({ description: "Registrant's job title." })),
    last_name: t.Optional(t.String({ maxLength: 64, description: "Registrant's last name." })),
    no_of_employees: t.Optional(
      t.String({
        description:
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
      }),
    ),
    org: t.Optional(t.String({ description: "Registrant's Organization." })),
    phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
    purchasing_time_frame: t.Optional(
      t.String({
        description:
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
      }),
    ),
    role_in_purchase_process: t.Optional(
      t.String({
        description:
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
      }),
    ),
    state: t.Optional(t.String({ description: "Registrant's State/Province." })),
    zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
  },
  { description: 'Registrant base object.' },
)

export const RegistrantListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      registrants: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ id: t.Optional(t.String({ description: 'Registrant ID.' })) }),
            t.Object(
              {
                address: t.Optional(t.String({ description: "Registrant's address." })),
                city: t.Optional(t.String({ description: "Registrant's city." })),
                comments: t.Optional(
                  t.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: t.Optional(
                  t.Array(
                    t.Object(
                      { title: t.Optional(t.String()), value: t.Optional(t.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: t.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: t.Optional(t.String({ description: "Registrant's Industry." })),
                job_title: t.Optional(t.String({ description: "Registrant's job title." })),
                last_name: t.Optional(
                  t.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: t.Optional(
                  t.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: t.Optional(t.String({ description: "Registrant's Organization." })),
                phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: t.Optional(
                  t.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: t.Optional(
                  t.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: t.Optional(t.String({ description: "Registrant's State/Province." })),
                zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
            t.Object({
              create_time: t.Optional(
                t.Date({ description: 'The time at which the registrant registered.' }),
              ),
              join_url: t.Optional(
                t.String({
                  description: 'The URL using which an approved registrant can join the webinar.',
                }),
              ),
              status: t.Optional(
                t.String({
                  description:
                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                }),
              ),
            }),
          ]),
          { description: 'List of registrant objects.' },
        ),
      ),
    }),
  ],
  { title: 'Registration List', description: 'List of users.' },
)

export const RegistrantStatusSchema = t.Object({
  action: t.UnionEnum(['approve', 'cancel', 'deny'], {
    description:
      "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
    default: undefined,
  }),
  registrants: t.Optional(
    t.Array(t.Object({ email: t.Optional(t.String()), id: t.Optional(t.String()) }), {
      description: 'List of registrants.',
    }),
  ),
})

export const RoleListSchema = t.Object({
  roles: t.Optional(
    t.Array(
      t.Object({
        description: t.Optional(t.String({ description: 'Role Description' })),
        id: t.Optional(t.String({ description: 'Role Id' })),
        name: t.Optional(t.String({ description: 'Role Name' })),
        total_members: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Total members in this role' }),
        ),
      }),
      { description: 'List of Roles objects' },
    ),
  ),
  total_records: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of all records available across pages',
    }),
  ),
})

export const RoleMembersAddSchema = t.Object(
  {
    members: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({
              description:
                'User email address. Must have id or email, if given id, the email is ignored.',
            }),
          ),
          id: t.Optional(t.String({ description: 'User ID' })),
        }),
        { description: "List of Role's members" },
      ),
    ),
  },
  { title: 'Add Role Members', description: 'Add Role Members' },
)

export const RoleMembersListSchema = t.Object(
  {
    members: t.Optional(
      t.Array(
        t.Object({
          department: t.Optional(t.String({ description: 'Member Department' })),
          email: t.Optional(t.String({ description: 'Member Email' })),
          first_name: t.Optional(t.String({ description: 'Member First Name' })),
          id: t.Optional(t.String({ description: 'Member ID' })),
          last_name: t.Optional(t.String({ description: 'Member Last Name' })),
          type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Member Type' })),
        }),
        { description: 'List of a Role Members' },
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of pages returned for the request made.',
      }),
    ),
    page_number: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number of the current results.',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 300,
        description: 'The number of records returned within a single API call.',
        default: 30,
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of all the records available across pages.',
      }),
    ),
  },
  { title: 'Role Members List', description: 'List of a Role Members' },
)

export const SessionSchema = t.Object(
  {
    agenda: t.Optional(t.String({ description: 'Meeting description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              default: '1',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          allow_multiple_devices: t.Optional(
            t.Boolean({
              description:
                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          alternative_hosts: t.Optional(
            t.String({
              description:
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
            }),
          ),
          alternative_hosts_email_notification: t.Optional(
            t.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: t.Optional(
            t.UnionEnum([0, 1, 2], {
              description:
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: t.Optional(
            t.Object(
              {
                approved_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: t.Optional(
                  t.UnionEnum(['approve', 'deny'], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    default: undefined,
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip'], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: t.Optional(
            t.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_exception: t.Optional(
            t.Array(
              t.Object({
                email: t.Optional(
                  t.String({ format: 'email', description: 'Email address of the participant.' }),
                ),
                name: t.Optional(t.String({ description: 'Name of the participant.' })),
              }),
              {
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              },
            ),
          ),
          authentication_name: t.Optional(
            t.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: t.Optional(
            t.String({ description: 'Meeting authentication option id.' }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: t.Optional(
                  t.Array(
                    t.Object({
                      name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                      participants: t.Optional(
                        t.Array(t.String(), {
                          description:
                            'Email addresses of the participants who are to be assigned to the breakout room.',
                        }),
                      ),
                    }),
                    { description: 'Create room(s).' },
                  ),
                ),
              },
              {
                description:
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
              },
            ),
          ),
          close_registration: t.Optional(
            t.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
          contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
          custom_keys: t.Optional(
            t.Array(
              t.Object({
                key: t.Optional(
                  t.String({ maxLength: 64, description: 'Custom key associated with the user.' }),
                ),
                value: t.Optional(
                  t.String({
                    maxLength: 256,
                    description: 'Value of the custom key associated with the user.',
                  }),
                ),
              }),
              { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
            ),
          ),
          encryption_type: t.Optional(
            t.UnionEnum(['enhanced_encryption', 'e2ee'], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              default: undefined,
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          global_dial_in_countries: t.Optional(
            t.Array(t.String(), { description: 'List of global dial-in countries' }),
          ),
          global_dial_in_numbers: t.Optional(
            t.Array(
              t.Object({
                city: t.Optional(
                  t.String({ description: 'City of the number, if any. For example, Chicago.' }),
                ),
                country: t.Optional(t.String({ description: 'Country code. For example, BR.' })),
                country_name: t.Optional(
                  t.String({ description: 'Full name of country. For example, Brazil.' }),
                ),
                number: t.Optional(
                  t.String({ description: 'Phone number. For example, +1 2332357613.' }),
                ),
                type: t.Optional(
                  t.UnionEnum(['toll', 'tollfree'], {
                    description: 'Type of number. ',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'Global Dial-in Countries/Regions' },
            ),
          ),
          host_video: t.Optional(
            t.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: t.Optional(
            t.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: t.Optional(
            t.UnionEnum([0, 5, 10], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              default: undefined,
            }),
          ),
          join_before_host: t.Optional(
            t.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              default: false,
            }),
          ),
          language_interpretation: t.Optional(
            t.Object({
              enable: t.Optional(t.Boolean()),
              interpreters: t.Optional(
                t.Array(
                  t.Object({
                    email: t.Optional(
                      t.String({
                        format: 'email',
                        description: 'Email address of the interpreter.',
                      }),
                    ),
                    languages: t.Optional(
                      t.String({
                        description:
                          'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                      }),
                    ),
                  }),
                  { description: 'Information associated with the interpreter.' },
                ),
              ),
            }),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
          ),
          mute_upon_entry: t.Optional(
            t.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: t.Optional(
            t.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_confirmation_email: t.Optional(
            t.Boolean({
              description: 'Send confirmation email to registrants upon successful registration.',
            }),
          ),
          registrants_email_notification: t.Optional(
            t.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: t.Optional(
            t.Boolean({
              description:
                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          use_pmi: t.Optional(
            t.Boolean({
              description:
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: t.Optional(
            t.Boolean({ description: 'Enable waiting room', default: false }),
          ),
          watermark: t.Optional(
            t.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type' })),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([1, 2, 3, 8], {
        description:
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        default: 2,
      }),
    ),
  },
  { description: 'Base object for sessions.' },
)

export const SessionUpdateSchema = t.Object(
  {
    agenda: t.Optional(t.String({ maxLength: 2000, description: 'Meeting description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: t.Optional(
      t.String({
        maxLength: 10,
        description:
          'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              default: '1',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Intersect([
        t.Object(
          {
            allow_multiple_devices: t.Optional(
              t.Boolean({
                description:
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              }),
            ),
            alternative_hosts: t.Optional(
              t.String({
                description:
                  "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
              }),
            ),
            alternative_hosts_email_notification: t.Optional(
              t.Boolean({
                description:
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                default: true,
              }),
            ),
            approval_type: t.Optional(
              t.UnionEnum([0, 1, 2], {
                description:
                  'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            approved_or_denied_countries_or_regions: t.Optional(
              t.Object(
                {
                  approved_list: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'List of countries/regions from where participants can join this meeting. ',
                    }),
                  ),
                  denied_list: t.Optional(
                    t.Array(t.String(), {
                      description:
                        'List of countries/regions from where participants can not join this meeting. ',
                    }),
                  ),
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                    }),
                  ),
                  method: t.Optional(
                    t.UnionEnum(['approve', 'deny'], {
                      description:
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                      default: undefined,
                    }),
                  ),
                },
                {
                  description:
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                },
              ),
            ),
            audio: t.Optional(
              t.UnionEnum(['both', 'telephony', 'voip'], {
                description:
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                default: 'both',
              }),
            ),
            authentication_domains: t.Optional(
              t.String({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              }),
            ),
            authentication_exception: t.Optional(
              t.Array(
                t.Object({
                  email: t.Optional(
                    t.String({ format: 'email', description: 'Email address of the participant.' }),
                  ),
                  name: t.Optional(t.String({ description: 'Name of the participant.' })),
                }),
                {
                  description:
                    'The participants added here will receive unique meeting invite links and bypass authentication.',
                },
              ),
            ),
            authentication_name: t.Optional(
              t.String({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              }),
            ),
            authentication_option: t.Optional(
              t.String({ description: 'Meeting authentication option id.' }),
            ),
            auto_recording: t.Optional(
              t.UnionEnum(['local', 'cloud', 'none'], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            breakout_room: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                    }),
                  ),
                  rooms: t.Optional(
                    t.Array(
                      t.Object({
                        name: t.Optional(t.String({ description: 'Name of the breakout room.' })),
                        participants: t.Optional(
                          t.Array(t.String(), {
                            description:
                              'Email addresses of the participants who are to be assigned to the breakout room.',
                          }),
                        ),
                      }),
                      { description: 'Create room(s).' },
                    ),
                  ),
                },
                {
                  description:
                    'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
                },
              ),
            ),
            close_registration: t.Optional(
              t.Boolean({ description: 'Close registration after event date', default: false }),
            ),
            cn_meeting: t.Optional(
              t.Boolean({ description: 'Host meeting in China.', default: false }),
            ),
            contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
            contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
            custom_keys: t.Optional(
              t.Array(
                t.Object({
                  key: t.Optional(
                    t.String({
                      maxLength: 64,
                      description: 'Custom key associated with the user.',
                    }),
                  ),
                  value: t.Optional(
                    t.String({
                      maxLength: 256,
                      description: 'Value of the custom key associated with the user.',
                    }),
                  ),
                }),
                { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
              ),
            ),
            encryption_type: t.Optional(
              t.UnionEnum(['enhanced_encryption', 'e2ee'], {
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
                default: undefined,
              }),
            ),
            enforce_login: t.Optional(
              t.Boolean({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              }),
            ),
            enforce_login_domains: t.Optional(
              t.String({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              }),
            ),
            global_dial_in_countries: t.Optional(
              t.Array(t.String(), { description: 'List of global dial-in countries' }),
            ),
            global_dial_in_numbers: t.Optional(
              t.Array(
                t.Object({
                  city: t.Optional(
                    t.String({ description: 'City of the number, if any. For example, Chicago.' }),
                  ),
                  country: t.Optional(t.String({ description: 'Country code. For example, BR.' })),
                  country_name: t.Optional(
                    t.String({ description: 'Full name of country. For example, Brazil.' }),
                  ),
                  number: t.Optional(
                    t.String({ description: 'Phone number. For example, +1 2332357613.' }),
                  ),
                  type: t.Optional(
                    t.UnionEnum(['toll', 'tollfree'], {
                      description: 'Type of number. ',
                      default: undefined,
                    }),
                  ),
                }),
                { description: 'Global Dial-in Countries/Regions' },
              ),
            ),
            host_video: t.Optional(
              t.Boolean({ description: 'Start video when the host joins the meeting.' }),
            ),
            in_meeting: t.Optional(
              t.Boolean({ description: 'Host meeting in India.', default: false }),
            ),
            jbh_time: t.Optional(
              t.UnionEnum([0, 5, 10], {
                description:
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
                default: undefined,
              }),
            ),
            join_before_host: t.Optional(
              t.Boolean({
                description:
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                default: false,
              }),
            ),
            language_interpretation: t.Optional(
              t.Object({
                enable: t.Optional(t.Boolean()),
                interpreters: t.Optional(
                  t.Array(
                    t.Object({
                      email: t.Optional(
                        t.String({
                          format: 'email',
                          description: 'Email address of the interpreter.',
                        }),
                      ),
                      languages: t.Optional(
                        t.String({
                          description:
                            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                        }),
                      ),
                    }),
                    { description: 'Information associated with the interpreter.' },
                  ),
                ),
              }),
            ),
            meeting_authentication: t.Optional(
              t.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
            ),
            mute_upon_entry: t.Optional(
              t.Boolean({ description: 'Mute participants upon entry.', default: false }),
            ),
            participant_video: t.Optional(
              t.Boolean({ description: 'Start video when participants join the meeting.' }),
            ),
            registrants_confirmation_email: t.Optional(
              t.Boolean({
                description: 'Send confirmation email to registrants upon successful registration.',
              }),
            ),
            registrants_email_notification: t.Optional(
              t.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registration_type: t.Optional(
              t.UnionEnum([1, 2, 3], {
                description:
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                default: 1,
              }),
            ),
            show_share_button: t.Optional(
              t.Boolean({
                description:
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              }),
            ),
            use_pmi: t.Optional(
              t.Boolean({
                description:
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                default: false,
              }),
            ),
            waiting_room: t.Optional(
              t.Boolean({ description: 'Enable waiting room', default: false }),
            ),
            watermark: t.Optional(
              t.Boolean({
                description: 'Add watermark when viewing a shared screen.',
                default: false,
              }),
            ),
          },
          { description: 'Meeting settings.' },
        ),
        t.Object({
          registrants_confirmation_email: t.Optional(
            t.Boolean({ description: 'Send confirmation Email to Registrants' }),
          ),
        }),
      ]),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
      }),
    ),
    template_id: t.Optional(
      t.String({
        description:
          'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type' })),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([1, 2, 3, 8], {
        description:
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
        default: 2,
      }),
    ),
  },
  { description: 'Base object for sessions.' },
)

export const SessionWebinarSchema = t.Object(
  {
    agenda: t.Optional(t.String({ description: 'Webinar description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Webinar duration (minutes). Used for scheduled webinars only.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.String({
              description:
                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
            }),
          ),
        },
        {
          title: 'Recurrence Webinar',
          description:
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          allow_multiple_devices: t.Optional(
            t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
          ),
          alternative_hosts: t.Optional(
            t.String({
              description: 'Alternative host emails or IDs. Multiple values separated by comma.',
            }),
          ),
          approval_type: t.Optional(
            t.UnionEnum([0, 1, 2], {
              description:
                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          attendees_and_panelists_reminder_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send reminder email to attendees and panelists.' },
            ),
          ),
          audio: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip'], {
              description: 'Determine how participants can join the audio portion of the webinar.',
              default: 'both',
            }),
          ),
          authentication_domains: t.Optional(
            t.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_name: t.Optional(
            t.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: t.Optional(
            t.String({ description: 'Webinar authentication option id.' }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          close_registration: t.Optional(
            t.Boolean({ description: 'Close registration after event date.' }),
          ),
          contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
          contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
          email_language: t.Optional(
            t.String({
              description:
                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          follow_up_absentees_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send follow-up email to absentees.' },
            ),
          ),
          follow_up_attendees_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send follow-up email to attendees.' },
            ),
          ),
          global_dial_in_countries: t.Optional(
            t.Array(t.String(), { description: 'List of global dial-in countries' }),
          ),
          hd_video: t.Optional(t.Boolean({ description: 'Default to HD video.', default: false })),
          host_video: t.Optional(
            t.Boolean({ description: 'Start video when host joins webinar.' }),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
          ),
          notify_registrants: t.Optional(
            t.Boolean({
              description:
                'Send notification email to registrants when the host updates a webinar.',
            }),
          ),
          on_demand: t.Optional(
            t.Boolean({ description: 'Make the webinar on-demand', default: false }),
          ),
          panelists_invitation_email_notification: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
            }),
          ),
          panelists_video: t.Optional(
            t.Boolean({ description: 'Start video when panelists join webinar.' }),
          ),
          post_webinar_survey: t.Optional(
            t.Boolean({
              description:
                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
            }),
          ),
          practice_session: t.Optional(
            t.Boolean({ description: 'Enable practice session.', default: false }),
          ),
          question_and_answer: t.Optional(
            t.Object(
              {
                allow_anonymous_questions: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  }),
                ),
                answer_questions: t.Optional(
                  t.UnionEnum(['only', 'all'], {
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    default: undefined,
                  }),
                ),
                attendees_can_comment: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  }),
                ),
                attendees_can_upvote: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  }),
                ),
                enable: t.Optional(
                  t.Boolean({
                    description:
                      "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                  }),
                ),
              },
              {
                description:
                  "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
              },
            ),
          ),
          registrants_confirmation_email: t.Optional(
            t.Boolean({ description: 'Send confirmation email to registrants' }),
          ),
          registrants_email_notification: t.Optional(
            t.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registrants_restrict_number: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 20000,
              description:
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              default: 0,
            }),
          ),
          registration_type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              default: 1,
            }),
          ),
          show_share_button: t.Optional(
            t.Boolean({ description: 'Show social share buttons on the registration page.' }),
          ),
          survey_url: t.Optional(t.String({ description: 'Survey url for post webinar survey' })),
        },
        { description: 'Webinar settings.' },
      ),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Webinar topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type' })),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([5, 6, 9], {
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { description: 'Base webinar object for sessions.' },
)

export const SessionWebinarUpdateSchema = t.Object(
  {
    agenda: t.Optional(t.String({ description: 'Webinar description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Webinar duration (minutes). Used for scheduled webinar only.',
      }),
    ),
    password: t.Optional(
      t.String({
        maxLength: 10,
        description:
          '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              default: '1',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Intersect([
        t.Object(
          {
            allow_multiple_devices: t.Optional(
              t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
            ),
            alternative_hosts: t.Optional(
              t.String({
                description: 'Alternative host emails or IDs. Multiple values separated by comma.',
              }),
            ),
            approval_type: t.Optional(
              t.UnionEnum([0, 1, 2], {
                description:
                  '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            attendees_and_panelists_reminder_email_notification: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Send reminder email to attendees and panelists.' },
              ),
            ),
            audio: t.Optional(
              t.UnionEnum(['both', 'telephony', 'voip'], {
                description:
                  'Determine how participants can join the audio portion of the webinar.',
                default: 'both',
              }),
            ),
            authentication_domains: t.Optional(
              t.String({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              }),
            ),
            authentication_name: t.Optional(
              t.String({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              }),
            ),
            authentication_option: t.Optional(
              t.String({ description: 'Webinar authentication option id.' }),
            ),
            auto_recording: t.Optional(
              t.UnionEnum(['local', 'cloud', 'none'], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            close_registration: t.Optional(
              t.Boolean({ description: 'Close registration after event date.' }),
            ),
            contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
            contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
            email_language: t.Optional(
              t.String({
                description:
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
              }),
            ),
            enforce_login: t.Optional(
              t.Boolean({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              }),
            ),
            enforce_login_domains: t.Optional(
              t.String({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              }),
            ),
            follow_up_absentees_email_notification: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Send follow-up email to absentees.' },
              ),
            ),
            follow_up_attendees_email_notification: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Send follow-up email to attendees.' },
              ),
            ),
            global_dial_in_countries: t.Optional(
              t.Array(t.String(), { description: 'List of global dial-in countries' }),
            ),
            hd_video: t.Optional(
              t.Boolean({ description: 'Default to HD video.', default: false }),
            ),
            host_video: t.Optional(
              t.Boolean({ description: 'Start video when host joins webinar.' }),
            ),
            meeting_authentication: t.Optional(
              t.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
            ),
            notify_registrants: t.Optional(
              t.Boolean({
                description:
                  'Send notification email to registrants when the host updates a webinar.',
              }),
            ),
            on_demand: t.Optional(
              t.Boolean({ description: 'Make the webinar on-demand', default: false }),
            ),
            panelists_invitation_email_notification: t.Optional(
              t.Boolean({
                description:
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
              }),
            ),
            panelists_video: t.Optional(
              t.Boolean({ description: 'Start video when panelists join webinar.' }),
            ),
            post_webinar_survey: t.Optional(
              t.Boolean({
                description:
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
              }),
            ),
            practice_session: t.Optional(
              t.Boolean({ description: 'Enable practice session.', default: false }),
            ),
            question_and_answer: t.Optional(
              t.Object(
                {
                  allow_anonymous_questions: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                    }),
                  ),
                  answer_questions: t.Optional(
                    t.UnionEnum(['only', 'all'], {
                      description:
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                      default: undefined,
                    }),
                  ),
                  attendees_can_comment: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                    }),
                  ),
                  attendees_can_upvote: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                    }),
                  ),
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                    }),
                  ),
                },
                {
                  description:
                    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                },
              ),
            ),
            registrants_confirmation_email: t.Optional(
              t.Boolean({ description: 'Send confirmation email to registrants' }),
            ),
            registrants_email_notification: t.Optional(
              t.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registrants_restrict_number: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 20000,
                description:
                  'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                default: 0,
              }),
            ),
            registration_type: t.Optional(
              t.UnionEnum([1, 2, 3], {
                description:
                  'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                default: 1,
              }),
            ),
            show_share_button: t.Optional(
              t.Boolean({ description: 'Show social share buttons on the registration page.' }),
            ),
            survey_url: t.Optional(t.String({ description: 'Survey url for post webinar survey' })),
          },
          { description: 'Webinar settings.' },
        ),
        t.Object({
          registrants_confirmation_email: t.Optional(
            t.Boolean({ description: 'Send confirmation email to registrants.' }),
          ),
        }),
      ]),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Webinar topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type' })),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([5, 6, 9], {
        description:
          'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { description: 'Base webinar object for sessions.' },
)

export const SettingsUpdateTelephonySchema = t.Object(
  {
    audio_conference_info: t.Optional(
      t.String({ maxLength: 2048, description: 'Third party audio conference info.', default: '' }),
    ),
    show_international_numbers_link: t.Optional(
      t.Boolean({ description: 'Show the international numbers link on the invitation email.' }),
    ),
    telephony_regions: t.Optional(
      t.Object(
        {
          selection_values: t.Optional(
            t.Array(t.String(), {
              description:
                'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
            }),
          ),
        },
        {
          description:
            'Indicates where most of the participants call into or call from duriing a meeting.',
        },
      ),
    ),
    third_party_audio: t.Optional(t.Boolean({ description: 'Third party audio conference.' })),
  },
  { title: 'Telephony update settings: Meeting settings' },
)

export const TSPSchema = t.Object(
  {
    conference_code: t.String({
      minLength: 1,
      maxLength: 16,
      description: 'Conference code: numeric value, length is less than 16.',
    }),
    dial_in_numbers: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String({ maxLength: 6, description: 'Country code.' })),
          country_label: t.Optional(
            t.String({
              maxLength: 10,
              description: 'Country Label, if passed, will display in place of code.',
            }),
          ),
          number: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 16,
              description: 'Dial-in number: length is less than 16.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum(['toll', 'tollfree', 'media_link'], {
              description:
                'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
              default: undefined,
            }),
          ),
        }),
        { description: 'List of dial in numbers.' },
      ),
    ),
    leader_pin: t.String({
      minLength: 1,
      maxLength: 16,
      description: 'Leader PIN: numeric value, length is less than 16.',
    }),
    tsp_bridge: t.Optional(
      t.UnionEnum(['US_TSP_TB', 'EU_TSP_TB'], {
        description: 'Telephony bridge',
        default: undefined,
      }),
    ),
  },
  { title: 'TSP Accounts List', description: 'List of TSP accounts.' },
)

export const TrackingFieldSchema = t.Object(
  {
    field: t.Optional(t.String({ description: 'Label/ Name for the tracking field.' })),
    recommended_values: t.Optional(
      t.Array(t.String(), { description: 'Array of recommended values' }),
    ),
    required: t.Optional(t.Boolean({ description: 'Tracking Field Required' })),
    visible: t.Optional(t.Boolean({ description: 'Tracking Field Visible' })),
  },
  { title: 'Tracking Field', description: 'Tracking Field' },
)

export const TrackingFieldListSchema = t.Object({
  total_records: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of all records available across pages',
    }),
  ),
  tracking_fields: t.Optional(
    t.Array(
      t.Intersect([
        t.Object({ id: t.Optional(t.String({ description: 'ID of Tracking Field' })) }),
        t.Object(
          {
            field: t.Optional(t.String({ description: 'Label/ Name for the tracking field.' })),
            recommended_values: t.Optional(
              t.Array(t.String(), { description: 'Array of recommended values' }),
            ),
            required: t.Optional(t.Boolean({ description: 'Tracking Field Required' })),
            visible: t.Optional(t.Boolean({ description: 'Tracking Field Visible' })),
          },
          { title: 'Tracking Field', description: 'Tracking Field' },
        ),
      ]),
      { description: 'Array of Tracking Fields' },
    ),
  ),
})

export const UserSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ description: 'User create time.' })),
    dept: t.Optional(t.String({ description: 'Department.' })),
    email: t.String({ description: "User's email address.", default: 'john.doe@email.com' }),
    first_name: t.Optional(t.String({ maxLength: 64, description: "User's first name." })),
    last_client_version: t.Optional(t.String({ description: 'User last login client version.' })),
    last_login_time: t.Optional(t.Date({ description: 'User last login time.' })),
    last_name: t.Optional(t.String({ maxLength: 64, description: "User's last name." })),
    pmi: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Personal meeting ID.',
      }),
    ),
    role_name: t.Optional(
      t.String({
        description:
          "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
      }),
    ),
    timezone: t.Optional(t.String({ description: 'The time zone of the user.' })),
    type: t.UnionEnum([1, 2, 3, 99], {
      description:
        "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
      default: undefined,
    }),
    use_pmi: t.Optional(
      t.Boolean({ description: 'Use Personal Meeting ID for instant meetings.', default: false }),
    ),
  },
  { description: 'The user object represents a specific user on Zoom.' },
)

export const UserAssistantsListSchema = t.Object(
  {
    assistants: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(t.String({ description: "Assistant's email address." })),
          id: t.Optional(t.String({ description: "Assistant's user ID." })),
        }),
        { description: "List of User's assistants." },
      ),
    ),
  },
  { title: 'User assistants List', description: "List of user's assistants." },
)

export const UserListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      users: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ id: t.Optional(t.String({ description: 'User ID.' })) }),
            t.Object(
              {
                created_at: t.Optional(t.Date({ description: 'User create time.' })),
                dept: t.Optional(t.String({ description: 'Department.' })),
                email: t.String({
                  description: "User's email address.",
                  default: 'john.doe@email.com',
                }),
                first_name: t.Optional(
                  t.String({ maxLength: 64, description: "User's first name." }),
                ),
                last_client_version: t.Optional(
                  t.String({ description: 'User last login client version.' }),
                ),
                last_login_time: t.Optional(t.Date({ description: 'User last login time.' })),
                last_name: t.Optional(
                  t.String({ maxLength: 64, description: "User's last name." }),
                ),
                pmi: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    description: 'Personal meeting ID.',
                  }),
                ),
                role_name: t.Optional(
                  t.String({
                    description:
                      "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
                  }),
                ),
                timezone: t.Optional(t.String({ description: 'The time zone of the user.' })),
                type: t.UnionEnum([1, 2, 3, 99], {
                  description:
                    "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
                  default: undefined,
                }),
                use_pmi: t.Optional(
                  t.Boolean({
                    description: 'Use Personal Meeting ID for instant meetings.',
                    default: false,
                  }),
                ),
              },
              { description: 'The user object represents a specific user on Zoom.' },
            ),
            t.Object({
              group_ids: t.Optional(t.Array(t.String())),
              im_group_ids: t.Optional(t.Array(t.String())),
            }),
          ]),
          { description: 'List of user objects.' },
        ),
      ),
    }),
  ],
  { title: 'User List', description: 'List of users.' },
)

export const UserPermissionsSchema = t.Object(
  { permissions: t.Optional(t.Array(t.String(), { description: 'List of user permissions.' })) },
  { description: '' },
)

export const UserSchedulersListSchema = t.Object(
  {
    schedulers: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(t.String({ description: 'Email address of the scheduler.' })),
          id: t.Optional(
            t.String({ description: 'Unique Identifier (User ID) of the Scheduler.' }),
          ),
          pmi: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              description: 'PMI of the meeting host in long (int64) format.',
            }),
          ),
        }),
        { description: 'List of users for whom the current user can schedule meetings.' },
      ),
    ),
  },
  { title: 'User schedulers List', description: "List of user's schedulers." },
)

export const UserSettingsSchema = t.Object(
  {
    email_notification: t.Optional(
      t.Object(
        {
          alternative_host_reminder: t.Optional(
            t.Boolean({
              description: 'When an alternative host is set or removed from a meeting.',
              default: false,
            }),
          ),
          cancel_meeting_reminder: t.Optional(
            t.Boolean({ description: 'When a meeting is cancelled.', default: false }),
          ),
          jbh_reminder: t.Optional(
            t.Boolean({ description: 'When attendees join meeting before host.', default: false }),
          ),
          schedule_for_reminder: t.Optional(
            t.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              default: false,
            }),
          ),
        },
        { title: 'User settings: Notification settings', description: '' },
      ),
    ),
    feature: t.Optional(
      t.Object(
        {
          cn_meeting: t.Optional(t.Boolean({ description: 'Host meeting in China.' })),
          in_meeting: t.Optional(t.Boolean({ description: 'Host meeting in India.' })),
          large_meeting: t.Optional(t.Boolean({ description: 'Large meeting feature.' })),
          large_meeting_capacity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
            }),
          ),
          meeting_capacity: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'User’s meeting capacity.' }),
          ),
          webinar: t.Optional(t.Boolean({ description: 'Webinar feature.' })),
          webinar_capacity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
            }),
          ),
          zoom_phone: t.Optional(t.Boolean({ description: 'Zoom phone feature.' })),
        },
        { title: 'User settings: Feature settings', description: '' },
      ),
    ),
    in_meeting: t.Optional(
      t.Object(
        {
          allow_live_streaming: t.Optional(t.Boolean({ description: 'Allow live streaming.' })),
          annotation: t.Optional(
            t.Boolean({
              description: 'Allow participants to use annotation tools.',
              default: false,
            }),
          ),
          attendee_on_hold: t.Optional(
            t.Boolean({
              description:
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              default: false,
            }),
          ),
          auto_saving_chat: t.Optional(
            t.Boolean({ description: 'Auto save all in-meeting chats.', default: false }),
          ),
          breakout_room: t.Optional(
            t.Boolean({
              description: 'Allow host to split meeting participants into separate breakout rooms.',
              default: false,
            }),
          ),
          chat: t.Optional(
            t.Boolean({
              description: 'Enable chat during meeting for all participants.',
              default: false,
            }),
          ),
          closed_caption: t.Optional(
            t.Boolean({ description: 'Enable closed captions.', default: false }),
          ),
          co_host: t.Optional(
            t.Boolean({ description: 'Allow the host to add co-hosts.', default: false }),
          ),
          custom_data_center_regions: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
            }),
          ),
          custom_live_streaming_service: t.Optional(
            t.Boolean({ description: 'Allow custom live streaming.' }),
          ),
          custom_service_instructions: t.Optional(
            t.String({ description: 'Custom service instructions.' }),
          ),
          data_center_regions: t.Optional(
            t.UnionEnum(['HK', 'AU', 'IN', 'TY', 'CN', 'US', 'CA', 'DE', 'NL', 'LA'], {
              description:
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              default: undefined,
            }),
          ),
          e2e_encryption: t.Optional(
            t.Boolean({
              description:
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
            }),
          ),
          entry_exit_chime: t.Optional(
            t.UnionEnum(['host', 'all', 'none'], {
              description:
                'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
              default: 'all',
            }),
          ),
          far_end_camera_control: t.Optional(
            t.Boolean({
              description: 'Allow another user to take control of the camera.',
              default: false,
            }),
          ),
          feedback: t.Optional(
            t.Boolean({
              description: 'Enable option to send feedback to Zoom at the end of the meeting.',
              default: false,
            }),
          ),
          file_transfer: t.Optional(
            t.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
            }),
          ),
          group_hd: t.Optional(
            t.Boolean({ description: 'Enable group HD video.', default: false }),
          ),
          non_verbal_feedback: t.Optional(
            t.Boolean({
              description: 'Enable non-verbal feedback through screens.',
              default: false,
            }),
          ),
          polling: t.Optional(
            t.Boolean({ description: 'Add polls to the meeting controls.', default: false }),
          ),
          private_chat: t.Optional(
            t.Boolean({
              description: 'Enable 1:1 private chat between participants during meetings.',
              default: false,
            }),
          ),
          record_play_voice: t.Optional(
            t.Boolean({ description: 'Record and play their own voice.' }),
          ),
          remote_control: t.Optional(
            t.Boolean({
              description: 'Enable remote control during screensharing.',
              default: false,
            }),
          ),
          remote_support: t.Optional(
            t.Boolean({
              description: 'Allow host to provide 1:1 remote support to a participant.',
              default: false,
            }),
          ),
          request_permission_to_unmute: t.Optional(
            t.Boolean({
              description:
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
            }),
          ),
          screen_sharing: t.Optional(
            t.Boolean({
              description:
                'Allow host and participants to share their screen or content during meetings\n',
            }),
          ),
          share_dual_camera: t.Optional(
            t.Boolean({ description: 'Share dual camera (deprecated).', default: false }),
          ),
          show_meeting_control_toolbar: t.Optional(
            t.Boolean({ description: 'Always show meeting controls during a meeting.' }),
          ),
          virtual_background: t.Optional(
            t.Boolean({ description: 'Enable virtual background.', default: false }),
          ),
          virtual_background_settings: t.Optional(
            t.Object(
              {
                allow_upload_custom: t.Optional(
                  t.Boolean({ description: 'Allow user to upload custom backgrounds.' }),
                ),
                allow_videos: t.Optional(
                  t.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                ),
                enable: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
                files: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.Optional(t.String({ description: 'Unique identifier of the file.' })),
                      is_default: t.Optional(
                        t.Boolean({
                          description:
                            'Indicates whether or not this file is the default virtual background file.',
                        }),
                      ),
                      name: t.Optional(t.String({ description: 'File name.' })),
                      size: t.Optional(t.String({ description: 'File size.' })),
                      type: t.Optional(t.String({ description: 'File type.' })),
                    }),
                  ),
                ),
              },
              { description: 'Settings to manage virtual background.' },
            ),
          ),
          waiting_room: t.Optional(
            t.Boolean({
              description:
                'Enable Waiting room - if enabled, attendees can only join after host approves.',
              default: false,
            }),
          ),
          who_can_share_screen: t.Optional(
            t.UnionEnum(['host', 'all'], {
              description:
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              default: undefined,
            }),
          ),
          who_can_share_screen_when_someone_is_sharing: t.Optional(
            t.UnionEnum(['host', 'all'], {
              description:
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              default: undefined,
            }),
          ),
          workplace_by_facebook: t.Optional(
            t.Boolean({
              description: 'Allow livestreaming by host through Workplace by Facebook.',
            }),
          ),
        },
        { title: 'User settings: Meeting settings', description: '' },
      ),
    ),
    profile: t.Optional(
      t.Object(
        {
          recording_storage_location: t.Optional(
            t.Object({
              allowed_values: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                }),
              ),
              value: t.Optional(t.String({ description: 'Abbreviated country code.' })),
            }),
          ),
        },
        { title: 'Profile' },
      ),
    ),
    recording: t.Optional(
      t.Object(
        {
          ask_host_to_confirm_disclaimer: t.Optional(
            t.Boolean({ description: 'Ask host to confirm the disclaimer.' }),
          ),
          ask_participants_to_consent_disclaimer: t.Optional(
            t.Boolean({
              description:
                'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
            }),
          ),
          auto_delete_cmr: t.Optional(
            t.Boolean({ description: 'Auto delete cloud recordings.', default: false }),
          ),
          auto_delete_cmr_days: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 60,
              description: 'A specified number of days of auto delete cloud recordings.',
            }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
              default: 'local',
            }),
          ),
          cloud_recording: t.Optional(
            t.Boolean({ description: 'Cloud recording.', default: false }),
          ),
          host_pause_stop_recording: t.Optional(
            t.Boolean({
              description: 'Host can pause/stop the auto recording in the cloud.',
              default: false,
            }),
          ),
          ip_address_access_control: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  }),
                ),
                ip_addresses_or_ranges: t.Optional(
                  t.String({
                    description:
                      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                  }),
                ),
              },
              {
                description:
                  'Setting to allow cloud recording access only from specific IP address ranges.\n',
              },
            ),
          ),
          local_recording: t.Optional(t.Boolean({ description: 'Local recording.' })),
          record_audio_file: t.Optional(
            t.Boolean({ description: 'Record an audio only file.', default: false }),
          ),
          record_gallery_view: t.Optional(
            t.Boolean({ description: 'Record the gallery view.', default: false }),
          ),
          record_speaker_view: t.Optional(
            t.Boolean({ description: 'Record the active speaker view.', default: false }),
          ),
          recording_audio_transcript: t.Optional(t.Boolean({ description: 'Audio transcript.' })),
          recording_disclaimer: t.Optional(
            t.Boolean({
              description: 'Show a disclaimer to participants before a recording starts\n',
            }),
          ),
          recording_password_requirement: t.Optional(
            t.Object(
              {
                have_letter: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                  }),
                ),
                have_number: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                  }),
                ),
                length: t.Optional(
                  t.Integer({
                    maximum: 10,
                    description: 'Minimum required length for the passcode.',
                  }),
                ),
                only_allow_numeric: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not passcode must contain only numeric characters.',
                  }),
                ),
              },
              {
                description:
                  'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
              },
            ),
          ),
          save_chat_text: t.Optional(
            t.Boolean({ description: 'Save chat text from the meeting.', default: false }),
          ),
          show_timestamp: t.Optional(
            t.Boolean({ description: 'Show timestamp on video.', default: false }),
          ),
        },
        { title: 'User settings: Recording settings', description: '' },
      ),
    ),
    schedule_meeting: t.Optional(
      t.Object(
        {
          audio_type: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip', 'thirdParty'], {
              description:
                'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
              default: 'voip',
            }),
          ),
          default_password_for_scheduled_meetings: t.Optional(
            t.String({ description: 'Passcode for already scheduled meetings\n' }),
          ),
          embed_password_in_join_link: t.Optional(
            t.Boolean({
              description:
                'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
            }),
          ),
          force_pmi_jbh_password: t.Optional(
            t.Boolean({
              description:
                'Require a passcode for personal meetings if attendees can join before host.',
            }),
          ),
          host_video: t.Optional(t.Boolean({ description: 'Start meetings with host video on.' })),
          join_before_host: t.Optional(
            t.Boolean({ description: 'Join the meeting before host arrives.' }),
          ),
          meeting_password_requirement: t.Optional(
            t.Object(
              {
                consecutive_characters_length: t.Optional(
                  t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
                ),
                have_letter: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  }),
                ),
                have_number: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  }),
                ),
                have_upper_and_lower_characters: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  }),
                ),
                length: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The minimum length that the meeting/webinar passcode needs to have.',
                  }),
                ),
                only_allow_numeric: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must only contain numbers and no other characters.',
                  }),
                ),
                weak_enhance_detection: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, users will be informed if the provided passcode is weak.',
                  }),
                ),
              },
              {
                description:
                  'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              },
            ),
          ),
          participants_video: t.Optional(
            t.Boolean({ description: 'Start meetings with participants video on.' }),
          ),
          personal_meeting: t.Optional(
            t.Boolean({
              description:
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            }),
          ),
          pmi_password: t.Optional(t.String({ description: 'PMI passcode\n' })),
          pstn_password_protected: t.Optional(
            t.Boolean({
              description: 'Generate and require passcode for participants joining by phone.',
            }),
          ),
          require_password_for_instant_meetings: t.Optional(
            t.Boolean({
              description:
                'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_pmi_meetings: t.Optional(
            t.UnionEnum(['jbh_only', 'all', 'none'], {
              description:
                'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              default: undefined,
            }),
          ),
          require_password_for_scheduled_meetings: t.Optional(
            t.Boolean({
              description: 'Require a passcode for meetings which have already been scheduled\n',
            }),
          ),
          require_password_for_scheduling_new_meetings: t.Optional(
            t.Boolean({
              description:
                'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          use_pmi_for_instant_meetings: t.Optional(
            t.Boolean({
              description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
            }),
          ),
          use_pmi_for_scheduled_meetings: t.Optional(
            t.Boolean({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' }),
          ),
        },
        { title: 'User settings: Meeting settings', description: '' },
      ),
    ),
    telephony: t.Optional(
      t.Object(
        {
          audio_conference_info: t.Optional(
            t.String({
              maxLength: 2048,
              description: 'Third party audio conference info.',
              default: '',
            }),
          ),
          show_international_numbers_link: t.Optional(
            t.Boolean({
              description: 'Show the international numbers link on the invitation email.',
            }),
          ),
          telephony_regions: t.Optional(
            t.Object(
              {
                allowed_values: t.Optional(
                  t.Array(t.String(), {
                    description: 'Telephony region options provided by Zoom to select from.',
                  }),
                ),
                selection_values: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                  }),
                ),
              },
              {
                description:
                  'Indicates where most of the participants call into or call from duriing a meeting.',
              },
            ),
          ),
          third_party_audio: t.Optional(
            t.Boolean({ description: 'Third party audio conference.' }),
          ),
        },
        { title: 'User settings: Meeting settings' },
      ),
    ),
    tsp: t.Optional(
      t.Object(
        {
          call_out: t.Optional(t.Boolean({ description: 'Call Out' })),
          call_out_countries: t.Optional(
            t.Array(t.Unknown(), { description: 'Call Out Countries/Regions' }),
          ),
          show_international_numbers_link: t.Optional(
            t.Boolean({ description: 'Show international numbers link on the invitation email' }),
          ),
        },
        { title: 'User settings: TSP settings', description: 'Account Settings: TSP.' },
      ),
    ),
  },
  { title: 'User settings' },
)

export const UserSettingsEmailNotificationSchema = t.Object(
  {
    alternative_host_reminder: t.Optional(
      t.Boolean({
        description: 'When an alternative host is set or removed from a meeting.',
        default: false,
      }),
    ),
    cancel_meeting_reminder: t.Optional(
      t.Boolean({ description: 'When a meeting is cancelled.', default: false }),
    ),
    jbh_reminder: t.Optional(
      t.Boolean({ description: 'When attendees join meeting before host.', default: false }),
    ),
    schedule_for_reminder: t.Optional(
      t.Boolean({
        description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
        default: false,
      }),
    ),
  },
  { title: 'User settings: Notification settings', description: '' },
)

export const UserSettingsFeatureSchema = t.Object(
  {
    cn_meeting: t.Optional(t.Boolean({ description: 'Host meeting in China.' })),
    in_meeting: t.Optional(t.Boolean({ description: 'Host meeting in India.' })),
    large_meeting: t.Optional(t.Boolean({ description: 'Large meeting feature.' })),
    large_meeting_capacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
      }),
    ),
    meeting_capacity: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'User’s meeting capacity.' }),
    ),
    webinar: t.Optional(t.Boolean({ description: 'Webinar feature.' })),
    webinar_capacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
      }),
    ),
    zoom_phone: t.Optional(t.Boolean({ description: 'Zoom phone feature.' })),
  },
  { title: 'User settings: Feature settings', description: '' },
)

export const UserSettingsFeatureUpdateSchema = t.Object(
  {
    large_meeting: t.Optional(
      t.Boolean({
        description:
          'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
      }),
    ),
    large_meeting_capacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
      }),
    ),
    meeting_capacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
      }),
    ),
    webinar: t.Optional(t.Boolean({ description: 'Enable Webinar feature for the user.' })),
    webinar_capacity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
      }),
    ),
    zoom_phone: t.Optional(t.Boolean({ description: 'Zoom phone feature.' })),
  },
  { title: 'User settings: Feature settings', description: '' },
)

export const UserSettingsInMeetingSchema = t.Object(
  {
    allow_live_streaming: t.Optional(t.Boolean({ description: 'Allow live streaming.' })),
    annotation: t.Optional(
      t.Boolean({ description: 'Allow participants to use annotation tools.', default: false }),
    ),
    attendee_on_hold: t.Optional(
      t.Boolean({
        description:
          'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
        default: false,
      }),
    ),
    auto_saving_chat: t.Optional(
      t.Boolean({ description: 'Auto save all in-meeting chats.', default: false }),
    ),
    breakout_room: t.Optional(
      t.Boolean({
        description: 'Allow host to split meeting participants into separate breakout rooms.',
        default: false,
      }),
    ),
    chat: t.Optional(
      t.Boolean({
        description: 'Enable chat during meeting for all participants.',
        default: false,
      }),
    ),
    closed_caption: t.Optional(
      t.Boolean({ description: 'Enable closed captions.', default: false }),
    ),
    co_host: t.Optional(
      t.Boolean({ description: 'Allow the host to add co-hosts.', default: false }),
    ),
    custom_data_center_regions: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      }),
    ),
    custom_live_streaming_service: t.Optional(
      t.Boolean({ description: 'Allow custom live streaming.' }),
    ),
    custom_service_instructions: t.Optional(
      t.String({ description: 'Custom service instructions.' }),
    ),
    data_center_regions: t.Optional(
      t.UnionEnum(['HK', 'AU', 'IN', 'TY', 'CN', 'US', 'CA', 'DE', 'NL', 'LA'], {
        description:
          'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
        default: undefined,
      }),
    ),
    e2e_encryption: t.Optional(
      t.Boolean({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      }),
    ),
    entry_exit_chime: t.Optional(
      t.UnionEnum(['host', 'all', 'none'], {
        description:
          'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
        default: 'all',
      }),
    ),
    far_end_camera_control: t.Optional(
      t.Boolean({
        description: 'Allow another user to take control of the camera.',
        default: false,
      }),
    ),
    feedback: t.Optional(
      t.Boolean({
        description: 'Enable option to send feedback to Zoom at the end of the meeting.',
        default: false,
      }),
    ),
    file_transfer: t.Optional(
      t.Boolean({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
      }),
    ),
    group_hd: t.Optional(t.Boolean({ description: 'Enable group HD video.', default: false })),
    non_verbal_feedback: t.Optional(
      t.Boolean({ description: 'Enable non-verbal feedback through screens.', default: false }),
    ),
    polling: t.Optional(
      t.Boolean({ description: 'Add polls to the meeting controls.', default: false }),
    ),
    private_chat: t.Optional(
      t.Boolean({
        description: 'Enable 1:1 private chat between participants during meetings.',
        default: false,
      }),
    ),
    record_play_voice: t.Optional(t.Boolean({ description: 'Record and play their own voice.' })),
    remote_control: t.Optional(
      t.Boolean({ description: 'Enable remote control during screensharing.', default: false }),
    ),
    remote_support: t.Optional(
      t.Boolean({
        description: 'Allow host to provide 1:1 remote support to a participant.',
        default: false,
      }),
    ),
    request_permission_to_unmute: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
      }),
    ),
    screen_sharing: t.Optional(
      t.Boolean({
        description:
          'Allow host and participants to share their screen or content during meetings\n',
      }),
    ),
    share_dual_camera: t.Optional(
      t.Boolean({ description: 'Share dual camera (deprecated).', default: false }),
    ),
    show_meeting_control_toolbar: t.Optional(
      t.Boolean({ description: 'Always show meeting controls during a meeting.' }),
    ),
    virtual_background: t.Optional(
      t.Boolean({ description: 'Enable virtual background.', default: false }),
    ),
    virtual_background_settings: t.Optional(
      t.Object(
        {
          allow_upload_custom: t.Optional(
            t.Boolean({ description: 'Allow user to upload custom backgrounds.' }),
          ),
          allow_videos: t.Optional(
            t.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
          ),
          enable: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
          files: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ description: 'Unique identifier of the file.' })),
                is_default: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not this file is the default virtual background file.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'File name.' })),
                size: t.Optional(t.String({ description: 'File size.' })),
                type: t.Optional(t.String({ description: 'File type.' })),
              }),
            ),
          ),
        },
        { description: 'Settings to manage virtual background.' },
      ),
    ),
    waiting_room: t.Optional(
      t.Boolean({
        description:
          'Enable Waiting room - if enabled, attendees can only join after host approves.',
        default: false,
      }),
    ),
    who_can_share_screen: t.Optional(
      t.UnionEnum(['host', 'all'], {
        description:
          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
        default: undefined,
      }),
    ),
    who_can_share_screen_when_someone_is_sharing: t.Optional(
      t.UnionEnum(['host', 'all'], {
        description:
          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
        default: undefined,
      }),
    ),
    workplace_by_facebook: t.Optional(
      t.Boolean({ description: 'Allow livestreaming by host through Workplace by Facebook.' }),
    ),
  },
  { title: 'User settings: Meeting settings', description: '' },
)

export const UserSettingsRecordingSchema = t.Object(
  {
    ask_host_to_confirm_disclaimer: t.Optional(
      t.Boolean({ description: 'Ask host to confirm the disclaimer.' }),
    ),
    ask_participants_to_consent_disclaimer: t.Optional(
      t.Boolean({
        description:
          'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
      }),
    ),
    auto_delete_cmr: t.Optional(
      t.Boolean({ description: 'Auto delete cloud recordings.', default: false }),
    ),
    auto_delete_cmr_days: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 60,
        description: 'A specified number of days of auto delete cloud recordings.',
      }),
    ),
    auto_recording: t.Optional(
      t.UnionEnum(['local', 'cloud', 'none'], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
        default: 'local',
      }),
    ),
    cloud_recording: t.Optional(t.Boolean({ description: 'Cloud recording.', default: false })),
    host_pause_stop_recording: t.Optional(
      t.Boolean({
        description: 'Host can pause/stop the auto recording in the cloud.',
        default: false,
      }),
    ),
    ip_address_access_control: t.Optional(
      t.Object(
        {
          enable: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
            }),
          ),
          ip_addresses_or_ranges: t.Optional(
            t.String({
              description:
                'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
            }),
          ),
        },
        {
          description:
            'Setting to allow cloud recording access only from specific IP address ranges.\n',
        },
      ),
    ),
    local_recording: t.Optional(t.Boolean({ description: 'Local recording.' })),
    record_audio_file: t.Optional(
      t.Boolean({ description: 'Record an audio only file.', default: false }),
    ),
    record_gallery_view: t.Optional(
      t.Boolean({ description: 'Record the gallery view.', default: false }),
    ),
    record_speaker_view: t.Optional(
      t.Boolean({ description: 'Record the active speaker view.', default: false }),
    ),
    recording_audio_transcript: t.Optional(t.Boolean({ description: 'Audio transcript.' })),
    recording_disclaimer: t.Optional(
      t.Boolean({ description: 'Show a disclaimer to participants before a recording starts\n' }),
    ),
    recording_password_requirement: t.Optional(
      t.Object(
        {
          have_letter: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
            }),
          ),
          have_number: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
            }),
          ),
          have_special_character: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
            }),
          ),
          length: t.Optional(
            t.Integer({ maximum: 10, description: 'Minimum required length for the passcode.' }),
          ),
          only_allow_numeric: t.Optional(
            t.Boolean({
              description:
                'Indicates whether or not passcode must contain only numeric characters.',
            }),
          ),
        },
        {
          description:
            'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
        },
      ),
    ),
    save_chat_text: t.Optional(
      t.Boolean({ description: 'Save chat text from the meeting.', default: false }),
    ),
    show_timestamp: t.Optional(
      t.Boolean({ description: 'Show timestamp on video.', default: false }),
    ),
  },
  { title: 'User settings: Recording settings', description: '' },
)

export const UserSettingsScheduleMeetingSchema = t.Object(
  {
    audio_type: t.Optional(
      t.UnionEnum(['both', 'telephony', 'voip', 'thirdParty'], {
        description:
          'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
        default: 'voip',
      }),
    ),
    default_password_for_scheduled_meetings: t.Optional(
      t.String({ description: 'Passcode for already scheduled meetings\n' }),
    ),
    embed_password_in_join_link: t.Optional(
      t.Boolean({
        description:
          'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
      }),
    ),
    force_pmi_jbh_password: t.Optional(
      t.Boolean({
        description: 'Require a passcode for personal meetings if attendees can join before host.',
      }),
    ),
    host_video: t.Optional(t.Boolean({ description: 'Start meetings with host video on.' })),
    join_before_host: t.Optional(
      t.Boolean({ description: 'Join the meeting before host arrives.' }),
    ),
    meeting_password_requirement: t.Optional(
      t.Object(
        {
          consecutive_characters_length: t.Optional(
            t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
          ),
          have_letter: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
            }),
          ),
          have_number: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
            }),
          ),
          have_special_character: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
            }),
          ),
          have_upper_and_lower_characters: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the passcode must include both uppercase and lowercase characters.',
            }),
          ),
          length: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The minimum length that the meeting/webinar passcode needs to have.',
            }),
          ),
          only_allow_numeric: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, the passcode must only contain numbers and no other characters.',
            }),
          ),
          weak_enhance_detection: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, users will be informed if the provided passcode is weak.',
            }),
          ),
        },
        {
          description:
            'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
        },
      ),
    ),
    participants_video: t.Optional(
      t.Boolean({ description: 'Start meetings with participants video on.' }),
    ),
    personal_meeting: t.Optional(
      t.Boolean({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      }),
    ),
    pmi_password: t.Optional(t.String({ description: 'PMI passcode\n' })),
    pstn_password_protected: t.Optional(
      t.Boolean({
        description: 'Generate and require passcode for participants joining by phone.',
      }),
    ),
    require_password_for_instant_meetings: t.Optional(
      t.Boolean({
        description:
          'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_pmi_meetings: t.Optional(
      t.UnionEnum(['jbh_only', 'all', 'none'], {
        description:
          'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
        default: undefined,
      }),
    ),
    require_password_for_scheduled_meetings: t.Optional(
      t.Boolean({
        description: 'Require a passcode for meetings which have already been scheduled\n',
      }),
    ),
    require_password_for_scheduling_new_meetings: t.Optional(
      t.Boolean({
        description:
          'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    use_pmi_for_instant_meetings: t.Optional(
      t.Boolean({
        description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
      }),
    ),
    use_pmi_for_scheduled_meetings: t.Optional(
      t.Boolean({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' }),
    ),
  },
  { title: 'User settings: Meeting settings', description: '' },
)

export const UserSettingsTSPSchema = t.Object(
  {
    call_out: t.Optional(t.Boolean({ description: 'Call Out' })),
    call_out_countries: t.Optional(
      t.Array(t.Unknown(), { description: 'Call Out Countries/Regions' }),
    ),
    show_international_numbers_link: t.Optional(
      t.Boolean({ description: 'Show international numbers link on the invitation email' }),
    ),
  },
  { title: 'User settings: TSP settings', description: 'Account Settings: TSP.' },
)

export const UserSettingsTelephonySchema = t.Object(
  {
    audio_conference_info: t.Optional(
      t.String({ maxLength: 2048, description: 'Third party audio conference info.', default: '' }),
    ),
    show_international_numbers_link: t.Optional(
      t.Boolean({ description: 'Show the international numbers link on the invitation email.' }),
    ),
    telephony_regions: t.Optional(
      t.Object(
        {
          allowed_values: t.Optional(
            t.Array(t.String(), {
              description: 'Telephony region options provided by Zoom to select from.',
            }),
          ),
          selection_values: t.Optional(
            t.Array(t.String(), {
              description:
                'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
            }),
          ),
        },
        {
          description:
            'Indicates where most of the participants call into or call from duriing a meeting.',
        },
      ),
    ),
    third_party_audio: t.Optional(t.Boolean({ description: 'Third party audio conference.' })),
  },
  { title: 'User settings: Meeting settings' },
)

export const UserSettingsUpdateSchema = t.Object(
  {
    email_notification: t.Optional(
      t.Object(
        {
          alternative_host_reminder: t.Optional(
            t.Boolean({
              description: 'When an alternative host is set or removed from a meeting.',
              default: false,
            }),
          ),
          cancel_meeting_reminder: t.Optional(
            t.Boolean({ description: 'When a meeting is cancelled.', default: false }),
          ),
          jbh_reminder: t.Optional(
            t.Boolean({ description: 'When attendees join meeting before host.', default: false }),
          ),
          schedule_for_reminder: t.Optional(
            t.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              default: false,
            }),
          ),
        },
        { title: 'User settings: Notification settings', description: '' },
      ),
    ),
    feature: t.Optional(
      t.Object(
        {
          large_meeting: t.Optional(
            t.Boolean({
              description:
                'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
            }),
          ),
          large_meeting_capacity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
            }),
          ),
          meeting_capacity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
            }),
          ),
          webinar: t.Optional(t.Boolean({ description: 'Enable Webinar feature for the user.' })),
          webinar_capacity: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
            }),
          ),
          zoom_phone: t.Optional(t.Boolean({ description: 'Zoom phone feature.' })),
        },
        { title: 'User settings: Feature settings', description: '' },
      ),
    ),
    in_meeting: t.Optional(
      t.Object(
        {
          allow_live_streaming: t.Optional(t.Boolean({ description: 'Allow live streaming.' })),
          annotation: t.Optional(
            t.Boolean({
              description: 'Allow participants to use annotation tools.',
              default: false,
            }),
          ),
          attendee_on_hold: t.Optional(
            t.Boolean({
              description:
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              default: false,
            }),
          ),
          auto_saving_chat: t.Optional(
            t.Boolean({ description: 'Auto save all in-meeting chats.', default: false }),
          ),
          breakout_room: t.Optional(
            t.Boolean({
              description: 'Allow host to split meeting participants into separate breakout rooms.',
              default: false,
            }),
          ),
          chat: t.Optional(
            t.Boolean({
              description: 'Enable chat during meeting for all participants.',
              default: false,
            }),
          ),
          closed_caption: t.Optional(
            t.Boolean({ description: 'Enable closed captions.', default: false }),
          ),
          co_host: t.Optional(
            t.Boolean({ description: 'Allow the host to add co-hosts.', default: false }),
          ),
          custom_data_center_regions: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
            }),
          ),
          custom_live_streaming_service: t.Optional(
            t.Boolean({ description: 'Allow custom live streaming.' }),
          ),
          custom_service_instructions: t.Optional(
            t.String({ description: 'Custom service instructions.' }),
          ),
          data_center_regions: t.Optional(
            t.UnionEnum(['HK', 'AU', 'IN', 'TY', 'CN', 'US', 'CA', 'DE', 'NL', 'LA'], {
              description:
                'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              default: undefined,
            }),
          ),
          e2e_encryption: t.Optional(
            t.Boolean({
              description:
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
            }),
          ),
          entry_exit_chime: t.Optional(
            t.UnionEnum(['host', 'all', 'none'], {
              description:
                'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
              default: 'all',
            }),
          ),
          far_end_camera_control: t.Optional(
            t.Boolean({
              description: 'Allow another user to take control of the camera.',
              default: false,
            }),
          ),
          feedback: t.Optional(
            t.Boolean({
              description: 'Enable option to send feedback to Zoom at the end of the meeting.',
              default: false,
            }),
          ),
          file_transfer: t.Optional(
            t.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
            }),
          ),
          group_hd: t.Optional(
            t.Boolean({ description: 'Enable group HD video.', default: false }),
          ),
          non_verbal_feedback: t.Optional(
            t.Boolean({
              description: 'Enable non-verbal feedback through screens.',
              default: false,
            }),
          ),
          polling: t.Optional(
            t.Boolean({ description: 'Add polls to the meeting controls.', default: false }),
          ),
          private_chat: t.Optional(
            t.Boolean({
              description: 'Enable 1:1 private chat between participants during meetings.',
              default: false,
            }),
          ),
          record_play_voice: t.Optional(
            t.Boolean({ description: 'Record and play their own voice.' }),
          ),
          remote_control: t.Optional(
            t.Boolean({
              description: 'Enable remote control during screensharing.',
              default: false,
            }),
          ),
          remote_support: t.Optional(
            t.Boolean({
              description: 'Allow host to provide 1:1 remote support to a participant.',
              default: false,
            }),
          ),
          request_permission_to_unmute: t.Optional(
            t.Boolean({
              description:
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
            }),
          ),
          screen_sharing: t.Optional(
            t.Boolean({
              description:
                'Allow host and participants to share their screen or content during meetings\n',
            }),
          ),
          share_dual_camera: t.Optional(
            t.Boolean({ description: 'Share dual camera (deprecated).', default: false }),
          ),
          show_meeting_control_toolbar: t.Optional(
            t.Boolean({ description: 'Always show meeting controls during a meeting.' }),
          ),
          virtual_background: t.Optional(
            t.Boolean({ description: 'Enable virtual background.', default: false }),
          ),
          virtual_background_settings: t.Optional(
            t.Object(
              {
                allow_upload_custom: t.Optional(
                  t.Boolean({ description: 'Allow user to upload custom backgrounds.' }),
                ),
                allow_videos: t.Optional(
                  t.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                ),
                enable: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
                files: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.Optional(t.String({ description: 'Unique identifier of the file.' })),
                      is_default: t.Optional(
                        t.Boolean({
                          description:
                            'Indicates whether or not this file is the default virtual background file.',
                        }),
                      ),
                      name: t.Optional(t.String({ description: 'File name.' })),
                      size: t.Optional(t.String({ description: 'File size.' })),
                      type: t.Optional(t.String({ description: 'File type.' })),
                    }),
                  ),
                ),
              },
              { description: 'Settings to manage virtual background.' },
            ),
          ),
          waiting_room: t.Optional(
            t.Boolean({
              description:
                'Enable Waiting room - if enabled, attendees can only join after host approves.',
              default: false,
            }),
          ),
          who_can_share_screen: t.Optional(
            t.UnionEnum(['host', 'all'], {
              description:
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              default: undefined,
            }),
          ),
          who_can_share_screen_when_someone_is_sharing: t.Optional(
            t.UnionEnum(['host', 'all'], {
              description:
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
              default: undefined,
            }),
          ),
          workplace_by_facebook: t.Optional(
            t.Boolean({
              description: 'Allow livestreaming by host through Workplace by Facebook.',
            }),
          ),
        },
        { title: 'User settings: Meeting settings', description: '' },
      ),
    ),
    profile: t.Optional(
      t.Object(
        {
          recording_storage_location: t.Optional(
            t.Object({
              allowed_values: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
                }),
              ),
              value: t.Optional(t.String({ description: 'Abbreviated country code.' })),
            }),
          ),
        },
        { title: 'Profile' },
      ),
    ),
    recording: t.Optional(
      t.Object(
        {
          ask_host_to_confirm_disclaimer: t.Optional(
            t.Boolean({ description: 'Ask host to confirm the disclaimer.' }),
          ),
          ask_participants_to_consent_disclaimer: t.Optional(
            t.Boolean({
              description:
                'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
            }),
          ),
          auto_delete_cmr: t.Optional(
            t.Boolean({ description: 'Auto delete cloud recordings.', default: false }),
          ),
          auto_delete_cmr_days: t.Optional(
            t.Integer({
              minimum: 1,
              maximum: 60,
              description: 'A specified number of days of auto delete cloud recordings.',
            }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
              default: 'local',
            }),
          ),
          cloud_recording: t.Optional(
            t.Boolean({ description: 'Cloud recording.', default: false }),
          ),
          host_pause_stop_recording: t.Optional(
            t.Boolean({
              description: 'Host can pause/stop the auto recording in the cloud.',
              default: false,
            }),
          ),
          ip_address_access_control: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  }),
                ),
                ip_addresses_or_ranges: t.Optional(
                  t.String({
                    description:
                      'IP addresses or ranges that have access to the cloud recordings. Separate multiple IP ranges with comma. Use n.n.n.n, n.n.n.n/n or n.n.n.n - n.n.n.n syntax where n is a number.\n\nExample: `46.33.24.184, 48.99.100.2/25` or `200.181.108.17 - 220.181.108.157`\n\n',
                  }),
                ),
              },
              {
                description:
                  'Setting to allow cloud recording access only from specific IP address ranges.\n',
              },
            ),
          ),
          local_recording: t.Optional(t.Boolean({ description: 'Local recording.' })),
          record_audio_file: t.Optional(
            t.Boolean({ description: 'Record an audio only file.', default: false }),
          ),
          record_gallery_view: t.Optional(
            t.Boolean({ description: 'Record the gallery view.', default: false }),
          ),
          record_speaker_view: t.Optional(
            t.Boolean({ description: 'Record the active speaker view.', default: false }),
          ),
          recording_audio_transcript: t.Optional(t.Boolean({ description: 'Audio transcript.' })),
          recording_disclaimer: t.Optional(
            t.Boolean({
              description: 'Show a disclaimer to participants before a recording starts\n',
            }),
          ),
          recording_password_requirement: t.Optional(
            t.Object(
              {
                have_letter: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                  }),
                ),
                have_number: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                  }),
                ),
                length: t.Optional(
                  t.Integer({
                    maximum: 10,
                    description: 'Minimum required length for the passcode.',
                  }),
                ),
                only_allow_numeric: t.Optional(
                  t.Boolean({
                    description:
                      'Indicates whether or not passcode must contain only numeric characters.',
                  }),
                ),
              },
              {
                description:
                  'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
              },
            ),
          ),
          save_chat_text: t.Optional(
            t.Boolean({ description: 'Save chat text from the meeting.', default: false }),
          ),
          show_timestamp: t.Optional(
            t.Boolean({ description: 'Show timestamp on video.', default: false }),
          ),
        },
        { title: 'User settings: Recording settings', description: '' },
      ),
    ),
    schedule_meeting: t.Optional(
      t.Object(
        {
          audio_type: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip', 'thirdParty'], {
              description:
                'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
              default: 'voip',
            }),
          ),
          default_password_for_scheduled_meetings: t.Optional(
            t.String({ description: 'Passcode for already scheduled meetings\n' }),
          ),
          embed_password_in_join_link: t.Optional(
            t.Boolean({
              description:
                'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
            }),
          ),
          force_pmi_jbh_password: t.Optional(
            t.Boolean({
              description:
                'Require a passcode for personal meetings if attendees can join before host.',
            }),
          ),
          host_video: t.Optional(t.Boolean({ description: 'Start meetings with host video on.' })),
          join_before_host: t.Optional(
            t.Boolean({ description: 'Join the meeting before host arrives.' }),
          ),
          meeting_password_requirement: t.Optional(
            t.Object(
              {
                consecutive_characters_length: t.Optional(
                  t.UnionEnum([0, 4, 5, 6, 7, 8], { default: undefined }),
                ),
                have_letter: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  }),
                ),
                have_number: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  }),
                ),
                have_special_character: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  }),
                ),
                have_upper_and_lower_characters: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  }),
                ),
                length: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'The minimum length that the meeting/webinar passcode needs to have.',
                  }),
                ),
                only_allow_numeric: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, the passcode must only contain numbers and no other characters.',
                  }),
                ),
                weak_enhance_detection: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, users will be informed if the provided passcode is weak.',
                  }),
                ),
              },
              {
                description:
                  'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
              },
            ),
          ),
          participants_video: t.Optional(
            t.Boolean({ description: 'Start meetings with participants video on.' }),
          ),
          personal_meeting: t.Optional(
            t.Boolean({
              description:
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            }),
          ),
          pmi_password: t.Optional(t.String({ description: 'PMI passcode\n' })),
          pstn_password_protected: t.Optional(
            t.Boolean({
              description: 'Generate and require passcode for participants joining by phone.',
            }),
          ),
          require_password_for_instant_meetings: t.Optional(
            t.Boolean({
              description:
                'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_pmi_meetings: t.Optional(
            t.UnionEnum(['jbh_only', 'all', 'none'], {
              description:
                'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
              default: undefined,
            }),
          ),
          require_password_for_scheduled_meetings: t.Optional(
            t.Boolean({
              description: 'Require a passcode for meetings which have already been scheduled\n',
            }),
          ),
          require_password_for_scheduling_new_meetings: t.Optional(
            t.Boolean({
              description:
                'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          use_pmi_for_instant_meetings: t.Optional(
            t.Boolean({
              description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
            }),
          ),
          use_pmi_for_scheduled_meetings: t.Optional(
            t.Boolean({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' }),
          ),
        },
        { title: 'User settings: Meeting settings', description: '' },
      ),
    ),
    telephony: t.Optional(
      t.Object(
        {
          audio_conference_info: t.Optional(
            t.String({
              maxLength: 2048,
              description: 'Third party audio conference info.',
              default: '',
            }),
          ),
          show_international_numbers_link: t.Optional(
            t.Boolean({
              description: 'Show the international numbers link on the invitation email.',
            }),
          ),
          telephony_regions: t.Optional(
            t.Object(
              {
                selection_values: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Telephony regions selected by the account to indicate where most of the participants call into or call from during a meeting.',
                  }),
                ),
              },
              {
                description:
                  'Indicates where most of the participants call into or call from duriing a meeting.',
              },
            ),
          ),
          third_party_audio: t.Optional(
            t.Boolean({ description: 'Third party audio conference.' }),
          ),
        },
        { title: 'Telephony update settings: Meeting settings' },
      ),
    ),
    tsp: t.Optional(
      t.Object(
        {
          call_out: t.Optional(t.Boolean({ description: 'Call Out' })),
          call_out_countries: t.Optional(
            t.Array(t.Unknown(), { description: 'Call Out Countries/Regions' }),
          ),
          show_international_numbers_link: t.Optional(
            t.Boolean({ description: 'Show international numbers link on the invitation email' }),
          ),
        },
        { title: 'User settings: TSP settings', description: 'Account Settings: TSP.' },
      ),
    ),
  },
  { title: 'User settings' },
)

export const UserUpdateSchema = t.Object(
  {
    cms_user_id: t.Optional(t.String({ description: 'Kaltura user ID.' })),
    company: t.Optional(t.String({ maxLength: 255, description: "User's company." })),
    custom_attributes: t.Optional(
      t.Object(
        {
          key: t.Optional(t.String({ description: 'Identifier for the custom attribute.' })),
          name: t.Optional(t.String({ description: 'Name of the custom attribute.' })),
          value: t.Optional(t.String({ description: 'Value of the custom attribute.' })),
        },
        { description: 'Custom attribute(s) of the user.' },
      ),
    ),
    dept: t.Optional(t.String({ description: 'Department for user profile: use for report.' })),
    first_name: t.Optional(
      t.String({
        maxLength: 64,
        description: "User's first name. Cannot contain more than 5 Chinese characters.",
      }),
    ),
    group_id: t.Optional(
      t.String({
        description:
          'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
      }),
    ),
    host_key: t.Optional(
      t.String({
        minLength: 6,
        maxLength: 10,
        description: 'Host key. It should be a 6-10 digit number.',
      }),
    ),
    job_title: t.Optional(t.String({ maxLength: 128, description: "User's job title." })),
    language: t.Optional(t.String({ description: 'language' })),
    last_name: t.Optional(
      t.String({
        maxLength: 64,
        description: "User's last name. Cannot contain more than 5 Chinese characters.",
      }),
    ),
    location: t.Optional(t.String({ maxLength: 256, description: "User's location." })),
    manager: t.Optional(t.String({ format: 'email', description: 'The manager for the user.' })),
    phone_country: t.Optional(
      t.String({
        description:
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
      }),
    ),
    phone_number: t.Optional(
      t.String({
        description:
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
      }),
    ),
    phone_numbers: t.Optional(
      t.Object({
        code: t.Optional(
          t.String({
            description:
              'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
          }),
        ),
        country: t.Optional(
          t.String({
            description:
              '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
          }),
        ),
        number: t.Optional(t.String({ description: 'Phone number of the user.' })),
      }),
    ),
    pmi: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Personal meeting ID: length must be 10.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum([1, 2, 3, 99], {
        description:
          'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
        default: undefined,
      }),
    ),
    use_pmi: t.Optional(
      t.Boolean({ description: 'Use Personal Meeting ID for instant meetings.', default: false }),
    ),
    vanity_name: t.Optional(t.String({ description: 'Personal meeting room name.' })),
  },
  { description: 'The user update object represents a user on Zoom.' },
)

export const WebinarSchema = t.Object(
  {
    agenda: t.Optional(t.String({ description: 'Webinar description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Webinar duration (minutes). Used for scheduled webinars only.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.String({
              description:
                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
            }),
          ),
        },
        {
          title: 'Recurrence Webinar',
          description:
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          allow_multiple_devices: t.Optional(
            t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
          ),
          alternative_hosts: t.Optional(
            t.String({
              description: 'Alternative host emails or IDs. Multiple values separated by comma.',
            }),
          ),
          approval_type: t.Optional(
            t.UnionEnum([0, 1, 2], {
              description:
                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          attendees_and_panelists_reminder_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send reminder email to attendees and panelists.' },
            ),
          ),
          audio: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip'], {
              description: 'Determine how participants can join the audio portion of the webinar.',
              default: 'both',
            }),
          ),
          authentication_domains: t.Optional(
            t.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_name: t.Optional(
            t.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: t.Optional(
            t.String({ description: 'Webinar authentication option id.' }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          close_registration: t.Optional(
            t.Boolean({ description: 'Close registration after event date.' }),
          ),
          contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
          contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
          email_language: t.Optional(
            t.String({
              description:
                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          follow_up_absentees_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send follow-up email to absentees.' },
            ),
          ),
          follow_up_attendees_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send follow-up email to attendees.' },
            ),
          ),
          global_dial_in_countries: t.Optional(
            t.Array(t.String(), { description: 'List of global dial-in countries' }),
          ),
          hd_video: t.Optional(t.Boolean({ description: 'Default to HD video.', default: false })),
          host_video: t.Optional(
            t.Boolean({ description: 'Start video when host joins webinar.' }),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
          ),
          notify_registrants: t.Optional(
            t.Boolean({
              description:
                'Send notification email to registrants when the host updates a webinar.',
            }),
          ),
          on_demand: t.Optional(
            t.Boolean({ description: 'Make the webinar on-demand', default: false }),
          ),
          panelists_invitation_email_notification: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
            }),
          ),
          panelists_video: t.Optional(
            t.Boolean({ description: 'Start video when panelists join webinar.' }),
          ),
          post_webinar_survey: t.Optional(
            t.Boolean({
              description:
                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
            }),
          ),
          practice_session: t.Optional(
            t.Boolean({ description: 'Enable practice session.', default: false }),
          ),
          question_and_answer: t.Optional(
            t.Object(
              {
                allow_anonymous_questions: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  }),
                ),
                answer_questions: t.Optional(
                  t.UnionEnum(['only', 'all'], {
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    default: undefined,
                  }),
                ),
                attendees_can_comment: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  }),
                ),
                attendees_can_upvote: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  }),
                ),
                enable: t.Optional(
                  t.Boolean({
                    description:
                      "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                  }),
                ),
              },
              {
                description:
                  "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
              },
            ),
          ),
          registrants_confirmation_email: t.Optional(
            t.Boolean({ description: 'Send confirmation email to registrants' }),
          ),
          registrants_email_notification: t.Optional(
            t.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registrants_restrict_number: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 20000,
              description:
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              default: 0,
            }),
          ),
          registration_type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              default: 1,
            }),
          ),
          show_share_button: t.Optional(
            t.Boolean({ description: 'Show social share buttons on the registration page.' }),
          ),
          survey_url: t.Optional(t.String({ description: 'Survey url for post webinar survey' })),
        },
        { description: 'Webinar settings.' },
      ),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Webinar topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type' })),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([5, 6, 9], {
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { description: 'Base webinar object for sessions.' },
)

export const WebinarInfoSchema = t.Object(
  {
    agenda: t.Optional(t.String({ description: 'Webinar agenda.' })),
    created_at: t.Optional(t.Date({ description: 'Create time.' })),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Webinar duration.' }),
    ),
    join_url: t.Optional(
      t.String({
        description:
          'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
      }),
    ),
    occurrences: t.Optional(
      t.Array(
        t.Object(
          {
            duration: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Duration.' }),
            ),
            occurrence_id: t.Optional(
              t.String({
                description:
                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              }),
            ),
            start_time: t.Optional(t.Date({ description: 'Start time.' })),
            status: t.Optional(t.String({ description: 'Occurrence status.' })),
          },
          { description: 'Occurence object. This object is only returned for Recurring Webinars.' },
        ),
        { description: 'Array of occurrence objects.' },
      ),
    ),
    password: t.Optional(
      t.String({
        maxLength: 10,
        description:
          'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.String({
              description:
                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
            }),
          ),
        },
        {
          title: 'Recurrence Webinar',
          description:
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          allow_multiple_devices: t.Optional(
            t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
          ),
          alternative_hosts: t.Optional(
            t.String({
              description: 'Alternative host emails or IDs. Multiple values separated by comma.',
            }),
          ),
          approval_type: t.Optional(
            t.UnionEnum([0, 1, 2], {
              description:
                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          attendees_and_panelists_reminder_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send reminder email to attendees and panelists.' },
            ),
          ),
          audio: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip'], {
              description: 'Determine how participants can join the audio portion of the webinar.',
              default: 'both',
            }),
          ),
          authentication_domains: t.Optional(
            t.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_name: t.Optional(
            t.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: t.Optional(
            t.String({ description: 'Webinar authentication option id.' }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          close_registration: t.Optional(
            t.Boolean({ description: 'Close registration after event date.' }),
          ),
          contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
          contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
          email_language: t.Optional(
            t.String({
              description:
                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          follow_up_absentees_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send follow-up email to absentees.' },
            ),
          ),
          follow_up_attendees_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send follow-up email to attendees.' },
            ),
          ),
          global_dial_in_countries: t.Optional(
            t.Array(t.String(), { description: 'List of global dial-in countries' }),
          ),
          hd_video: t.Optional(t.Boolean({ description: 'Default to HD video.', default: false })),
          host_video: t.Optional(
            t.Boolean({ description: 'Start video when host joins webinar.' }),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
          ),
          notify_registrants: t.Optional(
            t.Boolean({
              description:
                'Send notification email to registrants when the host updates a webinar.',
            }),
          ),
          on_demand: t.Optional(
            t.Boolean({ description: 'Make the webinar on-demand', default: false }),
          ),
          panelists_invitation_email_notification: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
            }),
          ),
          panelists_video: t.Optional(
            t.Boolean({ description: 'Start video when panelists join webinar.' }),
          ),
          post_webinar_survey: t.Optional(
            t.Boolean({
              description:
                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
            }),
          ),
          practice_session: t.Optional(
            t.Boolean({ description: 'Enable practice session.', default: false }),
          ),
          question_and_answer: t.Optional(
            t.Object(
              {
                allow_anonymous_questions: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  }),
                ),
                answer_questions: t.Optional(
                  t.UnionEnum(['only', 'all'], {
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    default: undefined,
                  }),
                ),
                attendees_can_comment: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  }),
                ),
                attendees_can_upvote: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  }),
                ),
                enable: t.Optional(
                  t.Boolean({
                    description:
                      "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                  }),
                ),
              },
              {
                description:
                  "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
              },
            ),
          ),
          registrants_confirmation_email: t.Optional(
            t.Boolean({ description: 'Send confirmation email to registrants' }),
          ),
          registrants_email_notification: t.Optional(
            t.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registrants_restrict_number: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 20000,
              description:
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              default: 0,
            }),
          ),
          registration_type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              default: 1,
            }),
          ),
          show_share_button: t.Optional(
            t.Boolean({ description: 'Show social share buttons on the registration page.' }),
          ),
          survey_url: t.Optional(t.String({ description: 'Survey url for post webinar survey' })),
        },
        { description: 'Webinar settings.' },
      ),
    ),
    start_time: t.Optional(t.Date({ description: 'Webinar start time in GMT/UTC.' })),
    start_url: t.Optional(
      t.String({
        description:
          '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
      }),
    ),
    timezone: t.Optional(t.String({ description: 'Time zone to format start_time.' })),
    topic: t.Optional(t.String({ maxLength: 200, description: 'Webinar topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type' })),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([5, 6, 9], {
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { description: 'Webinar object.' },
)

export const WebinarInstancesSchema = t.Object({
  webinars: t.Optional(
    t.Array(
      t.Object({
        start_time: t.Optional(t.Date({ description: 'Start time.' })),
        uuid: t.Optional(t.String({ description: 'Webinar UUID.' })),
      }),
      { description: 'List of ended webinar instances.' },
    ),
  ),
})

export const WebinarListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      webinars: t.Optional(
        t.Array(
          t.Object({
            agenda: t.Optional(
              t.String({
                description:
                  'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
              }),
            ),
            created_at: t.Optional(t.Date({ description: 'Time of webinar creation.' })),
            duration: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Meeting duration.' }),
            ),
            host_id: t.Optional(t.String({ description: 'ID of the host of the webinar.' })),
            id: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description:
                  'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
              }),
            ),
            join_url: t.Optional(
              t.String({
                description: 'Join URL of the webinar (using which others can join the webinar).',
              }),
            ),
            start_time: t.Optional(t.Date({ description: 'Scheduled start time of the Webinar.' })),
            timezone: t.Optional(
              t.String({
                description:
                  '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
              }),
            ),
            topic: t.Optional(t.String({ description: 'Meeting topic.' })),
            type: t.Optional(
              t.String({
                description:
                  'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
              }),
            ),
            uuid: t.Optional(
              t.String({
                description:
                  'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
              }),
            ),
          }),
          { description: 'List of webinar objects.' },
        ),
      ),
    }),
  ],
  { title: 'User List', description: 'List of webinars.' },
)

export const WebinarMetricSchema = t.Object(
  {
    custom_keys: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(
            t.String({ maxLength: 64, description: 'Custom key associated with the Webinar.' }),
          ),
          value: t.Optional(
            t.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the Webinar.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the Webinar.' },
      ),
    ),
    dept: t.Optional(t.String({ description: 'Department of the host.' })),
    duration: t.Optional(
      t.String({
        description:
          'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
      }),
    ),
    email: t.Optional(t.String({ description: 'User email.' })),
    end_time: t.Optional(t.Date({ description: 'Webinar end time.' })),
    has_3rd_party_audio: t.Optional(
      t.Boolean({ description: 'Indicates whether or not TSP was used for the Webinar.' }),
    ),
    has_pstn: t.Optional(
      t.Boolean({ description: 'Indicates whether or not PSTN was used for the Webinar.' }),
    ),
    has_recording: t.Optional(
      t.Boolean({ description: 'Indicates whether or not recording was used for the Webinar.' }),
    ),
    has_screen_share: t.Optional(
      t.Boolean({
        description: 'Indicates whether or not screen sharing was used for the Webinar.',
      }),
    ),
    has_sip: t.Optional(
      t.Boolean({ description: 'Indicates whether or not SIP was used for the Webinar.' }),
    ),
    has_video: t.Optional(
      t.Boolean({ description: 'Indicates whether or not video was used for the Webinar.' }),
    ),
    has_voip: t.Optional(
      t.Boolean({ description: 'Indicates whether or not VoIP was used for the Webinar.' }),
    ),
    host: t.Optional(t.String({ description: 'User display name.' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
      }),
    ),
    participants: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Webinar participant count.' }),
    ),
    start_time: t.Optional(t.Date({ description: 'Webinar start time.' })),
    topic: t.Optional(t.String({ description: 'Webinar topic.' })),
    user_type: t.Optional(t.String({ description: 'User type.' })),
    uuid: t.Optional(t.String({ format: 'uuid', description: 'Webinar UUID.' })),
  },
  { title: 'Webinar Metrics', description: 'Webinar metric details.' },
)

export const WebinarPanelistSchema = t.Object(
  {
    panelists: t.Optional(
      t.Array(
        t.Object(
          {
            email: t.Optional(t.String({ format: 'email', description: "Panelist's email." })),
            name: t.Optional(t.String({ description: "Panelist's full name." })),
          },
          { description: 'Panelist base object.' },
        ),
        { description: 'List of panelist objects.' },
      ),
    ),
  },
  { description: 'Webinar panelist.' },
)

export const WebinarPanelistListSchema = t.Object(
  {
    panelists: t.Optional(
      t.Array(
        t.Intersect([
          t.Object({ id: t.Optional(t.String({ description: "Panelist's ID." })) }),
          t.Object(
            {
              email: t.Optional(t.String({ format: 'email', description: "Panelist's email." })),
              name: t.Optional(t.String({ description: "Panelist's full name." })),
            },
            { description: 'Panelist base object.' },
          ),
          t.Object({ join_url: t.Optional(t.String({ description: 'Join URL.' })) }),
        ]),
        { description: 'List of panelist objects.' },
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total records.' }),
    ),
  },
  { title: 'Panelist List', description: 'List of panelists.' },
)

export const WebinarRegistrantSchema = t.Object(
  {
    address: t.Optional(t.String({ description: "Registrant's address." })),
    city: t.Optional(t.String({ description: "Registrant's city." })),
    comments: t.Optional(
      t.String({
        description:
          'A field that allows registrants to provide any questions or comments that they might have.',
      }),
    ),
    country: t.Optional(
      t.String({
        description:
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
      }),
    ),
    custom_questions: t.Optional(
      t.Array(
        t.Object(
          { title: t.Optional(t.String()), value: t.Optional(t.String()) },
          { description: 'Custom Question.' },
        ),
        { description: 'Custom questions.' },
      ),
    ),
    email: t.String({ maxLength: 128, description: 'A valid email address of the registrant.' }),
    first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
    industry: t.Optional(t.String({ description: "Registrant's Industry." })),
    job_title: t.Optional(t.String({ description: "Registrant's job title." })),
    last_name: t.Optional(t.String({ maxLength: 64, description: "Registrant's last name." })),
    no_of_employees: t.Optional(
      t.String({
        description:
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
      }),
    ),
    org: t.Optional(t.String({ description: "Registrant's Organization." })),
    phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
    purchasing_time_frame: t.Optional(
      t.String({
        description:
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
      }),
    ),
    role_in_purchase_process: t.Optional(
      t.String({
        description:
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
      }),
    ),
    state: t.Optional(t.String({ description: "Registrant's State/Province." })),
    zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
  },
  { description: 'Registrant base object.' },
)

export const WebinarRegistrantListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(
          t.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      registrants: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ id: t.Optional(t.String({ description: 'Registrant ID.' })) }),
            t.Object(
              {
                address: t.Optional(t.String({ description: "Registrant's address." })),
                city: t.Optional(t.String({ description: "Registrant's city." })),
                comments: t.Optional(
                  t.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: t.Optional(
                  t.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: t.Optional(
                  t.Array(
                    t.Object(
                      { title: t.Optional(t.String()), value: t.Optional(t.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: t.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: t.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: t.Optional(t.String({ description: "Registrant's Industry." })),
                job_title: t.Optional(t.String({ description: "Registrant's job title." })),
                last_name: t.Optional(
                  t.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: t.Optional(
                  t.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: t.Optional(t.String({ description: "Registrant's Organization." })),
                phone: t.Optional(t.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: t.Optional(
                  t.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: t.Optional(
                  t.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: t.Optional(t.String({ description: "Registrant's State/Province." })),
                zip: t.Optional(t.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
            t.Object({
              create_time: t.Optional(
                t.Date({ description: 'The time at which the registrant registered.' }),
              ),
              join_url: t.Optional(
                t.String({
                  description: 'The URL using which an approved registrant can join the webinar.',
                }),
              ),
              status: t.Optional(
                t.String({
                  description:
                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                }),
              ),
            }),
          ]),
          { description: 'List of registrant objects.' },
        ),
      ),
    }),
  ],
  { title: 'Registration List', description: 'List of users.' },
)

export const WebinarRegistrantQuestionsSchema = t.Object(
  {
    custom_questions: t.Optional(
      t.Array(
        t.Object({
          answers: t.Optional(
            t.Array(t.String(), {
              description: "An array of answer choices. Can't be used for short answer type.",
            }),
          ),
          required: t.Optional(
            t.Boolean({
              description:
                'State whether or not the custom question is required to be answered by a registrant.',
            }),
          ),
          title: t.Optional(t.String({ description: 'Custom question.' })),
          type: t.Optional(
            t.UnionEnum(['short', 'single_radio', 'single_dropdown', 'multiple'], {
              description: 'The question-answer type.',
              default: undefined,
            }),
          ),
        }),
        { description: 'Array of Registrant Custom Questions.' },
      ),
    ),
    questions: t.Optional(
      t.Array(
        t.Object({
          field_name: t.Optional(
            t.UnionEnum(
              [
                'last_name',
                'address',
                'city',
                'country',
                'zip',
                'state',
                'phone',
                'industry',
                'org',
                'job_title',
                'purchasing_time_frame',
                'role_in_purchase_process',
                'no_of_employees',
                'comments',
              ],
              { description: 'Field name', default: undefined },
            ),
          ),
          required: t.Optional(
            t.Boolean({
              description: 'State whether the selected fields are required or optional.',
            }),
          ),
        }),
        {
          description:
            'Array of registration fields whose values should be provided by registrants during registration.',
        },
      ),
    ),
  },
  { title: 'Webinar Registrant Questions', description: 'Webinar Registrant Questions' },
)

export const WebinarSettingsSchema = t.Object(
  {
    allow_multiple_devices: t.Optional(
      t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
    ),
    alternative_hosts: t.Optional(
      t.String({
        description: 'Alternative host emails or IDs. Multiple values separated by comma.',
      }),
    ),
    approval_type: t.Optional(
      t.UnionEnum([0, 1, 2], {
        description:
          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        default: 2,
      }),
    ),
    attendees_and_panelists_reminder_email_notification: t.Optional(
      t.Object(
        {
          enable: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
              description:
                '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
              default: undefined,
            }),
          ),
        },
        { description: 'Send reminder email to attendees and panelists.' },
      ),
    ),
    audio: t.Optional(
      t.UnionEnum(['both', 'telephony', 'voip'], {
        description: 'Determine how participants can join the audio portion of the webinar.',
        default: 'both',
      }),
    ),
    authentication_domains: t.Optional(
      t.String({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_name: t.Optional(
      t.String({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: t.Optional(
      t.String({ description: 'Webinar authentication option id.' }),
    ),
    auto_recording: t.Optional(
      t.UnionEnum(['local', 'cloud', 'none'], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        default: 'none',
      }),
    ),
    close_registration: t.Optional(
      t.Boolean({ description: 'Close registration after event date.' }),
    ),
    contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
    contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
    email_language: t.Optional(
      t.String({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      }),
    ),
    enforce_login: t.Optional(
      t.Boolean({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    enforce_login_domains: t.Optional(
      t.String({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    follow_up_absentees_email_notification: t.Optional(
      t.Object(
        {
          enable: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
              description:
                '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              default: undefined,
            }),
          ),
        },
        { description: 'Send follow-up email to absentees.' },
      ),
    ),
    follow_up_attendees_email_notification: t.Optional(
      t.Object(
        {
          enable: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
            }),
          ),
          type: t.Optional(
            t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
              description:
                '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              default: undefined,
            }),
          ),
        },
        { description: 'Send follow-up email to attendees.' },
      ),
    ),
    global_dial_in_countries: t.Optional(
      t.Array(t.String(), { description: 'List of global dial-in countries' }),
    ),
    hd_video: t.Optional(t.Boolean({ description: 'Default to HD video.', default: false })),
    host_video: t.Optional(t.Boolean({ description: 'Start video when host joins webinar.' })),
    meeting_authentication: t.Optional(
      t.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
    ),
    notify_registrants: t.Optional(
      t.Boolean({
        description: 'Send notification email to registrants when the host updates a webinar.',
      }),
    ),
    on_demand: t.Optional(t.Boolean({ description: 'Make the webinar on-demand', default: false })),
    panelists_invitation_email_notification: t.Optional(
      t.Boolean({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      }),
    ),
    panelists_video: t.Optional(
      t.Boolean({ description: 'Start video when panelists join webinar.' }),
    ),
    post_webinar_survey: t.Optional(
      t.Boolean({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      }),
    ),
    practice_session: t.Optional(
      t.Boolean({ description: 'Enable practice session.', default: false }),
    ),
    question_and_answer: t.Optional(
      t.Object(
        {
          allow_anonymous_questions: t.Optional(
            t.Boolean({
              description:
                '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
            }),
          ),
          answer_questions: t.Optional(
            t.UnionEnum(['only', 'all'], {
              description:
                'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
              default: undefined,
            }),
          ),
          attendees_can_comment: t.Optional(
            t.Boolean({
              description:
                '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
            }),
          ),
          attendees_can_upvote: t.Optional(
            t.Boolean({
              description:
                '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
            }),
          ),
          enable: t.Optional(
            t.Boolean({
              description:
                "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
            }),
          ),
        },
        {
          description:
            "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
        },
      ),
    ),
    registrants_confirmation_email: t.Optional(
      t.Boolean({ description: 'Send confirmation email to registrants' }),
    ),
    registrants_email_notification: t.Optional(
      t.Boolean({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registrants_restrict_number: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 20000,
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
        default: 0,
      }),
    ),
    registration_type: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
        default: 1,
      }),
    ),
    show_share_button: t.Optional(
      t.Boolean({ description: 'Show social share buttons on the registration page.' }),
    ),
    survey_url: t.Optional(t.String({ description: 'Survey url for post webinar survey' })),
  },
  { description: 'Webinar settings.' },
)

export const WebinarUpdateSchema = t.Object(
  {
    agenda: t.Optional(t.String({ description: 'Webinar description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Webinar duration (minutes). Used for scheduled webinar only.',
      }),
    ),
    password: t.Optional(
      t.String({
        maxLength: 10,
        description:
          '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.UnionEnum(['1', '2', '3', '4', '5', '6', '7'], {
              description:
                'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
              default: '1',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Intersect([
        t.Object(
          {
            allow_multiple_devices: t.Optional(
              t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
            ),
            alternative_hosts: t.Optional(
              t.String({
                description: 'Alternative host emails or IDs. Multiple values separated by comma.',
              }),
            ),
            approval_type: t.Optional(
              t.UnionEnum([0, 1, 2], {
                description:
                  '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            attendees_and_panelists_reminder_email_notification: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Send reminder email to attendees and panelists.' },
              ),
            ),
            audio: t.Optional(
              t.UnionEnum(['both', 'telephony', 'voip'], {
                description:
                  'Determine how participants can join the audio portion of the webinar.',
                default: 'both',
              }),
            ),
            authentication_domains: t.Optional(
              t.String({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              }),
            ),
            authentication_name: t.Optional(
              t.String({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              }),
            ),
            authentication_option: t.Optional(
              t.String({ description: 'Webinar authentication option id.' }),
            ),
            auto_recording: t.Optional(
              t.UnionEnum(['local', 'cloud', 'none'], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            close_registration: t.Optional(
              t.Boolean({ description: 'Close registration after event date.' }),
            ),
            contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
            contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
            email_language: t.Optional(
              t.String({
                description:
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
              }),
            ),
            enforce_login: t.Optional(
              t.Boolean({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              }),
            ),
            enforce_login_domains: t.Optional(
              t.String({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              }),
            ),
            follow_up_absentees_email_notification: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Send follow-up email to absentees.' },
              ),
            ),
            follow_up_attendees_email_notification: t.Optional(
              t.Object(
                {
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                    }),
                  ),
                  type: t.Optional(
                    t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Send follow-up email to attendees.' },
              ),
            ),
            global_dial_in_countries: t.Optional(
              t.Array(t.String(), { description: 'List of global dial-in countries' }),
            ),
            hd_video: t.Optional(
              t.Boolean({ description: 'Default to HD video.', default: false }),
            ),
            host_video: t.Optional(
              t.Boolean({ description: 'Start video when host joins webinar.' }),
            ),
            meeting_authentication: t.Optional(
              t.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
            ),
            notify_registrants: t.Optional(
              t.Boolean({
                description:
                  'Send notification email to registrants when the host updates a webinar.',
              }),
            ),
            on_demand: t.Optional(
              t.Boolean({ description: 'Make the webinar on-demand', default: false }),
            ),
            panelists_invitation_email_notification: t.Optional(
              t.Boolean({
                description:
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
              }),
            ),
            panelists_video: t.Optional(
              t.Boolean({ description: 'Start video when panelists join webinar.' }),
            ),
            post_webinar_survey: t.Optional(
              t.Boolean({
                description:
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
              }),
            ),
            practice_session: t.Optional(
              t.Boolean({ description: 'Enable practice session.', default: false }),
            ),
            question_and_answer: t.Optional(
              t.Object(
                {
                  allow_anonymous_questions: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                    }),
                  ),
                  answer_questions: t.Optional(
                    t.UnionEnum(['only', 'all'], {
                      description:
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                      default: undefined,
                    }),
                  ),
                  attendees_can_comment: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                    }),
                  ),
                  attendees_can_upvote: t.Optional(
                    t.Boolean({
                      description:
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                    }),
                  ),
                  enable: t.Optional(
                    t.Boolean({
                      description:
                        "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                    }),
                  ),
                },
                {
                  description:
                    "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
                },
              ),
            ),
            registrants_confirmation_email: t.Optional(
              t.Boolean({ description: 'Send confirmation email to registrants' }),
            ),
            registrants_email_notification: t.Optional(
              t.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registrants_restrict_number: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 20000,
                description:
                  'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                default: 0,
              }),
            ),
            registration_type: t.Optional(
              t.UnionEnum([1, 2, 3], {
                description:
                  'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                default: 1,
              }),
            ),
            show_share_button: t.Optional(
              t.Boolean({ description: 'Show social share buttons on the registration page.' }),
            ),
            survey_url: t.Optional(t.String({ description: 'Survey url for post webinar survey' })),
          },
          { description: 'Webinar settings.' },
        ),
        t.Object({
          registrants_confirmation_email: t.Optional(
            t.Boolean({ description: 'Send confirmation email to registrants.' }),
          ),
        }),
      ]),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Webinar topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(t.String({ description: 'Tracking fields type' })),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([5, 6, 9], {
        description:
          'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { description: 'Base webinar object for sessions.' },
)

export const ZoomRoomSchema = t.Object(
  {
    account_type: t.Optional(t.String({ description: 'Zoom room email type.' })),
    calender_name: t.Optional(t.String({ description: 'Zoom calendar name.' })),
    camera: t.Optional(t.String({ description: 'Zoom room camera.' })),
    device_ip: t.Optional(t.String({ description: 'Zoom room device IP.' })),
    email: t.Optional(t.String({ description: 'Zoom room email.' })),
    health: t.Optional(t.String()),
    id: t.Optional(t.String({ description: 'Zoom room ID.' })),
    issues: t.Optional(t.Array(t.String(), { description: 'Zoom Room issues.' })),
    last_start_time: t.Optional(t.String({ description: 'Zoom room last start time.' })),
    location: t.Optional(t.String({ description: 'Zoom room location.' })),
    microphone: t.Optional(t.String({ description: 'Zoom room microphone.' })),
    room_name: t.Optional(t.String({ description: 'Zoom room name.' })),
    speaker: t.Optional(t.String({ description: 'Zoom room speaker.' })),
    status: t.Optional(t.String({ description: 'Zoom room status.' })),
  },
  { title: 'Zoom Room', description: 'Zoom room.' },
)

export const ZoomRoomListSchema = t.Intersect(
  [
    t.Object(
      {
        next_page_token: t.Optional(t.String()),
        page_count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of pages returned for the request made.',
          }),
        ),
        page_number: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The page number of the current results.',
            default: 1,
          }),
        ),
        page_size: t.Optional(
          t.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    t.Object({
      zoom_rooms: t.Optional(
        t.Array(
          t.Object(
            {
              account_type: t.Optional(t.String({ description: 'Zoom room email type.' })),
              calender_name: t.Optional(t.String({ description: 'Zoom calendar name.' })),
              camera: t.Optional(t.String({ description: 'Zoom room camera.' })),
              device_ip: t.Optional(t.String({ description: 'Zoom room device IP.' })),
              email: t.Optional(t.String({ description: 'Zoom room email.' })),
              health: t.Optional(t.String()),
              id: t.Optional(t.String({ description: 'Zoom room ID.' })),
              issues: t.Optional(t.Array(t.String(), { description: 'Zoom Room issues.' })),
              last_start_time: t.Optional(t.String({ description: 'Zoom room last start time.' })),
              location: t.Optional(t.String({ description: 'Zoom room location.' })),
              microphone: t.Optional(t.String({ description: 'Zoom room microphone.' })),
              room_name: t.Optional(t.String({ description: 'Zoom room name.' })),
              speaker: t.Optional(t.String({ description: 'Zoom room speaker.' })),
              status: t.Optional(t.String({ description: 'Zoom room status.' })),
            },
            { title: 'Zoom Room', description: 'Zoom room.' },
          ),
          { description: 'Array of Zoom Rooms' },
        ),
      ),
    }),
  ],
  { title: 'Zoom Room List', description: 'Zoom Room List' },
)

export const AuthenticationusersettingsSchema = t.Union(
  [
    t.Object(
      {
        authentication_option: t.Optional(
          t.Object(
            {
              action: t.Optional(
                t.UnionEnum(['update', 'delete', 'add'], {
                  description:
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                  default: undefined,
                }),
              ),
              default_option: t.Optional(
                t.Boolean({
                  description:
                    'Specify whether you would like to set this authentication option as the default option or not.',
                }),
              ),
              domains: t.Optional(
                t.String({
                  description:
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                }),
              ),
              id: t.Optional(
                t.String({
                  description:
                    ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `meeting_authentication`.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update.',
                }),
              ),
              name: t.Optional(
                t.String({ description: 'Unique name for the authentication option.' }),
              ),
              type: t.Optional(
                t.UnionEnum(['enforce_login', 'enforce_login_with_domains'], {
                  description:
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.',
                  default: undefined,
                }),
              ),
            },
            { description: 'Meeting Authentication Options' },
          ),
        ),
        meeting_authentication: t.Optional(
          t.Boolean({
            description:
              'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
          }),
        ),
      },
      {
        description:
          'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      },
    ),
    t.Object(
      {
        authentication_option: t.Optional(
          t.Object(
            {
              action: t.Optional(
                t.UnionEnum(['update', 'delete', 'add'], {
                  description:
                    'Specify the action that you would like to take via this API request:<br>\n\n* `update`: Choose this value if you are updating an existing authentication option.\n* `show` : Choose this value if you would like this option to be one of the authentication options that the host can use for sharing the recording settings. \n* `hide`:  Choose this value if you would like this option to not be made available to the host for recording sharing settings.  ',
                  default: undefined,
                }),
              ),
              default_option: t.Optional(
                t.Boolean({
                  description:
                    'Specify whether you would like to set this authentication option as the default option or not.',
                }),
              ),
              domains: t.Optional(
                t.String({
                  description:
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                }),
              ),
              id: t.Optional(
                t.String({
                  description:
                    ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `recording_authentication`.<br><br>\n\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                }),
              ),
              name: t.Optional(
                t.String({ description: 'Unique name for the authentication option.' }),
              ),
              type: t.Optional(
                t.UnionEnum(['internally', 'enforce_login', 'enforce_login_with_domains'], {
                  description:
                    'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                  default: undefined,
                }),
              ),
            },
            { description: 'Specify the authentication options for this account.' },
          ),
        ),
        recording_authentication: t.Optional(
          t.Boolean({
            description:
              'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
          }),
        ),
      },
      {
        description:
          'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
      },
    ),
  ],
  { title: 'UserSettingsAuthenticationUpdate' },
)

export const CreateWebinarSchema = t.Object(
  {
    agenda: t.Optional(t.String({ description: 'Webinar description.' })),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Webinar duration (minutes). Used for scheduled webinars only.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
      }),
    ),
    recurrence: t.Optional(
      t.Object(
        {
          end_date_time: t.Optional(
            t.Date({
              description:
                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: t.Optional(
            t.Integer({
              maximum: 365,
              description:
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            }),
          ),
          monthly_week: t.Optional(
            t.UnionEnum([-1, 1, 2, 3, 4], {
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              default: undefined,
            }),
          ),
          monthly_week_day: t.Optional(
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              default: undefined,
            }),
          ),
          repeat_interval: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
            }),
          ),
          type: t.UnionEnum([1, 2, 3], {
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
            default: undefined,
          }),
          weekly_days: t.Optional(
            t.String({
              description:
                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
            }),
          ),
        },
        {
          title: 'Recurrence Webinar',
          description:
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        },
      ),
    ),
    settings: t.Optional(
      t.Object(
        {
          allow_multiple_devices: t.Optional(
            t.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
          ),
          alternative_hosts: t.Optional(
            t.String({
              description: 'Alternative host emails or IDs. Multiple values separated by comma.',
            }),
          ),
          approval_type: t.Optional(
            t.UnionEnum([0, 1, 2], {
              description:
                'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          attendees_and_panelists_reminder_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send reminder email to attendees and panelists.' },
            ),
          ),
          audio: t.Optional(
            t.UnionEnum(['both', 'telephony', 'voip'], {
              description: 'Determine how participants can join the audio portion of the meeting.',
              default: 'both',
            }),
          ),
          authentication_domains: t.Optional(
            t.String({
              description:
                'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
            }),
          ),
          authentication_option: t.Optional(
            t.String({
              description:
                'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
            }),
          ),
          auto_recording: t.Optional(
            t.UnionEnum(['local', 'cloud', 'none'], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          close_registration: t.Optional(
            t.Boolean({ description: 'Close registration after event date.' }),
          ),
          contact_email: t.Optional(t.String({ description: 'Contact email for registration' })),
          contact_name: t.Optional(t.String({ description: 'Contact name for registration' })),
          email_language: t.Optional(
            t.String({
              description:
                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({
              description:
                'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
            }),
          ),
          enforce_login_domains: t.Optional(
            t.String({
              description:
                'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
            }),
          ),
          follow_up_absentees_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send follow-up email to absentees.' },
            ),
          ),
          follow_up_attendees_email_notification: t.Optional(
            t.Object(
              {
                enable: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum([0, 1, 2, 3, 4, 5, 6, 7], {
                    description:
                      '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    default: undefined,
                  }),
                ),
              },
              { description: 'Send follow-up email to attendees.' },
            ),
          ),
          global_dial_in_countries: t.Optional(
            t.Array(t.String(), { description: 'List of global dial-in countries' }),
          ),
          hd_video: t.Optional(t.Boolean({ description: 'Default to HD video.', default: false })),
          host_video: t.Optional(
            t.Boolean({ description: 'Start video when host joins webinar.' }),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({
              description:
                'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
            }),
          ),
          on_demand: t.Optional(
            t.Boolean({ description: 'Make the webinar on-demand', default: false }),
          ),
          panelists_invitation_email_notification: t.Optional(
            t.Boolean({
              description:
                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
            }),
          ),
          panelists_video: t.Optional(
            t.Boolean({ description: 'Start video when panelists join webinar.' }),
          ),
          post_webinar_survey: t.Optional(
            t.Boolean({
              description:
                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
            }),
          ),
          practice_session: t.Optional(
            t.Boolean({ description: 'Enable practice session.', default: false }),
          ),
          question_and_answer: t.Optional(
            t.Object(
              {
                allow_anonymous_questions: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  }),
                ),
                answer_questions: t.Optional(
                  t.UnionEnum(['only', 'all'], {
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    default: undefined,
                  }),
                ),
                attendees_can_comment: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  }),
                ),
                attendees_can_upvote: t.Optional(
                  t.Boolean({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  }),
                ),
                enable: t.Optional(
                  t.Boolean({
                    description:
                      "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                  }),
                ),
              },
              {
                description:
                  "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
              },
            ),
          ),
          registrants_email_notification: t.Optional(
            t.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registrants_restrict_number: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 20000,
              description:
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              default: 0,
            }),
          ),
          registration_type: t.Optional(
            t.UnionEnum([1, 2, 3], {
              description:
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              default: 1,
            }),
          ),
          show_share_button: t.Optional(
            t.Boolean({ description: 'Show social share buttons on the registration page.' }),
          ),
          survey_url: t.Optional(t.String({ description: 'Survey url for post webinar survey' })),
        },
        { description: 'Create Webinar settings.' },
      ),
    ),
    start_time: t.Optional(
      t.Date({
        description:
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      }),
    ),
    timezone: t.Optional(
      t.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Webinar topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.String({ description: 'Tracking fields type' }),
          value: t.Optional(t.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: t.Optional(
      t.UnionEnum([5, 6, 9], {
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { description: 'Base webinar object for sessions.' },
)

export const ListmeetingmetricsSchema = t.Object(
  {
    custom_keys: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(
            t.String({ maxLength: 64, description: 'Custom key associated with the meeting.' }),
          ),
          value: t.Optional(
            t.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the meeting.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
      ),
    ),
    dept: t.Optional(t.String({ description: 'Department of the host.' })),
    duration: t.Optional(
      t.String({
        description:
          'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
      }),
    ),
    email: t.Optional(t.String({ description: 'Email address of the host.' })),
    end_time: t.Optional(t.Date({ description: 'Meeting end time.' })),
    has_3rd_party_audio: t.Optional(
      t.Boolean({
        description:
          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
      }),
    ),
    has_pstn: t.Optional(
      t.Boolean({ description: 'Indicates whether or not the PSTN was used in the meeting.' }),
    ),
    has_recording: t.Optional(
      t.Boolean({
        description: 'Indicates whether or not the recording feature was used in the meeting. ',
      }),
    ),
    has_screen_share: t.Optional(
      t.Boolean({
        description: 'Indicates whether or not screenshare feature was used in the meeting.',
      }),
    ),
    has_sip: t.Optional(
      t.Boolean({ description: 'Indicates whether or not someone joined the meeting using SIP.' }),
    ),
    has_video: t.Optional(
      t.Boolean({ description: 'Indicates whether or not video was used in the meeting.' }),
    ),
    has_voip: t.Optional(
      t.Boolean({ description: 'Indicates whether or not VoIP was used in the meeting.' }),
    ),
    host: t.Optional(t.String({ description: 'Host display name.' })),
    id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
    ),
    in_room_participants: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of Zoom Room participants in the meeting.',
      }),
    ),
    participants: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Meeting participant count.' }),
    ),
    start_time: t.Optional(t.Date({ description: 'Meeting start time.' })),
    topic: t.Optional(t.String({ description: 'Meeting topic.' })),
    tracking_fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(
            t.String({ maxLength: 64, description: 'Label of the tracking field.' }),
          ),
          value: t.Optional(
            t.String({ maxLength: 256, description: 'Value of the tracking field.' }),
          ),
        }),
        { description: 'Tracking fields and values assigned to the meeting.' },
      ),
    ),
    user_type: t.Optional(t.String({ description: 'License type of the user.' })),
    uuid: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
      }),
    ),
  },
  { title: 'Metrics', description: 'Meeting metric details.' },
)

export const RecurrenceWebinarSchema = t.Object(
  {
    end_date_time: t.Optional(
      t.Date({
        description:
          'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: t.Optional(
      t.Integer({
        maximum: 365,
        description:
          'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
        default: 1,
      }),
    ),
    monthly_day: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    ),
    monthly_week: t.Optional(
      t.UnionEnum([-1, 1, 2, 3, 4], {
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
        default: undefined,
      }),
    ),
    monthly_week_day: t.Optional(
      t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
        default: undefined,
      }),
    ),
    repeat_interval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
      }),
    ),
    type: t.UnionEnum([1, 2, 3], {
      description: 'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
      default: undefined,
    }),
    weekly_days: t.Optional(
      t.String({
        description:
          'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
      }),
    ),
  },
  {
    title: 'Recurrence Webinar',
    description:
      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  },
)

export const TspGlobalDialInSchema = t.Object(
  {
    audio_url: t.Optional(
      t.String({
        maxLength: 512,
        description:
          'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
      }),
    ),
  },
  { title: 'TSP Global Dial-In URL Setting' },
)
