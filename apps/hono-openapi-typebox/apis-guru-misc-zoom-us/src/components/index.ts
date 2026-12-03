import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountSchema = Type.Object(
  {
    email: Type.String({ description: "User's email address." }),
    first_name: Type.String({ description: "User's first name." }),
    last_name: Type.String({ description: "User's last name." }),
    options: Type.Optional(
      Type.Object(
        {
          billing_auto_renew: Type.Optional(
            Type.Boolean({ description: 'Toggle whether automatic billing renewal is on or off.' }),
          ),
          meeting_connector_list: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
            }),
          ),
          pay_mode: Type.Optional(
            Type.Union([Type.Literal('master'), Type.Literal('sub')], {
              description:
                'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
              default: 'master',
            }),
          ),
          room_connector_list: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
            }),
          ),
          share_mc: Type.Optional(
            Type.Boolean({
              description:
                'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
              default: false,
            }),
          ),
          share_rc: Type.Optional(
            Type.Boolean({
              description:
                'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
              default: false,
            }),
          ),
        },
        { description: 'Account options object.' },
      ),
    ),
    password: Type.String({ description: "User's password." }),
    vanity_url: Type.Optional(Type.String({ description: 'Account Vanity URL' })),
  },
  {
    ref: 'Account',
    description:
      "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
  },
)

export type Account = Static<typeof AccountSchema>

export const AccountListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object(
      {
        accounts: Type.Optional(
          Type.Array(
            Type.Object({
              account_name: Type.Optional(Type.String({ description: 'Account name.' })),
              account_number: Type.Optional(
                Type.String({ description: 'Account Number of the account.' }),
              ),
              account_type: Type.Optional(Type.String({ description: 'Account type.' })),
              created_at: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Account creation date and time.',
                }),
              ),
              id: Type.Optional(Type.String({ description: 'Account ID.' })),
              owner_email: Type.Optional(
                Type.String({
                  description: 'Account owner email.',
                  examples: ['john.doe@zoom.us'],
                }),
              ),
              seats: Type.Optional(Type.Integer({ description: 'Account seats.' })),
              subscription_end_time: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Account subscription end date and time.',
                }),
              ),
              subscription_start_time: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Account subscription start date and time.',
                }),
              ),
            }),
            { description: 'List of Account objects.' },
          ),
        ),
      },
      { description: 'Account object in the account list.' },
    ),
  ],
  { ref: 'AccountList', description: 'List of Accounts.' },
)

export type AccountList = Static<typeof AccountListSchema>

export const AccountListItemSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(
        Type.Object({
          account_name: Type.Optional(Type.String({ description: 'Account name.' })),
          account_number: Type.Optional(
            Type.String({ description: 'Account Number of the account.' }),
          ),
          account_type: Type.Optional(Type.String({ description: 'Account type.' })),
          created_at: Type.Optional(
            Type.String({ format: 'date-time', description: 'Account creation date and time.' }),
          ),
          id: Type.Optional(Type.String({ description: 'Account ID.' })),
          owner_email: Type.Optional(
            Type.String({ description: 'Account owner email.', examples: ['john.doe@zoom.us'] }),
          ),
          seats: Type.Optional(Type.Integer({ description: 'Account seats.' })),
          subscription_end_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Account subscription end date and time.',
            }),
          ),
          subscription_start_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Account subscription start date and time.',
            }),
          ),
        }),
        { description: 'List of Account objects.' },
      ),
    ),
  },
  { ref: 'AccountListItem', description: 'Account object in the account list.' },
)

export type AccountListItem = Static<typeof AccountListItemSchema>

export const AccountOptionsSchema = Type.Object(
  {
    billing_auto_renew: Type.Optional(
      Type.Boolean({ description: 'Toggle whether automatic billing renewal is on or off.' }),
    ),
    meeting_connector_list: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
      }),
    ),
    pay_mode: Type.Optional(
      Type.Union([Type.Literal('master'), Type.Literal('sub')], {
        description:
          'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
        default: 'master',
      }),
    ),
    room_connector_list: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
      }),
    ),
    share_mc: Type.Optional(
      Type.Boolean({
        description:
          'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
        default: false,
      }),
    ),
    share_rc: Type.Optional(
      Type.Boolean({
        description:
          'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
        default: false,
      }),
    ),
  },
  { ref: 'AccountOptions', description: 'Account options object.' },
)

export type AccountOptions = Static<typeof AccountOptionsSchema>

export const AccountPlanSchema = Type.Object(
  {
    hosts: Type.Optional(Type.Integer({ description: 'Account plan number of hosts.' })),
    type: Type.Optional(
      Type.String({
        description:
          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
      }),
    ),
  },
  { ref: 'AccountPlan', description: 'Account plan object.' },
)

export type AccountPlan = Static<typeof AccountPlanSchema>

export const AccountPlanBaseRequiredSchema = Type.Object(
  {
    hosts: Type.Integer({
      description:
        'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
    }),
    type: Type.String({
      description:
        'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
    }),
  },
  { ref: 'AccountPlanBaseRequired', description: 'Account base plan object.' },
)

export type AccountPlanBaseRequired = Static<typeof AccountPlanBaseRequiredSchema>

export const AccountPlanRequiredSchema = Type.Object(
  {
    hosts: Type.Integer({ description: 'Number of hosts for this plan.' }),
    type: Type.String({
      description:
        'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
    }),
  },
  { ref: 'AccountPlanRequired', description: 'Account plan object.' },
)

export type AccountPlanRequired = Static<typeof AccountPlanRequiredSchema>

export const AccountPlansSchema = Type.Object(
  {
    plan_audio: Type.Optional(
      Type.Object(
        {
          callout_countries: Type.Optional(
            Type.String({
              description:
                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
            }),
          ),
          ddi_numbers: Type.Optional(Type.Integer({ description: 'Dedicated dial-In numbers.' })),
          premium_countries: Type.Optional(
            Type.String({
              description:
                'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
            }),
          ),
          tollfree_countries: Type.Optional(
            Type.String({
              description:
                'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
            }),
          ),
          type: Type.Optional(
            Type.String({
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
    plan_base: Type.Object(
      {
        hosts: Type.Integer({
          description:
            'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
        }),
        type: Type.String({
          description:
            'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        }),
      },
      { description: 'Account base plan object.' },
    ),
    plan_large_meeting: Type.Optional(
      Type.Array(
        Type.Object(
          {
            hosts: Type.Optional(Type.Integer({ description: 'Account plan number of hosts.' })),
            type: Type.Optional(
              Type.String({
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
    plan_phone: Type.Optional(
      Type.Object(
        {
          plan_base: Type.Optional(
            Type.Object(
              {
                callout_countries: Type.Optional(
                  Type.String({
                    description:
                      'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
                  }),
                ),
                type: Type.Optional(
                  Type.String({
                    description:
                      'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                  }),
                ),
              },
              { description: 'Additional phone base plans.' },
            ),
          ),
          plan_calling: Type.Optional(
            Type.Array(
              Type.Object({
                hosts: Type.Optional(Type.Integer()),
                type: Type.Optional(
                  Type.String({
                    description:
                      'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                  }),
                ),
              }),
              { description: 'Additional phone calling plans.' },
            ),
          ),
          plan_number: Type.Optional(
            Type.Array(
              Type.Object({
                hosts: Type.Optional(Type.Integer()),
                type: Type.Optional(
                  Type.String({
                    description:
                      'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                  }),
                ),
              }),
              { description: 'Additional phone number plans.' },
            ),
          ),
        },
        { description: 'Phone Plan Object' },
      ),
    ),
    plan_recording: Type.Optional(Type.String({ description: 'Additional cloud recording plan.' })),
    plan_room_connector: Type.Optional(
      Type.Object(
        {
          hosts: Type.Optional(Type.Integer({ description: 'Account plan number of hosts.' })),
          type: Type.Optional(
            Type.String({
              description:
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
          ),
        },
        { description: 'Account plan object.' },
      ),
    ),
    plan_webinar: Type.Optional(
      Type.Array(
        Type.Object(
          {
            hosts: Type.Optional(Type.Integer({ description: 'Account plan number of hosts.' })),
            type: Type.Optional(
              Type.String({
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
    plan_zoom_rooms: Type.Optional(
      Type.Object(
        {
          hosts: Type.Optional(Type.Integer({ description: 'Account plan number of hosts.' })),
          type: Type.Optional(
            Type.String({
              description:
                'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
            }),
          ),
        },
        { description: 'Account plan object.' },
      ),
    ),
  },
  { ref: 'AccountPlans', description: 'Account Plans object.' },
)

export type AccountPlans = Static<typeof AccountPlansSchema>

export const AccountSettingsSchema = Type.Object(
  {
    email_notification: Type.Optional(
      Type.Object(
        {
          alternative_host_reminder: Type.Optional(
            Type.Boolean({
              description: 'Notify when an alternative host is set or removed from a meeting.',
            }),
          ),
          cancel_meeting_reminder: Type.Optional(
            Type.Boolean({
              description: 'Notify the host and participants when a meeting is cancelled.',
            }),
          ),
          cloud_recording_avaliable_reminder: Type.Optional(
            Type.Boolean({ description: 'Notify host when cloud recording is available.' }),
          ),
          jbh_reminder: Type.Optional(
            Type.Boolean({
              description: 'Notify the host when participants join the meeting before them.',
            }),
          ),
          low_host_count_reminder: Type.Optional(
            Type.Boolean({ description: 'Notify user when host licenses are running low.' }),
          ),
          schedule_for_reminder: Type.Optional(
            Type.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            }),
          ),
        },
        { description: 'Account Settings: Notification.' },
      ),
    ),
    feature: Type.Optional(
      Type.Object(
        {
          meeting_capacity: Type.Optional(
            Type.Integer({
              description:
                'Set the maximum number of participants a host can have in a single meeting.',
            }),
          ),
        },
        { description: 'Account Settings: Feature.' },
      ),
    ),
    in_meeting: Type.Optional(
      Type.Object(
        {
          alert_guest_join: Type.Optional(
            Type.Boolean({ description: 'Identify guest participants in a meeting or webinar.' }),
          ),
          allow_live_streaming: Type.Optional(
            Type.Boolean({ description: 'Allow live streaming.' }),
          ),
          allow_participants_to_rename: Type.Optional(
            Type.Boolean({
              description:
                'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
            }),
          ),
          allow_show_zoom_windows: Type.Optional(
            Type.Boolean({
              description: 'Show the Zoom desktop application when sharing screens. ',
            }),
          ),
          annotation: Type.Optional(
            Type.Boolean({
              description:
                'Allow participants to use annotation tools to add information to shared screens.',
            }),
          ),
          anonymous_question_answer: Type.Optional(
            Type.Boolean({ description: 'Allow an anonymous Q&A in a webinar.' }),
          ),
          attendee_on_hold: Type.Optional(
            Type.Boolean({
              description:
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              default: false,
            }),
          ),
          auto_answer: Type.Optional(
            Type.Boolean({
              description:
                'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
            }),
          ),
          auto_saving_chat: Type.Optional(
            Type.Boolean({
              description:
                'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
            }),
          ),
          breakout_room: Type.Optional(
            Type.Boolean({
              description: 'Allow host to split meeting participants into separate, smaller rooms.',
            }),
          ),
          chat: Type.Optional(
            Type.Boolean({
              description:
                'Allow meeting participants to send a message that is visible to all participants.',
            }),
          ),
          closed_caption: Type.Optional(
            Type.Boolean({
              description:
                'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
            }),
          ),
          co_host: Type.Optional(Type.Boolean({ description: 'Allow the host to add co-hosts.' })),
          custom_data_center_regions: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
            }),
          ),
          custom_live_streaming_service: Type.Optional(
            Type.Boolean({ description: 'Custom live streaming.' }),
          ),
          custom_service_instructions: Type.Optional(
            Type.String({ description: 'Custom service instructions.' }),
          ),
          data_center_regions: Type.Optional(
            Type.Union(
              [
                Type.Literal('EU'),
                Type.Literal('HK'),
                Type.Literal('AU'),
                Type.Literal('IN'),
                Type.Literal('TY'),
                Type.Literal('CN'),
                Type.Literal('US'),
                Type.Literal('CA'),
              ],
              {
                description:
                  'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              },
            ),
          ),
          dscp_audio: Type.Optional(
            Type.Integer({ minimum: 1, maximum: 63, description: 'DSCP audio.' }),
          ),
          dscp_marking: Type.Optional(Type.Boolean({ description: 'DSCP marking.' })),
          dscp_video: Type.Optional(
            Type.Integer({ minimum: 1, maximum: 63, description: 'DSCP video.' }),
          ),
          e2e_encryption: Type.Optional(
            Type.Boolean({
              description:
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
            }),
          ),
          entry_exit_chime: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all'), Type.Literal('none')], {
              description:
                'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
            }),
          ),
          far_end_camera_control: Type.Optional(
            Type.Boolean({
              description: 'Allow another user to take control of your camera during a meeting.',
            }),
          ),
          feedback: Type.Optional(
            Type.Boolean({
              description:
                'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
            }),
          ),
          file_transfer: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
            }),
          ),
          group_hd: Type.Optional(
            Type.Boolean({
              description:
                'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
            }),
          ),
          meeting_reactions: Type.Optional(
            Type.Boolean({
              description:
                'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
            }),
          ),
          original_audio: Type.Optional(
            Type.Boolean({
              description: 'Allow users to select original sound in their client settings.',
            }),
          ),
          p2p_connetion: Type.Optional(
            Type.Boolean({
              description: 'Peer to peer connection while only two people are in a meeting.',
            }),
          ),
          p2p_ports: Type.Optional(
            Type.Boolean({ description: 'Peer to peer listening ports range.' }),
          ),
          polling: Type.Optional(
            Type.Boolean({ description: 'Add "Polls" to the meeting controls.' }),
          ),
          ports_range: Type.Optional(
            Type.String({
              description:
                'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
              default: '',
            }),
          ),
          post_meeting_feedback: Type.Optional(
            Type.Boolean({
              description: 'Display a thumbs up or down survey at the end of each meeting.',
            }),
          ),
          private_chat: Type.Optional(
            Type.Boolean({
              description:
                'Allow a meeting participant to send a private message to another participant.',
            }),
          ),
          record_play_own_voice: Type.Optional(
            Type.Boolean({ description: 'Record and play their own voice.' }),
          ),
          remote_control: Type.Optional(
            Type.Boolean({ description: 'Allow users to request remote control.' }),
          ),
          request_permission_to_unmute: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
            }),
          ),
          screen_sharing: Type.Optional(Type.Boolean({ description: 'Allow screen sharing.' })),
          sending_default_email_invites: Type.Optional(
            Type.Boolean({
              description: 'Only show the default email when sending email invites.',
            }),
          ),
          show_a_join_from_your_browser_link: Type.Optional(
            Type.Boolean({
              description:
                'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
            }),
          ),
          show_meeting_control_toolbar: Type.Optional(
            Type.Boolean({ description: 'Always show the meeting control toolbar.' }),
          ),
          stereo_audio: Type.Optional(
            Type.Boolean({
              description: 'Allow users to select stereo audio in their client settings.',
            }),
          ),
          use_html_format_email: Type.Optional(
            Type.Boolean({ description: 'Use HTML formatted email for the Outlook plugin.' }),
          ),
          virtual_background: Type.Optional(
            Type.Boolean({
              description:
                'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
            }),
          ),
          virtual_background_settings: Type.Optional(
            Type.Object(
              {
                allow_upload_custom: Type.Optional(
                  Type.Boolean({ description: 'Allow users to upload custom backgrounds.' }),
                ),
                allow_videos: Type.Optional(
                  Type.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                ),
                enable: Type.Optional(Type.Boolean({ description: 'Enable virtual background.' })),
                files: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.String({ description: 'Unique identifier of the file.' }),
                      ),
                      is_default: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not this file is the default virtual background file.',
                        }),
                      ),
                      name: Type.Optional(Type.String({ description: 'File name.' })),
                      size: Type.Optional(Type.String({ description: 'File size.' })),
                      type: Type.Optional(Type.String({ description: 'File type.' })),
                    }),
                  ),
                ),
              },
              { description: 'Settings to manage virtual background.' },
            ),
          ),
          watermark: Type.Optional(
            Type.Boolean({ description: 'Add a watermark when viewing a shared screen.' }),
          ),
          webinar_question_answer: Type.Optional(
            Type.Boolean({ description: 'Allow a Q&A in a webinar.' }),
          ),
          whiteboard: Type.Optional(
            Type.Boolean({
              description:
                'Allow participants to share a whiteboard that includes annotation tools.',
            }),
          ),
          who_can_share_screen: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all')], {
              description:
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            }),
          ),
          who_can_share_screen_when_someone_is_sharing: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all')], {
              description:
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            }),
          ),
          workplace_by_facebook: Type.Optional(
            Type.Boolean({ description: 'Workplace by facebook.' }),
          ),
        },
        { description: 'Account Settings: In Meeting.' },
      ),
    ),
    integration: Type.Optional(
      Type.Object(
        {
          box: Type.Optional(
            Type.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Box account.',
            }),
          ),
          dropbox: Type.Optional(
            Type.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
            }),
          ),
          google_calendar: Type.Optional(
            Type.Boolean({ description: 'Enable meetings to be scheduled using Google Calendar.' }),
          ),
          google_drive: Type.Optional(
            Type.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
            }),
          ),
          kubi: Type.Optional(
            Type.Boolean({
              description:
                'Enable users to control a connected Kubi device from within a Zoom meeting.',
            }),
          ),
          microsoft_one_drive: Type.Optional(
            Type.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
            }),
          ),
        },
        { description: 'Account Settings: Integration.' },
      ),
    ),
    profile: Type.Optional(
      Type.Object({
        recording_storage_location: Type.Optional(
          Type.Object({
            allowed_values: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
              }),
            ),
            value: Type.Optional(Type.String({ description: 'Abbreviated country code.' })),
          }),
        ),
      }),
    ),
    recording: Type.Optional(
      Type.Object(
        {
          account_user_access_recording: Type.Optional(
            Type.Boolean({
              description:
                'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
            }),
          ),
          allow_recovery_deleted_cloud_recordings: Type.Optional(
            Type.Boolean({
              description:
                'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
            }),
          ),
          archive: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({ description: 'Enable the archiving feature.' }),
                ),
                settings: Type.Optional(
                  Type.Object({
                    audio_file: Type.Optional(
                      Type.Boolean({
                        description: 'Include in-meeting and/or in-webinar audio in the archive.',
                      }),
                    ),
                    cc_transcript_file: Type.Optional(
                      Type.Boolean({
                        description: 'Include closed caption or transcript in the archive.',
                      }),
                    ),
                    chat_file: Type.Optional(
                      Type.Boolean({ description: 'Include in-meeting chat in the archive.' }),
                    ),
                    chat_with_sender_email: Type.Optional(
                      Type.Boolean({ description: 'Include user email in in-meeting chat file.' }),
                    ),
                    video_file: Type.Optional(
                      Type.Boolean({
                        description: 'Include in-meeting and/or in-webinar video in the archive.',
                      }),
                    ),
                  }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                    description:
                      'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                  }),
                ),
              },
              {
                description:
                  '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
              },
            ),
          ),
          auto_delete_cmr: Type.Optional(
            Type.Boolean({
              description:
                'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
            }),
          ),
          auto_delete_cmr_days: Type.Optional(
            Type.Integer({
              description:
                "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
            }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
            }),
          ),
          cloud_recording: Type.Optional(
            Type.Boolean({
              description: 'Allow hosts to record and save the meeting in the cloud.',
            }),
          ),
          cloud_recording_download: Type.Optional(
            Type.Boolean({ description: 'Cloud recording downloads.' }),
          ),
          cloud_recording_download_host: Type.Optional(
            Type.Boolean({ description: 'Only the host can download cloud recordings.' }),
          ),
          host_delete_cloud_recording: Type.Optional(
            Type.Boolean({
              description:
                'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
            }),
          ),
          ip_address_access_control: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  }),
                ),
                ip_addresses_or_ranges: Type.Optional(
                  Type.String({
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
          local_recording: Type.Optional(
            Type.Boolean({
              description: 'Allow hosts and participants to record the meeting using a local file.',
            }),
          ),
          prevent_host_access_recording: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
            }),
          ),
          record_audio_file: Type.Optional(
            Type.Boolean({ description: 'Record an audio only file.' }),
          ),
          record_gallery_view: Type.Optional(
            Type.Boolean({ description: 'Record the gallery view with a shared screen.' }),
          ),
          record_speaker_view: Type.Optional(
            Type.Boolean({ description: 'Record the active speaker with a shared screen.' }),
          ),
          recording_audio_transcript: Type.Optional(
            Type.Boolean({
              description:
                'Automatically transcribe the audio of the meeting or webinar to the cloud.',
            }),
          ),
          recording_disclaimer: Type.Optional(
            Type.Boolean({
              description: 'Show a disclaimer to participants before a recording starts\n',
            }),
          ),
          recording_password_requirement: Type.Optional(
            Type.Object(
              {
                have_letter: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                  }),
                ),
                have_number: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one special character(!, @, #..).',
                  }),
                ),
                length: Type.Optional(
                  Type.Integer({
                    maximum: 10,
                    description: 'Minimum required length for the password.',
                  }),
                ),
                only_allow_numeric: Type.Optional(
                  Type.Boolean({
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
          required_password_for_existing_cloud_recordings: Type.Optional(
            Type.Boolean({
              description: 'Require a passcode to access existing cloud recordings.',
            }),
          ),
          save_chat_text: Type.Optional(
            Type.Boolean({ description: 'Save the chat text from the meeting.' }),
          ),
          show_timestamp: Type.Optional(
            Type.Boolean({ description: 'Add a timestamp to the recording.' }),
          ),
        },
        { description: 'Account Settings: Recording.' },
      ),
    ),
    schedule_meeting: Type.Optional(
      Type.Object(
        {
          audio_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('both'),
                Type.Literal('telephony'),
                Type.Literal('voip'),
                Type.Literal('thirdParty'),
              ],
              {
                description:
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                default: 'both',
              },
            ),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({ description: 'Only Zoom users who are signed in can join meetings.' }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description: 'Only signed in users with a specified domain can join the meeting. ',
            }),
          ),
          enforce_login_with_domains: Type.Optional(
            Type.Boolean({
              description: 'Only signed in users with a specific domain can join meetings.',
            }),
          ),
          force_pmi_jbh_password: Type.Optional(
            Type.Boolean({
              description:
                'Require a password for Personal Meetings if attendees can join before host.',
            }),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start meetings with the host video on.' }),
          ),
          join_before_host: Type.Optional(
            Type.Boolean({
              description: 'Allow participants to join the meeting before the host arrives.',
            }),
          ),
          meeting_password_requirement: Type.Optional(
            Type.Object(
              {
                consecutive_characters_length: Type.Optional(
                  Type.Union([
                    Type.Literal(0),
                    Type.Literal(4),
                    Type.Literal(5),
                    Type.Literal(6),
                    Type.Literal(7),
                    Type.Literal(8),
                  ]),
                ),
                have_letter: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                  }),
                ),
                have_number: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                  }),
                ),
                have_upper_and_lower_characters: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must include both uppercase and lowercase characters.',
                  }),
                ),
                length: Type.Optional(
                  Type.Integer({
                    description:
                      'The minimum length that the meeting/webinar password needs to have.',
                  }),
                ),
                only_allow_numeric: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must only contain numbers and no other characters.',
                  }),
                ),
                weak_enhance_detection: Type.Optional(
                  Type.Boolean({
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
          not_store_meeting_topic: Type.Optional(
            Type.Boolean({ description: 'Always display "Zoom Meeting" as the meeting topic.' }),
          ),
          participant_video: Type.Optional(
            Type.Boolean({
              description:
                'Start meetings with the participant video on. Participants can change this setting during the meeting.',
            }),
          ),
          personal_meeting: Type.Optional(
            Type.Boolean({
              description:
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            }),
          ),
          require_password_for_instant_meetings: Type.Optional(
            Type.Boolean({
              description:
                'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_pmi_meetings: Type.Optional(
            Type.Union([Type.Literal('jbh_only'), Type.Literal('all'), Type.Literal('none')], {
              description:
                'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_scheduled_meetings: Type.Optional(
            Type.Boolean({
              description: 'Require a password for meetings which have already been scheduled\n',
            }),
          ),
          require_password_for_scheduling_new_meetings: Type.Optional(
            Type.Boolean({
              description:
                'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
          use_pmi_for_instant_meetings: Type.Optional(
            Type.Boolean({
              description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
            }),
          ),
          use_pmi_for_scheduled_meetings: Type.Optional(
            Type.Boolean({
              description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
            }),
          ),
        },
        { description: 'Account Settings: Schedule Meeting.' },
      ),
    ),
    security: Type.Optional(
      Type.Object(
        {
          admin_change_name_pic: Type.Optional(
            Type.Boolean({
              description: "Only account administrators can change a user's username and picture.",
            }),
          ),
          hide_billing_info: Type.Optional(
            Type.Boolean({ description: 'Hide billing information.' }),
          ),
          import_photos_from_devices: Type.Optional(
            Type.Boolean({
              description: 'Allow users to import photos from a photo library on a  device.',
            }),
          ),
          password_requirement: Type.Optional(
            Type.Object(
              {
                consecutive_characters_length: Type.Optional(
                  Type.Integer({
                    description:
                      '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                  }),
                ),
                minimum_password_length: Type.Optional(
                  Type.Integer({
                    minimum: 8,
                    maximum: 14,
                    description:
                      'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                  }),
                ),
                weak_enhance_detection: Type.Optional(
                  Type.Boolean({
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
          sign_again_period_for_inactivity_on_client: Type.Optional(
            Type.Integer({
              description:
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
            }),
          ),
          sign_again_period_for_inactivity_on_web: Type.Optional(
            Type.Integer({
              description:
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
            }),
          ),
          sign_in_with_two_factor_auth: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('group'),
                Type.Literal('role'),
                Type.Literal('none'),
              ],
              {
                description:
                  'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
              },
            ),
          ),
          sign_in_with_two_factor_auth_groups: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
            }),
          ),
          sign_in_with_two_factor_auth_roles: Type.Optional(
            Type.Array(Type.String(), {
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
    telephony: Type.Optional(
      Type.Object(
        {
          audio_conference_info: Type.Optional(
            Type.String({ description: 'Third party audio conference info.' }),
          ),
          telephony_regions: Type.Optional(
            Type.Object(
              {
                allowed_values: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'Telephony region options provided by Zoom to select from.',
                  }),
                ),
                selection_values: Type.Optional(
                  Type.Array(Type.String(), {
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
          third_party_audio: Type.Optional(
            Type.Boolean({
              description:
                'Users can join the meeting using the existing third party audio configuration.',
            }),
          ),
        },
        { description: 'Account Settings: Telephony.' },
      ),
    ),
    tsp: Type.Optional(
      Type.Object(
        {
          call_out: Type.Optional(Type.Boolean({ description: 'Call Out' })),
          call_out_countries: Type.Optional(
            Type.Array(Type.Any(), { description: 'Call Out Countries/Regions' }),
          ),
          display_toll_free_numbers: Type.Optional(
            Type.Boolean({ description: 'Display toll-free numbers' }),
          ),
          show_international_numbers_link: Type.Optional(
            Type.Boolean({
              description: 'Show international numbers link on the invitation email',
            }),
          ),
        },
        { description: 'Account Settings: TSP.' },
      ),
    ),
    zoom_rooms: Type.Optional(
      Type.Object(
        {
          auto_start_stop_scheduled_meetings: Type.Optional(
            Type.Boolean({ description: 'Automatic start and stop for scheduled meetings.' }),
          ),
          cmr_for_instant_meeting: Type.Optional(
            Type.Boolean({ description: 'Cloud recording for instant meetings.' }),
          ),
          force_private_meeting: Type.Optional(
            Type.Boolean({ description: 'Shift all meetings to private.' }),
          ),
          hide_host_information: Type.Optional(
            Type.Boolean({ description: 'Hide host and meeting ID from private meetings.' }),
          ),
          list_meetings_with_calendar: Type.Optional(
            Type.Boolean({ description: 'Display meeting list with calendar integration.' }),
          ),
          start_airplay_manually: Type.Optional(
            Type.Boolean({ description: 'Start AirPlay service manually.' }),
          ),
          ultrasonic: Type.Optional(
            Type.Boolean({
              description: 'Automatic direct sharing using an ultrasonic proximity signal.',
            }),
          ),
          upcoming_meeting_alert: Type.Optional(
            Type.Boolean({ description: 'Upcoming meeting alert.' }),
          ),
          weekly_system_restart: Type.Optional(
            Type.Boolean({ description: 'Weekly system restart.' }),
          ),
          zr_post_meeting_feedback: Type.Optional(
            Type.Boolean({ description: 'Zoom Room post meeting feedback.' }),
          ),
        },
        { description: 'Account Settings: Zoom Rooms.' },
      ),
    ),
  },
  { ref: 'AccountSettings' },
)

export type AccountSettings = Static<typeof AccountSettingsSchema>

export const AccountSettingsAuthenticationSchema = Type.Union(
  [
    Type.Object({
      authentication_options: Type.Optional(
        Type.Array(
          Type.Object({
            default_option: Type.Optional(
              Type.Boolean({ description: 'Authentication default option' }),
            ),
            domains: Type.Optional(Type.String({ description: 'Authentication domians' })),
            id: Type.Optional(Type.String({ description: 'Authentication id' })),
            name: Type.Optional(Type.String({ description: 'Authentication name' })),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('enforce_login'),
                  Type.Literal('enforce_login_with_same_account'),
                  Type.Literal('enforce_login_with_domains'),
                ],
                {
                  description:
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                },
              ),
            ),
            visible: Type.Optional(Type.Boolean({ description: 'Authentication visible' })),
          }),
          { description: 'Meeting Authentication Options' },
        ),
      ),
      meeting_authentication: Type.Optional(
        Type.Boolean({ description: 'Only authenticated users can join meetings' }),
      ),
    }),
    Type.Object({
      authentication_options: Type.Optional(
        Type.Array(
          Type.Object({
            default_option: Type.Optional(
              Type.Boolean({ description: 'Authentication default option' }),
            ),
            domains: Type.Optional(Type.String({ description: 'Authentication domians' })),
            id: Type.Optional(Type.String({ description: 'Authentication id' })),
            name: Type.Optional(Type.String({ description: 'Authentication name' })),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('internally'),
                  Type.Literal('enforce_login'),
                  Type.Literal('enforce_login_with_domains'),
                ],
                { description: 'Authentication type' },
              ),
            ),
            visible: Type.Optional(Type.Boolean({ description: 'Authentication visible' })),
          }),
        ),
      ),
      recording_authentication: Type.Optional(
        Type.Boolean({ description: 'Only authenticated users can view cloud recordings' }),
      ),
    }),
  ],
  { ref: 'AccountSettingsAuthentication' },
)

export type AccountSettingsAuthentication = Static<typeof AccountSettingsAuthenticationSchema>

export const AccountSettingsAuthenticationUpdateSchema = Type.Union(
  [
    Type.Object(
      {
        authentication_option: Type.Optional(
          Type.Object(
            {
              action: Type.Optional(
                Type.Union([Type.Literal('update'), Type.Literal('delete'), Type.Literal('add')], {
                  description:
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                }),
              ),
              default_option: Type.Optional(
                Type.Boolean({
                  description:
                    'Specify whether you would like to set this authentication option as the default option or not.',
                }),
              ),
              domains: Type.Optional(
                Type.String({
                  description:
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                }),
              ),
              id: Type.Optional(
                Type.String({
                  description:
                    ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                }),
              ),
              name: Type.Optional(
                Type.String({ description: 'Unique name for the authentication option.' }),
              ),
              type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('enforce_login'),
                    Type.Literal('enforce_login_with_same_account'),
                    Type.Literal('enforce_login_with_domains'),
                  ],
                  {
                    description:
                      ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                  },
                ),
              ),
            },
            { description: 'Meeting Authentication Options' },
          ),
        ),
        meeting_authentication: Type.Optional(
          Type.Boolean({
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
    Type.Object(
      {
        authentication_option: Type.Optional(
          Type.Object(
            {
              action: Type.Optional(
                Type.Union([Type.Literal('update'), Type.Literal('delete'), Type.Literal('add')], {
                  description:
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                }),
              ),
              default_option: Type.Optional(
                Type.Boolean({
                  description:
                    'Specify whether you would like to set this authentication option as the default option or not.',
                }),
              ),
              domains: Type.Optional(
                Type.String({
                  description:
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                }),
              ),
              id: Type.Optional(
                Type.String({
                  description:
                    ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                }),
              ),
              name: Type.Optional(
                Type.String({ description: 'Unique name for the authentication option.' }),
              ),
              type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('internally'),
                    Type.Literal('enforce_login'),
                    Type.Literal('enforce_login_with_domains'),
                  ],
                  {
                    description:
                      'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                  },
                ),
              ),
            },
            { description: 'Specify the authentication options for this account.' },
          ),
        ),
        recording_authentication: Type.Optional(
          Type.Boolean({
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
  { ref: 'AccountSettingsAuthenticationUpdate' },
)

export type AccountSettingsAuthenticationUpdate = Static<
  typeof AccountSettingsAuthenticationUpdateSchema
>

export const AccountSettingsEmailNotificationSchema = Type.Object(
  {
    alternative_host_reminder: Type.Optional(
      Type.Boolean({
        description: 'Notify when an alternative host is set or removed from a meeting.',
      }),
    ),
    cancel_meeting_reminder: Type.Optional(
      Type.Boolean({
        description: 'Notify the host and participants when a meeting is cancelled.',
      }),
    ),
    cloud_recording_avaliable_reminder: Type.Optional(
      Type.Boolean({ description: 'Notify host when cloud recording is available.' }),
    ),
    jbh_reminder: Type.Optional(
      Type.Boolean({
        description: 'Notify the host when participants join the meeting before them.',
      }),
    ),
    low_host_count_reminder: Type.Optional(
      Type.Boolean({ description: 'Notify user when host licenses are running low.' }),
    ),
    schedule_for_reminder: Type.Optional(
      Type.Boolean({
        description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
      }),
    ),
  },
  { ref: 'AccountSettingsEmailNotification', description: 'Account Settings: Notification.' },
)

export type AccountSettingsEmailNotification = Static<typeof AccountSettingsEmailNotificationSchema>

export const AccountSettingsFeatureSchema = Type.Object(
  {
    meeting_capacity: Type.Optional(
      Type.Integer({
        description: 'Set the maximum number of participants a host can have in a single meeting.',
      }),
    ),
  },
  { ref: 'AccountSettingsFeature', description: 'Account Settings: Feature.' },
)

export type AccountSettingsFeature = Static<typeof AccountSettingsFeatureSchema>

export const AccountSettingsInMeetingSchema = Type.Object(
  {
    alert_guest_join: Type.Optional(
      Type.Boolean({ description: 'Identify guest participants in a meeting or webinar.' }),
    ),
    allow_live_streaming: Type.Optional(Type.Boolean({ description: 'Allow live streaming.' })),
    allow_participants_to_rename: Type.Optional(
      Type.Boolean({
        description:
          'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
      }),
    ),
    allow_show_zoom_windows: Type.Optional(
      Type.Boolean({ description: 'Show the Zoom desktop application when sharing screens. ' }),
    ),
    annotation: Type.Optional(
      Type.Boolean({
        description:
          'Allow participants to use annotation tools to add information to shared screens.',
      }),
    ),
    anonymous_question_answer: Type.Optional(
      Type.Boolean({ description: 'Allow an anonymous Q&A in a webinar.' }),
    ),
    attendee_on_hold: Type.Optional(
      Type.Boolean({
        description:
          'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
        default: false,
      }),
    ),
    auto_answer: Type.Optional(
      Type.Boolean({
        description:
          'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
      }),
    ),
    auto_saving_chat: Type.Optional(
      Type.Boolean({
        description:
          'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
      }),
    ),
    breakout_room: Type.Optional(
      Type.Boolean({
        description: 'Allow host to split meeting participants into separate, smaller rooms.',
      }),
    ),
    chat: Type.Optional(
      Type.Boolean({
        description:
          'Allow meeting participants to send a message that is visible to all participants.',
      }),
    ),
    closed_caption: Type.Optional(
      Type.Boolean({
        description:
          'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
      }),
    ),
    co_host: Type.Optional(Type.Boolean({ description: 'Allow the host to add co-hosts.' })),
    custom_data_center_regions: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      }),
    ),
    custom_live_streaming_service: Type.Optional(
      Type.Boolean({ description: 'Custom live streaming.' }),
    ),
    custom_service_instructions: Type.Optional(
      Type.String({ description: 'Custom service instructions.' }),
    ),
    data_center_regions: Type.Optional(
      Type.Union(
        [
          Type.Literal('EU'),
          Type.Literal('HK'),
          Type.Literal('AU'),
          Type.Literal('IN'),
          Type.Literal('TY'),
          Type.Literal('CN'),
          Type.Literal('US'),
          Type.Literal('CA'),
        ],
        {
          description:
            'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
        },
      ),
    ),
    dscp_audio: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 63, description: 'DSCP audio.' }),
    ),
    dscp_marking: Type.Optional(Type.Boolean({ description: 'DSCP marking.' })),
    dscp_video: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 63, description: 'DSCP video.' }),
    ),
    e2e_encryption: Type.Optional(
      Type.Boolean({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      }),
    ),
    entry_exit_chime: Type.Optional(
      Type.Union([Type.Literal('host'), Type.Literal('all'), Type.Literal('none')], {
        description:
          'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
      }),
    ),
    far_end_camera_control: Type.Optional(
      Type.Boolean({
        description: 'Allow another user to take control of your camera during a meeting.',
      }),
    ),
    feedback: Type.Optional(
      Type.Boolean({
        description:
          'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
      }),
    ),
    file_transfer: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
      }),
    ),
    group_hd: Type.Optional(
      Type.Boolean({
        description:
          'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
      }),
    ),
    meeting_reactions: Type.Optional(
      Type.Boolean({
        description:
          'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
      }),
    ),
    original_audio: Type.Optional(
      Type.Boolean({
        description: 'Allow users to select original sound in their client settings.',
      }),
    ),
    p2p_connetion: Type.Optional(
      Type.Boolean({
        description: 'Peer to peer connection while only two people are in a meeting.',
      }),
    ),
    p2p_ports: Type.Optional(Type.Boolean({ description: 'Peer to peer listening ports range.' })),
    polling: Type.Optional(Type.Boolean({ description: 'Add "Polls" to the meeting controls.' })),
    ports_range: Type.Optional(
      Type.String({
        description:
          'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
        default: '',
      }),
    ),
    post_meeting_feedback: Type.Optional(
      Type.Boolean({
        description: 'Display a thumbs up or down survey at the end of each meeting.',
      }),
    ),
    private_chat: Type.Optional(
      Type.Boolean({
        description:
          'Allow a meeting participant to send a private message to another participant.',
      }),
    ),
    record_play_own_voice: Type.Optional(
      Type.Boolean({ description: 'Record and play their own voice.' }),
    ),
    remote_control: Type.Optional(
      Type.Boolean({ description: 'Allow users to request remote control.' }),
    ),
    request_permission_to_unmute: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
      }),
    ),
    screen_sharing: Type.Optional(Type.Boolean({ description: 'Allow screen sharing.' })),
    sending_default_email_invites: Type.Optional(
      Type.Boolean({ description: 'Only show the default email when sending email invites.' }),
    ),
    show_a_join_from_your_browser_link: Type.Optional(
      Type.Boolean({
        description:
          'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
      }),
    ),
    show_meeting_control_toolbar: Type.Optional(
      Type.Boolean({ description: 'Always show the meeting control toolbar.' }),
    ),
    stereo_audio: Type.Optional(
      Type.Boolean({ description: 'Allow users to select stereo audio in their client settings.' }),
    ),
    use_html_format_email: Type.Optional(
      Type.Boolean({ description: 'Use HTML formatted email for the Outlook plugin.' }),
    ),
    virtual_background: Type.Optional(
      Type.Boolean({
        description:
          'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
      }),
    ),
    virtual_background_settings: Type.Optional(
      Type.Object(
        {
          allow_upload_custom: Type.Optional(
            Type.Boolean({ description: 'Allow users to upload custom backgrounds.' }),
          ),
          allow_videos: Type.Optional(
            Type.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
          ),
          enable: Type.Optional(Type.Boolean({ description: 'Enable virtual background.' })),
          files: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.String({ description: 'Unique identifier of the file.' })),
                is_default: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not this file is the default virtual background file.',
                  }),
                ),
                name: Type.Optional(Type.String({ description: 'File name.' })),
                size: Type.Optional(Type.String({ description: 'File size.' })),
                type: Type.Optional(Type.String({ description: 'File type.' })),
              }),
            ),
          ),
        },
        { description: 'Settings to manage virtual background.' },
      ),
    ),
    watermark: Type.Optional(
      Type.Boolean({ description: 'Add a watermark when viewing a shared screen.' }),
    ),
    webinar_question_answer: Type.Optional(
      Type.Boolean({ description: 'Allow a Q&A in a webinar.' }),
    ),
    whiteboard: Type.Optional(
      Type.Boolean({
        description: 'Allow participants to share a whiteboard that includes annotation tools.',
      }),
    ),
    who_can_share_screen: Type.Optional(
      Type.Union([Type.Literal('host'), Type.Literal('all')], {
        description:
          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    who_can_share_screen_when_someone_is_sharing: Type.Optional(
      Type.Union([Type.Literal('host'), Type.Literal('all')], {
        description:
          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    workplace_by_facebook: Type.Optional(Type.Boolean({ description: 'Workplace by facebook.' })),
  },
  { ref: 'AccountSettingsInMeeting', description: 'Account Settings: In Meeting.' },
)

export type AccountSettingsInMeeting = Static<typeof AccountSettingsInMeetingSchema>

export const AccountSettingsIntegrationSchema = Type.Object(
  {
    box: Type.Optional(
      Type.Boolean({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Box account.',
      }),
    ),
    dropbox: Type.Optional(
      Type.Boolean({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
      }),
    ),
    google_calendar: Type.Optional(
      Type.Boolean({ description: 'Enable meetings to be scheduled using Google Calendar.' }),
    ),
    google_drive: Type.Optional(
      Type.Boolean({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
      }),
    ),
    kubi: Type.Optional(
      Type.Boolean({
        description: 'Enable users to control a connected Kubi device from within a Zoom meeting.',
      }),
    ),
    microsoft_one_drive: Type.Optional(
      Type.Boolean({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
      }),
    ),
  },
  { ref: 'AccountSettingsIntegration', description: 'Account Settings: Integration.' },
)

export type AccountSettingsIntegration = Static<typeof AccountSettingsIntegrationSchema>

export const AccountSettingsRecordingSchema = Type.Object(
  {
    account_user_access_recording: Type.Optional(
      Type.Boolean({
        description:
          'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
      }),
    ),
    allow_recovery_deleted_cloud_recordings: Type.Optional(
      Type.Boolean({
        description:
          'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
      }),
    ),
    archive: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(Type.Boolean({ description: 'Enable the archiving feature.' })),
          settings: Type.Optional(
            Type.Object({
              audio_file: Type.Optional(
                Type.Boolean({
                  description: 'Include in-meeting and/or in-webinar audio in the archive.',
                }),
              ),
              cc_transcript_file: Type.Optional(
                Type.Boolean({
                  description: 'Include closed caption or transcript in the archive.',
                }),
              ),
              chat_file: Type.Optional(
                Type.Boolean({ description: 'Include in-meeting chat in the archive.' }),
              ),
              chat_with_sender_email: Type.Optional(
                Type.Boolean({ description: 'Include user email in in-meeting chat file.' }),
              ),
              video_file: Type.Optional(
                Type.Boolean({
                  description: 'Include in-meeting and/or in-webinar video in the archive.',
                }),
              ),
            }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
            }),
          ),
        },
        {
          description:
            '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
        },
      ),
    ),
    auto_delete_cmr: Type.Optional(
      Type.Boolean({
        description:
          'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
      }),
    ),
    auto_delete_cmr_days: Type.Optional(
      Type.Integer({
        description:
          "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
      }),
    ),
    auto_recording: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      }),
    ),
    cloud_recording: Type.Optional(
      Type.Boolean({ description: 'Allow hosts to record and save the meeting in the cloud.' }),
    ),
    cloud_recording_download: Type.Optional(
      Type.Boolean({ description: 'Cloud recording downloads.' }),
    ),
    cloud_recording_download_host: Type.Optional(
      Type.Boolean({ description: 'Only the host can download cloud recordings.' }),
    ),
    host_delete_cloud_recording: Type.Optional(
      Type.Boolean({
        description:
          'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
      }),
    ),
    ip_address_access_control: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
            }),
          ),
          ip_addresses_or_ranges: Type.Optional(
            Type.String({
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
    local_recording: Type.Optional(
      Type.Boolean({
        description: 'Allow hosts and participants to record the meeting using a local file.',
      }),
    ),
    prevent_host_access_recording: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
      }),
    ),
    record_audio_file: Type.Optional(Type.Boolean({ description: 'Record an audio only file.' })),
    record_gallery_view: Type.Optional(
      Type.Boolean({ description: 'Record the gallery view with a shared screen.' }),
    ),
    record_speaker_view: Type.Optional(
      Type.Boolean({ description: 'Record the active speaker with a shared screen.' }),
    ),
    recording_audio_transcript: Type.Optional(
      Type.Boolean({
        description: 'Automatically transcribe the audio of the meeting or webinar to the cloud.',
      }),
    ),
    recording_disclaimer: Type.Optional(
      Type.Boolean({
        description: 'Show a disclaimer to participants before a recording starts\n',
      }),
    ),
    recording_password_requirement: Type.Optional(
      Type.Object(
        {
          have_letter: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
            }),
          ),
          have_number: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether or not password must contain at least one number(1, 2, 3..).',
            }),
          ),
          have_special_character: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether or not password must contain at least one special character(!, @, #..).',
            }),
          ),
          length: Type.Optional(
            Type.Integer({ maximum: 10, description: 'Minimum required length for the password.' }),
          ),
          only_allow_numeric: Type.Optional(
            Type.Boolean({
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
    required_password_for_existing_cloud_recordings: Type.Optional(
      Type.Boolean({ description: 'Require a passcode to access existing cloud recordings.' }),
    ),
    save_chat_text: Type.Optional(
      Type.Boolean({ description: 'Save the chat text from the meeting.' }),
    ),
    show_timestamp: Type.Optional(
      Type.Boolean({ description: 'Add a timestamp to the recording.' }),
    ),
  },
  { ref: 'AccountSettingsRecording', description: 'Account Settings: Recording.' },
)

export type AccountSettingsRecording = Static<typeof AccountSettingsRecordingSchema>

export const AccountSettingsRecordingAuthenticationUpdateSchema = Type.Object(
  {
    authentication_option: Type.Optional(
      Type.Object({
        action: Type.Optional(
          Type.Union([Type.Literal('update'), Type.Literal('add'), Type.Literal('delete')]),
        ),
        default_option: Type.Optional(Type.Boolean()),
        domains: Type.Optional(Type.String()),
        id: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        type: Type.Optional(
          Type.Union([
            Type.Literal('internally'),
            Type.Literal('enforce_login'),
            Type.Literal('enforce_login_with_domains'),
          ]),
        ),
      }),
    ),
    recording_authentication: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'AccountSettingsRecordingAuthenticationUpdate',
    description:
      'Only authenticated users can view cloud recordings\nThe viewers need to authenticate prior to viewing the cloud recordings, hosts can choose one of the authentication methods when sharing a cloud recording.',
  },
)

export type AccountSettingsRecordingAuthenticationUpdate = Static<
  typeof AccountSettingsRecordingAuthenticationUpdateSchema
>

export const AccountSettingsScheduleMeetingSchema = Type.Object(
  {
    audio_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('both'),
          Type.Literal('telephony'),
          Type.Literal('voip'),
          Type.Literal('thirdParty'),
        ],
        {
          description:
            'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
          default: 'both',
        },
      ),
    ),
    enforce_login: Type.Optional(
      Type.Boolean({ description: 'Only Zoom users who are signed in can join meetings.' }),
    ),
    enforce_login_domains: Type.Optional(
      Type.String({
        description: 'Only signed in users with a specified domain can join the meeting. ',
      }),
    ),
    enforce_login_with_domains: Type.Optional(
      Type.Boolean({
        description: 'Only signed in users with a specific domain can join meetings.',
      }),
    ),
    force_pmi_jbh_password: Type.Optional(
      Type.Boolean({
        description: 'Require a password for Personal Meetings if attendees can join before host.',
      }),
    ),
    host_video: Type.Optional(
      Type.Boolean({ description: 'Start meetings with the host video on.' }),
    ),
    join_before_host: Type.Optional(
      Type.Boolean({
        description: 'Allow participants to join the meeting before the host arrives.',
      }),
    ),
    meeting_password_requirement: Type.Optional(
      Type.Object(
        {
          consecutive_characters_length: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(4),
              Type.Literal(5),
              Type.Literal(6),
              Type.Literal(7),
              Type.Literal(8),
            ]),
          ),
          have_letter: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
            }),
          ),
          have_number: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
            }),
          ),
          have_special_character: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the password must have at least 1 special character (!,@,#...).',
            }),
          ),
          have_upper_and_lower_characters: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the password must include both uppercase and lowercase characters.',
            }),
          ),
          length: Type.Optional(
            Type.Integer({
              description: 'The minimum length that the meeting/webinar password needs to have.',
            }),
          ),
          only_allow_numeric: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the password must only contain numbers and no other characters.',
            }),
          ),
          weak_enhance_detection: Type.Optional(
            Type.Boolean({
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
    not_store_meeting_topic: Type.Optional(
      Type.Boolean({ description: 'Always display "Zoom Meeting" as the meeting topic.' }),
    ),
    participant_video: Type.Optional(
      Type.Boolean({
        description:
          'Start meetings with the participant video on. Participants can change this setting during the meeting.',
      }),
    ),
    personal_meeting: Type.Optional(
      Type.Boolean({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      }),
    ),
    require_password_for_instant_meetings: Type.Optional(
      Type.Boolean({
        description:
          'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_pmi_meetings: Type.Optional(
      Type.Union([Type.Literal('jbh_only'), Type.Literal('all'), Type.Literal('none')], {
        description:
          'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_scheduled_meetings: Type.Optional(
      Type.Boolean({
        description: 'Require a password for meetings which have already been scheduled\n',
      }),
    ),
    require_password_for_scheduling_new_meetings: Type.Optional(
      Type.Boolean({
        description:
          'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
      }),
    ),
    use_pmi_for_instant_meetings: Type.Optional(
      Type.Boolean({
        description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
      }),
    ),
    use_pmi_for_scheduled_meetings: Type.Optional(
      Type.Boolean({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' }),
    ),
  },
  { ref: 'AccountSettingsScheduleMeeting', description: 'Account Settings: Schedule Meeting.' },
)

export type AccountSettingsScheduleMeeting = Static<typeof AccountSettingsScheduleMeetingSchema>

export const AccountSettingsSecuritySchema = Type.Object(
  {
    admin_change_name_pic: Type.Optional(
      Type.Boolean({
        description: "Only account administrators can change a user's username and picture.",
      }),
    ),
    hide_billing_info: Type.Optional(Type.Boolean({ description: 'Hide billing information.' })),
    import_photos_from_devices: Type.Optional(
      Type.Boolean({
        description: 'Allow users to import photos from a photo library on a  device.',
      }),
    ),
    password_requirement: Type.Optional(
      Type.Object(
        {
          consecutive_characters_length: Type.Optional(
            Type.Integer({
              description:
                '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
            }),
          ),
          have_special_character: Type.Optional(
            Type.Boolean({
              description:
                'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
            }),
          ),
          minimum_password_length: Type.Optional(
            Type.Integer({
              minimum: 8,
              maximum: 14,
              description:
                'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
            }),
          ),
          weak_enhance_detection: Type.Optional(
            Type.Boolean({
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
    sign_again_period_for_inactivity_on_client: Type.Optional(
      Type.Integer({
        description:
          'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
      }),
    ),
    sign_again_period_for_inactivity_on_web: Type.Optional(
      Type.Integer({
        description:
          'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
      }),
    ),
    sign_in_with_two_factor_auth: Type.Optional(
      Type.Union(
        [Type.Literal('all'), Type.Literal('group'), Type.Literal('role'), Type.Literal('none')],
        {
          description:
            'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
        },
      ),
    ),
    sign_in_with_two_factor_auth_groups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
      }),
    ),
    sign_in_with_two_factor_auth_roles: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
      }),
    ),
  },
  {
    ref: 'AccountSettingsSecurity',
    description:
      '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
  },
)

export type AccountSettingsSecurity = Static<typeof AccountSettingsSecuritySchema>

export const AccountSettingsTSPSchema = Type.Object(
  {
    call_out: Type.Optional(Type.Boolean({ description: 'Call Out' })),
    call_out_countries: Type.Optional(
      Type.Array(Type.Any(), { description: 'Call Out Countries/Regions' }),
    ),
    display_toll_free_numbers: Type.Optional(
      Type.Boolean({ description: 'Display toll-free numbers' }),
    ),
    show_international_numbers_link: Type.Optional(
      Type.Boolean({ description: 'Show international numbers link on the invitation email' }),
    ),
  },
  { ref: 'AccountSettingsTSP', description: 'Account Settings: TSP.' },
)

export type AccountSettingsTSP = Static<typeof AccountSettingsTSPSchema>

export const AccountSettingsTelephonySchema = Type.Object(
  {
    audio_conference_info: Type.Optional(
      Type.String({ description: 'Third party audio conference info.' }),
    ),
    telephony_regions: Type.Optional(
      Type.Object(
        {
          allowed_values: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Telephony region options provided by Zoom to select from.',
            }),
          ),
          selection_values: Type.Optional(
            Type.Array(Type.String(), {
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
    third_party_audio: Type.Optional(
      Type.Boolean({
        description:
          'Users can join the meeting using the existing third party audio configuration.',
      }),
    ),
  },
  { ref: 'AccountSettingsTelephony', description: 'Account Settings: Telephony.' },
)

export type AccountSettingsTelephony = Static<typeof AccountSettingsTelephonySchema>

export const AccountSettingsUpdateTelephonySchema = Type.Object(
  {
    audio_conference_info: Type.Optional(
      Type.String({ description: 'Third party audio conference info.' }),
    ),
    telephony_regions: Type.Optional(
      Type.Object(
        {
          selection_values: Type.Optional(
            Type.Array(Type.String(), {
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
    third_party_audio: Type.Optional(
      Type.Boolean({
        description:
          'Users can join the meeting using the existing third party audio configuration.',
      }),
    ),
  },
  { ref: 'AccountSettingsUpdateTelephony', description: 'Account Settings Update: Telephony.' },
)

export type AccountSettingsUpdateTelephony = Static<typeof AccountSettingsUpdateTelephonySchema>

export const AccountSettingsZoomRoomsSchema = Type.Object(
  {
    auto_start_stop_scheduled_meetings: Type.Optional(
      Type.Boolean({ description: 'Automatic start and stop for scheduled meetings.' }),
    ),
    cmr_for_instant_meeting: Type.Optional(
      Type.Boolean({ description: 'Cloud recording for instant meetings.' }),
    ),
    force_private_meeting: Type.Optional(
      Type.Boolean({ description: 'Shift all meetings to private.' }),
    ),
    hide_host_information: Type.Optional(
      Type.Boolean({ description: 'Hide host and meeting ID from private meetings.' }),
    ),
    list_meetings_with_calendar: Type.Optional(
      Type.Boolean({ description: 'Display meeting list with calendar integration.' }),
    ),
    start_airplay_manually: Type.Optional(
      Type.Boolean({ description: 'Start AirPlay service manually.' }),
    ),
    ultrasonic: Type.Optional(
      Type.Boolean({
        description: 'Automatic direct sharing using an ultrasonic proximity signal.',
      }),
    ),
    upcoming_meeting_alert: Type.Optional(Type.Boolean({ description: 'Upcoming meeting alert.' })),
    weekly_system_restart: Type.Optional(Type.Boolean({ description: 'Weekly system restart.' })),
    zr_post_meeting_feedback: Type.Optional(
      Type.Boolean({ description: 'Zoom Room post meeting feedback.' }),
    ),
  },
  { ref: 'AccountSettingsZoomRooms', description: 'Account Settings: Zoom Rooms.' },
)

export type AccountSettingsZoomRooms = Static<typeof AccountSettingsZoomRoomsSchema>

export const AccountUpdateSettingsSchema = Type.Object(
  {
    email_notification: Type.Optional(
      Type.Object(
        {
          alternative_host_reminder: Type.Optional(
            Type.Boolean({
              description: 'Notify when an alternative host is set or removed from a meeting.',
            }),
          ),
          cancel_meeting_reminder: Type.Optional(
            Type.Boolean({
              description: 'Notify the host and participants when a meeting is cancelled.',
            }),
          ),
          cloud_recording_avaliable_reminder: Type.Optional(
            Type.Boolean({ description: 'Notify host when cloud recording is available.' }),
          ),
          jbh_reminder: Type.Optional(
            Type.Boolean({
              description: 'Notify the host when participants join the meeting before them.',
            }),
          ),
          low_host_count_reminder: Type.Optional(
            Type.Boolean({ description: 'Notify user when host licenses are running low.' }),
          ),
          schedule_for_reminder: Type.Optional(
            Type.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            }),
          ),
        },
        { description: 'Account Settings: Notification.' },
      ),
    ),
    feature: Type.Optional(
      Type.Object(
        {
          meeting_capacity: Type.Optional(
            Type.Integer({
              description:
                'Set the maximum number of participants a host can have in a single meeting.',
            }),
          ),
        },
        { description: 'Account Settings: Feature.' },
      ),
    ),
    in_meeting: Type.Optional(
      Type.Object(
        {
          alert_guest_join: Type.Optional(
            Type.Boolean({ description: 'Identify guest participants in a meeting or webinar.' }),
          ),
          allow_live_streaming: Type.Optional(
            Type.Boolean({ description: 'Allow live streaming.' }),
          ),
          allow_participants_to_rename: Type.Optional(
            Type.Boolean({
              description:
                'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
            }),
          ),
          allow_show_zoom_windows: Type.Optional(
            Type.Boolean({
              description: 'Show the Zoom desktop application when sharing screens. ',
            }),
          ),
          annotation: Type.Optional(
            Type.Boolean({
              description:
                'Allow participants to use annotation tools to add information to shared screens.',
            }),
          ),
          anonymous_question_answer: Type.Optional(
            Type.Boolean({ description: 'Allow an anonymous Q&A in a webinar.' }),
          ),
          attendee_on_hold: Type.Optional(
            Type.Boolean({
              description:
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              default: false,
            }),
          ),
          auto_answer: Type.Optional(
            Type.Boolean({
              description:
                'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
            }),
          ),
          auto_saving_chat: Type.Optional(
            Type.Boolean({
              description:
                'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
            }),
          ),
          breakout_room: Type.Optional(
            Type.Boolean({
              description: 'Allow host to split meeting participants into separate, smaller rooms.',
            }),
          ),
          chat: Type.Optional(
            Type.Boolean({
              description:
                'Allow meeting participants to send a message that is visible to all participants.',
            }),
          ),
          closed_caption: Type.Optional(
            Type.Boolean({
              description:
                'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
            }),
          ),
          co_host: Type.Optional(Type.Boolean({ description: 'Allow the host to add co-hosts.' })),
          custom_data_center_regions: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
            }),
          ),
          custom_live_streaming_service: Type.Optional(
            Type.Boolean({ description: 'Custom live streaming.' }),
          ),
          custom_service_instructions: Type.Optional(
            Type.String({ description: 'Custom service instructions.' }),
          ),
          data_center_regions: Type.Optional(
            Type.Union(
              [
                Type.Literal('EU'),
                Type.Literal('HK'),
                Type.Literal('AU'),
                Type.Literal('IN'),
                Type.Literal('TY'),
                Type.Literal('CN'),
                Type.Literal('US'),
                Type.Literal('CA'),
              ],
              {
                description:
                  'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              },
            ),
          ),
          dscp_audio: Type.Optional(
            Type.Integer({ minimum: 1, maximum: 63, description: 'DSCP audio.' }),
          ),
          dscp_marking: Type.Optional(Type.Boolean({ description: 'DSCP marking.' })),
          dscp_video: Type.Optional(
            Type.Integer({ minimum: 1, maximum: 63, description: 'DSCP video.' }),
          ),
          e2e_encryption: Type.Optional(
            Type.Boolean({
              description:
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
            }),
          ),
          entry_exit_chime: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all'), Type.Literal('none')], {
              description:
                'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
            }),
          ),
          far_end_camera_control: Type.Optional(
            Type.Boolean({
              description: 'Allow another user to take control of your camera during a meeting.',
            }),
          ),
          feedback: Type.Optional(
            Type.Boolean({
              description:
                'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
            }),
          ),
          file_transfer: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
            }),
          ),
          group_hd: Type.Optional(
            Type.Boolean({
              description:
                'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
            }),
          ),
          meeting_reactions: Type.Optional(
            Type.Boolean({
              description:
                'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
            }),
          ),
          original_audio: Type.Optional(
            Type.Boolean({
              description: 'Allow users to select original sound in their client settings.',
            }),
          ),
          p2p_connetion: Type.Optional(
            Type.Boolean({
              description: 'Peer to peer connection while only two people are in a meeting.',
            }),
          ),
          p2p_ports: Type.Optional(
            Type.Boolean({ description: 'Peer to peer listening ports range.' }),
          ),
          polling: Type.Optional(
            Type.Boolean({ description: 'Add "Polls" to the meeting controls.' }),
          ),
          ports_range: Type.Optional(
            Type.String({
              description:
                'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
              default: '',
            }),
          ),
          post_meeting_feedback: Type.Optional(
            Type.Boolean({
              description: 'Display a thumbs up or down survey at the end of each meeting.',
            }),
          ),
          private_chat: Type.Optional(
            Type.Boolean({
              description:
                'Allow a meeting participant to send a private message to another participant.',
            }),
          ),
          record_play_own_voice: Type.Optional(
            Type.Boolean({ description: 'Record and play their own voice.' }),
          ),
          remote_control: Type.Optional(
            Type.Boolean({ description: 'Allow users to request remote control.' }),
          ),
          request_permission_to_unmute: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
            }),
          ),
          screen_sharing: Type.Optional(Type.Boolean({ description: 'Allow screen sharing.' })),
          sending_default_email_invites: Type.Optional(
            Type.Boolean({
              description: 'Only show the default email when sending email invites.',
            }),
          ),
          show_a_join_from_your_browser_link: Type.Optional(
            Type.Boolean({
              description:
                'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
            }),
          ),
          show_meeting_control_toolbar: Type.Optional(
            Type.Boolean({ description: 'Always show the meeting control toolbar.' }),
          ),
          stereo_audio: Type.Optional(
            Type.Boolean({
              description: 'Allow users to select stereo audio in their client settings.',
            }),
          ),
          use_html_format_email: Type.Optional(
            Type.Boolean({ description: 'Use HTML formatted email for the Outlook plugin.' }),
          ),
          virtual_background: Type.Optional(
            Type.Boolean({
              description:
                'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
            }),
          ),
          virtual_background_settings: Type.Optional(
            Type.Object(
              {
                allow_upload_custom: Type.Optional(
                  Type.Boolean({ description: 'Allow users to upload custom backgrounds.' }),
                ),
                allow_videos: Type.Optional(
                  Type.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                ),
                enable: Type.Optional(Type.Boolean({ description: 'Enable virtual background.' })),
                files: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.String({ description: 'Unique identifier of the file.' }),
                      ),
                      is_default: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not this file is the default virtual background file.',
                        }),
                      ),
                      name: Type.Optional(Type.String({ description: 'File name.' })),
                      size: Type.Optional(Type.String({ description: 'File size.' })),
                      type: Type.Optional(Type.String({ description: 'File type.' })),
                    }),
                  ),
                ),
              },
              { description: 'Settings to manage virtual background.' },
            ),
          ),
          watermark: Type.Optional(
            Type.Boolean({ description: 'Add a watermark when viewing a shared screen.' }),
          ),
          webinar_question_answer: Type.Optional(
            Type.Boolean({ description: 'Allow a Q&A in a webinar.' }),
          ),
          whiteboard: Type.Optional(
            Type.Boolean({
              description:
                'Allow participants to share a whiteboard that includes annotation tools.',
            }),
          ),
          who_can_share_screen: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all')], {
              description:
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            }),
          ),
          who_can_share_screen_when_someone_is_sharing: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all')], {
              description:
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            }),
          ),
          workplace_by_facebook: Type.Optional(
            Type.Boolean({ description: 'Workplace by facebook.' }),
          ),
        },
        { description: 'Account Settings: In Meeting.' },
      ),
    ),
    integration: Type.Optional(
      Type.Object(
        {
          box: Type.Optional(
            Type.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Box account.',
            }),
          ),
          dropbox: Type.Optional(
            Type.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
            }),
          ),
          google_calendar: Type.Optional(
            Type.Boolean({ description: 'Enable meetings to be scheduled using Google Calendar.' }),
          ),
          google_drive: Type.Optional(
            Type.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
            }),
          ),
          kubi: Type.Optional(
            Type.Boolean({
              description:
                'Enable users to control a connected Kubi device from within a Zoom meeting.',
            }),
          ),
          microsoft_one_drive: Type.Optional(
            Type.Boolean({
              description:
                'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
            }),
          ),
        },
        { description: 'Account Settings: Integration.' },
      ),
    ),
    profile: Type.Optional(
      Type.Object({
        recording_storage_location: Type.Optional(
          Type.Object({
            allowed_values: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
              }),
            ),
            value: Type.Optional(Type.String({ description: 'Abbreviated country code.' })),
          }),
        ),
      }),
    ),
    recording: Type.Optional(
      Type.Object(
        {
          account_user_access_recording: Type.Optional(
            Type.Boolean({
              description:
                'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
            }),
          ),
          allow_recovery_deleted_cloud_recordings: Type.Optional(
            Type.Boolean({
              description:
                'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
            }),
          ),
          archive: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({ description: 'Enable the archiving feature.' }),
                ),
                settings: Type.Optional(
                  Type.Object({
                    audio_file: Type.Optional(
                      Type.Boolean({
                        description: 'Include in-meeting and/or in-webinar audio in the archive.',
                      }),
                    ),
                    cc_transcript_file: Type.Optional(
                      Type.Boolean({
                        description: 'Include closed caption or transcript in the archive.',
                      }),
                    ),
                    chat_file: Type.Optional(
                      Type.Boolean({ description: 'Include in-meeting chat in the archive.' }),
                    ),
                    chat_with_sender_email: Type.Optional(
                      Type.Boolean({ description: 'Include user email in in-meeting chat file.' }),
                    ),
                    video_file: Type.Optional(
                      Type.Boolean({
                        description: 'Include in-meeting and/or in-webinar video in the archive.',
                      }),
                    ),
                  }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                    description:
                      'Archive types:\n\n* `1`: Only meetings are archived.<br>\n* `2`: Only webinars are archived.<br>\n* `3`: Both meetings and webinars are archived.',
                  }),
                ),
              },
              {
                description:
                  '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
              },
            ),
          ),
          auto_delete_cmr: Type.Optional(
            Type.Boolean({
              description:
                'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
            }),
          ),
          auto_delete_cmr_days: Type.Optional(
            Type.Integer({
              description:
                "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
            }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
            }),
          ),
          cloud_recording: Type.Optional(
            Type.Boolean({
              description: 'Allow hosts to record and save the meeting in the cloud.',
            }),
          ),
          cloud_recording_download: Type.Optional(
            Type.Boolean({ description: 'Cloud recording downloads.' }),
          ),
          cloud_recording_download_host: Type.Optional(
            Type.Boolean({ description: 'Only the host can download cloud recordings.' }),
          ),
          host_delete_cloud_recording: Type.Optional(
            Type.Boolean({
              description:
                'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
            }),
          ),
          ip_address_access_control: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  }),
                ),
                ip_addresses_or_ranges: Type.Optional(
                  Type.String({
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
          local_recording: Type.Optional(
            Type.Boolean({
              description: 'Allow hosts and participants to record the meeting using a local file.',
            }),
          ),
          prevent_host_access_recording: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
            }),
          ),
          record_audio_file: Type.Optional(
            Type.Boolean({ description: 'Record an audio only file.' }),
          ),
          record_gallery_view: Type.Optional(
            Type.Boolean({ description: 'Record the gallery view with a shared screen.' }),
          ),
          record_speaker_view: Type.Optional(
            Type.Boolean({ description: 'Record the active speaker with a shared screen.' }),
          ),
          recording_audio_transcript: Type.Optional(
            Type.Boolean({
              description:
                'Automatically transcribe the audio of the meeting or webinar to the cloud.',
            }),
          ),
          recording_disclaimer: Type.Optional(
            Type.Boolean({
              description: 'Show a disclaimer to participants before a recording starts\n',
            }),
          ),
          recording_password_requirement: Type.Optional(
            Type.Object(
              {
                have_letter: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
                  }),
                ),
                have_number: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one number(1, 2, 3..).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not password must contain at least one special character(!, @, #..).',
                  }),
                ),
                length: Type.Optional(
                  Type.Integer({
                    maximum: 10,
                    description: 'Minimum required length for the password.',
                  }),
                ),
                only_allow_numeric: Type.Optional(
                  Type.Boolean({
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
          required_password_for_existing_cloud_recordings: Type.Optional(
            Type.Boolean({
              description: 'Require a passcode to access existing cloud recordings.',
            }),
          ),
          save_chat_text: Type.Optional(
            Type.Boolean({ description: 'Save the chat text from the meeting.' }),
          ),
          show_timestamp: Type.Optional(
            Type.Boolean({ description: 'Add a timestamp to the recording.' }),
          ),
        },
        { description: 'Account Settings: Recording.' },
      ),
    ),
    schedule_meeting: Type.Optional(
      Type.Object(
        {
          audio_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('both'),
                Type.Literal('telephony'),
                Type.Literal('voip'),
                Type.Literal('thirdParty'),
              ],
              {
                description:
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
                default: 'both',
              },
            ),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({ description: 'Only Zoom users who are signed in can join meetings.' }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description: 'Only signed in users with a specified domain can join the meeting. ',
            }),
          ),
          enforce_login_with_domains: Type.Optional(
            Type.Boolean({
              description: 'Only signed in users with a specific domain can join meetings.',
            }),
          ),
          force_pmi_jbh_password: Type.Optional(
            Type.Boolean({
              description:
                'Require a password for Personal Meetings if attendees can join before host.',
            }),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start meetings with the host video on.' }),
          ),
          join_before_host: Type.Optional(
            Type.Boolean({
              description: 'Allow participants to join the meeting before the host arrives.',
            }),
          ),
          meeting_password_requirement: Type.Optional(
            Type.Object(
              {
                consecutive_characters_length: Type.Optional(
                  Type.Union([
                    Type.Literal(0),
                    Type.Literal(4),
                    Type.Literal(5),
                    Type.Literal(6),
                    Type.Literal(7),
                    Type.Literal(8),
                  ]),
                ),
                have_letter: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
                  }),
                ),
                have_number: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must have at least 1 special character (!,@,#...).',
                  }),
                ),
                have_upper_and_lower_characters: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must include both uppercase and lowercase characters.',
                  }),
                ),
                length: Type.Optional(
                  Type.Integer({
                    description:
                      'The minimum length that the meeting/webinar password needs to have.',
                  }),
                ),
                only_allow_numeric: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the password must only contain numbers and no other characters.',
                  }),
                ),
                weak_enhance_detection: Type.Optional(
                  Type.Boolean({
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
          not_store_meeting_topic: Type.Optional(
            Type.Boolean({ description: 'Always display "Zoom Meeting" as the meeting topic.' }),
          ),
          participant_video: Type.Optional(
            Type.Boolean({
              description:
                'Start meetings with the participant video on. Participants can change this setting during the meeting.',
            }),
          ),
          personal_meeting: Type.Optional(
            Type.Boolean({
              description:
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            }),
          ),
          require_password_for_instant_meetings: Type.Optional(
            Type.Boolean({
              description:
                'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_pmi_meetings: Type.Optional(
            Type.Union([Type.Literal('jbh_only'), Type.Literal('all'), Type.Literal('none')], {
              description:
                'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_scheduled_meetings: Type.Optional(
            Type.Boolean({
              description: 'Require a password for meetings which have already been scheduled\n',
            }),
          ),
          require_password_for_scheduling_new_meetings: Type.Optional(
            Type.Boolean({
              description:
                'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
          use_pmi_for_instant_meetings: Type.Optional(
            Type.Boolean({
              description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
            }),
          ),
          use_pmi_for_scheduled_meetings: Type.Optional(
            Type.Boolean({
              description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
            }),
          ),
        },
        { description: 'Account Settings: Schedule Meeting.' },
      ),
    ),
    security: Type.Optional(
      Type.Object(
        {
          admin_change_name_pic: Type.Optional(
            Type.Boolean({
              description: "Only account administrators can change a user's username and picture.",
            }),
          ),
          hide_billing_info: Type.Optional(
            Type.Boolean({ description: 'Hide billing information.' }),
          ),
          import_photos_from_devices: Type.Optional(
            Type.Boolean({
              description: 'Allow users to import photos from a photo library on a  device.',
            }),
          ),
          password_requirement: Type.Optional(
            Type.Object(
              {
                consecutive_characters_length: Type.Optional(
                  Type.Integer({
                    description:
                      '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
                  }),
                ),
                minimum_password_length: Type.Optional(
                  Type.Integer({
                    minimum: 8,
                    maximum: 14,
                    description:
                      'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
                  }),
                ),
                weak_enhance_detection: Type.Optional(
                  Type.Boolean({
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
          sign_again_period_for_inactivity_on_client: Type.Optional(
            Type.Integer({
              description:
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
            }),
          ),
          sign_again_period_for_inactivity_on_web: Type.Optional(
            Type.Integer({
              description:
                'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
            }),
          ),
          sign_in_with_two_factor_auth: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('group'),
                Type.Literal('role'),
                Type.Literal('none'),
              ],
              {
                description:
                  'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
              },
            ),
          ),
          sign_in_with_two_factor_auth_groups: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
            }),
          ),
          sign_in_with_two_factor_auth_roles: Type.Optional(
            Type.Array(Type.String(), {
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
    telephony: Type.Optional(
      Type.Object(
        {
          audio_conference_info: Type.Optional(
            Type.String({ description: 'Third party audio conference info.' }),
          ),
          telephony_regions: Type.Optional(
            Type.Object(
              {
                selection_values: Type.Optional(
                  Type.Array(Type.String(), {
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
          third_party_audio: Type.Optional(
            Type.Boolean({
              description:
                'Users can join the meeting using the existing third party audio configuration.',
            }),
          ),
        },
        { description: 'Account Settings Update: Telephony.' },
      ),
    ),
    tsp: Type.Optional(
      Type.Object(
        {
          call_out: Type.Optional(Type.Boolean({ description: 'Call Out' })),
          call_out_countries: Type.Optional(
            Type.Array(Type.Any(), { description: 'Call Out Countries/Regions' }),
          ),
          display_toll_free_numbers: Type.Optional(
            Type.Boolean({ description: 'Display toll-free numbers' }),
          ),
          show_international_numbers_link: Type.Optional(
            Type.Boolean({
              description: 'Show international numbers link on the invitation email',
            }),
          ),
        },
        { description: 'Account Settings: TSP.' },
      ),
    ),
    zoom_rooms: Type.Optional(
      Type.Object(
        {
          auto_start_stop_scheduled_meetings: Type.Optional(
            Type.Boolean({ description: 'Automatic start and stop for scheduled meetings.' }),
          ),
          cmr_for_instant_meeting: Type.Optional(
            Type.Boolean({ description: 'Cloud recording for instant meetings.' }),
          ),
          force_private_meeting: Type.Optional(
            Type.Boolean({ description: 'Shift all meetings to private.' }),
          ),
          hide_host_information: Type.Optional(
            Type.Boolean({ description: 'Hide host and meeting ID from private meetings.' }),
          ),
          list_meetings_with_calendar: Type.Optional(
            Type.Boolean({ description: 'Display meeting list with calendar integration.' }),
          ),
          start_airplay_manually: Type.Optional(
            Type.Boolean({ description: 'Start AirPlay service manually.' }),
          ),
          ultrasonic: Type.Optional(
            Type.Boolean({
              description: 'Automatic direct sharing using an ultrasonic proximity signal.',
            }),
          ),
          upcoming_meeting_alert: Type.Optional(
            Type.Boolean({ description: 'Upcoming meeting alert.' }),
          ),
          weekly_system_restart: Type.Optional(
            Type.Boolean({ description: 'Weekly system restart.' }),
          ),
          zr_post_meeting_feedback: Type.Optional(
            Type.Boolean({ description: 'Zoom Room post meeting feedback.' }),
          ),
        },
        { description: 'Account Settings: Zoom Rooms.' },
      ),
    ),
  },
  { ref: 'AccountUpdateSettings' },
)

export type AccountUpdateSettings = Static<typeof AccountUpdateSettingsSchema>

export const BillingContactSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: "Billing Contact's address." })),
    apt: Type.Optional(Type.String({ description: "Billing Contact's apartment/suite." })),
    city: Type.Optional(Type.String({ description: "Billing Contact's city." })),
    country: Type.Optional(Type.String({ description: "Billing Contact's country." })),
    email: Type.Optional(Type.String({ description: "Billing Contact's email address." })),
    first_name: Type.Optional(Type.String({ description: "Billing Contact's first name." })),
    last_name: Type.Optional(Type.String({ description: "Billing Contact's last name." })),
    phone_number: Type.Optional(Type.String({ description: "Billing Contact's phone number." })),
    state: Type.Optional(Type.String({ description: "Billing Contact's state." })),
    zip: Type.Optional(Type.String({ description: "Billing Contact's zip/postal code." })),
  },
  { ref: 'BillingContact', description: 'Billing Contact object.' },
)

export type BillingContact = Static<typeof BillingContactSchema>

export const BillingContactRequiredSchema = Type.Object(
  {
    address: Type.String({ description: "Billing Contact's address." }),
    apt: Type.Optional(Type.String({ description: "Billing Contact's apartment/suite." })),
    city: Type.String({ description: "Billing Contact's city." }),
    country: Type.String({
      description:
        "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
    }),
    email: Type.String({ description: "Billing Contact's email address." }),
    first_name: Type.String({ description: "Billing Contact's first name." }),
    last_name: Type.String({ description: "Billing Contact's last name." }),
    phone_number: Type.String({ description: "Billing Contact's phone number." }),
    state: Type.String({ description: "Billing Contact's state." }),
    zip: Type.String({ description: "Billing Contact's zip/postal code." }),
  },
  { ref: 'BillingContactRequired', description: 'Billing Contact object.' },
)

export type BillingContactRequired = Static<typeof BillingContactRequiredSchema>

export const ChannelSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Channel Id.' })),
    name: Type.Optional(Type.String({ maxLength: 128, description: 'Name of the channel.' })),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
      }),
    ),
  },
  {
    ref: 'Channel',
    description:
      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const CloudArchivedFilesSchema = Type.Object(
  {
    archive_files: Type.Array(
      Type.Union([
        Type.Object(
          {
            download_url: Type.String({
              description:
                'The URL where the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example. Example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`.<br>If a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token(https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.<br>For example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`.',
            }),
            file_extension: Type.String({ description: 'The file extension of the recording.' }),
            file_size: Type.Integer({ description: 'The file size of the recording.' }),
            file_type: Type.String({
              description:
                'The file type of the recording. The value of this field could be one of the following:`MP4`: Video file of the recording.<br>`M4A`: Audio-only file of the recording.<br>`TRANSCRIPT`: Transcription file of the recording in VTT format.<br>`CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
            }),
            id: Type.String({ description: 'The unique identifier of the archived file.' }),
            recording_type: Type.String({
              description:
                'The value of this field can be one of the following:* `shared_screen_with_speaker_view(CC)`* `shared_screen_with_speaker_view`* `shared_screen_with_gallery_view`* `speaker_view`* `gallery_view`* `shared_screen`* `audio_only`* `audio_transcript`* `chat_file`,* `active_speaker`* `host_video`. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
            }),
            status: Type.String({ description: 'Status of the archived file.' }),
          },
          { additionalProperties: false },
        ),
      ]),
      { description: 'An explanation about the purpose of this instance.' },
    ),
    duration: Type.Integer({ description: 'The duration.' }),
    host_id: Type.String({ description: 'The ID of the user who set as the host of the meeting.' }),
    id: Type.Integer({
      description: 'The Meeting ID, also known as the meeting number in long (int64) format.',
    }),
    recording_count: Type.Integer({
      description: 'Number of recording files returned in the response of this API call.',
    }),
    start_time: Type.String({ format: 'date-time', description: 'Meeting start time.' }),
    timezone: Type.String({ description: 'Timezone to format the meeting start time.' }),
    topic: Type.String({ description: 'The meeting topic.' }),
    total_size: Type.Integer({ description: 'Total size of the archive.' }),
    type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
      description:
        'The meeting type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
    }),
    uuid: Type.String({
      description:
        'The Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
    }),
  },
  { ref: 'CloudArchivedFiles', additionalProperties: false },
)

export type CloudArchivedFiles = Static<typeof CloudArchivedFilesSchema>

export const CreateWebinarSettingsSchema = Type.Object(
  {
    allow_multiple_devices: Type.Optional(
      Type.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
    ),
    alternative_hosts: Type.Optional(
      Type.String({
        description: 'Alternative host emails or IDs. Multiple values separated by comma.',
      }),
    ),
    approval_type: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        default: 2,
      }),
    ),
    attendees_and_panelists_reminder_email_notification: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
              },
            ),
          ),
        },
        { description: 'Send reminder email to attendees and panelists.' },
      ),
    ),
    audio: Type.Optional(
      Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
        description: 'Determine how participants can join the audio portion of the meeting.',
        default: 'both',
      }),
    ),
    authentication_domains: Type.Optional(
      Type.String({
        description:
          'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
      }),
    ),
    authentication_option: Type.Optional(
      Type.String({
        description:
          'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
      }),
    ),
    auto_recording: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        default: 'none',
      }),
    ),
    close_registration: Type.Optional(
      Type.Boolean({ description: 'Close registration after event date.' }),
    ),
    contact_email: Type.Optional(Type.String({ description: 'Contact email for registration' })),
    contact_name: Type.Optional(Type.String({ description: 'Contact name for registration' })),
    email_language: Type.Optional(
      Type.String({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      }),
    ),
    enforce_login: Type.Optional(
      Type.Boolean({
        description:
          'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
      }),
    ),
    enforce_login_domains: Type.Optional(
      Type.String({
        description:
          'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
      }),
    ),
    follow_up_absentees_email_notification: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              },
            ),
          ),
        },
        { description: 'Send follow-up email to absentees.' },
      ),
    ),
    follow_up_attendees_email_notification: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              },
            ),
          ),
        },
        { description: 'Send follow-up email to attendees.' },
      ),
    ),
    global_dial_in_countries: Type.Optional(
      Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
    ),
    hd_video: Type.Optional(Type.Boolean({ description: 'Default to HD video.', default: false })),
    host_video: Type.Optional(
      Type.Boolean({ description: 'Start video when host joins webinar.' }),
    ),
    meeting_authentication: Type.Optional(
      Type.Boolean({
        description:
          'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
      }),
    ),
    on_demand: Type.Optional(
      Type.Boolean({ description: 'Make the webinar on-demand', default: false }),
    ),
    panelists_invitation_email_notification: Type.Optional(
      Type.Boolean({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      }),
    ),
    panelists_video: Type.Optional(
      Type.Boolean({ description: 'Start video when panelists join webinar.' }),
    ),
    post_webinar_survey: Type.Optional(
      Type.Boolean({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      }),
    ),
    practice_session: Type.Optional(
      Type.Boolean({ description: 'Enable practice session.', default: false }),
    ),
    question_and_answer: Type.Optional(
      Type.Object(
        {
          allow_anonymous_questions: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
            }),
          ),
          answer_questions: Type.Optional(
            Type.Union([Type.Literal('only'), Type.Literal('all')], {
              description:
                'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
            }),
          ),
          attendees_can_comment: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
            }),
          ),
          attendees_can_upvote: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
            }),
          ),
          enable: Type.Optional(
            Type.Boolean({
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
    registrants_email_notification: Type.Optional(
      Type.Boolean({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registrants_restrict_number: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 20000,
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
        default: 0,
      }),
    ),
    registration_type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
        default: 1,
      }),
    ),
    show_share_button: Type.Optional(
      Type.Boolean({ description: 'Show social share buttons on the registration page.' }),
    ),
    survey_url: Type.Optional(Type.String({ description: 'Survey url for post webinar survey' })),
  },
  { ref: 'CreateWebinarSettings', description: 'Create Webinar settings.' },
)

export type CreateWebinarSettings = Static<typeof CreateWebinarSettingsSchema>

export const CustomQuestionSchema = Type.Object(
  { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'CustomQuestion', description: 'Custom Question.' },
)

export type CustomQuestion = Static<typeof CustomQuestionSchema>

export const DateTimeSchema = Type.Object(
  {
    from: Type.Optional(Type.String({ format: 'date', description: 'Start Date.' })),
    to: Type.Optional(Type.String({ format: 'date', description: 'End Date.' })),
  },
  { ref: 'DateTime', description: 'DateTime Object.' },
)

export type DateTime = Static<typeof DateTimeSchema>

export const DeviceSchema = Type.Object(
  {
    encryption: Type.Union([Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')], {
      description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
    }),
    ip: Type.String({ description: 'Device IP.' }),
    name: Type.String({ maxLength: 64, description: 'Device name.' }),
    protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
      description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
    }),
  },
  { ref: 'Device', description: 'The H.323/SIP device object.' },
)

export type Device = Static<typeof DeviceSchema>

export const DeviceListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      devices: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Object({ id: Type.Optional(Type.String({ description: 'Device ID.' })) }),
            Type.Object(
              {
                encryption: Type.Union(
                  [Type.Literal('auto'), Type.Literal('yes'), Type.Literal('no')],
                  {
                    description:
                      'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                  },
                ),
                ip: Type.String({ description: 'Device IP.' }),
                name: Type.String({ maxLength: 64, description: 'Device name.' }),
                protocol: Type.Union([Type.Literal('H.323'), Type.Literal('SIP')], {
                  description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                }),
              },
              { description: 'The H.323/SIP device object.' },
            ),
          ]),
          { description: 'List of H.323/SIP Device objects.' },
        ),
      ),
    }),
  ],
  { ref: 'DeviceList', description: 'List of H.323/SIP Devices.' },
)

export type DeviceList = Static<typeof DeviceListSchema>

export const DomainsListSchema = Type.Object(
  {
    domains: Type.Optional(
      Type.Array(
        Type.Object({
          domain: Type.Optional(Type.String({ description: 'Domain name.' })),
          status: Type.Optional(Type.String({ description: 'Domain status.' })),
        }),
        { description: 'List of managed domain objects.' },
      ),
    ),
    total_records: Type.Optional(Type.Integer({ description: 'Total records.' })),
  },
  { ref: 'DomainsList', description: 'List of managed domains.' },
)

export type DomainsList = Static<typeof DomainsListSchema>

export const GroupSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Group name.' })),
    total_members: Type.Optional(
      Type.Integer({ description: 'Total number of members in this group.' }),
    ),
  },
  { ref: 'Group', description: 'Group object.' },
)

export type Group = Static<typeof GroupSchema>

export const GroupListSchema = Type.Object(
  {
    groups: Type.Optional(
      Type.Array(
        Type.Intersect([
          Type.Object({ id: Type.Optional(Type.String({ description: 'Group ID.' })) }),
          Type.Object(
            {
              name: Type.Optional(Type.String({ description: 'Group name.' })),
              total_members: Type.Optional(
                Type.Integer({ description: 'Total number of members in this group.' }),
              ),
            },
            { description: 'Group object.' },
          ),
        ]),
        { description: 'List of Group objects.' },
      ),
    ),
    total_records: Type.Optional(Type.Integer({ description: 'Total records.' })),
  },
  { ref: 'GroupList', description: 'List of Groups.' },
)

export type GroupList = Static<typeof GroupListSchema>

export const GroupMemberSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'User email.' })),
    first_name: Type.Optional(Type.String({ description: 'User first name.' })),
    id: Type.Optional(Type.String({ description: 'User ID.' })),
    last_name: Type.Optional(Type.String({ description: 'User last name.' })),
    type: Type.Optional(
      Type.Integer({
        description: 'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
      }),
    ),
  },
  { ref: 'GroupMember', description: 'Group member object.' },
)

export type GroupMember = Static<typeof GroupMemberSchema>

export const GroupMemberListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      members: Type.Optional(
        Type.Array(
          Type.Object(
            {
              email: Type.Optional(Type.String({ description: 'User email.' })),
              first_name: Type.Optional(Type.String({ description: 'User first name.' })),
              id: Type.Optional(Type.String({ description: 'User ID.' })),
              last_name: Type.Optional(Type.String({ description: 'User last name.' })),
              type: Type.Optional(
                Type.Integer({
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
  { ref: 'GroupMemberList', description: 'List of Group Members.' },
)

export type GroupMemberList = Static<typeof GroupMemberListSchema>

export const GroupUserSettingsAuthenticationSchema = Type.Union(
  [
    Type.Object({
      authentication_options: Type.Optional(
        Type.Array(
          Type.Object({
            default_option: Type.Optional(
              Type.Boolean({ description: 'Authentication default option' }),
            ),
            domains: Type.Optional(Type.String({ description: 'Authentication domains' })),
            id: Type.Optional(Type.String({ description: 'Authentication id' })),
            name: Type.Optional(Type.String({ description: 'Authentication name' })),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('enforce_login'),
                  Type.Literal('enforce_login_with_same_account'),
                  Type.Literal('enforce_login_with_domains'),
                ],
                {
                  description:
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                },
              ),
            ),
            visible: Type.Optional(Type.Boolean({ description: 'Authentication visible' })),
          }),
          { description: 'Meeting Authentication Options' },
        ),
      ),
      meeting_authentication: Type.Optional(
        Type.Boolean({ description: 'Only authenticated users can join meetings' }),
      ),
    }),
    Type.Object({
      authentication_options: Type.Optional(
        Type.Array(
          Type.Object({
            default_option: Type.Optional(
              Type.Boolean({ description: 'Authentication default option' }),
            ),
            domains: Type.Optional(Type.String({ description: 'Authentication domians' })),
            id: Type.Optional(Type.String({ description: 'Authentication id' })),
            name: Type.Optional(Type.String({ description: 'Authentication name' })),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('internally'),
                  Type.Literal('enforce_login'),
                  Type.Literal('enforce_login_with_domains'),
                ],
                { description: 'Authentication type' },
              ),
            ),
            visible: Type.Optional(Type.Boolean({ description: 'Authentication visible' })),
          }),
          { description: 'Authentication Options' },
        ),
      ),
      recording_authentication: Type.Optional(
        Type.Boolean({ description: 'Only authenticated users can view cloud recordings' }),
      ),
    }),
  ],
  { ref: 'GroupUserSettingsAuthentication' },
)

export type GroupUserSettingsAuthentication = Static<typeof GroupUserSettingsAuthenticationSchema>

export const GroupUserSettingsAuthenticationUpdateSchema = Type.Union(
  [
    Type.Object({
      authentication_option: Type.Optional(
        Type.Object(
          {
            action: Type.Optional(
              Type.Union([Type.Literal('update'), Type.Literal('show'), Type.Literal('hide')], {
                description: 'Authentication action',
              }),
            ),
            default_option: Type.Optional(
              Type.Boolean({ description: 'Authentication default option' }),
            ),
            domains: Type.Optional(Type.String({ description: 'Authentication domains' })),
            id: Type.Optional(Type.String({ description: 'Authentication id' })),
            name: Type.Optional(Type.String({ description: 'Authentication name' })),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('enforce_login'),
                  Type.Literal('enforce_login_with_same_account'),
                  Type.Literal('enforce_login_with_domains'),
                ],
                {
                  description:
                    ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.<br>\n * `enforce_login_with_same_account`: This option allows users to join the meeting or webinar with the same Zoom account.',
                },
              ),
            ),
          },
          { description: 'Meeting Authentication Options' },
        ),
      ),
      meeting_authentication: Type.Optional(
        Type.Boolean({ description: 'Only authenticated users can join meetings' }),
      ),
    }),
    Type.Object({
      authentication_option: Type.Optional(
        Type.Object(
          {
            action: Type.Optional(
              Type.Union([Type.Literal('update'), Type.Literal('show'), Type.Literal('hide')], {
                description: 'Authentication action',
              }),
            ),
            default_option: Type.Optional(
              Type.Boolean({ description: 'Authentication default option' }),
            ),
            domians: Type.Optional(Type.String({ description: 'Authentication domians' })),
            id: Type.Optional(Type.String({ description: 'Authentication id' })),
            name: Type.Optional(Type.String({ description: 'Authentication name' })),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('internally'),
                  Type.Literal('enforce_login'),
                  Type.Literal('enforce_login_with_domains'),
                ],
                { description: 'Authentication type' },
              ),
            ),
          },
          { description: 'Authentication Options' },
        ),
      ),
      recording_authentication: Type.Optional(
        Type.Boolean({ description: 'Only authenticated users can view cloud recordings' }),
      ),
    }),
  ],
  { ref: 'GroupUserSettingsAuthenticationUpdate' },
)

export type GroupUserSettingsAuthenticationUpdate = Static<
  typeof GroupUserSettingsAuthenticationUpdateSchema
>

export const IMGroupSchema = Type.Intersect(
  [
    Type.Object(
      {
        name: Type.Optional(Type.String({ description: 'Group name.' })),
        total_members: Type.Optional(
          Type.Integer({ description: 'Total number of members in this group.' }),
        ),
      },
      { description: 'Group object.' },
    ),
    Type.Object({
      search_by_account: Type.Optional(
        Type.Boolean({ description: 'Members can search for others under same account.' }),
      ),
      search_by_domain: Type.Optional(
        Type.Boolean({ description: 'Members can search for others in the same email domain.' }),
      ),
      search_by_ma_account: Type.Optional(
        Type.Boolean({
          description:
            'Members can search for others under same master account - including all sub accounts.',
        }),
      ),
      type: Type.Optional(
        Type.Union([Type.Literal('normal'), Type.Literal('shared'), Type.Literal('restricted')], {
          description:
            'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
          default: 'normal',
        }),
      ),
    }),
  ],
  { ref: 'IMGroup', description: 'IM group object.' },
)

export type IMGroup = Static<typeof IMGroupSchema>

export const IMGroupListSchema = Type.Intersect(
  [
    Type.Object({
      total_records: Type.Optional(
        Type.Integer({ description: 'Total number of records returned.' }),
      ),
    }),
    Type.Object({
      groups: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Object({ id: Type.Optional(Type.String({ description: 'IM group ID.' })) }),
            Type.Intersect(
              [
                Type.Object(
                  {
                    name: Type.Optional(Type.String({ description: 'Group name.' })),
                    total_members: Type.Optional(
                      Type.Integer({ description: 'Total number of members in this group.' }),
                    ),
                  },
                  { description: 'Group object.' },
                ),
                Type.Object({
                  search_by_account: Type.Optional(
                    Type.Boolean({
                      description: 'Members can search for others under same account.',
                    }),
                  ),
                  search_by_domain: Type.Optional(
                    Type.Boolean({
                      description: 'Members can search for others in the same email domain.',
                    }),
                  ),
                  search_by_ma_account: Type.Optional(
                    Type.Boolean({
                      description:
                        'Members can search for others under same master account - including all sub accounts.',
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union(
                      [Type.Literal('normal'), Type.Literal('shared'), Type.Literal('restricted')],
                      {
                        description:
                          'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                        default: 'normal',
                      },
                    ),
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
  { ref: 'IMGroupList', description: 'List of IM Groups.' },
)

export type IMGroupList = Static<typeof IMGroupListSchema>

export const MeetingSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ description: 'Meeting description.' })),
    duration: Type.Optional(
      Type.Integer({
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
                Type.Literal('5'),
                Type.Literal('6'),
                Type.Literal('7'),
              ],
              {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              },
            ),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          allow_multiple_devices: Type.Optional(
            Type.Boolean({
              description:
                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          alternative_hosts: Type.Optional(
            Type.String({
              description:
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
            }),
          ),
          alternative_hosts_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: Type.Optional(
            Type.Object(
              {
                approved_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: Type.Optional(
                  Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: Type.Optional(
            Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: Type.Optional(
            Type.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_exception: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    description: 'Email address of the participant.',
                  }),
                ),
                name: Type.Optional(Type.String({ description: 'Name of the participant.' })),
              }),
              {
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              },
            ),
          ),
          authentication_name: Type.Optional(
            Type.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: Type.Optional(
            Type.String({ description: 'Meeting authentication option id.' }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: Type.Optional(
                  Type.Array(
                    Type.Object({
                      name: Type.Optional(
                        Type.String({ description: 'Name of the breakout room.' }),
                      ),
                      participants: Type.Optional(
                        Type.Array(Type.String(), {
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
          close_registration: Type.Optional(
            Type.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: Type.Optional(
            Type.String({ description: 'Contact email for registration' }),
          ),
          contact_name: Type.Optional(
            Type.String({ description: 'Contact name for registration' }),
          ),
          custom_keys: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.String({
                    maxLength: 64,
                    description: 'Custom key associated with the user.',
                  }),
                ),
                value: Type.Optional(
                  Type.String({
                    maxLength: 256,
                    description: 'Value of the custom key associated with the user.',
                  }),
                ),
              }),
              { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
            ),
          ),
          encryption_type: Type.Optional(
            Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            }),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          global_dial_in_countries: Type.Optional(
            Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
          ),
          global_dial_in_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                city: Type.Optional(
                  Type.String({ description: 'City of the number, if any. For example, Chicago.' }),
                ),
                country: Type.Optional(
                  Type.String({ description: 'Country code. For example, BR.' }),
                ),
                country_name: Type.Optional(
                  Type.String({ description: 'Full name of country. For example, Brazil.' }),
                ),
                number: Type.Optional(
                  Type.String({ description: 'Phone number. For example, +1 2332357613.' }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                    description: 'Type of number. ',
                  }),
                ),
              }),
              { description: 'Global Dial-in Countries/Regions' },
            ),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
            }),
          ),
          join_before_host: Type.Optional(
            Type.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              default: false,
            }),
          ),
          language_interpretation: Type.Optional(
            Type.Object({
              enable: Type.Optional(Type.Boolean()),
              interpreters: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({
                        format: 'email',
                        description: 'Email address of the interpreter.',
                      }),
                    ),
                    languages: Type.Optional(
                      Type.String({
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
          meeting_authentication: Type.Optional(
            Type.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
          ),
          mute_upon_entry: Type.Optional(
            Type.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: Type.Optional(
            Type.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({
              description: 'Send confirmation email to registrants upon successful registration.',
            }),
          ),
          registrants_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: Type.Optional(
            Type.Boolean({
              description:
                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          use_pmi: Type.Optional(
            Type.Boolean({
              description:
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: Type.Optional(
            Type.Boolean({ description: 'Enable waiting room', default: false }),
          ),
          watermark: Type.Optional(
            Type.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
        description:
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        default: 2,
      }),
    ),
  },
  { description: 'Base object for sessions.' },
)

export type Meeting = Static<typeof MeetingSchema>

export const MeetingCreateSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ maxLength: 2000, description: 'Meeting description.' })),
    duration: Type.Optional(
      Type.Integer({
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        maxLength: 10,
        description:
          'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
                Type.Literal('5'),
                Type.Literal('6'),
                Type.Literal('7'),
              ],
              {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              },
            ),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    schedule_for: Type.Optional(
      Type.String({
        description:
          'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          additional_data_center_regions: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
            }),
          ),
          allow_multiple_devices: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
            }),
          ),
          alternative_hosts: Type.Optional(
            Type.String({
              description:
                "Alternative host's emails or IDs: multiple values separated by a comma.",
            }),
          ),
          alternative_hosts_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: Type.Optional(
            Type.Object(
              {
                approved_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: Type.Optional(
                  Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: Type.Optional(
            Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: Type.Optional(
            Type.String({
              description:
                'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
            }),
          ),
          authentication_option: Type.Optional(
            Type.String({
              description:
                'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
            }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: Type.Optional(
                  Type.Array(
                    Type.Object({
                      name: Type.Optional(
                        Type.String({ description: 'Name of the breakout room.' }),
                      ),
                      participants: Type.Optional(
                        Type.Array(Type.String(), {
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
          close_registration: Type.Optional(
            Type.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: Type.Optional(
            Type.String({ description: 'Contact email for registration' }),
          ),
          contact_name: Type.Optional(
            Type.String({ description: 'Contact name for registration' }),
          ),
          encryption_type: Type.Optional(
            Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            }),
          ),
          global_dial_in_countries: Type.Optional(
            Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
            }),
          ),
          join_before_host: Type.Optional(
            Type.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
              default: false,
            }),
          ),
          language_interpretation: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
                  }),
                ),
                interpreters: Type.Optional(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({
                          format: 'email',
                          description: 'Email address of the interpreter.',
                        }),
                      ),
                      languages: Type.Optional(
                        Type.String({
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
          meeting_authentication: Type.Optional(
            Type.Boolean({
              description:
                'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
            }),
          ),
          mute_upon_entry: Type.Optional(
            Type.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: Type.Optional(
            Type.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
            }),
          ),
          use_pmi: Type.Optional(
            Type.Boolean({
              description:
                'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: Type.Optional(
            Type.Boolean({
              description:
                'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
            }),
          ),
          watermark: Type.Optional(
            Type.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      }),
    ),
    template_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.String({ description: 'Label of the tracking field.' }),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
        description:
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        default: 2,
      }),
    ),
  },
  { ref: 'MeetingCreate', description: 'Base object for meeting.' },
)

export type MeetingCreate = Static<typeof MeetingCreateSchema>

export const MeetingInfoSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ description: 'Agenda' })),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time at which this meeting was created.',
      }),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Meeting duration.' })),
    h323_password: Type.Optional(Type.String({ description: 'H.323/SIP room system password' })),
    join_url: Type.Optional(
      Type.String({
        description:
          'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
      }),
    ),
    occurrences: Type.Optional(
      Type.Array(
        Type.Object(
          {
            duration: Type.Optional(Type.Integer({ description: 'Duration.' })),
            occurrence_id: Type.Optional(
              Type.String({
                description:
                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              }),
            ),
            start_time: Type.Optional(
              Type.String({ format: 'date-time', description: 'Start time.' }),
            ),
            status: Type.Optional(Type.String({ description: 'Occurrence status.' })),
          },
          { description: 'Occurence object. This object is only returned for Recurring Webinars.' },
        ),
        { description: 'Array of occurrence objects.' },
      ),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
      }),
    ),
    pmi: Type.Optional(
      Type.Integer({
        description:
          'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
                Type.Literal('5'),
                Type.Literal('6'),
                Type.Literal('7'),
              ],
              {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              },
            ),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          allow_multiple_devices: Type.Optional(
            Type.Boolean({
              description:
                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          alternative_hosts: Type.Optional(
            Type.String({
              description:
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
            }),
          ),
          alternative_hosts_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: Type.Optional(
            Type.Object(
              {
                approved_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: Type.Optional(
                  Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: Type.Optional(
            Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: Type.Optional(
            Type.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_exception: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    description: 'Email address of the participant.',
                  }),
                ),
                name: Type.Optional(Type.String({ description: 'Name of the participant.' })),
              }),
              {
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              },
            ),
          ),
          authentication_name: Type.Optional(
            Type.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: Type.Optional(
            Type.String({ description: 'Meeting authentication option id.' }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: Type.Optional(
                  Type.Array(
                    Type.Object({
                      name: Type.Optional(
                        Type.String({ description: 'Name of the breakout room.' }),
                      ),
                      participants: Type.Optional(
                        Type.Array(Type.String(), {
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
          close_registration: Type.Optional(
            Type.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: Type.Optional(
            Type.String({ description: 'Contact email for registration' }),
          ),
          contact_name: Type.Optional(
            Type.String({ description: 'Contact name for registration' }),
          ),
          custom_keys: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.String({
                    maxLength: 64,
                    description: 'Custom key associated with the user.',
                  }),
                ),
                value: Type.Optional(
                  Type.String({
                    maxLength: 256,
                    description: 'Value of the custom key associated with the user.',
                  }),
                ),
              }),
              { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
            ),
          ),
          encryption_type: Type.Optional(
            Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            }),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          global_dial_in_countries: Type.Optional(
            Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
          ),
          global_dial_in_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                city: Type.Optional(
                  Type.String({ description: 'City of the number, if any. For example, Chicago.' }),
                ),
                country: Type.Optional(
                  Type.String({ description: 'Country code. For example, BR.' }),
                ),
                country_name: Type.Optional(
                  Type.String({ description: 'Full name of country. For example, Brazil.' }),
                ),
                number: Type.Optional(
                  Type.String({ description: 'Phone number. For example, +1 2332357613.' }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                    description: 'Type of number. ',
                  }),
                ),
              }),
              { description: 'Global Dial-in Countries/Regions' },
            ),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
            }),
          ),
          join_before_host: Type.Optional(
            Type.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              default: false,
            }),
          ),
          language_interpretation: Type.Optional(
            Type.Object({
              enable: Type.Optional(Type.Boolean()),
              interpreters: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({
                        format: 'email',
                        description: 'Email address of the interpreter.',
                      }),
                    ),
                    languages: Type.Optional(
                      Type.String({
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
          meeting_authentication: Type.Optional(
            Type.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
          ),
          mute_upon_entry: Type.Optional(
            Type.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: Type.Optional(
            Type.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({
              description: 'Send confirmation email to registrants upon successful registration.',
            }),
          ),
          registrants_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: Type.Optional(
            Type.Boolean({
              description:
                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          use_pmi: Type.Optional(
            Type.Boolean({
              description:
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: Type.Optional(
            Type.Boolean({ description: 'Enable waiting room', default: false }),
          ),
          watermark: Type.Optional(
            Type.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"',
      }),
    ),
    start_url: Type.Optional(
      Type.String({
        description:
          'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
      }),
    ),
    timezone: Type.Optional(Type.String({ description: 'Timezone to format start_time' })),
    topic: Type.Optional(Type.String({ maxLength: 200, description: 'Meeting topic' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Label of the tracking field.' })),
          value: Type.Optional(Type.String({ description: 'Value for the field.' })),
          visible: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
            }),
          ),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
        description: 'Meeting Type',
        default: 2,
      }),
    ),
  },
  { ref: 'MeetingInfo', description: 'Meeting object' },
)

export type MeetingInfo = Static<typeof MeetingInfoSchema>

export const MeetingInfoGetSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ maxLength: 2000, description: 'Meeting description' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Time of creation. ' }),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Meeting duration.' })),
    encrypted_password: Type.Optional(
      Type.String({ description: 'Encrypted passcode for third party endpoints (H323/SIP).' }),
    ),
    h323_password: Type.Optional(Type.String({ description: 'H.323/SIP room system passcode.' })),
    join_url: Type.Optional(
      Type.String({
        description:
          'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
      }),
    ),
    occurrences: Type.Optional(
      Type.Array(
        Type.Object(
          {
            duration: Type.Optional(Type.Integer({ description: 'Duration.' })),
            occurrence_id: Type.Optional(
              Type.String({
                description:
                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              }),
            ),
            start_time: Type.Optional(
              Type.String({ format: 'date-time', description: 'Start time.' }),
            ),
            status: Type.Optional(Type.String({ description: 'Occurrence status.' })),
          },
          { description: 'Occurence object. This object is only returned for Recurring Webinars.' },
        ),
        { description: 'Array of occurrence objects.' },
      ),
    ),
    password: Type.Optional(Type.String({ description: 'Meeting passcode.' })),
    pmi: Type.Optional(
      Type.Integer({
        description:
          'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
                Type.Literal('5'),
                Type.Literal('6'),
                Type.Literal('7'),
              ],
              {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              },
            ),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          allow_multiple_devices: Type.Optional(
            Type.Boolean({
              description:
                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          alternative_hosts: Type.Optional(
            Type.String({
              description:
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
            }),
          ),
          alternative_hosts_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: Type.Optional(
            Type.Object(
              {
                approved_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: Type.Optional(
                  Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: Type.Optional(
            Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: Type.Optional(
            Type.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_exception: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    description: 'Email address of the participant.',
                  }),
                ),
                name: Type.Optional(Type.String({ description: 'Name of the participant.' })),
              }),
              {
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              },
            ),
          ),
          authentication_name: Type.Optional(
            Type.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: Type.Optional(
            Type.String({ description: 'Meeting authentication option id.' }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: Type.Optional(
                  Type.Array(
                    Type.Object({
                      name: Type.Optional(
                        Type.String({ description: 'Name of the breakout room.' }),
                      ),
                      participants: Type.Optional(
                        Type.Array(Type.String(), {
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
          close_registration: Type.Optional(
            Type.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: Type.Optional(
            Type.String({ description: 'Contact email for registration' }),
          ),
          contact_name: Type.Optional(
            Type.String({ description: 'Contact name for registration' }),
          ),
          custom_keys: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.String({
                    maxLength: 64,
                    description: 'Custom key associated with the user.',
                  }),
                ),
                value: Type.Optional(
                  Type.String({
                    maxLength: 256,
                    description: 'Value of the custom key associated with the user.',
                  }),
                ),
              }),
              { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
            ),
          ),
          encryption_type: Type.Optional(
            Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            }),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          global_dial_in_countries: Type.Optional(
            Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
          ),
          global_dial_in_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                city: Type.Optional(
                  Type.String({ description: 'City of the number, if any. For example, Chicago.' }),
                ),
                country: Type.Optional(
                  Type.String({ description: 'Country code. For example, BR.' }),
                ),
                country_name: Type.Optional(
                  Type.String({ description: 'Full name of country. For example, Brazil.' }),
                ),
                number: Type.Optional(
                  Type.String({ description: 'Phone number. For example, +1 2332357613.' }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                    description: 'Type of number. ',
                  }),
                ),
              }),
              { description: 'Global Dial-in Countries/Regions' },
            ),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
            }),
          ),
          join_before_host: Type.Optional(
            Type.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              default: false,
            }),
          ),
          language_interpretation: Type.Optional(
            Type.Object({
              enable: Type.Optional(Type.Boolean()),
              interpreters: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({
                        format: 'email',
                        description: 'Email address of the interpreter.',
                      }),
                    ),
                    languages: Type.Optional(
                      Type.String({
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
          meeting_authentication: Type.Optional(
            Type.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
          ),
          mute_upon_entry: Type.Optional(
            Type.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: Type.Optional(
            Type.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({
              description: 'Send confirmation email to registrants upon successful registration.',
            }),
          ),
          registrants_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: Type.Optional(
            Type.Boolean({
              description:
                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          use_pmi: Type.Optional(
            Type.Boolean({
              description:
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: Type.Optional(
            Type.Boolean({ description: 'Enable waiting room', default: false }),
          ),
          watermark: Type.Optional(
            Type.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
      }),
    ),
    start_url: Type.Optional(
      Type.String({
        description:
          '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('waiting'), Type.Literal('started')], {
        description: 'Meeting status',
      }),
    ),
    timezone: Type.Optional(
      Type.String({ description: 'Timezone to format the meeting start time on the .' }),
    ),
    topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Label of the tracking field.' })),
          value: Type.Optional(Type.String({ description: 'Value for the field.' })),
          visible: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
            }),
          ),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
        description:
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
        default: 2,
      }),
    ),
  },
  { ref: 'MeetingInfoGet', description: 'Meeting object.' },
)

export type MeetingInfoGet = Static<typeof MeetingInfoGetSchema>

export const MeetingInstancesSchema = Type.Object({
  meetings: Type.Optional(
    Type.Array(
      Type.Object({
        start_time: Type.Optional(Type.String({ format: 'date-time', description: 'Start time' })),
        uuid: Type.Optional(
          Type.String({
            description:
              "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
          }),
        ),
      }),
      { description: 'List of ended meeting instances.' },
    ),
  ),
})

export type MeetingInstances = Static<typeof MeetingInstancesSchema>

export const MeetingInvitationSchema = Type.Object(
  { invitation: Type.Optional(Type.String({ description: 'Meeting invitation.' })) },
  { ref: 'MeetingInvitation', description: 'Meeting invitation details.' },
)

export type MeetingInvitation = Static<typeof MeetingInvitationSchema>

export const MeetingListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      meetings: Type.Optional(
        Type.Array(
          Type.Object({
            agenda: Type.Optional(
              Type.String({
                description:
                  'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
              }),
            ),
            created_at: Type.Optional(
              Type.String({ format: 'date-time', description: 'Time of creation. ' }),
            ),
            duration: Type.Optional(Type.Integer({ description: 'Meeting duration.' })),
            host_id: Type.Optional(
              Type.String({ description: 'ID of the user who is set as the host of the meeting.' }),
            ),
            id: Type.Optional(
              Type.Integer({
                description:
                  'Meeting ID - also known as the meeting number in double (int64) format.',
              }),
            ),
            join_url: Type.Optional(Type.String({ description: 'Join URL.' })),
            start_time: Type.Optional(
              Type.String({ format: 'date-time', description: 'Meeting start time.' }),
            ),
            timezone: Type.Optional(
              Type.String({ description: 'Timezone to format the meeting start time. ' }),
            ),
            topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
            type: Type.Optional(
              Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
                description:
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
              }),
            ),
            uuid: Type.Optional(
              Type.String({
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
  { ref: 'MeetingList', description: 'List of meetings.' },
)

export type MeetingList = Static<typeof MeetingListSchema>

export const MeetingLiveStreamSchema = Type.Object(
  {
    page_url: Type.Optional(
      Type.String({ format: 'uri', maxLength: 1024, description: 'The livestream page URL.' }),
    ),
    stream_key: Type.String({ maxLength: 512, description: 'Stream name and key.' }),
    stream_url: Type.String({ maxLength: 1024, description: 'Streaming URL.' }),
  },
  { ref: 'MeetingLiveStream', description: 'Meeting live stream.' },
)

export type MeetingLiveStream = Static<typeof MeetingLiveStreamSchema>

export const MeetingLiveStreamStatusSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.Literal('start'), Type.Literal('stop')], {
        description:
          'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          active_speaker_name: Type.Optional(
            Type.Boolean({
              description: 'Display the name of the active speaker during a live stream.',
            }),
          ),
          display_name: Type.Optional(
            Type.String({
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
  { ref: 'MeetingLiveStreamStatus', description: 'Meeting live stream status.' },
)

export type MeetingLiveStreamStatus = Static<typeof MeetingLiveStreamStatusSchema>

export const MeetingMetricSchema = Type.Object(
  {
    custom_keys: Type.Optional(
      Type.Array(
        Type.Object({
          key: Type.Optional(
            Type.String({ maxLength: 64, description: 'Custom key associated with the meetinh.' }),
          ),
          value: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the meeting.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
      ),
    ),
    dept: Type.Optional(Type.String({ description: 'Department of the host.' })),
    duration: Type.Optional(Type.String({ description: 'Meeting duration.' })),
    email: Type.Optional(Type.String({ description: 'Email address of the host.' })),
    end_time: Type.Optional(Type.String({ format: 'date-time', description: 'Meeting end time.' })),
    has_3rd_party_audio: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
      }),
    ),
    has_pstn: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not the PSTN was used in the meeting.' }),
    ),
    has_recording: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether or not the recording feature was used in the meeting. ',
      }),
    ),
    has_screen_share: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether or not screenshare feature was used in the meeting.',
      }),
    ),
    has_sip: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether or not someone joined the meeting using SIP.',
      }),
    ),
    has_video: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not video was used in the meeting.' }),
    ),
    has_voip: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not VoIP was used in the meeting.' }),
    ),
    host: Type.Optional(Type.String({ description: 'Host display name.' })),
    id: Type.Optional(
      Type.Integer({
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
    ),
    in_room_participants: Type.Optional(
      Type.Integer({ description: 'The number of Zoom Room participants in the meeting.' }),
    ),
    participants: Type.Optional(Type.Integer({ description: 'Meeting participant count.' })),
    start_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Meeting start time.' }),
    ),
    topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
    user_type: Type.Optional(Type.String({ description: 'License type of the user.' })),
    uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
      }),
    ),
  },
  { ref: 'MeetingMetric', description: 'Meeting metric details.' },
)

export type MeetingMetric = Static<typeof MeetingMetricSchema>

export const MeetingRecordingRegistrantListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      registrants: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Object({ id: Type.Optional(Type.String()) }),
            Type.Object(
              {
                address: Type.Optional(Type.String({ description: "Registrant's address." })),
                city: Type.Optional(Type.String({ description: "Registrant's city." })),
                comments: Type.Optional(
                  Type.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: Type.Optional(
                  Type.Array(
                    Type.Object(
                      { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: Type.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
                job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
                last_name: Type.Optional(
                  Type.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: Type.Optional(
                  Type.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
                phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: Type.Optional(
                  Type.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: Type.Optional(
                  Type.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
                zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
          ]),
          { description: 'List of Registrant objects' },
        ),
      ),
    }),
  ],
  { description: 'List of Recording Registration' },
)

export type MeetingRecordingRegistrantList = Static<typeof MeetingRecordingRegistrantListSchema>

export const MeetingRegistrantSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: "Registrant's address." })),
    city: Type.Optional(Type.String({ description: "Registrant's city." })),
    comments: Type.Optional(
      Type.String({
        description:
          'A field that allows registrants to provide any questions or comments that they might have.',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
      }),
    ),
    custom_questions: Type.Optional(
      Type.Array(
        Type.Object(
          { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
          { description: 'Custom Question.' },
        ),
        { description: 'Custom questions.' },
      ),
    ),
    email: Type.String({ maxLength: 128, description: 'A valid email address of the registrant.' }),
    first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
    industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
    job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
    last_name: Type.Optional(
      Type.String({ maxLength: 64, description: "Registrant's last name." }),
    ),
    no_of_employees: Type.Optional(
      Type.String({
        description:
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
      }),
    ),
    org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
    phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
    purchasing_time_frame: Type.Optional(
      Type.String({
        description:
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
      }),
    ),
    role_in_purchase_process: Type.Optional(
      Type.String({
        description:
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
      }),
    ),
    state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
    zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
  },
  { description: 'Registrant base object.' },
)

export type MeetingRegistrant = Static<typeof MeetingRegistrantSchema>

export const MeetingRegistrantListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      registrants: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Object({ id: Type.Optional(Type.String({ description: 'Registrant ID.' })) }),
            Type.Object(
              {
                address: Type.Optional(Type.String({ description: "Registrant's address." })),
                city: Type.Optional(Type.String({ description: "Registrant's city." })),
                comments: Type.Optional(
                  Type.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: Type.Optional(
                  Type.Array(
                    Type.Object(
                      { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: Type.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
                job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
                last_name: Type.Optional(
                  Type.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: Type.Optional(
                  Type.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
                phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: Type.Optional(
                  Type.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: Type.Optional(
                  Type.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
                zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
            Type.Object({
              create_time: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'The time at which the registrant registered.',
                }),
              ),
              join_url: Type.Optional(
                Type.String({
                  description: 'The URL using which an approved registrant can join the webinar.',
                }),
              ),
              status: Type.Optional(
                Type.String({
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
  { description: 'List of users.' },
)

export type MeetingRegistrantList = Static<typeof MeetingRegistrantListSchema>

export const MeetingRegistrantQuestionsSchema = Type.Object(
  {
    custom_questions: Type.Optional(
      Type.Array(
        Type.Object({
          answers: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
            }),
          ),
          required: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether or not the custom question is required to be answered by participants or not.',
            }),
          ),
          title: Type.Optional(Type.String({ description: 'Title of the custom question.' })),
          type: Type.Optional(
            Type.Union([Type.Literal('short'), Type.Literal('single')], {
              description: 'Type of the question being asked.',
            }),
          ),
        }),
        { description: 'Array of Registrant Custom Questions' },
      ),
    ),
    questions: Type.Optional(
      Type.Array(
        Type.Object({
          field_name: Type.Optional(
            Type.Union(
              [
                Type.Literal('address'),
                Type.Literal('city'),
                Type.Literal('country'),
                Type.Literal('zip'),
                Type.Literal('state'),
                Type.Literal('phone'),
                Type.Literal('industry'),
                Type.Literal('org'),
                Type.Literal('job_title'),
                Type.Literal('purchasing_time_frame'),
                Type.Literal('role_in_purchase_process'),
                Type.Literal('no_of_employees'),
                Type.Literal('comments'),
              ],
              { description: 'Field name of the question.' },
            ),
          ),
          required: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether or not the displayed fields are required to be filled out by registrants.',
            }),
          ),
        }),
        { description: 'Array of Registrant Questions' },
      ),
    ),
  },
  { ref: 'MeetingRegistrantQuestions', description: 'Meeting Registrant Questions' },
)

export type MeetingRegistrantQuestions = Static<typeof MeetingRegistrantQuestionsSchema>

export const MeetingSecuritySettingsSchema = Type.Object(
  {
    meeting_security: Type.Optional(
      Type.Object({
        auto_security: Type.Optional(
          Type.Boolean({
            description:
              '`true`: Require that all meetings are secured with at least one security option.\n\nThis setting can only be disabled by Enterprise, ISV, Business (with more than 100 licenses), and Education accounts. [Learn more](https://marketplace.zoom.us/docs/guides/stay-up-to-date/announcements#meeting-security).',
          }),
        ),
        embed_password_in_join_link: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, meeting passcode will be encrypted and included in the invite link to allow participants to join with just one click without having to enter the passcode.\n',
          }),
        ),
        encryption_type: Type.Optional(
          Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
            description:
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          }),
        ),
        end_to_end_encrypted_meetings: Type.Optional(
          Type.Boolean({
            description:
              'Allow use of end-to-end encryption for meetings. If set to `true`, you can specify the encryption type in `encryption_type` field.',
          }),
        ),
        meeting_password: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, all instant, and scheduled meetings that users can join via client, or room systems will be passcode-protected. The Personal Meeting ID (PMI) meetings are not included in this setting.',
          }),
        ),
        meeting_password_requirement: Type.Optional(
          Type.Object(
            {
              consecutive_characters_length: Type.Optional(
                Type.Union([
                  Type.Literal(0),
                  Type.Literal(4),
                  Type.Literal(5),
                  Type.Literal(6),
                  Type.Literal(7),
                  Type.Literal(8),
                ]),
              ),
              have_letter: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                }),
              ),
              have_number: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                }),
              ),
              have_special_character: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                }),
              ),
              have_upper_and_lower_characters: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                }),
              ),
              length: Type.Optional(
                Type.Integer({
                  description:
                    'The minimum length that the meeting/webinar passcode needs to have.',
                }),
              ),
              only_allow_numeric: Type.Optional(
                Type.Boolean({
                  description:
                    'If set to `true`, the passcode must only contain numbers and no other characters.',
                }),
              ),
              weak_enhance_detection: Type.Optional(
                Type.Boolean({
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
        phone_password: Type.Optional(
          Type.Boolean({
            description:
              'Require passcode for participants joining by phone. If set to `true`, a numeric passcode will be required for participants joining by phone if your meeting has a passcode. For meeting with an alphanumeric passcode, a numeric version will be generated.',
          }),
        ),
        pmi_password: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, all Personal Meeting ID (PMI) meetings that users can join via client, or room systems will be passcode-protected.\n',
          }),
        ),
        require_password_for_scheduled_meeting: Type.Optional(
          Type.Boolean({
            description: 'Require a passcode for meetings which have already been scheduled.\n',
          }),
        ),
        require_password_for_scheduled_webinar: Type.Optional(
          Type.Boolean({
            description: 'Require a passcode for webinars which have already been scheduled.\n',
          }),
        ),
        waiting_room: Type.Optional(
          Type.Boolean({
            description:
              'When participants join a meeting, place them in a waiting room and require the host to admit them individually. Enabling the waiting room automatically disables the setting for allowing participants to join before host.\n',
          }),
        ),
        waiting_room_settings: Type.Optional(
          Type.Object(
            {
              participants_to_place_in_waiting_room: Type.Optional(
                Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                  description:
                    '\n\nSpecify who should be admitted to the waiting room. The value of this field can be one of the following:<br>\n`0`: All attendees<br> `1`: Users who are not in your account<br> `2`: Users who are not in your account and are not part of your whitelisted domains that are specified in ',
                }),
              ),
              users_who_can_admit_participants_from_waiting_room: Type.Optional(
                Type.Integer({
                  description:
                    'Specify who can admit participants from the waiting room. The value of this field can be one of the following:<br>\n`0`: Host and co-hosts only<br> `1`: Host, co-hosts, and anyone who bypassed the waiting room (only if host and co-hosts are not present).\n\n\n',
                }),
              ),
              whitelisted_domains_for_waiting_room: Type.Optional(
                Type.String({
                  description:
                    'If the value of the `participants_to_place_in_waiting_room` field is `2`, use this setting to specify the domains that can bypass the waiting room feature. Separate multiple domains with commas(example: "aaa.com,bbb.com").',
                }),
              ),
            },
            { description: 'Specify the settings to be applied if waiting room is enabled.' },
          ),
        ),
        webinar_password: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, a passcode will be generated when scheduling a Webinar and participants require the passcode to join the Webinar.\n',
          }),
        ),
      }),
    ),
  },
  { ref: 'MeetingSecuritySettings' },
)

export type MeetingSecuritySettings = Static<typeof MeetingSecuritySettingsSchema>

export const MeetingSettingsSchema = Type.Object(
  {
    allow_multiple_devices: Type.Optional(
      Type.Boolean({
        description:
          'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    alternative_hosts: Type.Optional(
      Type.String({
        description:
          "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
      }),
    ),
    alternative_hosts_email_notification: Type.Optional(
      Type.Boolean({
        description:
          'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
        default: true,
      }),
    ),
    approval_type: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        default: 2,
      }),
    ),
    approved_or_denied_countries_or_regions: Type.Optional(
      Type.Object(
        {
          approved_list: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'List of countries/regions from where participants can join this meeting. ',
            }),
          ),
          denied_list: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'List of countries/regions from where participants can not join this meeting. ',
            }),
          ),
          enable: Type.Optional(
            Type.Boolean({
              description:
                '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
            }),
          ),
          method: Type.Optional(
            Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
              description:
                'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
            }),
          ),
        },
        {
          description:
            'Approve or block users from specific regions/countries from joining this meeting. \n',
        },
      ),
    ),
    audio: Type.Optional(
      Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
        default: 'both',
      }),
    ),
    authentication_domains: Type.Optional(
      Type.String({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_exception: Type.Optional(
      Type.Array(
        Type.Object({
          email: Type.Optional(
            Type.String({ format: 'email', description: 'Email address of the participant.' }),
          ),
          name: Type.Optional(Type.String({ description: 'Name of the participant.' })),
        }),
        {
          description:
            'The participants added here will receive unique meeting invite links and bypass authentication.',
        },
      ),
    ),
    authentication_name: Type.Optional(
      Type.String({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: Type.Optional(
      Type.String({ description: 'Meeting authentication option id.' }),
    ),
    auto_recording: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        default: 'none',
      }),
    ),
    breakout_room: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(
            Type.Boolean({
              description:
                'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
            }),
          ),
          rooms: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'Name of the breakout room.' })),
                participants: Type.Optional(
                  Type.Array(Type.String(), {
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
    close_registration: Type.Optional(
      Type.Boolean({ description: 'Close registration after event date', default: false }),
    ),
    cn_meeting: Type.Optional(
      Type.Boolean({ description: 'Host meeting in China.', default: false }),
    ),
    contact_email: Type.Optional(Type.String({ description: 'Contact email for registration' })),
    contact_name: Type.Optional(Type.String({ description: 'Contact name for registration' })),
    custom_keys: Type.Optional(
      Type.Array(
        Type.Object({
          key: Type.Optional(
            Type.String({ maxLength: 64, description: 'Custom key associated with the user.' }),
          ),
          value: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the user.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
      ),
    ),
    encryption_type: Type.Optional(
      Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
        description:
          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
      }),
    ),
    enforce_login: Type.Optional(
      Type.Boolean({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    enforce_login_domains: Type.Optional(
      Type.String({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      }),
    ),
    global_dial_in_countries: Type.Optional(
      Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
    ),
    global_dial_in_numbers: Type.Optional(
      Type.Array(
        Type.Object({
          city: Type.Optional(
            Type.String({ description: 'City of the number, if any. For example, Chicago.' }),
          ),
          country: Type.Optional(Type.String({ description: 'Country code. For example, BR.' })),
          country_name: Type.Optional(
            Type.String({ description: 'Full name of country. For example, Brazil.' }),
          ),
          number: Type.Optional(
            Type.String({ description: 'Phone number. For example, +1 2332357613.' }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
              description: 'Type of number. ',
            }),
          ),
        }),
        { description: 'Global Dial-in Countries/Regions' },
      ),
    ),
    host_video: Type.Optional(
      Type.Boolean({ description: 'Start video when the host joins the meeting.' }),
    ),
    in_meeting: Type.Optional(
      Type.Boolean({ description: 'Host meeting in India.', default: false }),
    ),
    jbh_time: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
        description:
          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
      }),
    ),
    join_before_host: Type.Optional(
      Type.Boolean({
        description:
          'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
        default: false,
      }),
    ),
    language_interpretation: Type.Optional(
      Type.Object({
        enable: Type.Optional(Type.Boolean()),
        interpreters: Type.Optional(
          Type.Array(
            Type.Object({
              email: Type.Optional(
                Type.String({ format: 'email', description: 'Email address of the interpreter.' }),
              ),
              languages: Type.Optional(
                Type.String({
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
    meeting_authentication: Type.Optional(
      Type.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
    ),
    mute_upon_entry: Type.Optional(
      Type.Boolean({ description: 'Mute participants upon entry.', default: false }),
    ),
    participant_video: Type.Optional(
      Type.Boolean({ description: 'Start video when participants join the meeting.' }),
    ),
    registrants_confirmation_email: Type.Optional(
      Type.Boolean({
        description: 'Send confirmation email to registrants upon successful registration.',
      }),
    ),
    registrants_email_notification: Type.Optional(
      Type.Boolean({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registration_type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
        default: 1,
      }),
    ),
    show_share_button: Type.Optional(
      Type.Boolean({
        description:
          'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      }),
    ),
    use_pmi: Type.Optional(
      Type.Boolean({
        description:
          'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
        default: false,
      }),
    ),
    waiting_room: Type.Optional(
      Type.Boolean({ description: 'Enable waiting room', default: false }),
    ),
    watermark: Type.Optional(
      Type.Boolean({ description: 'Add watermark when viewing a shared screen.', default: false }),
    ),
  },
  { ref: 'MeetingSettings', description: 'Meeting settings.' },
)

export type MeetingSettings = Static<typeof MeetingSettingsSchema>

export const MeetingUpdateSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ maxLength: 2000, description: 'Meeting description.' })),
    duration: Type.Optional(
      Type.Integer({
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        maxLength: 10,
        description:
          'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
                Type.Literal('5'),
                Type.Literal('6'),
                Type.Literal('7'),
              ],
              {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              },
            ),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            allow_multiple_devices: Type.Optional(
              Type.Boolean({
                description:
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              }),
            ),
            alternative_hosts: Type.Optional(
              Type.String({
                description:
                  "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
              }),
            ),
            alternative_hosts_email_notification: Type.Optional(
              Type.Boolean({
                description:
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                default: true,
              }),
            ),
            approval_type: Type.Optional(
              Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                description:
                  'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            approved_or_denied_countries_or_regions: Type.Optional(
              Type.Object(
                {
                  approved_list: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'List of countries/regions from where participants can join this meeting. ',
                    }),
                  ),
                  denied_list: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'List of countries/regions from where participants can not join this meeting. ',
                    }),
                  ),
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                    }),
                  ),
                  method: Type.Optional(
                    Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
                      description:
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    }),
                  ),
                },
                {
                  description:
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                },
              ),
            ),
            audio: Type.Optional(
              Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
                description:
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                default: 'both',
              }),
            ),
            authentication_domains: Type.Optional(
              Type.String({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              }),
            ),
            authentication_exception: Type.Optional(
              Type.Array(
                Type.Object({
                  email: Type.Optional(
                    Type.String({
                      format: 'email',
                      description: 'Email address of the participant.',
                    }),
                  ),
                  name: Type.Optional(Type.String({ description: 'Name of the participant.' })),
                }),
                {
                  description:
                    'The participants added here will receive unique meeting invite links and bypass authentication.',
                },
              ),
            ),
            authentication_name: Type.Optional(
              Type.String({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              }),
            ),
            authentication_option: Type.Optional(
              Type.String({ description: 'Meeting authentication option id.' }),
            ),
            auto_recording: Type.Optional(
              Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            breakout_room: Type.Optional(
              Type.Object(
                {
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                    }),
                  ),
                  rooms: Type.Optional(
                    Type.Array(
                      Type.Object({
                        name: Type.Optional(
                          Type.String({ description: 'Name of the breakout room.' }),
                        ),
                        participants: Type.Optional(
                          Type.Array(Type.String(), {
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
            close_registration: Type.Optional(
              Type.Boolean({ description: 'Close registration after event date', default: false }),
            ),
            cn_meeting: Type.Optional(
              Type.Boolean({ description: 'Host meeting in China.', default: false }),
            ),
            contact_email: Type.Optional(
              Type.String({ description: 'Contact email for registration' }),
            ),
            contact_name: Type.Optional(
              Type.String({ description: 'Contact name for registration' }),
            ),
            custom_keys: Type.Optional(
              Type.Array(
                Type.Object({
                  key: Type.Optional(
                    Type.String({
                      maxLength: 64,
                      description: 'Custom key associated with the user.',
                    }),
                  ),
                  value: Type.Optional(
                    Type.String({
                      maxLength: 256,
                      description: 'Value of the custom key associated with the user.',
                    }),
                  ),
                }),
                { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
              ),
            ),
            encryption_type: Type.Optional(
              Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              }),
            ),
            enforce_login: Type.Optional(
              Type.Boolean({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              }),
            ),
            enforce_login_domains: Type.Optional(
              Type.String({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              }),
            ),
            global_dial_in_countries: Type.Optional(
              Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
            ),
            global_dial_in_numbers: Type.Optional(
              Type.Array(
                Type.Object({
                  city: Type.Optional(
                    Type.String({
                      description: 'City of the number, if any. For example, Chicago.',
                    }),
                  ),
                  country: Type.Optional(
                    Type.String({ description: 'Country code. For example, BR.' }),
                  ),
                  country_name: Type.Optional(
                    Type.String({ description: 'Full name of country. For example, Brazil.' }),
                  ),
                  number: Type.Optional(
                    Type.String({ description: 'Phone number. For example, +1 2332357613.' }),
                  ),
                  type: Type.Optional(
                    Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                      description: 'Type of number. ',
                    }),
                  ),
                }),
                { description: 'Global Dial-in Countries/Regions' },
              ),
            ),
            host_video: Type.Optional(
              Type.Boolean({ description: 'Start video when the host joins the meeting.' }),
            ),
            in_meeting: Type.Optional(
              Type.Boolean({ description: 'Host meeting in India.', default: false }),
            ),
            jbh_time: Type.Optional(
              Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
                description:
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              }),
            ),
            join_before_host: Type.Optional(
              Type.Boolean({
                description:
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                default: false,
              }),
            ),
            language_interpretation: Type.Optional(
              Type.Object({
                enable: Type.Optional(Type.Boolean()),
                interpreters: Type.Optional(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({
                          format: 'email',
                          description: 'Email address of the interpreter.',
                        }),
                      ),
                      languages: Type.Optional(
                        Type.String({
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
            meeting_authentication: Type.Optional(
              Type.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
            ),
            mute_upon_entry: Type.Optional(
              Type.Boolean({ description: 'Mute participants upon entry.', default: false }),
            ),
            participant_video: Type.Optional(
              Type.Boolean({ description: 'Start video when participants join the meeting.' }),
            ),
            registrants_confirmation_email: Type.Optional(
              Type.Boolean({
                description: 'Send confirmation email to registrants upon successful registration.',
              }),
            ),
            registrants_email_notification: Type.Optional(
              Type.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registration_type: Type.Optional(
              Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                description:
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                default: 1,
              }),
            ),
            show_share_button: Type.Optional(
              Type.Boolean({
                description:
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              }),
            ),
            use_pmi: Type.Optional(
              Type.Boolean({
                description:
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                default: false,
              }),
            ),
            waiting_room: Type.Optional(
              Type.Boolean({ description: 'Enable waiting room', default: false }),
            ),
            watermark: Type.Optional(
              Type.Boolean({
                description: 'Add watermark when viewing a shared screen.',
                default: false,
              }),
            ),
          },
          { description: 'Meeting settings.' },
        ),
        Type.Object({
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({ description: 'Send confirmation Email to Registrants' }),
          ),
        }),
      ]),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
      }),
    ),
    template_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
        description:
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
        default: 2,
      }),
    ),
  },
  { description: 'Base object for sessions.' },
)

export type MeetingUpdate = Static<typeof MeetingUpdateSchema>

export const OccurrenceSchema = Type.Object(
  {
    duration: Type.Optional(Type.Integer({ description: 'Duration.' })),
    occurrence_id: Type.Optional(
      Type.String({
        description:
          'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
      }),
    ),
    start_time: Type.Optional(Type.String({ format: 'date-time', description: 'Start time.' })),
    status: Type.Optional(Type.String({ description: 'Occurrence status.' })),
  },
  {
    ref: 'Occurrence',
    description: 'Occurence object. This object is only returned for Recurring Webinars.',
  },
)

export type Occurrence = Static<typeof OccurrenceSchema>

export const OccurrencesSchema = Type.Array(
  Type.Object(
    {
      duration: Type.Optional(Type.Integer({ description: 'Duration.' })),
      occurrence_id: Type.Optional(
        Type.String({
          description:
            'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
        }),
      ),
      start_time: Type.Optional(Type.String({ format: 'date-time', description: 'Start time.' })),
      status: Type.Optional(Type.String({ description: 'Occurrence status.' })),
    },
    { description: 'Occurence object. This object is only returned for Recurring Webinars.' },
  ),
  { ref: 'Occurrences', description: 'Array of occurrence objects.' },
)

export type Occurrences = Static<typeof OccurrencesSchema>

export const PACSchema = Type.Object(
  {
    conference_id: Type.Optional(Type.Integer({ description: 'Conference ID.' })),
    dedicated_dial_in_number: Type.Optional(
      Type.Array(
        Type.Object({
          country: Type.Optional(Type.String({ description: 'Country code.' })),
          number: Type.Optional(
            Type.String({ description: 'Dial-in number: length is less than 16.' }),
          ),
        }),
        { description: 'List of dedicated dial-in numbers.' },
      ),
    ),
    global_dial_in_numbers: Type.Optional(
      Type.Array(
        Type.Object({
          country: Type.Optional(Type.String({ description: 'Country code.' })),
          number: Type.Optional(
            Type.String({ description: 'Dial-in number: length is less than 16.' }),
          ),
        }),
        { description: 'List of global dial-in numbers.' },
      ),
    ),
    listen_only_password: Type.Optional(
      Type.String({
        maxLength: 6,
        description: 'Listen-Only passcode: numeric value - length is less than 6.',
      }),
    ),
    participant_password: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 6,
        description: 'Participant passcode: numeric value - length is less than 6.',
      }),
    ),
  },
  { ref: 'PAC', description: 'List of PAC accounts.' },
)

export type PAC = Static<typeof PACSchema>

export const PaginationSchema = Type.Object(
  {
    next_page_token: Type.Optional(
      Type.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Type.Optional(
      Type.Integer({ description: 'The number of pages returned for the request made.' }),
    ),
    page_number: Type.Optional(
      Type.Integer({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
        default: 1,
      }),
    ),
    page_size: Type.Optional(
      Type.Integer({
        maximum: 300,
        description: 'The number of records returned with a single API call.',
        default: 30,
      }),
    ),
    total_records: Type.Optional(
      Type.Integer({ description: 'The total number of all the records available across pages.' }),
    ),
  },
  { ref: 'Pagination', description: 'Pagination Object.' },
)

export type Pagination = Static<typeof PaginationSchema>

export const PaginationTokenSchema = Type.Object(
  {
    next_page_token: Type.Optional(
      Type.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Type.Optional(
      Type.Integer({ description: 'The number of pages returned for the request made.' }),
    ),
    page_size: Type.Optional(
      Type.Integer({
        maximum: 300,
        description: 'The number of records returned within a single API call.',
        default: 30,
      }),
    ),
    total_records: Type.Optional(
      Type.Integer({ description: 'The number of all records available across pages.' }),
    ),
  },
  { ref: 'PaginationToken', description: 'Pagination object.' },
)

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const PaginationToken4IMChatSchema = Type.Object(
  {
    next_page_token: Type.Optional(
      Type.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
      }),
    ),
    page_size: Type.Optional(
      Type.Integer({
        maximum: 300,
        description: 'The amount of records returns within a single API call. ',
        default: 30,
      }),
    ),
  },
  { ref: 'PaginationToken4IMChat', description: 'Pagination object.' },
)

export type PaginationToken4IMChat = Static<typeof PaginationToken4IMChatSchema>

export const PaginationToken4QosSchema = Type.Object(
  {
    next_page_token: Type.Optional(
      Type.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Type.Optional(
      Type.Integer({ description: 'The number of pages returned for the request made.' }),
    ),
    page_size: Type.Optional(
      Type.Integer({ maximum: 10, description: 'The number of items per page.', default: 1 }),
    ),
    total_records: Type.Optional(
      Type.Integer({ description: 'The number of all records available across pages.' }),
    ),
  },
  { ref: 'PaginationToken4Qos', description: 'Pagination object.' },
)

export type PaginationToken4Qos = Static<typeof PaginationToken4QosSchema>

export const PanelistSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email', description: "Panelist's email." })),
    name: Type.Optional(Type.String({ description: "Panelist's full name." })),
  },
  { ref: 'Panelist', description: 'Panelist base object.' },
)

export type Panelist = Static<typeof PanelistSchema>

export const PanelistListSchema = Type.Object(
  {
    panelists: Type.Optional(
      Type.Array(
        Type.Intersect([
          Type.Object({ id: Type.Optional(Type.String({ description: "Panelist's ID." })) }),
          Type.Object(
            {
              email: Type.Optional(
                Type.String({ format: 'email', description: "Panelist's email." }),
              ),
              name: Type.Optional(Type.String({ description: "Panelist's full name." })),
            },
            { description: 'Panelist base object.' },
          ),
          Type.Object({ join_url: Type.Optional(Type.String({ description: 'Join URL.' })) }),
        ]),
        { description: 'List of panelist objects.' },
      ),
    ),
    total_records: Type.Optional(Type.Integer({ description: 'Total records.' })),
  },
  { ref: 'PanelistList', description: 'List of panelists.' },
)

export type PanelistList = Static<typeof PanelistListSchema>

export const PhonePlanSchema = Type.Object(
  {
    plan_base: Type.Optional(
      Type.Object(
        {
          callout_countries: Type.Optional(
            Type.String({
              description:
                'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description:
                'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
            }),
          ),
        },
        { description: 'Additional phone base plans.' },
      ),
    ),
    plan_calling: Type.Optional(
      Type.Array(
        Type.Object({
          hosts: Type.Optional(Type.Integer()),
          type: Type.Optional(
            Type.String({
              description:
                'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
            }),
          ),
        }),
        { description: 'Additional phone calling plans.' },
      ),
    ),
    plan_number: Type.Optional(
      Type.Array(
        Type.Object({
          hosts: Type.Optional(Type.Integer()),
          type: Type.Optional(
            Type.String({
              description:
                'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
            }),
          ),
        }),
        { description: 'Additional phone number plans.' },
      ),
    ),
  },
  { ref: 'PhonePlan', description: 'Phone Plan Object' },
)

export type PhonePlan = Static<typeof PhonePlanSchema>

export const PollSchema = Type.Object(
  {
    questions: Type.Optional(
      Type.Array(
        Type.Object({
          answers: Type.Optional(
            Type.Array(Type.String(), { description: 'Answers to the questions' }),
          ),
          name: Type.Optional(
            Type.String({ description: 'Question to be asked to the attendees.' }),
          ),
          type: Type.Optional(
            Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
              description:
                'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
            }),
          ),
        }),
        { description: 'Array of Polls' },
      ),
    ),
    title: Type.Optional(Type.String({ description: 'Title for the poll.' })),
  },
  { ref: 'Poll', description: 'Poll' },
)

export type Poll = Static<typeof PollSchema>

export const PollListSchema = Type.Object({
  polls: Type.Optional(
    Type.Array(
      Type.Intersect([
        Type.Object({
          id: Type.Optional(Type.String({ description: 'ID of Poll' })),
          status: Type.Optional(
            Type.Union(
              [
                Type.Literal('notstart'),
                Type.Literal('started'),
                Type.Literal('ended'),
                Type.Literal('sharing'),
              ],
              {
                description:
                  'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
              },
            ),
          ),
        }),
        Type.Object(
          {
            questions: Type.Optional(
              Type.Array(
                Type.Object({
                  answers: Type.Optional(
                    Type.Array(Type.String(), { description: 'Answers to the questions' }),
                  ),
                  name: Type.Optional(
                    Type.String({ description: 'Question to be asked to the attendees.' }),
                  ),
                  type: Type.Optional(
                    Type.Union([Type.Literal('single'), Type.Literal('multiple')], {
                      description:
                        'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                    }),
                  ),
                }),
                { description: 'Array of Polls' },
              ),
            ),
            title: Type.Optional(Type.String({ description: 'Title for the poll.' })),
          },
          { description: 'Poll' },
        ),
      ]),
      { description: 'Array of Polls' },
    ),
  ),
  total_records: Type.Optional(
    Type.Integer({ description: 'The number of all records available across pages' }),
  ),
})

export type PollList = Static<typeof PollListSchema>

export const ProfileSchema = Type.Object(
  {
    recording_storage_location: Type.Optional(
      Type.Object({
        allowed_values: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
          }),
        ),
        value: Type.Optional(Type.String({ description: 'Abbreviated country code.' })),
      }),
    ),
  },
  { ref: 'Profile' },
)

export type Profile = Static<typeof ProfileSchema>

export const QOSAudioSchema = Type.Object(
  {
    avg_loss: Type.Optional(
      Type.String({
        description:
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
      }),
    ),
    bitrate: Type.Optional(
      Type.String({
        description:
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
      }),
    ),
    jitter: Type.Optional(
      Type.String({
        description:
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
      }),
    ),
    latency: Type.Optional(
      Type.String({
        description:
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
      }),
    ),
    max_loss: Type.Optional(
      Type.String({
        description:
          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
      }),
    ),
  },
  { ref: 'QOSAudio', description: 'Quality of Service object.' },
)

export type QOSAudio = Static<typeof QOSAudioSchema>

export const QOSParticipantSchema = Type.Object(
  {
    device: Type.Optional(
      Type.String({
        description: 'The type of device using which the participant joined the meeting.',
      }),
    ),
    domain: Type.Optional(Type.String({ description: "Participant's PC domain." })),
    harddisk_id: Type.Optional(Type.String({ description: "Participant's hard disk ID." })),
    ip_address: Type.Optional(Type.String({ description: "Participant's IP address." })),
    join_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which participant joined the meeting.',
      }),
    ),
    leave_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which participant left the meeting.',
      }),
    ),
    location: Type.Optional(Type.String({ description: "Participant's location." })),
    mac_addr: Type.Optional(Type.String({ description: "Participant's MAC address." })),
    pc_name: Type.Optional(Type.String({ description: "Participant's PC name." })),
    user_id: Type.Optional(Type.String({ format: 'uuid', description: 'Participant ID.' })),
    user_name: Type.Optional(Type.String({ description: 'Participant display name.' })),
    user_qos: Type.Optional(
      Type.Array(
        Type.Object({
          as_device_from_crc: Type.Optional(
            Type.Object(
              {
                avg_loss: Type.Optional(
                  Type.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: Type.Optional(
                  Type.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: Type.Optional(
                  Type.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: Type.Optional(
                  Type.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: Type.Optional(
                  Type.String({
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
          as_device_to_crc: Type.Optional(
            Type.Object(
              {
                avg_loss: Type.Optional(
                  Type.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: Type.Optional(
                  Type.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: Type.Optional(
                  Type.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: Type.Optional(
                  Type.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: Type.Optional(
                  Type.String({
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
          as_input: Type.Optional(
            Type.Intersect(
              [
                Type.Object(
                  {
                    avg_loss: Type.Optional(
                      Type.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Type.Optional(
                      Type.String({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Type.Optional(
                      Type.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Type.Optional(
                      Type.String({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Type.Optional(
                      Type.String({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  },
                  { description: 'Quality of Service object.' },
                ),
                Type.Object({
                  frame_rate: Type.Optional(
                    Type.String({
                      description:
                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    }),
                  ),
                  resolution: Type.Optional(
                    Type.String({
                      description:
                        'The number of pixels in each dimension that can be displayed by your video camera.',
                    }),
                  ),
                }),
              ],
              { description: 'Quality of service object.' },
            ),
          ),
          as_output: Type.Optional(
            Type.Intersect(
              [
                Type.Object(
                  {
                    avg_loss: Type.Optional(
                      Type.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Type.Optional(
                      Type.String({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Type.Optional(
                      Type.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Type.Optional(
                      Type.String({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Type.Optional(
                      Type.String({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  },
                  { description: 'Quality of Service object.' },
                ),
                Type.Object({
                  frame_rate: Type.Optional(
                    Type.String({
                      description:
                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    }),
                  ),
                  resolution: Type.Optional(
                    Type.String({
                      description:
                        'The number of pixels in each dimension that can be displayed by your video camera.',
                    }),
                  ),
                }),
              ],
              { description: 'Quality of service object.' },
            ),
          ),
          audio_device_from_crc: Type.Optional(
            Type.Object(
              {
                avg_loss: Type.Optional(
                  Type.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: Type.Optional(
                  Type.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: Type.Optional(
                  Type.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: Type.Optional(
                  Type.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: Type.Optional(
                  Type.String({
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
          audio_device_to_crc: Type.Optional(
            Type.Object(
              {
                avg_loss: Type.Optional(
                  Type.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: Type.Optional(
                  Type.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: Type.Optional(
                  Type.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: Type.Optional(
                  Type.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: Type.Optional(
                  Type.String({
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
          audio_input: Type.Optional(
            Type.Object(
              {
                avg_loss: Type.Optional(
                  Type.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: Type.Optional(
                  Type.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: Type.Optional(
                  Type.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: Type.Optional(
                  Type.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: Type.Optional(
                  Type.String({
                    description:
                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              { description: 'Quality of Service object.' },
            ),
          ),
          audio_output: Type.Optional(
            Type.Object(
              {
                avg_loss: Type.Optional(
                  Type.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: Type.Optional(
                  Type.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: Type.Optional(
                  Type.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: Type.Optional(
                  Type.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: Type.Optional(
                  Type.String({
                    description:
                      'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                  }),
                ),
              },
              { description: 'Quality of Service object.' },
            ),
          ),
          cpu_usage: Type.Optional(
            Type.Object({
              system_max_cpu_usage: Type.Optional(
                Type.String({ description: 'System Maximum CPU Usage' }),
              ),
              zoom_avg_cpu_usage: Type.Optional(
                Type.String({ description: 'Zoom Average CPU Usage' }),
              ),
              zoom_max_cpu_usage: Type.Optional(
                Type.String({ description: 'Zoom Maximum CPU Usage' }),
              ),
              zoom_min_cpu_usage: Type.Optional(
                Type.String({ description: 'Zoom Minimum CPU Usage' }),
              ),
            }),
          ),
          date_time: Type.Optional(
            Type.String({ format: 'date-time', description: 'Date-time of QOS' }),
          ),
          video_device_from_crc: Type.Optional(
            Type.Object(
              {
                avg_loss: Type.Optional(
                  Type.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: Type.Optional(
                  Type.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: Type.Optional(
                  Type.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: Type.Optional(
                  Type.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: Type.Optional(
                  Type.String({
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
          video_device_to_crc: Type.Optional(
            Type.Object(
              {
                avg_loss: Type.Optional(
                  Type.String({
                    description:
                      'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                  }),
                ),
                bitrate: Type.Optional(
                  Type.String({
                    description:
                      'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                  }),
                ),
                jitter: Type.Optional(
                  Type.String({
                    description:
                      'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                latency: Type.Optional(
                  Type.String({
                    description:
                      'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                  }),
                ),
                max_loss: Type.Optional(
                  Type.String({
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
          video_input: Type.Optional(
            Type.Intersect(
              [
                Type.Object(
                  {
                    avg_loss: Type.Optional(
                      Type.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Type.Optional(
                      Type.String({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Type.Optional(
                      Type.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Type.Optional(
                      Type.String({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Type.Optional(
                      Type.String({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  },
                  { description: 'Quality of Service object.' },
                ),
                Type.Object({
                  frame_rate: Type.Optional(
                    Type.String({
                      description:
                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    }),
                  ),
                  resolution: Type.Optional(
                    Type.String({
                      description:
                        'The number of pixels in each dimension that can be displayed by your video camera.',
                    }),
                  ),
                }),
              ],
              { description: 'Quality of service object.' },
            ),
          ),
          video_output: Type.Optional(
            Type.Intersect(
              [
                Type.Object(
                  {
                    avg_loss: Type.Optional(
                      Type.String({
                        description:
                          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                      }),
                    ),
                    bitrate: Type.Optional(
                      Type.String({
                        description:
                          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                      }),
                    ),
                    jitter: Type.Optional(
                      Type.String({
                        description:
                          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    latency: Type.Optional(
                      Type.String({
                        description:
                          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                      }),
                    ),
                    max_loss: Type.Optional(
                      Type.String({
                        description:
                          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                      }),
                    ),
                  },
                  { description: 'Quality of Service object.' },
                ),
                Type.Object({
                  frame_rate: Type.Optional(
                    Type.String({
                      description:
                        'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                    }),
                  ),
                  resolution: Type.Optional(
                    Type.String({
                      description:
                        'The number of pixels in each dimension that can be displayed by your video camera.',
                    }),
                  ),
                }),
              ],
              { description: 'Quality of service object.' },
            ),
          ),
        }),
        { description: 'Quality of service provided to the user.' },
      ),
    ),
    version: Type.Optional(Type.String({ description: "Participant's Zoom Client version." })),
  },
  { ref: 'QOSParticipant', description: 'Participant QOS.' },
)

export type QOSParticipant = Static<typeof QOSParticipantSchema>

export const QOSParticipantListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_size: Type.Optional(
          Type.Integer({ maximum: 10, description: 'The number of items per page.', default: 1 }),
        ),
        total_records: Type.Optional(
          Type.Integer({ description: 'The number of all records available across pages.' }),
        ),
      },
      { description: 'Pagination object.' },
    ),
    Type.Object({
      participants: Type.Optional(
        Type.Array(
          Type.Object(
            {
              device: Type.Optional(
                Type.String({
                  description: 'The type of device using which the participant joined the meeting.',
                }),
              ),
              domain: Type.Optional(Type.String({ description: "Participant's PC domain." })),
              harddisk_id: Type.Optional(
                Type.String({ description: "Participant's hard disk ID." }),
              ),
              ip_address: Type.Optional(Type.String({ description: "Participant's IP address." })),
              join_time: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'The time at which participant joined the meeting.',
                }),
              ),
              leave_time: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'The time at which participant left the meeting.',
                }),
              ),
              location: Type.Optional(Type.String({ description: "Participant's location." })),
              mac_addr: Type.Optional(Type.String({ description: "Participant's MAC address." })),
              pc_name: Type.Optional(Type.String({ description: "Participant's PC name." })),
              user_id: Type.Optional(
                Type.String({ format: 'uuid', description: 'Participant ID.' }),
              ),
              user_name: Type.Optional(Type.String({ description: 'Participant display name.' })),
              user_qos: Type.Optional(
                Type.Array(
                  Type.Object({
                    as_device_from_crc: Type.Optional(
                      Type.Object(
                        {
                          avg_loss: Type.Optional(
                            Type.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: Type.Optional(
                            Type.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: Type.Optional(
                            Type.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: Type.Optional(
                            Type.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: Type.Optional(
                            Type.String({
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
                    as_device_to_crc: Type.Optional(
                      Type.Object(
                        {
                          avg_loss: Type.Optional(
                            Type.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: Type.Optional(
                            Type.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: Type.Optional(
                            Type.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: Type.Optional(
                            Type.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: Type.Optional(
                            Type.String({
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
                    as_input: Type.Optional(
                      Type.Intersect(
                        [
                          Type.Object(
                            {
                              avg_loss: Type.Optional(
                                Type.String({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Type.Optional(
                                Type.String({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Type.Optional(
                                Type.String({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Type.Optional(
                                Type.String({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Type.Optional(
                                Type.String({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            },
                            { description: 'Quality of Service object.' },
                          ),
                          Type.Object({
                            frame_rate: Type.Optional(
                              Type.String({
                                description:
                                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              }),
                            ),
                            resolution: Type.Optional(
                              Type.String({
                                description:
                                  'The number of pixels in each dimension that can be displayed by your video camera.',
                              }),
                            ),
                          }),
                        ],
                        { description: 'Quality of service object.' },
                      ),
                    ),
                    as_output: Type.Optional(
                      Type.Intersect(
                        [
                          Type.Object(
                            {
                              avg_loss: Type.Optional(
                                Type.String({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Type.Optional(
                                Type.String({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Type.Optional(
                                Type.String({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Type.Optional(
                                Type.String({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Type.Optional(
                                Type.String({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            },
                            { description: 'Quality of Service object.' },
                          ),
                          Type.Object({
                            frame_rate: Type.Optional(
                              Type.String({
                                description:
                                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              }),
                            ),
                            resolution: Type.Optional(
                              Type.String({
                                description:
                                  'The number of pixels in each dimension that can be displayed by your video camera.',
                              }),
                            ),
                          }),
                        ],
                        { description: 'Quality of service object.' },
                      ),
                    ),
                    audio_device_from_crc: Type.Optional(
                      Type.Object(
                        {
                          avg_loss: Type.Optional(
                            Type.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: Type.Optional(
                            Type.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: Type.Optional(
                            Type.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: Type.Optional(
                            Type.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: Type.Optional(
                            Type.String({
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
                    audio_device_to_crc: Type.Optional(
                      Type.Object(
                        {
                          avg_loss: Type.Optional(
                            Type.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: Type.Optional(
                            Type.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: Type.Optional(
                            Type.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: Type.Optional(
                            Type.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: Type.Optional(
                            Type.String({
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
                    audio_input: Type.Optional(
                      Type.Object(
                        {
                          avg_loss: Type.Optional(
                            Type.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: Type.Optional(
                            Type.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: Type.Optional(
                            Type.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: Type.Optional(
                            Type.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: Type.Optional(
                            Type.String({
                              description:
                                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        { description: 'Quality of Service object.' },
                      ),
                    ),
                    audio_output: Type.Optional(
                      Type.Object(
                        {
                          avg_loss: Type.Optional(
                            Type.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: Type.Optional(
                            Type.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: Type.Optional(
                            Type.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: Type.Optional(
                            Type.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: Type.Optional(
                            Type.String({
                              description:
                                'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                            }),
                          ),
                        },
                        { description: 'Quality of Service object.' },
                      ),
                    ),
                    cpu_usage: Type.Optional(
                      Type.Object({
                        system_max_cpu_usage: Type.Optional(
                          Type.String({ description: 'System Maximum CPU Usage' }),
                        ),
                        zoom_avg_cpu_usage: Type.Optional(
                          Type.String({ description: 'Zoom Average CPU Usage' }),
                        ),
                        zoom_max_cpu_usage: Type.Optional(
                          Type.String({ description: 'Zoom Maximum CPU Usage' }),
                        ),
                        zoom_min_cpu_usage: Type.Optional(
                          Type.String({ description: 'Zoom Minimum CPU Usage' }),
                        ),
                      }),
                    ),
                    date_time: Type.Optional(
                      Type.String({ format: 'date-time', description: 'Date-time of QOS' }),
                    ),
                    video_device_from_crc: Type.Optional(
                      Type.Object(
                        {
                          avg_loss: Type.Optional(
                            Type.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: Type.Optional(
                            Type.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: Type.Optional(
                            Type.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: Type.Optional(
                            Type.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: Type.Optional(
                            Type.String({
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
                    video_device_to_crc: Type.Optional(
                      Type.Object(
                        {
                          avg_loss: Type.Optional(
                            Type.String({
                              description:
                                'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                            }),
                          ),
                          bitrate: Type.Optional(
                            Type.String({
                              description:
                                'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                            }),
                          ),
                          jitter: Type.Optional(
                            Type.String({
                              description:
                                'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          latency: Type.Optional(
                            Type.String({
                              description:
                                'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                            }),
                          ),
                          max_loss: Type.Optional(
                            Type.String({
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
                    video_input: Type.Optional(
                      Type.Intersect(
                        [
                          Type.Object(
                            {
                              avg_loss: Type.Optional(
                                Type.String({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Type.Optional(
                                Type.String({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Type.Optional(
                                Type.String({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Type.Optional(
                                Type.String({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Type.Optional(
                                Type.String({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            },
                            { description: 'Quality of Service object.' },
                          ),
                          Type.Object({
                            frame_rate: Type.Optional(
                              Type.String({
                                description:
                                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              }),
                            ),
                            resolution: Type.Optional(
                              Type.String({
                                description:
                                  'The number of pixels in each dimension that can be displayed by your video camera.',
                              }),
                            ),
                          }),
                        ],
                        { description: 'Quality of service object.' },
                      ),
                    ),
                    video_output: Type.Optional(
                      Type.Intersect(
                        [
                          Type.Object(
                            {
                              avg_loss: Type.Optional(
                                Type.String({
                                  description:
                                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                                }),
                              ),
                              bitrate: Type.Optional(
                                Type.String({
                                  description:
                                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                                }),
                              ),
                              jitter: Type.Optional(
                                Type.String({
                                  description:
                                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              latency: Type.Optional(
                                Type.String({
                                  description:
                                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                                }),
                              ),
                              max_loss: Type.Optional(
                                Type.String({
                                  description:
                                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                                }),
                              ),
                            },
                            { description: 'Quality of Service object.' },
                          ),
                          Type.Object({
                            frame_rate: Type.Optional(
                              Type.String({
                                description:
                                  'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                              }),
                            ),
                            resolution: Type.Optional(
                              Type.String({
                                description:
                                  'The number of pixels in each dimension that can be displayed by your video camera.',
                              }),
                            ),
                          }),
                        ],
                        { description: 'Quality of service object.' },
                      ),
                    ),
                  }),
                  { description: 'Quality of service provided to the user.' },
                ),
              ),
              version: Type.Optional(
                Type.String({ description: "Participant's Zoom Client version." }),
              ),
            },
            { description: 'Participant QOS.' },
          ),
          { description: 'Array of user objects.' },
        ),
      ),
    }),
  ],
  { ref: 'QOSParticipantList', description: 'Participant QOS list.' },
)

export type QOSParticipantList = Static<typeof QOSParticipantListSchema>

export const QOSVideoSchema = Type.Intersect(
  [
    Type.Object(
      {
        avg_loss: Type.Optional(
          Type.String({
            description:
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
          }),
        ),
        bitrate: Type.Optional(
          Type.String({
            description:
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
          }),
        ),
        jitter: Type.Optional(
          Type.String({
            description:
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
          }),
        ),
        latency: Type.Optional(
          Type.String({
            description:
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
          }),
        ),
        max_loss: Type.Optional(
          Type.String({
            description:
              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
          }),
        ),
      },
      { description: 'Quality of Service object.' },
    ),
    Type.Object({
      frame_rate: Type.Optional(
        Type.String({
          description:
            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
        }),
      ),
      resolution: Type.Optional(
        Type.String({
          description:
            'The number of pixels in each dimension that can be displayed by your video camera.',
        }),
      ),
    }),
  ],
  { ref: 'QOSVideo', description: 'Quality of service object.' },
)

export type QOSVideo = Static<typeof QOSVideoSchema>

export const QoSPhoneSchema = Type.Object(
  {
    avg_loss: Type.Optional(
      Type.String({
        description:
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
      }),
    ),
    bitrate: Type.Optional(
      Type.String({
        description:
          'The number of bits per second that can be transmitted along a digital network.',
      }),
    ),
    jitter: Type.Optional(
      Type.String({ description: 'The variation in the delay of received packets.' }),
    ),
    max_loss: Type.Optional(
      Type.String({
        description:
          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
      }),
    ),
    mos: Type.Optional(
      Type.String({
        description:
          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
      }),
    ),
    network_delay: Type.Optional(
      Type.String({
        description:
          'The amount of time it takes for a VoIP packet to travel from one point to another.',
      }),
    ),
  },
  { ref: 'QoSPhone', description: 'Quality of Service object.' },
)

export type QoSPhone = Static<typeof QoSPhoneSchema>

export const RecordingSchema = Type.Object(
  {
    deleted_time: Type.Optional(
      Type.String({
        description:
          'The time at which recording was deleted. Returned in the response only for trash query.',
      }),
    ),
    download_url: Type.Optional(
      Type.String({
        description:
          "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
      }),
    ),
    file_size: Type.Optional(Type.Number({ description: 'The recording file size.' })),
    file_type: Type.Optional(
      Type.String({
        description:
          'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The recording file ID. Included in the response of general query.',
      }),
    ),
    meeting_id: Type.Optional(Type.String({ description: 'The meeting ID. ' })),
    play_url: Type.Optional(
      Type.String({ description: 'The URL using which a recording file can be played.' }),
    ),
    recording_end: Type.Optional(
      Type.String({ description: 'The recording end time. Response in general query.' }),
    ),
    recording_start: Type.Optional(Type.String({ description: 'The recording start time.' })),
    recording_type: Type.Optional(
      Type.String({
        description:
          'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
      }),
    ),
    status: Type.Optional(Type.Literal('completed', { description: 'The recording status.' })),
  },
  { ref: 'Recording', description: 'Recording file object.' },
)

export type Recording = Static<typeof RecordingSchema>

export const RecordingListSchema = Type.Object({
  recording_files: Type.Optional(
    Type.Array(
      Type.Object(
        {
          deleted_time: Type.Optional(
            Type.String({
              description:
                'The time at which recording was deleted. Returned in the response only for trash query.',
            }),
          ),
          download_url: Type.Optional(
            Type.String({
              description:
                "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
            }),
          ),
          file_size: Type.Optional(Type.Number({ description: 'The recording file size.' })),
          file_type: Type.Optional(
            Type.String({
              description:
                'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
            }),
          ),
          id: Type.Optional(
            Type.String({
              description: 'The recording file ID. Included in the response of general query.',
            }),
          ),
          meeting_id: Type.Optional(Type.String({ description: 'The meeting ID. ' })),
          play_url: Type.Optional(
            Type.String({ description: 'The URL using which a recording file can be played.' }),
          ),
          recording_end: Type.Optional(
            Type.String({ description: 'The recording end time. Response in general query.' }),
          ),
          recording_start: Type.Optional(Type.String({ description: 'The recording start time.' })),
          recording_type: Type.Optional(
            Type.String({
              description:
                'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
            }),
          ),
          status: Type.Optional(
            Type.Literal('completed', { description: 'The recording status.' }),
          ),
        },
        { description: 'Recording file object.' },
      ),
      { description: 'List of recording file.' },
    ),
  ),
})

export type RecordingList = Static<typeof RecordingListSchema>

export const RecordingMeetingSchema = Type.Intersect(
  [
    Type.Object({
      account_id: Type.Optional(
        Type.String({ description: 'Unique Identifier of the user account.' }),
      ),
      duration: Type.Optional(Type.Integer({ description: 'Meeting duration.' })),
      host_id: Type.Optional(
        Type.String({ description: 'ID of the user set as host of meeting.' }),
      ),
      id: Type.Optional(
        Type.String({ description: 'Meeting ID - also known as the meeting number.' }),
      ),
      recording_count: Type.Optional(
        Type.String({
          description: 'Number of recording files returned in the response of this API call.',
        }),
      ),
      start_time: Type.Optional(
        Type.String({ format: 'date-time', description: 'The time at which the meeting started.' }),
      ),
      topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
      total_size: Type.Optional(Type.String({ description: 'Total size of the recording.' })),
      type: Type.Optional(
        Type.String({
          description:
            'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        }),
      ),
      uuid: Type.Optional(
        Type.String({
          description:
            'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
        }),
      ),
    }),
    Type.Object({
      recording_files: Type.Optional(
        Type.Array(
          Type.Object(
            {
              deleted_time: Type.Optional(
                Type.String({
                  description:
                    'The time at which recording was deleted. Returned in the response only for trash query.',
                }),
              ),
              download_url: Type.Optional(
                Type.String({
                  description:
                    "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                }),
              ),
              file_size: Type.Optional(Type.Number({ description: 'The recording file size.' })),
              file_type: Type.Optional(
                Type.String({
                  description:
                    'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                }),
              ),
              id: Type.Optional(
                Type.String({
                  description: 'The recording file ID. Included in the response of general query.',
                }),
              ),
              meeting_id: Type.Optional(Type.String({ description: 'The meeting ID. ' })),
              play_url: Type.Optional(
                Type.String({ description: 'The URL using which a recording file can be played.' }),
              ),
              recording_end: Type.Optional(
                Type.String({ description: 'The recording end time. Response in general query.' }),
              ),
              recording_start: Type.Optional(
                Type.String({ description: 'The recording start time.' }),
              ),
              recording_type: Type.Optional(
                Type.String({
                  description:
                    'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                }),
              ),
              status: Type.Optional(
                Type.Literal('completed', { description: 'The recording status.' }),
              ),
            },
            { description: 'Recording file object.' },
          ),
          { description: 'List of recording file.' },
        ),
      ),
    }),
  ],
  { ref: 'RecordingMeeting', description: 'The recording meeting object.' },
)

export type RecordingMeeting = Static<typeof RecordingMeetingSchema>

export const RecordingMeetingListSchema = Type.Intersect(
  [
    Type.Object(
      {
        from: Type.Optional(Type.String({ format: 'date', description: 'Start Date.' })),
        to: Type.Optional(Type.String({ format: 'date', description: 'End Date.' })),
      },
      { description: 'DateTime Object.' },
    ),
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned within a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({ description: 'The number of all records available across pages.' }),
        ),
      },
      { description: 'Pagination object.' },
    ),
    Type.Object({
      meetings: Type.Optional(
        Type.Array(
          Type.Intersect(
            [
              Type.Object({
                account_id: Type.Optional(
                  Type.String({ description: 'Unique Identifier of the user account.' }),
                ),
                duration: Type.Optional(Type.Integer({ description: 'Meeting duration.' })),
                host_id: Type.Optional(
                  Type.String({ description: 'ID of the user set as host of meeting.' }),
                ),
                id: Type.Optional(
                  Type.String({ description: 'Meeting ID - also known as the meeting number.' }),
                ),
                recording_count: Type.Optional(
                  Type.String({
                    description:
                      'Number of recording files returned in the response of this API call.',
                  }),
                ),
                start_time: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'The time at which the meeting started.',
                  }),
                ),
                topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
                total_size: Type.Optional(
                  Type.String({ description: 'Total size of the recording.' }),
                ),
                type: Type.Optional(
                  Type.String({
                    description:
                      'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                  }),
                ),
                uuid: Type.Optional(
                  Type.String({
                    description:
                      'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                  }),
                ),
              }),
              Type.Object({
                recording_files: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        deleted_time: Type.Optional(
                          Type.String({
                            description:
                              'The time at which recording was deleted. Returned in the response only for trash query.',
                          }),
                        ),
                        download_url: Type.Optional(
                          Type.String({
                            description:
                              "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                          }),
                        ),
                        file_size: Type.Optional(
                          Type.Number({ description: 'The recording file size.' }),
                        ),
                        file_type: Type.Optional(
                          Type.String({
                            description:
                              'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                          }),
                        ),
                        id: Type.Optional(
                          Type.String({
                            description:
                              'The recording file ID. Included in the response of general query.',
                          }),
                        ),
                        meeting_id: Type.Optional(Type.String({ description: 'The meeting ID. ' })),
                        play_url: Type.Optional(
                          Type.String({
                            description: 'The URL using which a recording file can be played.',
                          }),
                        ),
                        recording_end: Type.Optional(
                          Type.String({
                            description: 'The recording end time. Response in general query.',
                          }),
                        ),
                        recording_start: Type.Optional(
                          Type.String({ description: 'The recording start time.' }),
                        ),
                        recording_type: Type.Optional(
                          Type.String({
                            description:
                              'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                          }),
                        ),
                        status: Type.Optional(
                          Type.Literal('completed', { description: 'The recording status.' }),
                        ),
                      },
                      { description: 'Recording file object.' },
                    ),
                    { description: 'List of recording file.' },
                  ),
                ),
              }),
            ],
            { description: 'The recording meeting object.' },
          ),
          { description: 'List of recordings.' },
        ),
      ),
    }),
  ],
  { ref: 'RecordingMeetingList', description: 'List of recordings.' },
)

export type RecordingMeetingList = Static<typeof RecordingMeetingListSchema>

export const RecordingRegistrantListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      registrants: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Object({ id: Type.Optional(Type.String()) }),
            Type.Object(
              {
                address: Type.Optional(Type.String({ description: "Registrant's address." })),
                city: Type.Optional(Type.String({ description: "Registrant's city." })),
                comments: Type.Optional(
                  Type.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: Type.Optional(
                  Type.Array(
                    Type.Object(
                      { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: Type.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
                job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
                last_name: Type.Optional(
                  Type.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: Type.Optional(
                  Type.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
                phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: Type.Optional(
                  Type.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: Type.Optional(
                  Type.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
                zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
          ]),
          { description: 'List of Registrant objects' },
        ),
      ),
    }),
  ],
  { ref: 'RecordingRegistrantList', description: 'List of Recording Registration' },
)

export type RecordingRegistrantList = Static<typeof RecordingRegistrantListSchema>

export const RecordingRegistrantQuestionsSchema = Type.Object(
  {
    custom_questions: Type.Optional(
      Type.Array(
        Type.Object({
          answers: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Answer choices for the question. Can not be used with Short answer type.',
            }),
          ),
          required: Type.Optional(
            Type.Boolean({
              description:
                'State whether registrants are required to answer custom questions or not.',
            }),
          ),
          title: Type.Optional(Type.String({ description: 'Title of the question.' })),
          type: Type.Optional(
            Type.Union([Type.Literal('short'), Type.Literal('single'), Type.Literal('multiple')], {
              description: 'The type of registration question and answers.',
            }),
          ),
        }),
        { description: 'Array of Registrant Custom Questions' },
      ),
    ),
    questions: Type.Optional(
      Type.Array(
        Type.Object({
          field_name: Type.Optional(
            Type.Union(
              [
                Type.Literal('last_name'),
                Type.Literal('address'),
                Type.Literal('city'),
                Type.Literal('country'),
                Type.Literal('zip'),
                Type.Literal('state'),
                Type.Literal('phone'),
                Type.Literal('industry'),
                Type.Literal('org'),
                Type.Literal('job_title'),
                Type.Literal('purchasing_time_frame'),
                Type.Literal('role_in_purchase_process'),
                Type.Literal('no_of_employees'),
                Type.Literal('comments'),
              ],
              { description: 'Field name.' },
            ),
          ),
          required: Type.Optional(
            Type.Boolean({
              description:
                'State whether the field is required to be answered by the registrant or not.',
            }),
          ),
        }),
        { description: 'Array of Registrant Questions' },
      ),
    ),
  },
  { ref: 'RecordingRegistrantQuestions', description: 'Recording Registrant Questions' },
)

export type RecordingRegistrantQuestions = Static<typeof RecordingRegistrantQuestionsSchema>

export const RecordingRegistrantStatusSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('approve'), Type.Literal('deny')]),
    registrants: Type.Optional(
      Type.Array(Type.Object({ id: Type.Optional(Type.String()) }), {
        description: 'List of registrants',
      }),
    ),
  },
  { ref: 'RecordingRegistrantStatus', description: 'Registrant Status' },
)

export type RecordingRegistrantStatus = Static<typeof RecordingRegistrantStatusSchema>

export const RecordingSettingsSchema = Type.Object(
  {
    approval_type: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
      }),
    ),
    authentication_domains: Type.Optional(Type.String({ description: 'Authentication domains.' })),
    authentication_option: Type.Optional(Type.String({ description: 'Authentication Options.' })),
    on_demand: Type.Optional(
      Type.Boolean({
        description: 'Determine whether registration  isrequired to view the recording.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        minLength: 8,
        maxLength: 10,
        description:
          'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      }),
    ),
    recording_authentication: Type.Optional(
      Type.Boolean({ description: 'Only authenticated users can view.' }),
    ),
    send_email_to_host: Type.Optional(
      Type.Boolean({
        description:
          'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
      }),
    ),
    share_recording: Type.Optional(
      Type.Union([Type.Literal('publicly'), Type.Literal('internally'), Type.Literal('none')], {
        description: 'Determine how the meeting recording is shared.',
      }),
    ),
    show_social_share_buttons: Type.Optional(
      Type.Boolean({
        description:
          'Show social share buttons on registration page. This applies for On-demand recordings only.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Name of the recording.' })),
    viewer_download: Type.Optional(
      Type.Boolean({
        description: 'Determine whether a viewer can download the recording file or not.',
      }),
    ),
  },
  { ref: 'RecordingSettings' },
)

export type RecordingSettings = Static<typeof RecordingSettingsSchema>

export const RecurrenceSchema = Type.Object(
  {
    end_date_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Type.Optional(
      Type.Integer({
        maximum: 365,
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
        default: 1,
      }),
    ),
    monthly_day: Type.Optional(
      Type.Integer({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
        default: 1,
      }),
    ),
    monthly_week: Type.Optional(
      Type.Union(
        [Type.Literal(-1), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
        {
          description:
            "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
        },
      ),
    ),
    monthly_week_day: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
        ],
        {
          description:
            "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
        },
      ),
    ),
    repeat_interval: Type.Optional(
      Type.Integer({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      }),
    ),
    type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
      description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Type.Optional(
      Type.Union(
        [
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
          Type.Literal('5'),
          Type.Literal('6'),
          Type.Literal('7'),
        ],
        {
          description:
            'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          default: '1',
        },
      ),
    ),
  },
  {
    ref: 'Recurrence',
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  },
)

export type Recurrence = Static<typeof RecurrenceSchema>

export const RegistrantSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: "Registrant's address." })),
    city: Type.Optional(Type.String({ description: "Registrant's city." })),
    comments: Type.Optional(
      Type.String({
        description:
          'A field that allows registrants to provide any questions or comments that they might have.',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
      }),
    ),
    custom_questions: Type.Optional(
      Type.Array(
        Type.Object(
          { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
          { description: 'Custom Question.' },
        ),
        { description: 'Custom questions.' },
      ),
    ),
    email: Type.String({ maxLength: 128, description: 'A valid email address of the registrant.' }),
    first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
    industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
    job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
    last_name: Type.Optional(
      Type.String({ maxLength: 64, description: "Registrant's last name." }),
    ),
    no_of_employees: Type.Optional(
      Type.String({
        description:
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
      }),
    ),
    org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
    phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
    purchasing_time_frame: Type.Optional(
      Type.String({
        description:
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
      }),
    ),
    role_in_purchase_process: Type.Optional(
      Type.String({
        description:
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
      }),
    ),
    state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
    zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
  },
  { ref: 'Registrant', description: 'Registrant base object.' },
)

export type Registrant = Static<typeof RegistrantSchema>

export const RegistrantListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      registrants: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Object({ id: Type.Optional(Type.String({ description: 'Registrant ID.' })) }),
            Type.Object(
              {
                address: Type.Optional(Type.String({ description: "Registrant's address." })),
                city: Type.Optional(Type.String({ description: "Registrant's city." })),
                comments: Type.Optional(
                  Type.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: Type.Optional(
                  Type.Array(
                    Type.Object(
                      { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: Type.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
                job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
                last_name: Type.Optional(
                  Type.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: Type.Optional(
                  Type.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
                phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: Type.Optional(
                  Type.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: Type.Optional(
                  Type.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
                zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
            Type.Object({
              create_time: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'The time at which the registrant registered.',
                }),
              ),
              join_url: Type.Optional(
                Type.String({
                  description: 'The URL using which an approved registrant can join the webinar.',
                }),
              ),
              status: Type.Optional(
                Type.String({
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
  { ref: 'RegistrantList', description: 'List of users.' },
)

export type RegistrantList = Static<typeof RegistrantListSchema>

export const RegistrantStatusSchema = Type.Object(
  {
    action: Type.Union([Type.Literal('approve'), Type.Literal('cancel'), Type.Literal('deny')], {
      description:
        "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
    }),
    registrants: Type.Optional(
      Type.Array(
        Type.Object({ email: Type.Optional(Type.String()), id: Type.Optional(Type.String()) }),
        { description: 'List of registrants.' },
      ),
    ),
  },
  { ref: 'RegistrantStatus' },
)

export type RegistrantStatus = Static<typeof RegistrantStatusSchema>

export const RoleListSchema = Type.Object({
  roles: Type.Optional(
    Type.Array(
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Role Description' })),
        id: Type.Optional(Type.String({ description: 'Role Id' })),
        name: Type.Optional(Type.String({ description: 'Role Name' })),
        total_members: Type.Optional(Type.Integer({ description: 'Total members in this role' })),
      }),
      { description: 'List of Roles objects' },
    ),
  ),
  total_records: Type.Optional(
    Type.Integer({ description: 'The number of all records available across pages' }),
  ),
})

export type RoleList = Static<typeof RoleListSchema>

export const RoleMembersAddSchema = Type.Object(
  {
    members: Type.Optional(
      Type.Array(
        Type.Object({
          email: Type.Optional(
            Type.String({
              description:
                'User email address. Must have id or email, if given id, the email is ignored.',
            }),
          ),
          id: Type.Optional(Type.String({ description: 'User ID' })),
        }),
        { description: "List of Role's members" },
      ),
    ),
  },
  { ref: 'RoleMembersAdd', description: 'Add Role Members' },
)

export type RoleMembersAdd = Static<typeof RoleMembersAddSchema>

export const RoleMembersListSchema = Type.Object(
  {
    members: Type.Optional(
      Type.Array(
        Type.Object({
          department: Type.Optional(Type.String({ description: 'Member Department' })),
          email: Type.Optional(Type.String({ description: 'Member Email' })),
          first_name: Type.Optional(Type.String({ description: 'Member First Name' })),
          id: Type.Optional(Type.String({ description: 'Member ID' })),
          last_name: Type.Optional(Type.String({ description: 'Member Last Name' })),
          type: Type.Optional(Type.Integer({ description: 'Member Type' })),
        }),
        { description: 'List of a Role Members' },
      ),
    ),
    next_page_token: Type.Optional(
      Type.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_count: Type.Optional(
      Type.Integer({ description: 'The number of pages returned for the request made.' }),
    ),
    page_number: Type.Optional(
      Type.Integer({ description: 'The page number of the current results.', default: 1 }),
    ),
    page_size: Type.Optional(
      Type.Integer({
        maximum: 300,
        description: 'The number of records returned within a single API call.',
        default: 30,
      }),
    ),
    total_records: Type.Optional(
      Type.Integer({ description: 'The total number of all the records available across pages.' }),
    ),
  },
  { ref: 'RoleMembersList', description: 'List of a Role Members' },
)

export type RoleMembersList = Static<typeof RoleMembersListSchema>

export const SessionSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ description: 'Meeting description.' })),
    duration: Type.Optional(
      Type.Integer({
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
                Type.Literal('5'),
                Type.Literal('6'),
                Type.Literal('7'),
              ],
              {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              },
            ),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          allow_multiple_devices: Type.Optional(
            Type.Boolean({
              description:
                'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          alternative_hosts: Type.Optional(
            Type.String({
              description:
                "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
            }),
          ),
          alternative_hosts_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              default: true,
            }),
          ),
          approval_type: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          approved_or_denied_countries_or_regions: Type.Optional(
            Type.Object(
              {
                approved_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  }),
                ),
                denied_list: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  }),
                ),
                method: Type.Optional(
                  Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                  }),
                ),
              },
              {
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              },
            ),
          ),
          audio: Type.Optional(
            Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
              description:
                'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              default: 'both',
            }),
          ),
          authentication_domains: Type.Optional(
            Type.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_exception: Type.Optional(
            Type.Array(
              Type.Object({
                email: Type.Optional(
                  Type.String({
                    format: 'email',
                    description: 'Email address of the participant.',
                  }),
                ),
                name: Type.Optional(Type.String({ description: 'Name of the participant.' })),
              }),
              {
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              },
            ),
          ),
          authentication_name: Type.Optional(
            Type.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: Type.Optional(
            Type.String({ description: 'Meeting authentication option id.' }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          breakout_room: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  }),
                ),
                rooms: Type.Optional(
                  Type.Array(
                    Type.Object({
                      name: Type.Optional(
                        Type.String({ description: 'Name of the breakout room.' }),
                      ),
                      participants: Type.Optional(
                        Type.Array(Type.String(), {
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
          close_registration: Type.Optional(
            Type.Boolean({ description: 'Close registration after event date', default: false }),
          ),
          cn_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in China.', default: false }),
          ),
          contact_email: Type.Optional(
            Type.String({ description: 'Contact email for registration' }),
          ),
          contact_name: Type.Optional(
            Type.String({ description: 'Contact name for registration' }),
          ),
          custom_keys: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.String({
                    maxLength: 64,
                    description: 'Custom key associated with the user.',
                  }),
                ),
                value: Type.Optional(
                  Type.String({
                    maxLength: 256,
                    description: 'Value of the custom key associated with the user.',
                  }),
                ),
              }),
              { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
            ),
          ),
          encryption_type: Type.Optional(
            Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
              description:
                'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
            }),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
            }),
          ),
          global_dial_in_countries: Type.Optional(
            Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
          ),
          global_dial_in_numbers: Type.Optional(
            Type.Array(
              Type.Object({
                city: Type.Optional(
                  Type.String({ description: 'City of the number, if any. For example, Chicago.' }),
                ),
                country: Type.Optional(
                  Type.String({ description: 'Country code. For example, BR.' }),
                ),
                country_name: Type.Optional(
                  Type.String({ description: 'Full name of country. For example, Brazil.' }),
                ),
                number: Type.Optional(
                  Type.String({ description: 'Phone number. For example, +1 2332357613.' }),
                ),
                type: Type.Optional(
                  Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                    description: 'Type of number. ',
                  }),
                ),
              }),
              { description: 'Global Dial-in Countries/Regions' },
            ),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start video when the host joins the meeting.' }),
          ),
          in_meeting: Type.Optional(
            Type.Boolean({ description: 'Host meeting in India.', default: false }),
          ),
          jbh_time: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
              description:
                'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
            }),
          ),
          join_before_host: Type.Optional(
            Type.Boolean({
              description:
                'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              default: false,
            }),
          ),
          language_interpretation: Type.Optional(
            Type.Object({
              enable: Type.Optional(Type.Boolean()),
              interpreters: Type.Optional(
                Type.Array(
                  Type.Object({
                    email: Type.Optional(
                      Type.String({
                        format: 'email',
                        description: 'Email address of the interpreter.',
                      }),
                    ),
                    languages: Type.Optional(
                      Type.String({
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
          meeting_authentication: Type.Optional(
            Type.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
          ),
          mute_upon_entry: Type.Optional(
            Type.Boolean({ description: 'Mute participants upon entry.', default: false }),
          ),
          participant_video: Type.Optional(
            Type.Boolean({ description: 'Start video when participants join the meeting.' }),
          ),
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({
              description: 'Send confirmation email to registrants upon successful registration.',
            }),
          ),
          registrants_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registration_type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              default: 1,
            }),
          ),
          show_share_button: Type.Optional(
            Type.Boolean({
              description:
                'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
            }),
          ),
          use_pmi: Type.Optional(
            Type.Boolean({
              description:
                'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              default: false,
            }),
          ),
          waiting_room: Type.Optional(
            Type.Boolean({ description: 'Enable waiting room', default: false }),
          ),
          watermark: Type.Optional(
            Type.Boolean({
              description: 'Add watermark when viewing a shared screen.',
              default: false,
            }),
          ),
        },
        { description: 'Meeting settings.' },
      ),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
        description:
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        default: 2,
      }),
    ),
  },
  { ref: 'Session', description: 'Base object for sessions.' },
)

export type Session = Static<typeof SessionSchema>

export const SessionUpdateSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ maxLength: 2000, description: 'Meeting description.' })),
    duration: Type.Optional(
      Type.Integer({
        description: 'Meeting duration (minutes). Used for scheduled meetings only.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        maxLength: 10,
        description:
          'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
                Type.Literal('5'),
                Type.Literal('6'),
                Type.Literal('7'),
              ],
              {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              },
            ),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            allow_multiple_devices: Type.Optional(
              Type.Boolean({
                description:
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              }),
            ),
            alternative_hosts: Type.Optional(
              Type.String({
                description:
                  "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
              }),
            ),
            alternative_hosts_email_notification: Type.Optional(
              Type.Boolean({
                description:
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
                default: true,
              }),
            ),
            approval_type: Type.Optional(
              Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                description:
                  'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            approved_or_denied_countries_or_regions: Type.Optional(
              Type.Object(
                {
                  approved_list: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'List of countries/regions from where participants can join this meeting. ',
                    }),
                  ),
                  denied_list: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        'List of countries/regions from where participants can not join this meeting. ',
                    }),
                  ),
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                    }),
                  ),
                  method: Type.Optional(
                    Type.Union([Type.Literal('approve'), Type.Literal('deny')], {
                      description:
                        'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                    }),
                  ),
                },
                {
                  description:
                    'Approve or block users from specific regions/countries from joining this meeting. \n',
                },
              ),
            ),
            audio: Type.Optional(
              Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
                description:
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
                default: 'both',
              }),
            ),
            authentication_domains: Type.Optional(
              Type.String({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              }),
            ),
            authentication_exception: Type.Optional(
              Type.Array(
                Type.Object({
                  email: Type.Optional(
                    Type.String({
                      format: 'email',
                      description: 'Email address of the participant.',
                    }),
                  ),
                  name: Type.Optional(Type.String({ description: 'Name of the participant.' })),
                }),
                {
                  description:
                    'The participants added here will receive unique meeting invite links and bypass authentication.',
                },
              ),
            ),
            authentication_name: Type.Optional(
              Type.String({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              }),
            ),
            authentication_option: Type.Optional(
              Type.String({ description: 'Meeting authentication option id.' }),
            ),
            auto_recording: Type.Optional(
              Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            breakout_room: Type.Optional(
              Type.Object(
                {
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                    }),
                  ),
                  rooms: Type.Optional(
                    Type.Array(
                      Type.Object({
                        name: Type.Optional(
                          Type.String({ description: 'Name of the breakout room.' }),
                        ),
                        participants: Type.Optional(
                          Type.Array(Type.String(), {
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
            close_registration: Type.Optional(
              Type.Boolean({ description: 'Close registration after event date', default: false }),
            ),
            cn_meeting: Type.Optional(
              Type.Boolean({ description: 'Host meeting in China.', default: false }),
            ),
            contact_email: Type.Optional(
              Type.String({ description: 'Contact email for registration' }),
            ),
            contact_name: Type.Optional(
              Type.String({ description: 'Contact name for registration' }),
            ),
            custom_keys: Type.Optional(
              Type.Array(
                Type.Object({
                  key: Type.Optional(
                    Type.String({
                      maxLength: 64,
                      description: 'Custom key associated with the user.',
                    }),
                  ),
                  value: Type.Optional(
                    Type.String({
                      maxLength: 256,
                      description: 'Value of the custom key associated with the user.',
                    }),
                  ),
                }),
                { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
              ),
            ),
            encryption_type: Type.Optional(
              Type.Union([Type.Literal('enhanced_encryption'), Type.Literal('e2ee')], {
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              }),
            ),
            enforce_login: Type.Optional(
              Type.Boolean({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              }),
            ),
            enforce_login_domains: Type.Optional(
              Type.String({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              }),
            ),
            global_dial_in_countries: Type.Optional(
              Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
            ),
            global_dial_in_numbers: Type.Optional(
              Type.Array(
                Type.Object({
                  city: Type.Optional(
                    Type.String({
                      description: 'City of the number, if any. For example, Chicago.',
                    }),
                  ),
                  country: Type.Optional(
                    Type.String({ description: 'Country code. For example, BR.' }),
                  ),
                  country_name: Type.Optional(
                    Type.String({ description: 'Full name of country. For example, Brazil.' }),
                  ),
                  number: Type.Optional(
                    Type.String({ description: 'Phone number. For example, +1 2332357613.' }),
                  ),
                  type: Type.Optional(
                    Type.Union([Type.Literal('toll'), Type.Literal('tollfree')], {
                      description: 'Type of number. ',
                    }),
                  ),
                }),
                { description: 'Global Dial-in Countries/Regions' },
              ),
            ),
            host_video: Type.Optional(
              Type.Boolean({ description: 'Start video when the host joins the meeting.' }),
            ),
            in_meeting: Type.Optional(
              Type.Boolean({ description: 'Host meeting in India.', default: false }),
            ),
            jbh_time: Type.Optional(
              Type.Union([Type.Literal(0), Type.Literal(5), Type.Literal(10)], {
                description:
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              }),
            ),
            join_before_host: Type.Optional(
              Type.Boolean({
                description:
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
                default: false,
              }),
            ),
            language_interpretation: Type.Optional(
              Type.Object({
                enable: Type.Optional(Type.Boolean()),
                interpreters: Type.Optional(
                  Type.Array(
                    Type.Object({
                      email: Type.Optional(
                        Type.String({
                          format: 'email',
                          description: 'Email address of the interpreter.',
                        }),
                      ),
                      languages: Type.Optional(
                        Type.String({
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
            meeting_authentication: Type.Optional(
              Type.Boolean({ description: '`true`- Only authenticated users can join meetings.' }),
            ),
            mute_upon_entry: Type.Optional(
              Type.Boolean({ description: 'Mute participants upon entry.', default: false }),
            ),
            participant_video: Type.Optional(
              Type.Boolean({ description: 'Start video when participants join the meeting.' }),
            ),
            registrants_confirmation_email: Type.Optional(
              Type.Boolean({
                description: 'Send confirmation email to registrants upon successful registration.',
              }),
            ),
            registrants_email_notification: Type.Optional(
              Type.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registration_type: Type.Optional(
              Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                description:
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
                default: 1,
              }),
            ),
            show_share_button: Type.Optional(
              Type.Boolean({
                description:
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              }),
            ),
            use_pmi: Type.Optional(
              Type.Boolean({
                description:
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
                default: false,
              }),
            ),
            waiting_room: Type.Optional(
              Type.Boolean({ description: 'Enable waiting room', default: false }),
            ),
            watermark: Type.Optional(
              Type.Boolean({
                description: 'Add watermark when viewing a shared screen.',
                default: false,
              }),
            ),
          },
          { description: 'Meeting settings.' },
        ),
        Type.Object({
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({ description: 'Send confirmation Email to Registrants' }),
          ),
        }),
      ]),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
      }),
    ),
    template_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(8)], {
        description:
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
        default: 2,
      }),
    ),
  },
  { ref: 'SessionUpdate', description: 'Base object for sessions.' },
)

export type SessionUpdate = Static<typeof SessionUpdateSchema>

export const SessionWebinarSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ description: 'Webinar description.' })),
    duration: Type.Optional(
      Type.Integer({
        description: 'Webinar duration (minutes). Used for scheduled webinars only.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.String({
              description:
                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          allow_multiple_devices: Type.Optional(
            Type.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
          ),
          alternative_hosts: Type.Optional(
            Type.String({
              description: 'Alternative host emails or IDs. Multiple values separated by comma.',
            }),
          ),
          approval_type: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          attendees_and_panelists_reminder_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    },
                  ),
                ),
              },
              { description: 'Send reminder email to attendees and panelists.' },
            ),
          ),
          audio: Type.Optional(
            Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
              description: 'Determine how participants can join the audio portion of the webinar.',
              default: 'both',
            }),
          ),
          authentication_domains: Type.Optional(
            Type.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_name: Type.Optional(
            Type.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: Type.Optional(
            Type.String({ description: 'Webinar authentication option id.' }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          close_registration: Type.Optional(
            Type.Boolean({ description: 'Close registration after event date.' }),
          ),
          contact_email: Type.Optional(
            Type.String({ description: 'Contact email for registration' }),
          ),
          contact_name: Type.Optional(
            Type.String({ description: 'Contact name for registration' }),
          ),
          email_language: Type.Optional(
            Type.String({
              description:
                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
            }),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          follow_up_absentees_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    },
                  ),
                ),
              },
              { description: 'Send follow-up email to absentees.' },
            ),
          ),
          follow_up_attendees_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    },
                  ),
                ),
              },
              { description: 'Send follow-up email to attendees.' },
            ),
          ),
          global_dial_in_countries: Type.Optional(
            Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
          ),
          hd_video: Type.Optional(
            Type.Boolean({ description: 'Default to HD video.', default: false }),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start video when host joins webinar.' }),
          ),
          meeting_authentication: Type.Optional(
            Type.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
          ),
          notify_registrants: Type.Optional(
            Type.Boolean({
              description:
                'Send notification email to registrants when the host updates a webinar.',
            }),
          ),
          on_demand: Type.Optional(
            Type.Boolean({ description: 'Make the webinar on-demand', default: false }),
          ),
          panelists_invitation_email_notification: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
            }),
          ),
          panelists_video: Type.Optional(
            Type.Boolean({ description: 'Start video when panelists join webinar.' }),
          ),
          post_webinar_survey: Type.Optional(
            Type.Boolean({
              description:
                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
            }),
          ),
          practice_session: Type.Optional(
            Type.Boolean({ description: 'Enable practice session.', default: false }),
          ),
          question_and_answer: Type.Optional(
            Type.Object(
              {
                allow_anonymous_questions: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  }),
                ),
                answer_questions: Type.Optional(
                  Type.Union([Type.Literal('only'), Type.Literal('all')], {
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                  }),
                ),
                attendees_can_comment: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  }),
                ),
                attendees_can_upvote: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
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
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({ description: 'Send confirmation email to registrants' }),
          ),
          registrants_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registrants_restrict_number: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 20000,
              description:
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              default: 0,
            }),
          ),
          registration_type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              default: 1,
            }),
          ),
          show_share_button: Type.Optional(
            Type.Boolean({ description: 'Show social share buttons on the registration page.' }),
          ),
          survey_url: Type.Optional(
            Type.String({ description: 'Survey url for post webinar survey' }),
          ),
        },
        { description: 'Webinar settings.' },
      ),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { ref: 'SessionWebinar', description: 'Base webinar object for sessions.' },
)

export type SessionWebinar = Static<typeof SessionWebinarSchema>

export const SessionWebinarUpdateSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ description: 'Webinar description.' })),
    duration: Type.Optional(
      Type.Integer({ description: 'Webinar duration (minutes). Used for scheduled webinar only.' }),
    ),
    password: Type.Optional(
      Type.String({
        maxLength: 10,
        description:
          '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
                Type.Literal('5'),
                Type.Literal('6'),
                Type.Literal('7'),
              ],
              {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              },
            ),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            allow_multiple_devices: Type.Optional(
              Type.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
            ),
            alternative_hosts: Type.Optional(
              Type.String({
                description: 'Alternative host emails or IDs. Multiple values separated by comma.',
              }),
            ),
            approval_type: Type.Optional(
              Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                description:
                  '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            attendees_and_panelists_reminder_email_notification: Type.Optional(
              Type.Object(
                {
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(0),
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                        Type.Literal(5),
                        Type.Literal(6),
                        Type.Literal(7),
                      ],
                      {
                        description:
                          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                      },
                    ),
                  ),
                },
                { description: 'Send reminder email to attendees and panelists.' },
              ),
            ),
            audio: Type.Optional(
              Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
                description:
                  'Determine how participants can join the audio portion of the webinar.',
                default: 'both',
              }),
            ),
            authentication_domains: Type.Optional(
              Type.String({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              }),
            ),
            authentication_name: Type.Optional(
              Type.String({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              }),
            ),
            authentication_option: Type.Optional(
              Type.String({ description: 'Webinar authentication option id.' }),
            ),
            auto_recording: Type.Optional(
              Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            close_registration: Type.Optional(
              Type.Boolean({ description: 'Close registration after event date.' }),
            ),
            contact_email: Type.Optional(
              Type.String({ description: 'Contact email for registration' }),
            ),
            contact_name: Type.Optional(
              Type.String({ description: 'Contact name for registration' }),
            ),
            email_language: Type.Optional(
              Type.String({
                description:
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
              }),
            ),
            enforce_login: Type.Optional(
              Type.Boolean({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              }),
            ),
            enforce_login_domains: Type.Optional(
              Type.String({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              }),
            ),
            follow_up_absentees_email_notification: Type.Optional(
              Type.Object(
                {
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(0),
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                        Type.Literal(5),
                        Type.Literal(6),
                        Type.Literal(7),
                      ],
                      {
                        description:
                          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      },
                    ),
                  ),
                },
                { description: 'Send follow-up email to absentees.' },
              ),
            ),
            follow_up_attendees_email_notification: Type.Optional(
              Type.Object(
                {
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(0),
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                        Type.Literal(5),
                        Type.Literal(6),
                        Type.Literal(7),
                      ],
                      {
                        description:
                          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      },
                    ),
                  ),
                },
                { description: 'Send follow-up email to attendees.' },
              ),
            ),
            global_dial_in_countries: Type.Optional(
              Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
            ),
            hd_video: Type.Optional(
              Type.Boolean({ description: 'Default to HD video.', default: false }),
            ),
            host_video: Type.Optional(
              Type.Boolean({ description: 'Start video when host joins webinar.' }),
            ),
            meeting_authentication: Type.Optional(
              Type.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
            ),
            notify_registrants: Type.Optional(
              Type.Boolean({
                description:
                  'Send notification email to registrants when the host updates a webinar.',
              }),
            ),
            on_demand: Type.Optional(
              Type.Boolean({ description: 'Make the webinar on-demand', default: false }),
            ),
            panelists_invitation_email_notification: Type.Optional(
              Type.Boolean({
                description:
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
              }),
            ),
            panelists_video: Type.Optional(
              Type.Boolean({ description: 'Start video when panelists join webinar.' }),
            ),
            post_webinar_survey: Type.Optional(
              Type.Boolean({
                description:
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
              }),
            ),
            practice_session: Type.Optional(
              Type.Boolean({ description: 'Enable practice session.', default: false }),
            ),
            question_and_answer: Type.Optional(
              Type.Object(
                {
                  allow_anonymous_questions: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                    }),
                  ),
                  answer_questions: Type.Optional(
                    Type.Union([Type.Literal('only'), Type.Literal('all')], {
                      description:
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    }),
                  ),
                  attendees_can_comment: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                    }),
                  ),
                  attendees_can_upvote: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                    }),
                  ),
                  enable: Type.Optional(
                    Type.Boolean({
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
            registrants_confirmation_email: Type.Optional(
              Type.Boolean({ description: 'Send confirmation email to registrants' }),
            ),
            registrants_email_notification: Type.Optional(
              Type.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registrants_restrict_number: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 20000,
                description:
                  'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                default: 0,
              }),
            ),
            registration_type: Type.Optional(
              Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                description:
                  'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                default: 1,
              }),
            ),
            show_share_button: Type.Optional(
              Type.Boolean({ description: 'Show social share buttons on the registration page.' }),
            ),
            survey_url: Type.Optional(
              Type.String({ description: 'Survey url for post webinar survey' }),
            ),
          },
          { description: 'Webinar settings.' },
        ),
        Type.Object({
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({ description: 'Send confirmation email to registrants.' }),
          ),
        }),
      ]),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
        description:
          'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { ref: 'SessionWebinarUpdate', description: 'Base webinar object for sessions.' },
)

export type SessionWebinarUpdate = Static<typeof SessionWebinarUpdateSchema>

export const SettingsUpdateTelephonySchema = Type.Object(
  {
    audio_conference_info: Type.Optional(
      Type.String({
        maxLength: 2048,
        description: 'Third party audio conference info.',
        default: '',
      }),
    ),
    show_international_numbers_link: Type.Optional(
      Type.Boolean({ description: 'Show the international numbers link on the invitation email.' }),
    ),
    telephony_regions: Type.Optional(
      Type.Object(
        {
          selection_values: Type.Optional(
            Type.Array(Type.String(), {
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
    third_party_audio: Type.Optional(
      Type.Boolean({ description: 'Third party audio conference.' }),
    ),
  },
  { ref: 'SettingsUpdateTelephony' },
)

export type SettingsUpdateTelephony = Static<typeof SettingsUpdateTelephonySchema>

export const TSPSchema = Type.Object(
  {
    conference_code: Type.String({
      minLength: 1,
      maxLength: 16,
      description: 'Conference code: numeric value, length is less than 16.',
    }),
    dial_in_numbers: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(Type.String({ maxLength: 6, description: 'Country code.' })),
          country_label: Type.Optional(
            Type.String({
              maxLength: 10,
              description: 'Country Label, if passed, will display in place of code.',
            }),
          ),
          number: Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 16,
              description: 'Dial-in number: length is less than 16.',
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [Type.Literal('toll'), Type.Literal('tollfree'), Type.Literal('media_link')],
              {
                description:
                  'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
              },
            ),
          ),
        }),
        { description: 'List of dial in numbers.' },
      ),
    ),
    leader_pin: Type.String({
      minLength: 1,
      maxLength: 16,
      description: 'Leader PIN: numeric value, length is less than 16.',
    }),
    tsp_bridge: Type.Optional(
      Type.Union([Type.Literal('US_TSP_TB'), Type.Literal('EU_TSP_TB')], {
        description: 'Telephony bridge',
      }),
    ),
  },
  { ref: 'TSP', description: 'List of TSP accounts.' },
)

export type TSP = Static<typeof TSPSchema>

export const TrackingFieldSchema = Type.Object(
  {
    field: Type.Optional(Type.String({ description: 'Label/ Name for the tracking field.' })),
    recommended_values: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of recommended values' }),
    ),
    required: Type.Optional(Type.Boolean({ description: 'Tracking Field Required' })),
    visible: Type.Optional(Type.Boolean({ description: 'Tracking Field Visible' })),
  },
  { ref: 'TrackingField', description: 'Tracking Field' },
)

export type TrackingField = Static<typeof TrackingFieldSchema>

export const TrackingFieldListSchema = Type.Object({
  total_records: Type.Optional(
    Type.Integer({ description: 'The number of all records available across pages' }),
  ),
  tracking_fields: Type.Optional(
    Type.Array(
      Type.Intersect([
        Type.Object({ id: Type.Optional(Type.String({ description: 'ID of Tracking Field' })) }),
        Type.Object(
          {
            field: Type.Optional(
              Type.String({ description: 'Label/ Name for the tracking field.' }),
            ),
            recommended_values: Type.Optional(
              Type.Array(Type.String(), { description: 'Array of recommended values' }),
            ),
            required: Type.Optional(Type.Boolean({ description: 'Tracking Field Required' })),
            visible: Type.Optional(Type.Boolean({ description: 'Tracking Field Visible' })),
          },
          { description: 'Tracking Field' },
        ),
      ]),
      { description: 'Array of Tracking Fields' },
    ),
  ),
})

export type TrackingFieldList = Static<typeof TrackingFieldListSchema>

export const UserSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'User create time.' }),
    ),
    dept: Type.Optional(Type.String({ description: 'Department.' })),
    email: Type.Optional(
      Type.String({ description: "User's email address.", default: 'john.doe@email.com' }),
    ),
    first_name: Type.Optional(Type.String({ maxLength: 64, description: "User's first name." })),
    last_client_version: Type.Optional(
      Type.String({ description: 'User last login client version.' }),
    ),
    last_login_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'User last login time.' }),
    ),
    last_name: Type.Optional(Type.String({ maxLength: 64, description: "User's last name." })),
    pmi: Type.Optional(Type.Integer({ description: 'Personal meeting ID.' })),
    role_name: Type.Optional(
      Type.String({
        description:
          "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
      }),
    ),
    timezone: Type.Optional(Type.String({ description: 'The time zone of the user.' })),
    type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(99)], {
      description:
        "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
    }),
    use_pmi: Type.Optional(
      Type.Boolean({
        description: 'Use Personal Meeting ID for instant meetings.',
        default: false,
      }),
    ),
  },
  { ref: 'User', description: 'The user object represents a specific user on Zoom.' },
)

export type User = Static<typeof UserSchema>

export const UserAssistantsListSchema = Type.Object(
  {
    assistants: Type.Optional(
      Type.Array(
        Type.Object({
          email: Type.Optional(Type.String({ description: "Assistant's email address." })),
          id: Type.Optional(Type.String({ description: "Assistant's user ID." })),
        }),
        { description: "List of User's assistants." },
      ),
    ),
  },
  { ref: 'UserAssistantsList', description: "List of user's assistants." },
)

export type UserAssistantsList = Static<typeof UserAssistantsListSchema>

export const UserListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      users: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Object({ id: Type.Optional(Type.String({ description: 'User ID.' })) }),
            Type.Object(
              {
                created_at: Type.Optional(
                  Type.String({ format: 'date-time', description: 'User create time.' }),
                ),
                dept: Type.Optional(Type.String({ description: 'Department.' })),
                email: Type.Optional(
                  Type.String({
                    description: "User's email address.",
                    default: 'john.doe@email.com',
                  }),
                ),
                first_name: Type.Optional(
                  Type.String({ maxLength: 64, description: "User's first name." }),
                ),
                last_client_version: Type.Optional(
                  Type.String({ description: 'User last login client version.' }),
                ),
                last_login_time: Type.Optional(
                  Type.String({ format: 'date-time', description: 'User last login time.' }),
                ),
                last_name: Type.Optional(
                  Type.String({ maxLength: 64, description: "User's last name." }),
                ),
                pmi: Type.Optional(Type.Integer({ description: 'Personal meeting ID.' })),
                role_name: Type.Optional(
                  Type.String({
                    description:
                      "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
                  }),
                ),
                timezone: Type.Optional(Type.String({ description: 'The time zone of the user.' })),
                type: Type.Union(
                  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(99)],
                  {
                    description:
                      "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
                  },
                ),
                use_pmi: Type.Optional(
                  Type.Boolean({
                    description: 'Use Personal Meeting ID for instant meetings.',
                    default: false,
                  }),
                ),
              },
              { description: 'The user object represents a specific user on Zoom.' },
            ),
            Type.Object({
              group_ids: Type.Optional(Type.Array(Type.String())),
              im_group_ids: Type.Optional(Type.Array(Type.String())),
            }),
          ]),
          { description: 'List of user objects.' },
        ),
      ),
    }),
  ],
  { ref: 'UserList', description: 'List of users.' },
)

export type UserList = Static<typeof UserListSchema>

export const UserPermissionsSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), { description: 'List of user permissions.' }),
    ),
  },
  { ref: 'UserPermissions', description: '' },
)

export type UserPermissions = Static<typeof UserPermissionsSchema>

export const UserSchedulersListSchema = Type.Object(
  {
    schedulers: Type.Optional(
      Type.Array(
        Type.Object({
          email: Type.Optional(Type.String({ description: 'Email address of the scheduler.' })),
          id: Type.Optional(
            Type.String({ description: 'Unique Identifier (User ID) of the Scheduler.' }),
          ),
          pmi: Type.Optional(
            Type.Integer({ description: 'PMI of the meeting host in long (int64) format.' }),
          ),
        }),
        { description: 'List of users for whom the current user can schedule meetings.' },
      ),
    ),
  },
  { ref: 'UserSchedulersList', description: "List of user's schedulers." },
)

export type UserSchedulersList = Static<typeof UserSchedulersListSchema>

export const UserSettingsSchema = Type.Object(
  {
    email_notification: Type.Optional(
      Type.Object(
        {
          alternative_host_reminder: Type.Optional(
            Type.Boolean({
              description: 'When an alternative host is set or removed from a meeting.',
              default: false,
            }),
          ),
          cancel_meeting_reminder: Type.Optional(
            Type.Boolean({ description: 'When a meeting is cancelled.', default: false }),
          ),
          jbh_reminder: Type.Optional(
            Type.Boolean({
              description: 'When attendees join meeting before host.',
              default: false,
            }),
          ),
          schedule_for_reminder: Type.Optional(
            Type.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              default: false,
            }),
          ),
        },
        { description: '' },
      ),
    ),
    feature: Type.Optional(
      Type.Object(
        {
          cn_meeting: Type.Optional(Type.Boolean({ description: 'Host meeting in China.' })),
          in_meeting: Type.Optional(Type.Boolean({ description: 'Host meeting in India.' })),
          large_meeting: Type.Optional(Type.Boolean({ description: 'Large meeting feature.' })),
          large_meeting_capacity: Type.Optional(
            Type.Integer({
              description:
                'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
            }),
          ),
          meeting_capacity: Type.Optional(
            Type.Integer({ description: 'User’s meeting capacity.' }),
          ),
          webinar: Type.Optional(Type.Boolean({ description: 'Webinar feature.' })),
          webinar_capacity: Type.Optional(
            Type.Integer({
              description:
                'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
            }),
          ),
          zoom_phone: Type.Optional(Type.Boolean({ description: 'Zoom phone feature.' })),
        },
        { description: '' },
      ),
    ),
    in_meeting: Type.Optional(
      Type.Object(
        {
          allow_live_streaming: Type.Optional(
            Type.Boolean({ description: 'Allow live streaming.' }),
          ),
          annotation: Type.Optional(
            Type.Boolean({
              description: 'Allow participants to use annotation tools.',
              default: false,
            }),
          ),
          attendee_on_hold: Type.Optional(
            Type.Boolean({
              description:
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              default: false,
            }),
          ),
          auto_saving_chat: Type.Optional(
            Type.Boolean({ description: 'Auto save all in-meeting chats.', default: false }),
          ),
          breakout_room: Type.Optional(
            Type.Boolean({
              description: 'Allow host to split meeting participants into separate breakout rooms.',
              default: false,
            }),
          ),
          chat: Type.Optional(
            Type.Boolean({
              description: 'Enable chat during meeting for all participants.',
              default: false,
            }),
          ),
          closed_caption: Type.Optional(
            Type.Boolean({ description: 'Enable closed captions.', default: false }),
          ),
          co_host: Type.Optional(
            Type.Boolean({ description: 'Allow the host to add co-hosts.', default: false }),
          ),
          custom_data_center_regions: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
            }),
          ),
          custom_live_streaming_service: Type.Optional(
            Type.Boolean({ description: 'Allow custom live streaming.' }),
          ),
          custom_service_instructions: Type.Optional(
            Type.String({ description: 'Custom service instructions.' }),
          ),
          data_center_regions: Type.Optional(
            Type.Union(
              [
                Type.Literal('HK'),
                Type.Literal('AU'),
                Type.Literal('IN'),
                Type.Literal('TY'),
                Type.Literal('CN'),
                Type.Literal('US'),
                Type.Literal('CA'),
                Type.Literal('DE'),
                Type.Literal('NL'),
                Type.Literal('LA'),
              ],
              {
                description:
                  'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              },
            ),
          ),
          e2e_encryption: Type.Optional(
            Type.Boolean({
              description:
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
            }),
          ),
          entry_exit_chime: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all'), Type.Literal('none')], {
              description:
                'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
              default: 'all',
            }),
          ),
          far_end_camera_control: Type.Optional(
            Type.Boolean({
              description: 'Allow another user to take control of the camera.',
              default: false,
            }),
          ),
          feedback: Type.Optional(
            Type.Boolean({
              description: 'Enable option to send feedback to Zoom at the end of the meeting.',
              default: false,
            }),
          ),
          file_transfer: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
            }),
          ),
          group_hd: Type.Optional(
            Type.Boolean({ description: 'Enable group HD video.', default: false }),
          ),
          non_verbal_feedback: Type.Optional(
            Type.Boolean({
              description: 'Enable non-verbal feedback through screens.',
              default: false,
            }),
          ),
          polling: Type.Optional(
            Type.Boolean({ description: 'Add polls to the meeting controls.', default: false }),
          ),
          private_chat: Type.Optional(
            Type.Boolean({
              description: 'Enable 1:1 private chat between participants during meetings.',
              default: false,
            }),
          ),
          record_play_voice: Type.Optional(
            Type.Boolean({ description: 'Record and play their own voice.' }),
          ),
          remote_control: Type.Optional(
            Type.Boolean({
              description: 'Enable remote control during screensharing.',
              default: false,
            }),
          ),
          remote_support: Type.Optional(
            Type.Boolean({
              description: 'Allow host to provide 1:1 remote support to a participant.',
              default: false,
            }),
          ),
          request_permission_to_unmute: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
            }),
          ),
          screen_sharing: Type.Optional(
            Type.Boolean({
              description:
                'Allow host and participants to share their screen or content during meetings\n',
            }),
          ),
          share_dual_camera: Type.Optional(
            Type.Boolean({ description: 'Share dual camera (deprecated).', default: false }),
          ),
          show_meeting_control_toolbar: Type.Optional(
            Type.Boolean({ description: 'Always show meeting controls during a meeting.' }),
          ),
          virtual_background: Type.Optional(
            Type.Boolean({ description: 'Enable virtual background.', default: false }),
          ),
          virtual_background_settings: Type.Optional(
            Type.Object(
              {
                allow_upload_custom: Type.Optional(
                  Type.Boolean({ description: 'Allow user to upload custom backgrounds.' }),
                ),
                allow_videos: Type.Optional(
                  Type.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                ),
                enable: Type.Optional(Type.Boolean({ description: 'Enable virtual background.' })),
                files: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.String({ description: 'Unique identifier of the file.' }),
                      ),
                      is_default: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not this file is the default virtual background file.',
                        }),
                      ),
                      name: Type.Optional(Type.String({ description: 'File name.' })),
                      size: Type.Optional(Type.String({ description: 'File size.' })),
                      type: Type.Optional(Type.String({ description: 'File type.' })),
                    }),
                  ),
                ),
              },
              { description: 'Settings to manage virtual background.' },
            ),
          ),
          waiting_room: Type.Optional(
            Type.Boolean({
              description:
                'Enable Waiting room - if enabled, attendees can only join after host approves.',
              default: false,
            }),
          ),
          who_can_share_screen: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all')], {
              description:
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            }),
          ),
          who_can_share_screen_when_someone_is_sharing: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all')], {
              description:
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            }),
          ),
          workplace_by_facebook: Type.Optional(
            Type.Boolean({
              description: 'Allow livestreaming by host through Workplace by Facebook.',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    profile: Type.Optional(
      Type.Object({
        recording_storage_location: Type.Optional(
          Type.Object({
            allowed_values: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
              }),
            ),
            value: Type.Optional(Type.String({ description: 'Abbreviated country code.' })),
          }),
        ),
      }),
    ),
    recording: Type.Optional(
      Type.Object(
        {
          ask_host_to_confirm_disclaimer: Type.Optional(
            Type.Boolean({ description: 'Ask host to confirm the disclaimer.' }),
          ),
          ask_participants_to_consent_disclaimer: Type.Optional(
            Type.Boolean({
              description:
                'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
            }),
          ),
          auto_delete_cmr: Type.Optional(
            Type.Boolean({ description: 'Auto delete cloud recordings.', default: false }),
          ),
          auto_delete_cmr_days: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 60,
              description: 'A specified number of days of auto delete cloud recordings.',
            }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
              default: 'local',
            }),
          ),
          cloud_recording: Type.Optional(
            Type.Boolean({ description: 'Cloud recording.', default: false }),
          ),
          host_pause_stop_recording: Type.Optional(
            Type.Boolean({
              description: 'Host can pause/stop the auto recording in the cloud.',
              default: false,
            }),
          ),
          ip_address_access_control: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  }),
                ),
                ip_addresses_or_ranges: Type.Optional(
                  Type.String({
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
          local_recording: Type.Optional(Type.Boolean({ description: 'Local recording.' })),
          record_audio_file: Type.Optional(
            Type.Boolean({ description: 'Record an audio only file.', default: false }),
          ),
          record_gallery_view: Type.Optional(
            Type.Boolean({ description: 'Record the gallery view.', default: false }),
          ),
          record_speaker_view: Type.Optional(
            Type.Boolean({ description: 'Record the active speaker view.', default: false }),
          ),
          recording_audio_transcript: Type.Optional(
            Type.Boolean({ description: 'Audio transcript.' }),
          ),
          recording_disclaimer: Type.Optional(
            Type.Boolean({
              description: 'Show a disclaimer to participants before a recording starts\n',
            }),
          ),
          recording_password_requirement: Type.Optional(
            Type.Object(
              {
                have_letter: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                  }),
                ),
                have_number: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                  }),
                ),
                length: Type.Optional(
                  Type.Integer({
                    maximum: 10,
                    description: 'Minimum required length for the passcode.',
                  }),
                ),
                only_allow_numeric: Type.Optional(
                  Type.Boolean({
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
          save_chat_text: Type.Optional(
            Type.Boolean({ description: 'Save chat text from the meeting.', default: false }),
          ),
          show_timestamp: Type.Optional(
            Type.Boolean({ description: 'Show timestamp on video.', default: false }),
          ),
        },
        { description: '' },
      ),
    ),
    schedule_meeting: Type.Optional(
      Type.Object(
        {
          audio_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('both'),
                Type.Literal('telephony'),
                Type.Literal('voip'),
                Type.Literal('thirdParty'),
              ],
              {
                description:
                  'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                default: 'voip',
              },
            ),
          ),
          default_password_for_scheduled_meetings: Type.Optional(
            Type.String({ description: 'Passcode for already scheduled meetings\n' }),
          ),
          embed_password_in_join_link: Type.Optional(
            Type.Boolean({
              description:
                'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
            }),
          ),
          force_pmi_jbh_password: Type.Optional(
            Type.Boolean({
              description:
                'Require a passcode for personal meetings if attendees can join before host.',
            }),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start meetings with host video on.' }),
          ),
          join_before_host: Type.Optional(
            Type.Boolean({ description: 'Join the meeting before host arrives.' }),
          ),
          meeting_password_requirement: Type.Optional(
            Type.Object(
              {
                consecutive_characters_length: Type.Optional(
                  Type.Union([
                    Type.Literal(0),
                    Type.Literal(4),
                    Type.Literal(5),
                    Type.Literal(6),
                    Type.Literal(7),
                    Type.Literal(8),
                  ]),
                ),
                have_letter: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  }),
                ),
                have_number: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  }),
                ),
                have_upper_and_lower_characters: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  }),
                ),
                length: Type.Optional(
                  Type.Integer({
                    description:
                      'The minimum length that the meeting/webinar passcode needs to have.',
                  }),
                ),
                only_allow_numeric: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must only contain numbers and no other characters.',
                  }),
                ),
                weak_enhance_detection: Type.Optional(
                  Type.Boolean({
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
          participants_video: Type.Optional(
            Type.Boolean({ description: 'Start meetings with participants video on.' }),
          ),
          personal_meeting: Type.Optional(
            Type.Boolean({
              description:
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            }),
          ),
          pmi_password: Type.Optional(Type.String({ description: 'PMI passcode\n' })),
          pstn_password_protected: Type.Optional(
            Type.Boolean({
              description: 'Generate and require passcode for participants joining by phone.',
            }),
          ),
          require_password_for_instant_meetings: Type.Optional(
            Type.Boolean({
              description:
                'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_pmi_meetings: Type.Optional(
            Type.Union([Type.Literal('jbh_only'), Type.Literal('all'), Type.Literal('none')], {
              description:
                'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_scheduled_meetings: Type.Optional(
            Type.Boolean({
              description: 'Require a passcode for meetings which have already been scheduled\n',
            }),
          ),
          require_password_for_scheduling_new_meetings: Type.Optional(
            Type.Boolean({
              description:
                'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          use_pmi_for_instant_meetings: Type.Optional(
            Type.Boolean({
              description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
            }),
          ),
          use_pmi_for_scheduled_meetings: Type.Optional(
            Type.Boolean({
              description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    telephony: Type.Optional(
      Type.Object({
        audio_conference_info: Type.Optional(
          Type.String({
            maxLength: 2048,
            description: 'Third party audio conference info.',
            default: '',
          }),
        ),
        show_international_numbers_link: Type.Optional(
          Type.Boolean({
            description: 'Show the international numbers link on the invitation email.',
          }),
        ),
        telephony_regions: Type.Optional(
          Type.Object(
            {
              allowed_values: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Telephony region options provided by Zoom to select from.',
                }),
              ),
              selection_values: Type.Optional(
                Type.Array(Type.String(), {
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
        third_party_audio: Type.Optional(
          Type.Boolean({ description: 'Third party audio conference.' }),
        ),
      }),
    ),
    tsp: Type.Optional(
      Type.Object(
        {
          call_out: Type.Optional(Type.Boolean({ description: 'Call Out' })),
          call_out_countries: Type.Optional(
            Type.Array(Type.Any(), { description: 'Call Out Countries/Regions' }),
          ),
          show_international_numbers_link: Type.Optional(
            Type.Boolean({
              description: 'Show international numbers link on the invitation email',
            }),
          ),
        },
        { description: 'Account Settings: TSP.' },
      ),
    ),
  },
  { ref: 'UserSettings' },
)

export type UserSettings = Static<typeof UserSettingsSchema>

export const UserSettingsEmailNotificationSchema = Type.Object(
  {
    alternative_host_reminder: Type.Optional(
      Type.Boolean({
        description: 'When an alternative host is set or removed from a meeting.',
        default: false,
      }),
    ),
    cancel_meeting_reminder: Type.Optional(
      Type.Boolean({ description: 'When a meeting is cancelled.', default: false }),
    ),
    jbh_reminder: Type.Optional(
      Type.Boolean({ description: 'When attendees join meeting before host.', default: false }),
    ),
    schedule_for_reminder: Type.Optional(
      Type.Boolean({
        description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
        default: false,
      }),
    ),
  },
  { ref: 'UserSettingsEmailNotification', description: '' },
)

export type UserSettingsEmailNotification = Static<typeof UserSettingsEmailNotificationSchema>

export const UserSettingsFeatureSchema = Type.Object(
  {
    cn_meeting: Type.Optional(Type.Boolean({ description: 'Host meeting in China.' })),
    in_meeting: Type.Optional(Type.Boolean({ description: 'Host meeting in India.' })),
    large_meeting: Type.Optional(Type.Boolean({ description: 'Large meeting feature.' })),
    large_meeting_capacity: Type.Optional(
      Type.Integer({
        description:
          'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
      }),
    ),
    meeting_capacity: Type.Optional(Type.Integer({ description: 'User’s meeting capacity.' })),
    webinar: Type.Optional(Type.Boolean({ description: 'Webinar feature.' })),
    webinar_capacity: Type.Optional(
      Type.Integer({
        description:
          'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
      }),
    ),
    zoom_phone: Type.Optional(Type.Boolean({ description: 'Zoom phone feature.' })),
  },
  { ref: 'UserSettingsFeature', description: '' },
)

export type UserSettingsFeature = Static<typeof UserSettingsFeatureSchema>

export const UserSettingsFeatureUpdateSchema = Type.Object(
  {
    large_meeting: Type.Optional(
      Type.Boolean({
        description:
          'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
      }),
    ),
    large_meeting_capacity: Type.Optional(
      Type.Integer({
        description:
          'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
      }),
    ),
    meeting_capacity: Type.Optional(
      Type.Integer({
        description:
          "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
      }),
    ),
    webinar: Type.Optional(Type.Boolean({ description: 'Enable Webinar feature for the user.' })),
    webinar_capacity: Type.Optional(
      Type.Integer({
        description:
          'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
      }),
    ),
    zoom_phone: Type.Optional(Type.Boolean({ description: 'Zoom phone feature.' })),
  },
  { ref: 'UserSettingsFeatureUpdate', description: '' },
)

export type UserSettingsFeatureUpdate = Static<typeof UserSettingsFeatureUpdateSchema>

export const UserSettingsInMeetingSchema = Type.Object(
  {
    allow_live_streaming: Type.Optional(Type.Boolean({ description: 'Allow live streaming.' })),
    annotation: Type.Optional(
      Type.Boolean({ description: 'Allow participants to use annotation tools.', default: false }),
    ),
    attendee_on_hold: Type.Optional(
      Type.Boolean({
        description:
          'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
        default: false,
      }),
    ),
    auto_saving_chat: Type.Optional(
      Type.Boolean({ description: 'Auto save all in-meeting chats.', default: false }),
    ),
    breakout_room: Type.Optional(
      Type.Boolean({
        description: 'Allow host to split meeting participants into separate breakout rooms.',
        default: false,
      }),
    ),
    chat: Type.Optional(
      Type.Boolean({
        description: 'Enable chat during meeting for all participants.',
        default: false,
      }),
    ),
    closed_caption: Type.Optional(
      Type.Boolean({ description: 'Enable closed captions.', default: false }),
    ),
    co_host: Type.Optional(
      Type.Boolean({ description: 'Allow the host to add co-hosts.', default: false }),
    ),
    custom_data_center_regions: Type.Optional(
      Type.Boolean({
        description:
          'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      }),
    ),
    custom_live_streaming_service: Type.Optional(
      Type.Boolean({ description: 'Allow custom live streaming.' }),
    ),
    custom_service_instructions: Type.Optional(
      Type.String({ description: 'Custom service instructions.' }),
    ),
    data_center_regions: Type.Optional(
      Type.Union(
        [
          Type.Literal('HK'),
          Type.Literal('AU'),
          Type.Literal('IN'),
          Type.Literal('TY'),
          Type.Literal('CN'),
          Type.Literal('US'),
          Type.Literal('CA'),
          Type.Literal('DE'),
          Type.Literal('NL'),
          Type.Literal('LA'),
        ],
        {
          description:
            'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
        },
      ),
    ),
    e2e_encryption: Type.Optional(
      Type.Boolean({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      }),
    ),
    entry_exit_chime: Type.Optional(
      Type.Union([Type.Literal('host'), Type.Literal('all'), Type.Literal('none')], {
        description:
          'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
        default: 'all',
      }),
    ),
    far_end_camera_control: Type.Optional(
      Type.Boolean({
        description: 'Allow another user to take control of the camera.',
        default: false,
      }),
    ),
    feedback: Type.Optional(
      Type.Boolean({
        description: 'Enable option to send feedback to Zoom at the end of the meeting.',
        default: false,
      }),
    ),
    file_transfer: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
      }),
    ),
    group_hd: Type.Optional(
      Type.Boolean({ description: 'Enable group HD video.', default: false }),
    ),
    non_verbal_feedback: Type.Optional(
      Type.Boolean({ description: 'Enable non-verbal feedback through screens.', default: false }),
    ),
    polling: Type.Optional(
      Type.Boolean({ description: 'Add polls to the meeting controls.', default: false }),
    ),
    private_chat: Type.Optional(
      Type.Boolean({
        description: 'Enable 1:1 private chat between participants during meetings.',
        default: false,
      }),
    ),
    record_play_voice: Type.Optional(
      Type.Boolean({ description: 'Record and play their own voice.' }),
    ),
    remote_control: Type.Optional(
      Type.Boolean({ description: 'Enable remote control during screensharing.', default: false }),
    ),
    remote_support: Type.Optional(
      Type.Boolean({
        description: 'Allow host to provide 1:1 remote support to a participant.',
        default: false,
      }),
    ),
    request_permission_to_unmute: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
      }),
    ),
    screen_sharing: Type.Optional(
      Type.Boolean({
        description:
          'Allow host and participants to share their screen or content during meetings\n',
      }),
    ),
    share_dual_camera: Type.Optional(
      Type.Boolean({ description: 'Share dual camera (deprecated).', default: false }),
    ),
    show_meeting_control_toolbar: Type.Optional(
      Type.Boolean({ description: 'Always show meeting controls during a meeting.' }),
    ),
    virtual_background: Type.Optional(
      Type.Boolean({ description: 'Enable virtual background.', default: false }),
    ),
    virtual_background_settings: Type.Optional(
      Type.Object(
        {
          allow_upload_custom: Type.Optional(
            Type.Boolean({ description: 'Allow user to upload custom backgrounds.' }),
          ),
          allow_videos: Type.Optional(
            Type.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
          ),
          enable: Type.Optional(Type.Boolean({ description: 'Enable virtual background.' })),
          files: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.String({ description: 'Unique identifier of the file.' })),
                is_default: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not this file is the default virtual background file.',
                  }),
                ),
                name: Type.Optional(Type.String({ description: 'File name.' })),
                size: Type.Optional(Type.String({ description: 'File size.' })),
                type: Type.Optional(Type.String({ description: 'File type.' })),
              }),
            ),
          ),
        },
        { description: 'Settings to manage virtual background.' },
      ),
    ),
    waiting_room: Type.Optional(
      Type.Boolean({
        description:
          'Enable Waiting room - if enabled, attendees can only join after host approves.',
        default: false,
      }),
    ),
    who_can_share_screen: Type.Optional(
      Type.Union([Type.Literal('host'), Type.Literal('all')], {
        description:
          'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    who_can_share_screen_when_someone_is_sharing: Type.Optional(
      Type.Union([Type.Literal('host'), Type.Literal('all')], {
        description:
          'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
      }),
    ),
    workplace_by_facebook: Type.Optional(
      Type.Boolean({ description: 'Allow livestreaming by host through Workplace by Facebook.' }),
    ),
  },
  { ref: 'UserSettingsInMeeting', description: '' },
)

export type UserSettingsInMeeting = Static<typeof UserSettingsInMeetingSchema>

export const UserSettingsRecordingSchema = Type.Object(
  {
    ask_host_to_confirm_disclaimer: Type.Optional(
      Type.Boolean({ description: 'Ask host to confirm the disclaimer.' }),
    ),
    ask_participants_to_consent_disclaimer: Type.Optional(
      Type.Boolean({
        description:
          'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
      }),
    ),
    auto_delete_cmr: Type.Optional(
      Type.Boolean({ description: 'Auto delete cloud recordings.', default: false }),
    ),
    auto_delete_cmr_days: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 60,
        description: 'A specified number of days of auto delete cloud recordings.',
      }),
    ),
    auto_recording: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
        default: 'local',
      }),
    ),
    cloud_recording: Type.Optional(
      Type.Boolean({ description: 'Cloud recording.', default: false }),
    ),
    host_pause_stop_recording: Type.Optional(
      Type.Boolean({
        description: 'Host can pause/stop the auto recording in the cloud.',
        default: false,
      }),
    ),
    ip_address_access_control: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
            }),
          ),
          ip_addresses_or_ranges: Type.Optional(
            Type.String({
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
    local_recording: Type.Optional(Type.Boolean({ description: 'Local recording.' })),
    record_audio_file: Type.Optional(
      Type.Boolean({ description: 'Record an audio only file.', default: false }),
    ),
    record_gallery_view: Type.Optional(
      Type.Boolean({ description: 'Record the gallery view.', default: false }),
    ),
    record_speaker_view: Type.Optional(
      Type.Boolean({ description: 'Record the active speaker view.', default: false }),
    ),
    recording_audio_transcript: Type.Optional(Type.Boolean({ description: 'Audio transcript.' })),
    recording_disclaimer: Type.Optional(
      Type.Boolean({
        description: 'Show a disclaimer to participants before a recording starts\n',
      }),
    ),
    recording_password_requirement: Type.Optional(
      Type.Object(
        {
          have_letter: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
            }),
          ),
          have_number: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
            }),
          ),
          have_special_character: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
            }),
          ),
          length: Type.Optional(
            Type.Integer({ maximum: 10, description: 'Minimum required length for the passcode.' }),
          ),
          only_allow_numeric: Type.Optional(
            Type.Boolean({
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
    save_chat_text: Type.Optional(
      Type.Boolean({ description: 'Save chat text from the meeting.', default: false }),
    ),
    show_timestamp: Type.Optional(
      Type.Boolean({ description: 'Show timestamp on video.', default: false }),
    ),
  },
  { ref: 'UserSettingsRecording', description: '' },
)

export type UserSettingsRecording = Static<typeof UserSettingsRecordingSchema>

export const UserSettingsScheduleMeetingSchema = Type.Object(
  {
    audio_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('both'),
          Type.Literal('telephony'),
          Type.Literal('voip'),
          Type.Literal('thirdParty'),
        ],
        {
          description:
            'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
          default: 'voip',
        },
      ),
    ),
    default_password_for_scheduled_meetings: Type.Optional(
      Type.String({ description: 'Passcode for already scheduled meetings\n' }),
    ),
    embed_password_in_join_link: Type.Optional(
      Type.Boolean({
        description:
          'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
      }),
    ),
    force_pmi_jbh_password: Type.Optional(
      Type.Boolean({
        description: 'Require a passcode for personal meetings if attendees can join before host.',
      }),
    ),
    host_video: Type.Optional(Type.Boolean({ description: 'Start meetings with host video on.' })),
    join_before_host: Type.Optional(
      Type.Boolean({ description: 'Join the meeting before host arrives.' }),
    ),
    meeting_password_requirement: Type.Optional(
      Type.Object(
        {
          consecutive_characters_length: Type.Optional(
            Type.Union([
              Type.Literal(0),
              Type.Literal(4),
              Type.Literal(5),
              Type.Literal(6),
              Type.Literal(7),
              Type.Literal(8),
            ]),
          ),
          have_letter: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
            }),
          ),
          have_number: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
            }),
          ),
          have_special_character: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
            }),
          ),
          have_upper_and_lower_characters: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the passcode must include both uppercase and lowercase characters.',
            }),
          ),
          length: Type.Optional(
            Type.Integer({
              description: 'The minimum length that the meeting/webinar passcode needs to have.',
            }),
          ),
          only_allow_numeric: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, the passcode must only contain numbers and no other characters.',
            }),
          ),
          weak_enhance_detection: Type.Optional(
            Type.Boolean({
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
    participants_video: Type.Optional(
      Type.Boolean({ description: 'Start meetings with participants video on.' }),
    ),
    personal_meeting: Type.Optional(
      Type.Boolean({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      }),
    ),
    pmi_password: Type.Optional(Type.String({ description: 'PMI passcode\n' })),
    pstn_password_protected: Type.Optional(
      Type.Boolean({
        description: 'Generate and require passcode for participants joining by phone.',
      }),
    ),
    require_password_for_instant_meetings: Type.Optional(
      Type.Boolean({
        description:
          'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_pmi_meetings: Type.Optional(
      Type.Union([Type.Literal('jbh_only'), Type.Literal('all'), Type.Literal('none')], {
        description:
          'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    require_password_for_scheduled_meetings: Type.Optional(
      Type.Boolean({
        description: 'Require a passcode for meetings which have already been scheduled\n',
      }),
    ),
    require_password_for_scheduling_new_meetings: Type.Optional(
      Type.Boolean({
        description:
          'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      }),
    ),
    use_pmi_for_instant_meetings: Type.Optional(
      Type.Boolean({
        description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
      }),
    ),
    use_pmi_for_scheduled_meetings: Type.Optional(
      Type.Boolean({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' }),
    ),
  },
  { ref: 'UserSettingsScheduleMeeting', description: '' },
)

export type UserSettingsScheduleMeeting = Static<typeof UserSettingsScheduleMeetingSchema>

export const UserSettingsTSPSchema = Type.Object(
  {
    call_out: Type.Optional(Type.Boolean({ description: 'Call Out' })),
    call_out_countries: Type.Optional(
      Type.Array(Type.Any(), { description: 'Call Out Countries/Regions' }),
    ),
    show_international_numbers_link: Type.Optional(
      Type.Boolean({ description: 'Show international numbers link on the invitation email' }),
    ),
  },
  { ref: 'UserSettingsTSP', description: 'Account Settings: TSP.' },
)

export type UserSettingsTSP = Static<typeof UserSettingsTSPSchema>

export const UserSettingsTelephonySchema = Type.Object(
  {
    audio_conference_info: Type.Optional(
      Type.String({
        maxLength: 2048,
        description: 'Third party audio conference info.',
        default: '',
      }),
    ),
    show_international_numbers_link: Type.Optional(
      Type.Boolean({ description: 'Show the international numbers link on the invitation email.' }),
    ),
    telephony_regions: Type.Optional(
      Type.Object(
        {
          allowed_values: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Telephony region options provided by Zoom to select from.',
            }),
          ),
          selection_values: Type.Optional(
            Type.Array(Type.String(), {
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
    third_party_audio: Type.Optional(
      Type.Boolean({ description: 'Third party audio conference.' }),
    ),
  },
  { ref: 'UserSettingsTelephony' },
)

export type UserSettingsTelephony = Static<typeof UserSettingsTelephonySchema>

export const UserSettingsUpdateSchema = Type.Object(
  {
    email_notification: Type.Optional(
      Type.Object(
        {
          alternative_host_reminder: Type.Optional(
            Type.Boolean({
              description: 'When an alternative host is set or removed from a meeting.',
              default: false,
            }),
          ),
          cancel_meeting_reminder: Type.Optional(
            Type.Boolean({ description: 'When a meeting is cancelled.', default: false }),
          ),
          jbh_reminder: Type.Optional(
            Type.Boolean({
              description: 'When attendees join meeting before host.',
              default: false,
            }),
          ),
          schedule_for_reminder: Type.Optional(
            Type.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
              default: false,
            }),
          ),
        },
        { description: '' },
      ),
    ),
    feature: Type.Optional(
      Type.Object(
        {
          large_meeting: Type.Optional(
            Type.Boolean({
              description:
                'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
            }),
          ),
          large_meeting_capacity: Type.Optional(
            Type.Integer({
              description:
                'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
            }),
          ),
          meeting_capacity: Type.Optional(
            Type.Integer({
              description:
                "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
            }),
          ),
          webinar: Type.Optional(
            Type.Boolean({ description: 'Enable Webinar feature for the user.' }),
          ),
          webinar_capacity: Type.Optional(
            Type.Integer({
              description:
                'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
            }),
          ),
          zoom_phone: Type.Optional(Type.Boolean({ description: 'Zoom phone feature.' })),
        },
        { description: '' },
      ),
    ),
    in_meeting: Type.Optional(
      Type.Object(
        {
          allow_live_streaming: Type.Optional(
            Type.Boolean({ description: 'Allow live streaming.' }),
          ),
          annotation: Type.Optional(
            Type.Boolean({
              description: 'Allow participants to use annotation tools.',
              default: false,
            }),
          ),
          attendee_on_hold: Type.Optional(
            Type.Boolean({
              description:
                'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
              default: false,
            }),
          ),
          auto_saving_chat: Type.Optional(
            Type.Boolean({ description: 'Auto save all in-meeting chats.', default: false }),
          ),
          breakout_room: Type.Optional(
            Type.Boolean({
              description: 'Allow host to split meeting participants into separate breakout rooms.',
              default: false,
            }),
          ),
          chat: Type.Optional(
            Type.Boolean({
              description: 'Enable chat during meeting for all participants.',
              default: false,
            }),
          ),
          closed_caption: Type.Optional(
            Type.Boolean({ description: 'Enable closed captions.', default: false }),
          ),
          co_host: Type.Optional(
            Type.Boolean({ description: 'Allow the host to add co-hosts.', default: false }),
          ),
          custom_data_center_regions: Type.Optional(
            Type.Boolean({
              description:
                'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
            }),
          ),
          custom_live_streaming_service: Type.Optional(
            Type.Boolean({ description: 'Allow custom live streaming.' }),
          ),
          custom_service_instructions: Type.Optional(
            Type.String({ description: 'Custom service instructions.' }),
          ),
          data_center_regions: Type.Optional(
            Type.Union(
              [
                Type.Literal('HK'),
                Type.Literal('AU'),
                Type.Literal('IN'),
                Type.Literal('TY'),
                Type.Literal('CN'),
                Type.Literal('US'),
                Type.Literal('CA'),
                Type.Literal('DE'),
                Type.Literal('NL'),
                Type.Literal('LA'),
              ],
              {
                description:
                  'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
              },
            ),
          ),
          e2e_encryption: Type.Optional(
            Type.Boolean({
              description:
                'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
            }),
          ),
          entry_exit_chime: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all'), Type.Literal('none')], {
              description:
                'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
              default: 'all',
            }),
          ),
          far_end_camera_control: Type.Optional(
            Type.Boolean({
              description: 'Allow another user to take control of the camera.',
              default: false,
            }),
          ),
          feedback: Type.Optional(
            Type.Boolean({
              description: 'Enable option to send feedback to Zoom at the end of the meeting.',
              default: false,
            }),
          ),
          file_transfer: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
            }),
          ),
          group_hd: Type.Optional(
            Type.Boolean({ description: 'Enable group HD video.', default: false }),
          ),
          non_verbal_feedback: Type.Optional(
            Type.Boolean({
              description: 'Enable non-verbal feedback through screens.',
              default: false,
            }),
          ),
          polling: Type.Optional(
            Type.Boolean({ description: 'Add polls to the meeting controls.', default: false }),
          ),
          private_chat: Type.Optional(
            Type.Boolean({
              description: 'Enable 1:1 private chat between participants during meetings.',
              default: false,
            }),
          ),
          record_play_voice: Type.Optional(
            Type.Boolean({ description: 'Record and play their own voice.' }),
          ),
          remote_control: Type.Optional(
            Type.Boolean({
              description: 'Enable remote control during screensharing.',
              default: false,
            }),
          ),
          remote_support: Type.Optional(
            Type.Boolean({
              description: 'Allow host to provide 1:1 remote support to a participant.',
              default: false,
            }),
          ),
          request_permission_to_unmute: Type.Optional(
            Type.Boolean({
              description:
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
            }),
          ),
          screen_sharing: Type.Optional(
            Type.Boolean({
              description:
                'Allow host and participants to share their screen or content during meetings\n',
            }),
          ),
          share_dual_camera: Type.Optional(
            Type.Boolean({ description: 'Share dual camera (deprecated).', default: false }),
          ),
          show_meeting_control_toolbar: Type.Optional(
            Type.Boolean({ description: 'Always show meeting controls during a meeting.' }),
          ),
          virtual_background: Type.Optional(
            Type.Boolean({ description: 'Enable virtual background.', default: false }),
          ),
          virtual_background_settings: Type.Optional(
            Type.Object(
              {
                allow_upload_custom: Type.Optional(
                  Type.Boolean({ description: 'Allow user to upload custom backgrounds.' }),
                ),
                allow_videos: Type.Optional(
                  Type.Boolean({ description: 'Allow use of videos for virtual backgrounds.' }),
                ),
                enable: Type.Optional(Type.Boolean({ description: 'Enable virtual background.' })),
                files: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.String({ description: 'Unique identifier of the file.' }),
                      ),
                      is_default: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether or not this file is the default virtual background file.',
                        }),
                      ),
                      name: Type.Optional(Type.String({ description: 'File name.' })),
                      size: Type.Optional(Type.String({ description: 'File size.' })),
                      type: Type.Optional(Type.String({ description: 'File type.' })),
                    }),
                  ),
                ),
              },
              { description: 'Settings to manage virtual background.' },
            ),
          ),
          waiting_room: Type.Optional(
            Type.Boolean({
              description:
                'Enable Waiting room - if enabled, attendees can only join after host approves.',
              default: false,
            }),
          ),
          who_can_share_screen: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all')], {
              description:
                'Indicates who can share their screen or content during meetings. The value can be one of the following: <br>\n`host`: Only host can share the screen.<br>\n`all`: Both hosts and attendees can share their screen during meetings. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            }),
          ),
          who_can_share_screen_when_someone_is_sharing: Type.Optional(
            Type.Union([Type.Literal('host'), Type.Literal('all')], {
              description:
                'Indicates who is allowed to start sharing screen when someone else in the meeting is sharing their screen. The value can be one of the following:<br>\n`host`: Only a host can share the screen when someone else is sharing.<br>\n`all`: Anyone in the meeting is allowed to start sharing their screen when someone else is sharing. For Webinar, the hosts and panelists can start screen sharing, but not the attendees.\n',
            }),
          ),
          workplace_by_facebook: Type.Optional(
            Type.Boolean({
              description: 'Allow livestreaming by host through Workplace by Facebook.',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    profile: Type.Optional(
      Type.Object({
        recording_storage_location: Type.Optional(
          Type.Object({
            allowed_values: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'Users can choose the country to store their recorded content. Content can include meeting, webinar, and phone recordings, as well as voicemail, transcripts, and custom greeting prompts. See [Managing the Communications Content storage location](https://support.zoom.us/hc/en-us/articles/360050781131) for details.\n\nProvide abbreviated country codes as the value for this field. See the [Countries abbreviation list](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) for details.',
              }),
            ),
            value: Type.Optional(Type.String({ description: 'Abbreviated country code.' })),
          }),
        ),
      }),
    ),
    recording: Type.Optional(
      Type.Object(
        {
          ask_host_to_confirm_disclaimer: Type.Optional(
            Type.Boolean({ description: 'Ask host to confirm the disclaimer.' }),
          ),
          ask_participants_to_consent_disclaimer: Type.Optional(
            Type.Boolean({
              description:
                'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
            }),
          ),
          auto_delete_cmr: Type.Optional(
            Type.Boolean({ description: 'Auto delete cloud recordings.', default: false }),
          ),
          auto_delete_cmr_days: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 60,
              description: 'A specified number of days of auto delete cloud recordings.',
            }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
              default: 'local',
            }),
          ),
          cloud_recording: Type.Optional(
            Type.Boolean({ description: 'Cloud recording.', default: false }),
          ),
          host_pause_stop_recording: Type.Optional(
            Type.Boolean({
              description: 'Host can pause/stop the auto recording in the cloud.',
              default: false,
            }),
          ),
          ip_address_access_control: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the cloud recordings of this account can only be accessed by the IP addresses defined in the `ip_addresses_or_ranges` property.\n\n',
                  }),
                ),
                ip_addresses_or_ranges: Type.Optional(
                  Type.String({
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
          local_recording: Type.Optional(Type.Boolean({ description: 'Local recording.' })),
          record_audio_file: Type.Optional(
            Type.Boolean({ description: 'Record an audio only file.', default: false }),
          ),
          record_gallery_view: Type.Optional(
            Type.Boolean({ description: 'Record the gallery view.', default: false }),
          ),
          record_speaker_view: Type.Optional(
            Type.Boolean({ description: 'Record the active speaker view.', default: false }),
          ),
          recording_audio_transcript: Type.Optional(
            Type.Boolean({ description: 'Audio transcript.' }),
          ),
          recording_disclaimer: Type.Optional(
            Type.Boolean({
              description: 'Show a disclaimer to participants before a recording starts\n',
            }),
          ),
          recording_password_requirement: Type.Optional(
            Type.Object(
              {
                have_letter: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
                  }),
                ),
                have_number: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
                  }),
                ),
                length: Type.Optional(
                  Type.Integer({
                    maximum: 10,
                    description: 'Minimum required length for the passcode.',
                  }),
                ),
                only_allow_numeric: Type.Optional(
                  Type.Boolean({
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
          save_chat_text: Type.Optional(
            Type.Boolean({ description: 'Save chat text from the meeting.', default: false }),
          ),
          show_timestamp: Type.Optional(
            Type.Boolean({ description: 'Show timestamp on video.', default: false }),
          ),
        },
        { description: '' },
      ),
    ),
    schedule_meeting: Type.Optional(
      Type.Object(
        {
          audio_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('both'),
                Type.Literal('telephony'),
                Type.Literal('voip'),
                Type.Literal('thirdParty'),
              ],
              {
                description:
                  'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
                default: 'voip',
              },
            ),
          ),
          default_password_for_scheduled_meetings: Type.Optional(
            Type.String({ description: 'Passcode for already scheduled meetings\n' }),
          ),
          embed_password_in_join_link: Type.Optional(
            Type.Boolean({
              description:
                'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
            }),
          ),
          force_pmi_jbh_password: Type.Optional(
            Type.Boolean({
              description:
                'Require a passcode for personal meetings if attendees can join before host.',
            }),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start meetings with host video on.' }),
          ),
          join_before_host: Type.Optional(
            Type.Boolean({ description: 'Join the meeting before host arrives.' }),
          ),
          meeting_password_requirement: Type.Optional(
            Type.Object(
              {
                consecutive_characters_length: Type.Optional(
                  Type.Union([
                    Type.Literal(0),
                    Type.Literal(4),
                    Type.Literal(5),
                    Type.Literal(6),
                    Type.Literal(7),
                    Type.Literal(8),
                  ]),
                ),
                have_letter: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must contain at least 1 letter (such as a,b,c...).\n',
                  }),
                ),
                have_number: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must contain at least 1 number (such as 1,2,3...).',
                  }),
                ),
                have_special_character: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must have at least 1 special character (!,@,#...).',
                  }),
                ),
                have_upper_and_lower_characters: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must include both uppercase and lowercase characters.',
                  }),
                ),
                length: Type.Optional(
                  Type.Integer({
                    description:
                      'The minimum length that the meeting/webinar passcode needs to have.',
                  }),
                ),
                only_allow_numeric: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, the passcode must only contain numbers and no other characters.',
                  }),
                ),
                weak_enhance_detection: Type.Optional(
                  Type.Boolean({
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
          participants_video: Type.Optional(
            Type.Boolean({ description: 'Start meetings with participants video on.' }),
          ),
          personal_meeting: Type.Optional(
            Type.Boolean({
              description:
                'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            }),
          ),
          pmi_password: Type.Optional(Type.String({ description: 'PMI passcode\n' })),
          pstn_password_protected: Type.Optional(
            Type.Boolean({
              description: 'Generate and require passcode for participants joining by phone.',
            }),
          ),
          require_password_for_instant_meetings: Type.Optional(
            Type.Boolean({
              description:
                'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_pmi_meetings: Type.Optional(
            Type.Union([Type.Literal('jbh_only'), Type.Literal('all'), Type.Literal('none')], {
              description:
                'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          require_password_for_scheduled_meetings: Type.Optional(
            Type.Boolean({
              description: 'Require a passcode for meetings which have already been scheduled\n',
            }),
          ),
          require_password_for_scheduling_new_meetings: Type.Optional(
            Type.Boolean({
              description:
                'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
            }),
          ),
          use_pmi_for_instant_meetings: Type.Optional(
            Type.Boolean({
              description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n',
            }),
          ),
          use_pmi_for_scheduled_meetings: Type.Optional(
            Type.Boolean({
              description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
            }),
          ),
        },
        { description: '' },
      ),
    ),
    telephony: Type.Optional(
      Type.Object({
        audio_conference_info: Type.Optional(
          Type.String({
            maxLength: 2048,
            description: 'Third party audio conference info.',
            default: '',
          }),
        ),
        show_international_numbers_link: Type.Optional(
          Type.Boolean({
            description: 'Show the international numbers link on the invitation email.',
          }),
        ),
        telephony_regions: Type.Optional(
          Type.Object(
            {
              selection_values: Type.Optional(
                Type.Array(Type.String(), {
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
        third_party_audio: Type.Optional(
          Type.Boolean({ description: 'Third party audio conference.' }),
        ),
      }),
    ),
    tsp: Type.Optional(
      Type.Object(
        {
          call_out: Type.Optional(Type.Boolean({ description: 'Call Out' })),
          call_out_countries: Type.Optional(
            Type.Array(Type.Any(), { description: 'Call Out Countries/Regions' }),
          ),
          show_international_numbers_link: Type.Optional(
            Type.Boolean({
              description: 'Show international numbers link on the invitation email',
            }),
          ),
        },
        { description: 'Account Settings: TSP.' },
      ),
    ),
  },
  { ref: 'UserSettingsUpdate' },
)

export type UserSettingsUpdate = Static<typeof UserSettingsUpdateSchema>

export const UserUpdateSchema = Type.Object(
  {
    cms_user_id: Type.Optional(Type.String({ description: 'Kaltura user ID.' })),
    company: Type.Optional(Type.String({ maxLength: 255, description: "User's company." })),
    custom_attributes: Type.Optional(
      Type.Object(
        {
          key: Type.Optional(Type.String({ description: 'Identifier for the custom attribute.' })),
          name: Type.Optional(Type.String({ description: 'Name of the custom attribute.' })),
          value: Type.Optional(Type.String({ description: 'Value of the custom attribute.' })),
        },
        { description: 'Custom attribute(s) of the user.' },
      ),
    ),
    dept: Type.Optional(
      Type.String({ description: 'Department for user profile: use for report.' }),
    ),
    first_name: Type.Optional(
      Type.String({
        maxLength: 64,
        description: "User's first name. Cannot contain more than 5 Chinese characters.",
      }),
    ),
    group_id: Type.Optional(
      Type.String({
        description:
          'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
      }),
    ),
    host_key: Type.Optional(
      Type.String({
        minLength: 6,
        maxLength: 10,
        description: 'Host key. It should be a 6-10 digit number.',
      }),
    ),
    job_title: Type.Optional(Type.String({ maxLength: 128, description: "User's job title." })),
    language: Type.Optional(Type.String({ description: 'language' })),
    last_name: Type.Optional(
      Type.String({
        maxLength: 64,
        description: "User's last name. Cannot contain more than 5 Chinese characters.",
      }),
    ),
    location: Type.Optional(Type.String({ maxLength: 256, description: "User's location." })),
    manager: Type.Optional(
      Type.String({ format: 'email', description: 'The manager for the user.' }),
    ),
    phone_country: Type.Optional(
      Type.String({
        description:
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
      }),
    ),
    phone_number: Type.Optional(
      Type.String({
        description:
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
      }),
    ),
    phone_numbers: Type.Optional(
      Type.Object({
        code: Type.Optional(
          Type.String({
            description:
              'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
          }),
        ),
        country: Type.Optional(
          Type.String({
            description:
              '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
          }),
        ),
        number: Type.Optional(Type.String({ description: 'Phone number of the user.' })),
      }),
    ),
    pmi: Type.Optional(Type.Integer({ description: 'Personal meeting ID: length must be 10.' })),
    timezone: Type.Optional(
      Type.String({
        description:
          'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(99)], {
        description:
          'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
      }),
    ),
    use_pmi: Type.Optional(
      Type.Boolean({
        description: 'Use Personal Meeting ID for instant meetings.',
        default: false,
      }),
    ),
    vanity_name: Type.Optional(Type.String({ description: 'Personal meeting room name.' })),
  },
  { ref: 'UserUpdate', description: 'The user update object represents a user on Zoom.' },
)

export type UserUpdate = Static<typeof UserUpdateSchema>

export const WebinarSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ description: 'Webinar description.' })),
    duration: Type.Optional(
      Type.Integer({
        description: 'Webinar duration (minutes). Used for scheduled webinars only.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.String({
              description:
                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          allow_multiple_devices: Type.Optional(
            Type.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
          ),
          alternative_hosts: Type.Optional(
            Type.String({
              description: 'Alternative host emails or IDs. Multiple values separated by comma.',
            }),
          ),
          approval_type: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          attendees_and_panelists_reminder_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    },
                  ),
                ),
              },
              { description: 'Send reminder email to attendees and panelists.' },
            ),
          ),
          audio: Type.Optional(
            Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
              description: 'Determine how participants can join the audio portion of the webinar.',
              default: 'both',
            }),
          ),
          authentication_domains: Type.Optional(
            Type.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_name: Type.Optional(
            Type.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: Type.Optional(
            Type.String({ description: 'Webinar authentication option id.' }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          close_registration: Type.Optional(
            Type.Boolean({ description: 'Close registration after event date.' }),
          ),
          contact_email: Type.Optional(
            Type.String({ description: 'Contact email for registration' }),
          ),
          contact_name: Type.Optional(
            Type.String({ description: 'Contact name for registration' }),
          ),
          email_language: Type.Optional(
            Type.String({
              description:
                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
            }),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          follow_up_absentees_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    },
                  ),
                ),
              },
              { description: 'Send follow-up email to absentees.' },
            ),
          ),
          follow_up_attendees_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    },
                  ),
                ),
              },
              { description: 'Send follow-up email to attendees.' },
            ),
          ),
          global_dial_in_countries: Type.Optional(
            Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
          ),
          hd_video: Type.Optional(
            Type.Boolean({ description: 'Default to HD video.', default: false }),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start video when host joins webinar.' }),
          ),
          meeting_authentication: Type.Optional(
            Type.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
          ),
          notify_registrants: Type.Optional(
            Type.Boolean({
              description:
                'Send notification email to registrants when the host updates a webinar.',
            }),
          ),
          on_demand: Type.Optional(
            Type.Boolean({ description: 'Make the webinar on-demand', default: false }),
          ),
          panelists_invitation_email_notification: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
            }),
          ),
          panelists_video: Type.Optional(
            Type.Boolean({ description: 'Start video when panelists join webinar.' }),
          ),
          post_webinar_survey: Type.Optional(
            Type.Boolean({
              description:
                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
            }),
          ),
          practice_session: Type.Optional(
            Type.Boolean({ description: 'Enable practice session.', default: false }),
          ),
          question_and_answer: Type.Optional(
            Type.Object(
              {
                allow_anonymous_questions: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  }),
                ),
                answer_questions: Type.Optional(
                  Type.Union([Type.Literal('only'), Type.Literal('all')], {
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                  }),
                ),
                attendees_can_comment: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  }),
                ),
                attendees_can_upvote: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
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
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({ description: 'Send confirmation email to registrants' }),
          ),
          registrants_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registrants_restrict_number: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 20000,
              description:
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              default: 0,
            }),
          ),
          registration_type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              default: 1,
            }),
          ),
          show_share_button: Type.Optional(
            Type.Boolean({ description: 'Show social share buttons on the registration page.' }),
          ),
          survey_url: Type.Optional(
            Type.String({ description: 'Survey url for post webinar survey' }),
          ),
        },
        { description: 'Webinar settings.' },
      ),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { description: 'Base webinar object for sessions.' },
)

export type Webinar = Static<typeof WebinarSchema>

export const WebinarInfoSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ description: 'Webinar agenda.' })),
    created_at: Type.Optional(Type.String({ format: 'date-time', description: 'Create time.' })),
    duration: Type.Optional(Type.Integer({ description: 'Webinar duration.' })),
    join_url: Type.Optional(
      Type.String({
        description:
          'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
      }),
    ),
    occurrences: Type.Optional(
      Type.Array(
        Type.Object(
          {
            duration: Type.Optional(Type.Integer({ description: 'Duration.' })),
            occurrence_id: Type.Optional(
              Type.String({
                description:
                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              }),
            ),
            start_time: Type.Optional(
              Type.String({ format: 'date-time', description: 'Start time.' }),
            ),
            status: Type.Optional(Type.String({ description: 'Occurrence status.' })),
          },
          { description: 'Occurence object. This object is only returned for Recurring Webinars.' },
        ),
        { description: 'Array of occurrence objects.' },
      ),
    ),
    password: Type.Optional(
      Type.String({
        maxLength: 10,
        description:
          'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.String({
              description:
                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          allow_multiple_devices: Type.Optional(
            Type.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
          ),
          alternative_hosts: Type.Optional(
            Type.String({
              description: 'Alternative host emails or IDs. Multiple values separated by comma.',
            }),
          ),
          approval_type: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          attendees_and_panelists_reminder_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    },
                  ),
                ),
              },
              { description: 'Send reminder email to attendees and panelists.' },
            ),
          ),
          audio: Type.Optional(
            Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
              description: 'Determine how participants can join the audio portion of the webinar.',
              default: 'both',
            }),
          ),
          authentication_domains: Type.Optional(
            Type.String({
              description:
                'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
            }),
          ),
          authentication_name: Type.Optional(
            Type.String({
              description:
                'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
            }),
          ),
          authentication_option: Type.Optional(
            Type.String({ description: 'Webinar authentication option id.' }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          close_registration: Type.Optional(
            Type.Boolean({ description: 'Close registration after event date.' }),
          ),
          contact_email: Type.Optional(
            Type.String({ description: 'Contact email for registration' }),
          ),
          contact_name: Type.Optional(
            Type.String({ description: 'Contact name for registration' }),
          ),
          email_language: Type.Optional(
            Type.String({
              description:
                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
            }),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({
              description:
                'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description:
                'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
            }),
          ),
          follow_up_absentees_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    },
                  ),
                ),
              },
              { description: 'Send follow-up email to absentees.' },
            ),
          ),
          follow_up_attendees_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    },
                  ),
                ),
              },
              { description: 'Send follow-up email to attendees.' },
            ),
          ),
          global_dial_in_countries: Type.Optional(
            Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
          ),
          hd_video: Type.Optional(
            Type.Boolean({ description: 'Default to HD video.', default: false }),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start video when host joins webinar.' }),
          ),
          meeting_authentication: Type.Optional(
            Type.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
          ),
          notify_registrants: Type.Optional(
            Type.Boolean({
              description:
                'Send notification email to registrants when the host updates a webinar.',
            }),
          ),
          on_demand: Type.Optional(
            Type.Boolean({ description: 'Make the webinar on-demand', default: false }),
          ),
          panelists_invitation_email_notification: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
            }),
          ),
          panelists_video: Type.Optional(
            Type.Boolean({ description: 'Start video when panelists join webinar.' }),
          ),
          post_webinar_survey: Type.Optional(
            Type.Boolean({
              description:
                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
            }),
          ),
          practice_session: Type.Optional(
            Type.Boolean({ description: 'Enable practice session.', default: false }),
          ),
          question_and_answer: Type.Optional(
            Type.Object(
              {
                allow_anonymous_questions: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  }),
                ),
                answer_questions: Type.Optional(
                  Type.Union([Type.Literal('only'), Type.Literal('all')], {
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                  }),
                ),
                attendees_can_comment: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  }),
                ),
                attendees_can_upvote: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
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
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({ description: 'Send confirmation email to registrants' }),
          ),
          registrants_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registrants_restrict_number: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 20000,
              description:
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              default: 0,
            }),
          ),
          registration_type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              default: 1,
            }),
          ),
          show_share_button: Type.Optional(
            Type.Boolean({ description: 'Show social share buttons on the registration page.' }),
          ),
          survey_url: Type.Optional(
            Type.String({ description: 'Survey url for post webinar survey' }),
          ),
        },
        { description: 'Webinar settings.' },
      ),
    ),
    start_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Webinar start time in GMT/UTC.' }),
    ),
    start_url: Type.Optional(
      Type.String({
        description:
          '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
      }),
    ),
    timezone: Type.Optional(Type.String({ description: 'Time zone to format start_time.' })),
    topic: Type.Optional(Type.String({ maxLength: 200, description: 'Webinar topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { ref: 'WebinarInfo', description: 'Webinar object.' },
)

export type WebinarInfo = Static<typeof WebinarInfoSchema>

export const WebinarInstancesSchema = Type.Object({
  webinars: Type.Optional(
    Type.Array(
      Type.Object({
        start_time: Type.Optional(Type.String({ format: 'date-time', description: 'Start time.' })),
        uuid: Type.Optional(Type.String({ description: 'Webinar UUID.' })),
      }),
      { description: 'List of ended webinar instances.' },
    ),
  ),
})

export type WebinarInstances = Static<typeof WebinarInstancesSchema>

export const WebinarListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      webinars: Type.Optional(
        Type.Array(
          Type.Object({
            agenda: Type.Optional(
              Type.String({
                description:
                  'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
              }),
            ),
            created_at: Type.Optional(
              Type.String({ format: 'date-time', description: 'Time of webinar creation.' }),
            ),
            duration: Type.Optional(Type.Integer({ description: 'Meeting duration.' })),
            host_id: Type.Optional(Type.String({ description: 'ID of the host of the webinar.' })),
            id: Type.Optional(
              Type.Integer({
                description:
                  'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
              }),
            ),
            join_url: Type.Optional(
              Type.String({
                description: 'Join URL of the webinar (using which others can join the webinar).',
              }),
            ),
            start_time: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Scheduled start time of the Webinar.',
              }),
            ),
            timezone: Type.Optional(
              Type.String({
                description:
                  '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
              }),
            ),
            topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
            type: Type.Optional(
              Type.String({
                description:
                  'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
              }),
            ),
            uuid: Type.Optional(
              Type.String({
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
  { ref: 'WebinarList', description: 'List of webinars.' },
)

export type WebinarList = Static<typeof WebinarListSchema>

export const WebinarMetricSchema = Type.Object(
  {
    custom_keys: Type.Optional(
      Type.Array(
        Type.Object({
          key: Type.Optional(
            Type.String({ maxLength: 64, description: 'Custom key associated with the Webinar.' }),
          ),
          value: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the Webinar.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the Webinar.' },
      ),
    ),
    dept: Type.Optional(Type.String({ description: 'Department of the host.' })),
    duration: Type.Optional(
      Type.String({
        description:
          'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'User email.' })),
    end_time: Type.Optional(Type.String({ format: 'date-time', description: 'Webinar end time.' })),
    has_3rd_party_audio: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not TSP was used for the Webinar.' }),
    ),
    has_pstn: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not PSTN was used for the Webinar.' }),
    ),
    has_recording: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not recording was used for the Webinar.' }),
    ),
    has_screen_share: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether or not screen sharing was used for the Webinar.',
      }),
    ),
    has_sip: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not SIP was used for the Webinar.' }),
    ),
    has_video: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not video was used for the Webinar.' }),
    ),
    has_voip: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not VoIP was used for the Webinar.' }),
    ),
    host: Type.Optional(Type.String({ description: 'User display name.' })),
    id: Type.Optional(
      Type.Integer({
        description:
          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
      }),
    ),
    participants: Type.Optional(Type.Integer({ description: 'Webinar participant count.' })),
    start_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Webinar start time.' }),
    ),
    topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
    user_type: Type.Optional(Type.String({ description: 'User type.' })),
    uuid: Type.Optional(Type.String({ format: 'uuid', description: 'Webinar UUID.' })),
  },
  { ref: 'WebinarMetric', description: 'Webinar metric details.' },
)

export type WebinarMetric = Static<typeof WebinarMetricSchema>

export const WebinarPanelistSchema = Type.Object(
  {
    panelists: Type.Optional(
      Type.Array(
        Type.Object(
          {
            email: Type.Optional(
              Type.String({ format: 'email', description: "Panelist's email." }),
            ),
            name: Type.Optional(Type.String({ description: "Panelist's full name." })),
          },
          { description: 'Panelist base object.' },
        ),
        { description: 'List of panelist objects.' },
      ),
    ),
  },
  { ref: 'WebinarPanelist', description: 'Webinar panelist.' },
)

export type WebinarPanelist = Static<typeof WebinarPanelistSchema>

export const WebinarPanelistListSchema = Type.Object(
  {
    panelists: Type.Optional(
      Type.Array(
        Type.Intersect([
          Type.Object({ id: Type.Optional(Type.String({ description: "Panelist's ID." })) }),
          Type.Object(
            {
              email: Type.Optional(
                Type.String({ format: 'email', description: "Panelist's email." }),
              ),
              name: Type.Optional(Type.String({ description: "Panelist's full name." })),
            },
            { description: 'Panelist base object.' },
          ),
          Type.Object({ join_url: Type.Optional(Type.String({ description: 'Join URL.' })) }),
        ]),
        { description: 'List of panelist objects.' },
      ),
    ),
    total_records: Type.Optional(Type.Integer({ description: 'Total records.' })),
  },
  { description: 'List of panelists.' },
)

export type WebinarPanelistList = Static<typeof WebinarPanelistListSchema>

export const WebinarRegistrantSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: "Registrant's address." })),
    city: Type.Optional(Type.String({ description: "Registrant's city." })),
    comments: Type.Optional(
      Type.String({
        description:
          'A field that allows registrants to provide any questions or comments that they might have.',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
      }),
    ),
    custom_questions: Type.Optional(
      Type.Array(
        Type.Object(
          { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
          { description: 'Custom Question.' },
        ),
        { description: 'Custom questions.' },
      ),
    ),
    email: Type.String({ maxLength: 128, description: 'A valid email address of the registrant.' }),
    first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
    industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
    job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
    last_name: Type.Optional(
      Type.String({ maxLength: 64, description: "Registrant's last name." }),
    ),
    no_of_employees: Type.Optional(
      Type.String({
        description:
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
      }),
    ),
    org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
    phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
    purchasing_time_frame: Type.Optional(
      Type.String({
        description:
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
      }),
    ),
    role_in_purchase_process: Type.Optional(
      Type.String({
        description:
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
      }),
    ),
    state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
    zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
  },
  { description: 'Registrant base object.' },
)

export type WebinarRegistrant = Static<typeof WebinarRegistrantSchema>

export const WebinarRegistrantListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(
          Type.String({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          }),
        ),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
            default: 1,
          }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      registrants: Type.Optional(
        Type.Array(
          Type.Intersect([
            Type.Object({ id: Type.Optional(Type.String({ description: 'Registrant ID.' })) }),
            Type.Object(
              {
                address: Type.Optional(Type.String({ description: "Registrant's address." })),
                city: Type.Optional(Type.String({ description: "Registrant's city." })),
                comments: Type.Optional(
                  Type.String({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  }),
                ),
                country: Type.Optional(
                  Type.String({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  }),
                ),
                custom_questions: Type.Optional(
                  Type.Array(
                    Type.Object(
                      { title: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
                      { description: 'Custom Question.' },
                    ),
                    { description: 'Custom questions.' },
                  ),
                ),
                email: Type.String({
                  maxLength: 128,
                  description: 'A valid email address of the registrant.',
                }),
                first_name: Type.String({ maxLength: 64, description: "Registrant's first name." }),
                industry: Type.Optional(Type.String({ description: "Registrant's Industry." })),
                job_title: Type.Optional(Type.String({ description: "Registrant's job title." })),
                last_name: Type.Optional(
                  Type.String({ maxLength: 64, description: "Registrant's last name." }),
                ),
                no_of_employees: Type.Optional(
                  Type.String({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  }),
                ),
                org: Type.Optional(Type.String({ description: "Registrant's Organization." })),
                phone: Type.Optional(Type.String({ description: "Registrant's Phone number." })),
                purchasing_time_frame: Type.Optional(
                  Type.String({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  }),
                ),
                role_in_purchase_process: Type.Optional(
                  Type.String({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  }),
                ),
                state: Type.Optional(Type.String({ description: "Registrant's State/Province." })),
                zip: Type.Optional(Type.String({ description: "Registrant's Zip/Postal Code." })),
              },
              { description: 'Registrant base object.' },
            ),
            Type.Object({
              create_time: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'The time at which the registrant registered.',
                }),
              ),
              join_url: Type.Optional(
                Type.String({
                  description: 'The URL using which an approved registrant can join the webinar.',
                }),
              ),
              status: Type.Optional(
                Type.String({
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
  { description: 'List of users.' },
)

export type WebinarRegistrantList = Static<typeof WebinarRegistrantListSchema>

export const WebinarRegistrantQuestionsSchema = Type.Object(
  {
    custom_questions: Type.Optional(
      Type.Array(
        Type.Object({
          answers: Type.Optional(
            Type.Array(Type.String(), {
              description: "An array of answer choices. Can't be used for short answer type.",
            }),
          ),
          required: Type.Optional(
            Type.Boolean({
              description:
                'State whether or not the custom question is required to be answered by a registrant.',
            }),
          ),
          title: Type.Optional(Type.String({ description: 'Custom question.' })),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('short'),
                Type.Literal('single_radio'),
                Type.Literal('single_dropdown'),
                Type.Literal('multiple'),
              ],
              { description: 'The question-answer type.' },
            ),
          ),
        }),
        { description: 'Array of Registrant Custom Questions.' },
      ),
    ),
    questions: Type.Optional(
      Type.Array(
        Type.Object({
          field_name: Type.Optional(
            Type.Union(
              [
                Type.Literal('last_name'),
                Type.Literal('address'),
                Type.Literal('city'),
                Type.Literal('country'),
                Type.Literal('zip'),
                Type.Literal('state'),
                Type.Literal('phone'),
                Type.Literal('industry'),
                Type.Literal('org'),
                Type.Literal('job_title'),
                Type.Literal('purchasing_time_frame'),
                Type.Literal('role_in_purchase_process'),
                Type.Literal('no_of_employees'),
                Type.Literal('comments'),
              ],
              { description: 'Field name' },
            ),
          ),
          required: Type.Optional(
            Type.Boolean({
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
  { ref: 'WebinarRegistrantQuestions', description: 'Webinar Registrant Questions' },
)

export type WebinarRegistrantQuestions = Static<typeof WebinarRegistrantQuestionsSchema>

export const WebinarSettingsSchema = Type.Object(
  {
    allow_multiple_devices: Type.Optional(
      Type.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
    ),
    alternative_hosts: Type.Optional(
      Type.String({
        description: 'Alternative host emails or IDs. Multiple values separated by comma.',
      }),
    ),
    approval_type: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
        default: 2,
      }),
    ),
    attendees_and_panelists_reminder_email_notification: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
              },
            ),
          ),
        },
        { description: 'Send reminder email to attendees and panelists.' },
      ),
    ),
    audio: Type.Optional(
      Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
        description: 'Determine how participants can join the audio portion of the webinar.',
        default: 'both',
      }),
    ),
    authentication_domains: Type.Optional(
      Type.String({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      }),
    ),
    authentication_name: Type.Optional(
      Type.String({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      }),
    ),
    authentication_option: Type.Optional(
      Type.String({ description: 'Webinar authentication option id.' }),
    ),
    auto_recording: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
        default: 'none',
      }),
    ),
    close_registration: Type.Optional(
      Type.Boolean({ description: 'Close registration after event date.' }),
    ),
    contact_email: Type.Optional(Type.String({ description: 'Contact email for registration' })),
    contact_name: Type.Optional(Type.String({ description: 'Contact name for registration' })),
    email_language: Type.Optional(
      Type.String({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      }),
    ),
    enforce_login: Type.Optional(
      Type.Boolean({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    enforce_login_domains: Type.Optional(
      Type.String({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      }),
    ),
    follow_up_absentees_email_notification: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              },
            ),
          ),
        },
        { description: 'Send follow-up email to absentees.' },
      ),
    ),
    follow_up_attendees_email_notification: Type.Optional(
      Type.Object(
        {
          enable: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
            }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              },
            ),
          ),
        },
        { description: 'Send follow-up email to attendees.' },
      ),
    ),
    global_dial_in_countries: Type.Optional(
      Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
    ),
    hd_video: Type.Optional(Type.Boolean({ description: 'Default to HD video.', default: false })),
    host_video: Type.Optional(
      Type.Boolean({ description: 'Start video when host joins webinar.' }),
    ),
    meeting_authentication: Type.Optional(
      Type.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
    ),
    notify_registrants: Type.Optional(
      Type.Boolean({
        description: 'Send notification email to registrants when the host updates a webinar.',
      }),
    ),
    on_demand: Type.Optional(
      Type.Boolean({ description: 'Make the webinar on-demand', default: false }),
    ),
    panelists_invitation_email_notification: Type.Optional(
      Type.Boolean({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      }),
    ),
    panelists_video: Type.Optional(
      Type.Boolean({ description: 'Start video when panelists join webinar.' }),
    ),
    post_webinar_survey: Type.Optional(
      Type.Boolean({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      }),
    ),
    practice_session: Type.Optional(
      Type.Boolean({ description: 'Enable practice session.', default: false }),
    ),
    question_and_answer: Type.Optional(
      Type.Object(
        {
          allow_anonymous_questions: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
            }),
          ),
          answer_questions: Type.Optional(
            Type.Union([Type.Literal('only'), Type.Literal('all')], {
              description:
                'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
            }),
          ),
          attendees_can_comment: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
            }),
          ),
          attendees_can_upvote: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
            }),
          ),
          enable: Type.Optional(
            Type.Boolean({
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
    registrants_confirmation_email: Type.Optional(
      Type.Boolean({ description: 'Send confirmation email to registrants' }),
    ),
    registrants_email_notification: Type.Optional(
      Type.Boolean({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      }),
    ),
    registrants_restrict_number: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 20000,
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
        default: 0,
      }),
    ),
    registration_type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
        default: 1,
      }),
    ),
    show_share_button: Type.Optional(
      Type.Boolean({ description: 'Show social share buttons on the registration page.' }),
    ),
    survey_url: Type.Optional(Type.String({ description: 'Survey url for post webinar survey' })),
  },
  { ref: 'WebinarSettings', description: 'Webinar settings.' },
)

export type WebinarSettings = Static<typeof WebinarSettingsSchema>

export const WebinarUpdateSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ description: 'Webinar description.' })),
    duration: Type.Optional(
      Type.Integer({ description: 'Webinar duration (minutes). Used for scheduled webinar only.' }),
    ),
    password: Type.Optional(
      Type.String({
        maxLength: 10,
        description:
          '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
              default: 1,
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.Union(
              [
                Type.Literal('1'),
                Type.Literal('2'),
                Type.Literal('3'),
                Type.Literal('4'),
                Type.Literal('5'),
                Type.Literal('6'),
                Type.Literal('7'),
              ],
              {
                description:
                  'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
                default: '1',
              },
            ),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Intersect([
        Type.Object(
          {
            allow_multiple_devices: Type.Optional(
              Type.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
            ),
            alternative_hosts: Type.Optional(
              Type.String({
                description: 'Alternative host emails or IDs. Multiple values separated by comma.',
              }),
            ),
            approval_type: Type.Optional(
              Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                description:
                  '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
                default: 2,
              }),
            ),
            attendees_and_panelists_reminder_email_notification: Type.Optional(
              Type.Object(
                {
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(0),
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                        Type.Literal(5),
                        Type.Literal(6),
                        Type.Literal(7),
                      ],
                      {
                        description:
                          '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                      },
                    ),
                  ),
                },
                { description: 'Send reminder email to attendees and panelists.' },
              ),
            ),
            audio: Type.Optional(
              Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
                description:
                  'Determine how participants can join the audio portion of the webinar.',
                default: 'both',
              }),
            ),
            authentication_domains: Type.Optional(
              Type.String({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              }),
            ),
            authentication_name: Type.Optional(
              Type.String({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              }),
            ),
            authentication_option: Type.Optional(
              Type.String({ description: 'Webinar authentication option id.' }),
            ),
            auto_recording: Type.Optional(
              Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
                default: 'none',
              }),
            ),
            close_registration: Type.Optional(
              Type.Boolean({ description: 'Close registration after event date.' }),
            ),
            contact_email: Type.Optional(
              Type.String({ description: 'Contact email for registration' }),
            ),
            contact_name: Type.Optional(
              Type.String({ description: 'Contact name for registration' }),
            ),
            email_language: Type.Optional(
              Type.String({
                description:
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
              }),
            ),
            enforce_login: Type.Optional(
              Type.Boolean({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              }),
            ),
            enforce_login_domains: Type.Optional(
              Type.String({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              }),
            ),
            follow_up_absentees_email_notification: Type.Optional(
              Type.Object(
                {
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(0),
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                        Type.Literal(5),
                        Type.Literal(6),
                        Type.Literal(7),
                      ],
                      {
                        description:
                          '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      },
                    ),
                  ),
                },
                { description: 'Send follow-up email to absentees.' },
              ),
            ),
            follow_up_attendees_email_notification: Type.Optional(
              Type.Object(
                {
                  enable: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                    }),
                  ),
                  type: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal(0),
                        Type.Literal(1),
                        Type.Literal(2),
                        Type.Literal(3),
                        Type.Literal(4),
                        Type.Literal(5),
                        Type.Literal(6),
                        Type.Literal(7),
                      ],
                      {
                        description:
                          '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                      },
                    ),
                  ),
                },
                { description: 'Send follow-up email to attendees.' },
              ),
            ),
            global_dial_in_countries: Type.Optional(
              Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
            ),
            hd_video: Type.Optional(
              Type.Boolean({ description: 'Default to HD video.', default: false }),
            ),
            host_video: Type.Optional(
              Type.Boolean({ description: 'Start video when host joins webinar.' }),
            ),
            meeting_authentication: Type.Optional(
              Type.Boolean({ description: '`true`- Only authenticated users can join Webinar.' }),
            ),
            notify_registrants: Type.Optional(
              Type.Boolean({
                description:
                  'Send notification email to registrants when the host updates a webinar.',
              }),
            ),
            on_demand: Type.Optional(
              Type.Boolean({ description: 'Make the webinar on-demand', default: false }),
            ),
            panelists_invitation_email_notification: Type.Optional(
              Type.Boolean({
                description:
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
              }),
            ),
            panelists_video: Type.Optional(
              Type.Boolean({ description: 'Start video when panelists join webinar.' }),
            ),
            post_webinar_survey: Type.Optional(
              Type.Boolean({
                description:
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
              }),
            ),
            practice_session: Type.Optional(
              Type.Boolean({ description: 'Enable practice session.', default: false }),
            ),
            question_and_answer: Type.Optional(
              Type.Object(
                {
                  allow_anonymous_questions: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                    }),
                  ),
                  answer_questions: Type.Optional(
                    Type.Union([Type.Literal('only'), Type.Literal('all')], {
                      description:
                        'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                    }),
                  ),
                  attendees_can_comment: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                    }),
                  ),
                  attendees_can_upvote: Type.Optional(
                    Type.Boolean({
                      description:
                        '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                    }),
                  ),
                  enable: Type.Optional(
                    Type.Boolean({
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
            registrants_confirmation_email: Type.Optional(
              Type.Boolean({ description: 'Send confirmation email to registrants' }),
            ),
            registrants_email_notification: Type.Optional(
              Type.Boolean({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              }),
            ),
            registrants_restrict_number: Type.Optional(
              Type.Integer({
                minimum: 0,
                maximum: 20000,
                description:
                  'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
                default: 0,
              }),
            ),
            registration_type: Type.Optional(
              Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
                description:
                  'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
                default: 1,
              }),
            ),
            show_share_button: Type.Optional(
              Type.Boolean({ description: 'Show social share buttons on the registration page.' }),
            ),
            survey_url: Type.Optional(
              Type.String({ description: 'Survey url for post webinar survey' }),
            ),
          },
          { description: 'Webinar settings.' },
        ),
        Type.Object({
          registrants_confirmation_email: Type.Optional(
            Type.Boolean({ description: 'Send confirmation email to registrants.' }),
          ),
        }),
      ]),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(Type.String({ description: 'Tracking fields type' })),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
        description:
          'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { description: 'Base webinar object for sessions.' },
)

export type WebinarUpdate = Static<typeof WebinarUpdateSchema>

export const ZoomRoomSchema = Type.Object(
  {
    account_type: Type.Optional(Type.String({ description: 'Zoom room email type.' })),
    calender_name: Type.Optional(Type.String({ description: 'Zoom calendar name.' })),
    camera: Type.Optional(Type.String({ description: 'Zoom room camera.' })),
    device_ip: Type.Optional(Type.String({ description: 'Zoom room device IP.' })),
    email: Type.Optional(Type.String({ description: 'Zoom room email.' })),
    health: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ description: 'Zoom room ID.' })),
    issues: Type.Optional(Type.Array(Type.String(), { description: 'Zoom Room issues.' })),
    last_start_time: Type.Optional(Type.String({ description: 'Zoom room last start time.' })),
    location: Type.Optional(Type.String({ description: 'Zoom room location.' })),
    microphone: Type.Optional(Type.String({ description: 'Zoom room microphone.' })),
    room_name: Type.Optional(Type.String({ description: 'Zoom room name.' })),
    speaker: Type.Optional(Type.String({ description: 'Zoom room speaker.' })),
    status: Type.Optional(Type.String({ description: 'Zoom room status.' })),
  },
  { ref: 'ZoomRoom', description: 'Zoom room.' },
)

export type ZoomRoom = Static<typeof ZoomRoomSchema>

export const ZoomRoomListSchema = Type.Intersect(
  [
    Type.Object(
      {
        next_page_token: Type.Optional(Type.String()),
        page_count: Type.Optional(
          Type.Integer({ description: 'The number of pages returned for the request made.' }),
        ),
        page_number: Type.Optional(
          Type.Integer({ description: 'The page number of the current results.', default: 1 }),
        ),
        page_size: Type.Optional(
          Type.Integer({
            maximum: 300,
            description: 'The number of records returned with a single API call.',
            default: 30,
          }),
        ),
        total_records: Type.Optional(
          Type.Integer({
            description: 'The total number of all the records available across pages.',
          }),
        ),
      },
      { description: 'Pagination Object.' },
    ),
    Type.Object({
      zoom_rooms: Type.Optional(
        Type.Array(
          Type.Object(
            {
              account_type: Type.Optional(Type.String({ description: 'Zoom room email type.' })),
              calender_name: Type.Optional(Type.String({ description: 'Zoom calendar name.' })),
              camera: Type.Optional(Type.String({ description: 'Zoom room camera.' })),
              device_ip: Type.Optional(Type.String({ description: 'Zoom room device IP.' })),
              email: Type.Optional(Type.String({ description: 'Zoom room email.' })),
              health: Type.Optional(Type.String()),
              id: Type.Optional(Type.String({ description: 'Zoom room ID.' })),
              issues: Type.Optional(
                Type.Array(Type.String(), { description: 'Zoom Room issues.' }),
              ),
              last_start_time: Type.Optional(
                Type.String({ description: 'Zoom room last start time.' }),
              ),
              location: Type.Optional(Type.String({ description: 'Zoom room location.' })),
              microphone: Type.Optional(Type.String({ description: 'Zoom room microphone.' })),
              room_name: Type.Optional(Type.String({ description: 'Zoom room name.' })),
              speaker: Type.Optional(Type.String({ description: 'Zoom room speaker.' })),
              status: Type.Optional(Type.String({ description: 'Zoom room status.' })),
            },
            { description: 'Zoom room.' },
          ),
          { description: 'Array of Zoom Rooms' },
        ),
      ),
    }),
  ],
  { ref: 'ZoomRoomList', description: 'Zoom Room List' },
)

export type ZoomRoomList = Static<typeof ZoomRoomListSchema>

export const AuthenticationusersettingsSchema = Type.Union(
  [
    Type.Object(
      {
        authentication_option: Type.Optional(
          Type.Object(
            {
              action: Type.Optional(
                Type.Union([Type.Literal('update'), Type.Literal('delete'), Type.Literal('add')], {
                  description:
                    'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
                }),
              ),
              default_option: Type.Optional(
                Type.Boolean({
                  description:
                    'Specify whether you would like to set this authentication option as the default option or not.',
                }),
              ),
              domains: Type.Optional(
                Type.String({
                  description:
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
                }),
              ),
              id: Type.Optional(
                Type.String({
                  description:
                    ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `meeting_authentication`.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update.',
                }),
              ),
              name: Type.Optional(
                Type.String({ description: 'Unique name for the authentication option.' }),
              ),
              type: Type.Optional(
                Type.Union(
                  [Type.Literal('enforce_login'), Type.Literal('enforce_login_with_domains')],
                  {
                    description:
                      ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.',
                  },
                ),
              ),
            },
            { description: 'Meeting Authentication Options' },
          ),
        ),
        meeting_authentication: Type.Optional(
          Type.Boolean({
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
    Type.Object(
      {
        authentication_option: Type.Optional(
          Type.Object(
            {
              action: Type.Optional(
                Type.Union([Type.Literal('update'), Type.Literal('delete'), Type.Literal('add')], {
                  description:
                    'Specify the action that you would like to take via this API request:<br>\n\n* `update`: Choose this value if you are updating an existing authentication option.\n* `show` : Choose this value if you would like this option to be one of the authentication options that the host can use for sharing the recording settings. \n* `hide`:  Choose this value if you would like this option to not be made available to the host for recording sharing settings.  ',
                }),
              ),
              default_option: Type.Optional(
                Type.Boolean({
                  description:
                    'Specify whether you would like to set this authentication option as the default option or not.',
                }),
              ),
              domains: Type.Optional(
                Type.String({
                  description:
                    'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
                }),
              ),
              id: Type.Optional(
                Type.String({
                  description:
                    ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `recording_authentication`.<br><br>\n\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
                }),
              ),
              name: Type.Optional(
                Type.String({ description: 'Unique name for the authentication option.' }),
              ),
              type: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('internally'),
                    Type.Literal('enforce_login'),
                    Type.Literal('enforce_login_with_domains'),
                  ],
                  {
                    description:
                      'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
                  },
                ),
              ),
            },
            { description: 'Specify the authentication options for this account.' },
          ),
        ),
        recording_authentication: Type.Optional(
          Type.Boolean({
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
  { ref: 'authenticationusersettings' },
)

export type Authenticationusersettings = Static<typeof AuthenticationusersettingsSchema>

export const CreateWebinarSchema = Type.Object(
  {
    agenda: Type.Optional(Type.String({ description: 'Webinar description.' })),
    duration: Type.Optional(
      Type.Integer({
        description: 'Webinar duration (minutes). Used for scheduled webinars only.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
      }),
    ),
    recurrence: Type.Optional(
      Type.Object(
        {
          end_date_time: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
            }),
          ),
          end_times: Type.Optional(
            Type.Integer({
              maximum: 365,
              description:
                'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
              default: 1,
            }),
          ),
          monthly_day: Type.Optional(
            Type.Integer({
              description:
                "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
            }),
          ),
          monthly_week: Type.Optional(
            Type.Union(
              [
                Type.Literal(-1),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
              },
            ),
          ),
          monthly_week_day: Type.Optional(
            Type.Union(
              [
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
              ],
              {
                description:
                  "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
              },
            ),
          ),
          repeat_interval: Type.Optional(
            Type.Integer({
              description:
                'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
            }),
          ),
          type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
          weekly_days: Type.Optional(
            Type.String({
              description:
                'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
            }),
          ),
        },
        {
          description:
            'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
        },
      ),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          allow_multiple_devices: Type.Optional(
            Type.Boolean({ description: 'Allow attendees to join from multiple devices.' }),
          ),
          alternative_hosts: Type.Optional(
            Type.String({
              description: 'Alternative host emails or IDs. Multiple values separated by comma.',
            }),
          ),
          approval_type: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
              description:
                'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              default: 2,
            }),
          ),
          attendees_and_panelists_reminder_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                    },
                  ),
                ),
              },
              { description: 'Send reminder email to attendees and panelists.' },
            ),
          ),
          audio: Type.Optional(
            Type.Union([Type.Literal('both'), Type.Literal('telephony'), Type.Literal('voip')], {
              description: 'Determine how participants can join the audio portion of the meeting.',
              default: 'both',
            }),
          ),
          authentication_domains: Type.Optional(
            Type.String({
              description:
                'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
            }),
          ),
          authentication_option: Type.Optional(
            Type.String({
              description:
                'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
            }),
          ),
          auto_recording: Type.Optional(
            Type.Union([Type.Literal('local'), Type.Literal('cloud'), Type.Literal('none')], {
              description:
                'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              default: 'none',
            }),
          ),
          close_registration: Type.Optional(
            Type.Boolean({ description: 'Close registration after event date.' }),
          ),
          contact_email: Type.Optional(
            Type.String({ description: 'Contact email for registration' }),
          ),
          contact_name: Type.Optional(
            Type.String({ description: 'Contact name for registration' }),
          ),
          email_language: Type.Optional(
            Type.String({
              description:
                'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
            }),
          ),
          enforce_login: Type.Optional(
            Type.Boolean({
              description:
                'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
            }),
          ),
          enforce_login_domains: Type.Optional(
            Type.String({
              description:
                'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
            }),
          ),
          follow_up_absentees_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    },
                  ),
                ),
              },
              { description: 'Send follow-up email to absentees.' },
            ),
          ),
          follow_up_attendees_email_notification: Type.Optional(
            Type.Object(
              {
                enable: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  }),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal(0),
                      Type.Literal(1),
                      Type.Literal(2),
                      Type.Literal(3),
                      Type.Literal(4),
                      Type.Literal(5),
                      Type.Literal(6),
                      Type.Literal(7),
                    ],
                    {
                      description:
                        '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                    },
                  ),
                ),
              },
              { description: 'Send follow-up email to attendees.' },
            ),
          ),
          global_dial_in_countries: Type.Optional(
            Type.Array(Type.String(), { description: 'List of global dial-in countries' }),
          ),
          hd_video: Type.Optional(
            Type.Boolean({ description: 'Default to HD video.', default: false }),
          ),
          host_video: Type.Optional(
            Type.Boolean({ description: 'Start video when host joins webinar.' }),
          ),
          meeting_authentication: Type.Optional(
            Type.Boolean({
              description:
                'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
            }),
          ),
          on_demand: Type.Optional(
            Type.Boolean({ description: 'Make the webinar on-demand', default: false }),
          ),
          panelists_invitation_email_notification: Type.Optional(
            Type.Boolean({
              description:
                '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
            }),
          ),
          panelists_video: Type.Optional(
            Type.Boolean({ description: 'Start video when panelists join webinar.' }),
          ),
          post_webinar_survey: Type.Optional(
            Type.Boolean({
              description:
                "Zoom will open a survey page in attendees' browsers after leaving the webinar",
            }),
          ),
          practice_session: Type.Optional(
            Type.Boolean({ description: 'Enable practice session.', default: false }),
          ),
          question_and_answer: Type.Optional(
            Type.Object(
              {
                allow_anonymous_questions: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  }),
                ),
                answer_questions: Type.Optional(
                  Type.Union([Type.Literal('only'), Type.Literal('all')], {
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                  }),
                ),
                attendees_can_comment: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  }),
                ),
                attendees_can_upvote: Type.Optional(
                  Type.Boolean({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  }),
                ),
                enable: Type.Optional(
                  Type.Boolean({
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
          registrants_email_notification: Type.Optional(
            Type.Boolean({
              description:
                'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
            }),
          ),
          registrants_restrict_number: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 20000,
              description:
                'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              default: 0,
            }),
          ),
          registration_type: Type.Optional(
            Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
              description:
                'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              default: 1,
            }),
          ),
          show_share_button: Type.Optional(
            Type.Boolean({ description: 'Show social share buttons on the registration page.' }),
          ),
          survey_url: Type.Optional(
            Type.String({ description: 'Survey url for post webinar survey' }),
          ),
        },
        { description: 'Create Webinar settings.' },
      ),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      }),
    ),
    topic: Type.Optional(Type.String({ description: 'Webinar topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.String({ description: 'Tracking fields type' }),
          value: Type.Optional(Type.String({ description: 'Tracking fields value' })),
        }),
        { description: 'Tracking fields' },
      ),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal(5), Type.Literal(6), Type.Literal(9)], {
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
        default: 5,
      }),
    ),
  },
  { ref: 'create_webinar', description: 'Base webinar object for sessions.' },
)

export type CreateWebinar = Static<typeof CreateWebinarSchema>

export const ListmeetingmetricsSchema = Type.Object(
  {
    custom_keys: Type.Optional(
      Type.Array(
        Type.Object({
          key: Type.Optional(
            Type.String({ maxLength: 64, description: 'Custom key associated with the meeting.' }),
          ),
          value: Type.Optional(
            Type.String({
              maxLength: 256,
              description: 'Value of the custom key associated with the meeting.',
            }),
          ),
        }),
        { maxItems: 10, description: 'Custom keys and values assigned to the meeting.' },
      ),
    ),
    dept: Type.Optional(Type.String({ description: 'Department of the host.' })),
    duration: Type.Optional(
      Type.String({
        description:
          'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
      }),
    ),
    email: Type.Optional(Type.String({ description: 'Email address of the host.' })),
    end_time: Type.Optional(Type.String({ format: 'date-time', description: 'Meeting end time.' })),
    has_3rd_party_audio: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
      }),
    ),
    has_pstn: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not the PSTN was used in the meeting.' }),
    ),
    has_recording: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether or not the recording feature was used in the meeting. ',
      }),
    ),
    has_screen_share: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether or not screenshare feature was used in the meeting.',
      }),
    ),
    has_sip: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether or not someone joined the meeting using SIP.',
      }),
    ),
    has_video: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not video was used in the meeting.' }),
    ),
    has_voip: Type.Optional(
      Type.Boolean({ description: 'Indicates whether or not VoIP was used in the meeting.' }),
    ),
    host: Type.Optional(Type.String({ description: 'Host display name.' })),
    id: Type.Optional(
      Type.Integer({
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      }),
    ),
    in_room_participants: Type.Optional(
      Type.Integer({ description: 'The number of Zoom Room participants in the meeting.' }),
    ),
    participants: Type.Optional(Type.Integer({ description: 'Meeting participant count.' })),
    start_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'Meeting start time.' }),
    ),
    topic: Type.Optional(Type.String({ description: 'Meeting topic.' })),
    tracking_fields: Type.Optional(
      Type.Array(
        Type.Object({
          field: Type.Optional(
            Type.String({ maxLength: 64, description: 'Label of the tracking field.' }),
          ),
          value: Type.Optional(
            Type.String({ maxLength: 256, description: 'Value of the tracking field.' }),
          ),
        }),
        { description: 'Tracking fields and values assigned to the meeting.' },
      ),
    ),
    user_type: Type.Optional(Type.String({ description: 'License type of the user.' })),
    uuid: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
      }),
    ),
  },
  { ref: 'listmeetingmetrics', description: 'Meeting metric details.' },
)

export type Listmeetingmetrics = Static<typeof ListmeetingmetricsSchema>

export const RecurrenceWebinarSchema = Type.Object(
  {
    end_date_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      }),
    ),
    end_times: Type.Optional(
      Type.Integer({
        maximum: 365,
        description:
          'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
        default: 1,
      }),
    ),
    monthly_day: Type.Optional(
      Type.Integer({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      }),
    ),
    monthly_week: Type.Optional(
      Type.Union(
        [Type.Literal(-1), Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4)],
        {
          description:
            "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
        },
      ),
    ),
    monthly_week_day: Type.Optional(
      Type.Union(
        [
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
          Type.Literal(7),
        ],
        {
          description:
            "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
        },
      ),
    ),
    repeat_interval: Type.Optional(
      Type.Integer({
        description:
          'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
      }),
    ),
    type: Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
      description: 'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
    }),
    weekly_days: Type.Optional(
      Type.String({
        description:
          'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
      }),
    ),
  },
  {
    ref: 'recurrence-webinar',
    description:
      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  },
)

export type RecurrenceWebinar = Static<typeof RecurrenceWebinarSchema>

export const TspGlobalDialInSchema = Type.Object(
  {
    audio_url: Type.Optional(
      Type.String({
        maxLength: 512,
        description:
          'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
      }),
    ),
  },
  { ref: 'tsp-global-dial-in' },
)

export type TspGlobalDialIn = Static<typeof TspGlobalDialInSchema>

export const AccountIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DeviceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FeedbackIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FromDateParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const GroupIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LoginTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('0'),
      Type.Literal('1'),
      Type.Literal('99'),
      Type.Literal('100'),
      Type.Literal('101'),
    ]),
  ),
)
export const McParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'false' }))),
)
export const MeetingIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const MeetingId4MetricsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MeetingId4RecordingParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MeetingIdNumberParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MeetingTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('scheduled'), Type.Literal('live'), Type.Literal('upcoming')], {
        default: 'live',
      }),
    ),
  ),
)
export const MeetingTypePastParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
        default: 'live',
      }),
    ),
  ),
)
export const MeetingTypePast2ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
        default: 'live',
      }),
    ),
  ),
)
export const MeetingTypePast3ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('past'), Type.Literal('pastOne'), Type.Literal('live')], {
        default: 'live',
      }),
    ),
  ),
)
export const MeetingUUIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MemberIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NextPageTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OccurrenceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageNumberParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 300,
          () => 'must be <= 300',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageSize4QosParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 10,
          () => 'must be <= 10',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ParticipantIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RecordingDeleteActionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('trash'), Type.Literal('delete')], { default: 'trash' }),
    ),
  ),
)
export const RecordingIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RegistrantIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RegistrantStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('pending'), Type.Literal('approved'), Type.Literal('denied')], {
        default: 'approved',
      }),
    ),
  ),
)
export const RoleIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SessionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TSPIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal(1), Type.Literal(2)])),
)
export const ToDateParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'date' })))
export const TrackingSourceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TransferEmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TransferMeetingParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const TransferRecordingParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const TransferWebinarParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const TrashParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const UserIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WebhookIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WebinarIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const WebinarId4MetricsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WebinarTypePastParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('past'), Type.Literal('live')], { default: 'live' })),
  ),
)
export const WebinarTypePast2ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('past'), Type.Literal('live')], { default: 'live' })),
  ),
)
export const WebinarUUIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ZoomRoomIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TrashTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'meeting_recordings' }))),
)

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
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ action: Type.Optional(Type.Literal('recover')) })),
      ),
    },
  },
  required: true,
  'x-examples': { 'application/json': { action: 'recover' } },
}
export const UpdateChannelBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
        ),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ name: Type.String({ description: 'A new name for the channel.' }) }),
        ),
      ),
    },
  },
  'x-examples': { 'application/json': { name: 'Share happiness channel' } },
}
export const UploadVBRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            file: Type.Optional(Type.String({ description: "Provide the file's path here." })),
          }),
        ),
      ),
    },
  },
}
