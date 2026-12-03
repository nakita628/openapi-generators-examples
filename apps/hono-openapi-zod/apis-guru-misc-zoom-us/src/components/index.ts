import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountSchema = z
  .object({
    email: z.string().meta({ description: "User's email address." }),
    first_name: z.string().meta({ description: "User's first name." }),
    last_name: z.string().meta({ description: "User's last name." }),
    options: z
      .object({
        billing_auto_renew: z
          .boolean()
          .meta({ description: 'Toggle whether automatic billing renewal is on or off.' })
          .exactOptional(),
        meeting_connector_list: z
          .array(z.string())
          .meta({
            description:
              'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
          })
          .exactOptional(),
        pay_mode: z
          .enum(['master', 'sub'])
          .default('master')
          .meta({
            description:
              'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
          })
          .exactOptional(),
        room_connector_list: z
          .array(z.string())
          .meta({
            description:
              'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
          })
          .exactOptional(),
        share_mc: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
          })
          .exactOptional(),
        share_rc: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account options object.' })
      .exactOptional(),
    password: z.string().meta({ description: "User's password." }),
    vanity_url: z.string().meta({ description: 'Account Vanity URL' }).exactOptional(),
  })
  .meta({
    description:
      "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AccountListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z
      .object({
        accounts: z
          .array(
            z.object({
              account_name: z.string().meta({ description: 'Account name.' }).exactOptional(),
              account_number: z
                .string()
                .meta({ description: 'Account Number of the account.' })
                .exactOptional(),
              account_type: z.string().meta({ description: 'Account type.' }).exactOptional(),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Account creation date and time.' })
                .exactOptional(),
              id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
              owner_email: z
                .string()
                .meta({ description: 'Account owner email.', examples: ['john.doe@zoom.us'] })
                .exactOptional(),
              seats: z.int().meta({ description: 'Account seats.' }).exactOptional(),
              subscription_end_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Account subscription end date and time.' })
                .exactOptional(),
              subscription_start_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Account subscription start date and time.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of Account objects.' })
          .exactOptional(),
      })
      .meta({ description: 'Account object in the account list.' }),
  )
  .meta({ description: 'List of Accounts.' })
  .meta({ ref: 'AccountList' })

export type AccountList = z.infer<typeof AccountListSchema>

export const AccountListItemSchema = z
  .object({
    accounts: z
      .array(
        z.object({
          account_name: z.string().meta({ description: 'Account name.' }).exactOptional(),
          account_number: z
            .string()
            .meta({ description: 'Account Number of the account.' })
            .exactOptional(),
          account_type: z.string().meta({ description: 'Account type.' }).exactOptional(),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Account creation date and time.' })
            .exactOptional(),
          id: z.string().meta({ description: 'Account ID.' }).exactOptional(),
          owner_email: z
            .string()
            .meta({ description: 'Account owner email.', examples: ['john.doe@zoom.us'] })
            .exactOptional(),
          seats: z.int().meta({ description: 'Account seats.' }).exactOptional(),
          subscription_end_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Account subscription end date and time.' })
            .exactOptional(),
          subscription_start_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Account subscription start date and time.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of Account objects.' })
      .exactOptional(),
  })
  .meta({ description: 'Account object in the account list.' })
  .meta({ ref: 'AccountListItem' })

export type AccountListItem = z.infer<typeof AccountListItemSchema>

export const AccountOptionsSchema = z
  .object({
    billing_auto_renew: z
      .boolean()
      .meta({ description: 'Toggle whether automatic billing renewal is on or off.' })
      .exactOptional(),
    meeting_connector_list: z
      .array(z.string())
      .meta({
        description:
          'Specify the IP addresses of the Meeting Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Meeting Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_mc` is set to `true`.',
      })
      .exactOptional(),
    pay_mode: z
      .enum(['master', 'sub'])
      .default('master')
      .meta({
        description:
          'Payee:<br>`master` - master account holder pays.<br>`sub` - Sub account holder pays.',
      })
      .exactOptional(),
    room_connector_list: z
      .array(z.string())
      .meta({
        description:
          'Specify the IP addresses of the Room Connectors that you would like to share with the sub account. Multiple values can be separated by comma. If no value is provided in this field, all the Room Connectors of a master account will be shared with the sub account.\n\n\n**Note:** This option can only be used if the value of `share_rc` is set to `true`.',
      })
      .exactOptional(),
    share_mc: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Enable/disable the option for a sub account to use shared [Meeting Connector(s)](https://support.zoom.us/hc/en-us/articles/201363093-Getting-Started-with-the-Meeting-Connector) that are set up by the master account. Meeting Connectors can only be used by On-prem users.',
      })
      .exactOptional(),
    share_rc: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Enable/disable the option for a sub account to use shared [Virtual Room Connector(s)](https://support.zoom.us/hc/en-us/articles/202134758-Getting-Started-With-Virtual-Room-Connector) that are set up by the master account. Virtual Room Connectors can only be used by On-prem users.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Account options object.' })
  .meta({ ref: 'AccountOptions' })

export type AccountOptions = z.infer<typeof AccountOptionsSchema>

export const AccountPlanSchema = z
  .object({
    hosts: z.int().meta({ description: 'Account plan number of hosts.' }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
      })
      .exactOptional(),
  })
  .meta({ description: 'Account plan object.' })
  .meta({ ref: 'AccountPlan' })

export type AccountPlan = z.infer<typeof AccountPlanSchema>

export const AccountPlanBaseRequiredSchema = z
  .object({
    hosts: z
      .int()
      .meta({
        description:
          'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
      }),
    type: z
      .string()
      .meta({
        description:
          'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
      }),
  })
  .meta({ description: 'Account base plan object.' })
  .meta({ ref: 'AccountPlanBaseRequired' })

export type AccountPlanBaseRequired = z.infer<typeof AccountPlanBaseRequiredSchema>

export const AccountPlanRequiredSchema = z
  .object({
    hosts: z.int().meta({ description: 'Number of hosts for this plan.' }),
    type: z
      .string()
      .meta({
        description:
          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
      }),
  })
  .meta({ description: 'Account plan object.' })
  .meta({ ref: 'AccountPlanRequired' })

export type AccountPlanRequired = z.infer<typeof AccountPlanRequiredSchema>

export const AccountPlansSchema = z
  .object({
    plan_audio: z
      .object({
        callout_countries: z
          .string()
          .meta({
            description:
              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
          })
          .exactOptional(),
        ddi_numbers: z.int().meta({ description: 'Dedicated dial-In numbers.' }).exactOptional(),
        premium_countries: z
          .string()
          .meta({
            description:
              'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
          })
          .exactOptional(),
        tollfree_countries: z
          .string()
          .meta({
            description:
              'Toll-free countries: multiple values should separated by a comma. For a list of allowed values, refer to the "ID" field in the [Toll Free Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#toll-free-countries) table.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type</a>.',
      })
      .exactOptional(),
    plan_base: z
      .object({
        hosts: z
          .int()
          .meta({
            description:
              'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
          }),
        type: z
          .string()
          .meta({
            description:
              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
      })
      .meta({ description: 'Account base plan object.' }),
    plan_large_meeting: z
      .array(
        z
          .object({
            hosts: z.int().meta({ description: 'Account plan number of hosts.' }).exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              })
              .exactOptional(),
          })
          .meta({ description: 'Account plan object.' }),
      )
      .meta({ description: 'Additional large meeting Plans.' })
      .exactOptional(),
    plan_phone: z
      .object({
        plan_base: z
          .object({
            callout_countries: z
              .string()
              .meta({
                description:
                  'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
              })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
              })
              .exactOptional(),
          })
          .meta({ description: 'Additional phone base plans.' })
          .exactOptional(),
        plan_calling: z
          .array(
            z.object({
              hosts: z.int().exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Additional phone calling plans.' })
          .exactOptional(),
        plan_number: z
          .array(
            z.object({
              hosts: z.int().exactOptional(),
              type: z
                .string()
                .meta({
                  description:
                    'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Additional phone number plans.' })
          .exactOptional(),
      })
      .meta({ description: 'Phone Plan Object' })
      .exactOptional(),
    plan_recording: z
      .string()
      .meta({ description: 'Additional cloud recording plan.' })
      .exactOptional(),
    plan_room_connector: z
      .object({
        hosts: z.int().meta({ description: 'Account plan number of hosts.' }).exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account plan object.' })
      .exactOptional(),
    plan_webinar: z
      .array(
        z
          .object({
            hosts: z.int().meta({ description: 'Account plan number of hosts.' }).exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
              })
              .exactOptional(),
          })
          .meta({ description: 'Account plan object.' }),
      )
      .meta({ description: 'Additional webinar plans.' })
      .exactOptional(),
    plan_zoom_rooms: z
      .object({
        hosts: z.int().meta({ description: 'Account plan number of hosts.' }).exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account plan object.' })
      .exactOptional(),
  })
  .meta({ description: 'Account Plans object.' })
  .meta({ ref: 'AccountPlans' })

export type AccountPlans = z.infer<typeof AccountPlansSchema>

export const AccountSettingsSchema = z
  .object({
    email_notification: z
      .object({
        alternative_host_reminder: z
          .boolean()
          .meta({
            description: 'Notify when an alternative host is set or removed from a meeting.',
          })
          .exactOptional(),
        cancel_meeting_reminder: z
          .boolean()
          .meta({ description: 'Notify the host and participants when a meeting is cancelled.' })
          .exactOptional(),
        cloud_recording_avaliable_reminder: z
          .boolean()
          .meta({ description: 'Notify host when cloud recording is available.' })
          .exactOptional(),
        jbh_reminder: z
          .boolean()
          .meta({ description: 'Notify the host when participants join the meeting before them.' })
          .exactOptional(),
        low_host_count_reminder: z
          .boolean()
          .meta({ description: 'Notify user when host licenses are running low.' })
          .exactOptional(),
        schedule_for_reminder: z
          .boolean()
          .meta({
            description:
              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Notification.' })
      .exactOptional(),
    feature: z
      .object({
        meeting_capacity: z
          .int()
          .meta({
            description:
              'Set the maximum number of participants a host can have in a single meeting.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Feature.' })
      .exactOptional(),
    in_meeting: z
      .object({
        alert_guest_join: z
          .boolean()
          .meta({ description: 'Identify guest participants in a meeting or webinar.' })
          .exactOptional(),
        allow_live_streaming: z
          .boolean()
          .meta({ description: 'Allow live streaming.' })
          .exactOptional(),
        allow_participants_to_rename: z
          .boolean()
          .meta({
            description:
              'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
          })
          .exactOptional(),
        allow_show_zoom_windows: z
          .boolean()
          .meta({ description: 'Show the Zoom desktop application when sharing screens. ' })
          .exactOptional(),
        annotation: z
          .boolean()
          .meta({
            description:
              'Allow participants to use annotation tools to add information to shared screens.',
          })
          .exactOptional(),
        anonymous_question_answer: z
          .boolean()
          .meta({ description: 'Allow an anonymous Q&A in a webinar.' })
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
              'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
          })
          .exactOptional(),
        auto_saving_chat: z
          .boolean()
          .meta({
            description:
              'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
          })
          .exactOptional(),
        breakout_room: z
          .boolean()
          .meta({
            description: 'Allow host to split meeting participants into separate, smaller rooms.',
          })
          .exactOptional(),
        chat: z
          .boolean()
          .meta({
            description:
              'Allow meeting participants to send a message that is visible to all participants.',
          })
          .exactOptional(),
        closed_caption: z
          .boolean()
          .meta({
            description:
              'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
          })
          .exactOptional(),
        co_host: z
          .boolean()
          .meta({ description: 'Allow the host to add co-hosts.' })
          .exactOptional(),
        custom_data_center_regions: z
          .boolean()
          .meta({
            description:
              'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
          })
          .exactOptional(),
        custom_live_streaming_service: z
          .boolean()
          .meta({ description: 'Custom live streaming.' })
          .exactOptional(),
        custom_service_instructions: z
          .string()
          .meta({ description: 'Custom service instructions.' })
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
        dscp_audio: z.int().min(1).max(63).meta({ description: 'DSCP audio.' }).exactOptional(),
        dscp_marking: z.boolean().meta({ description: 'DSCP marking.' }).exactOptional(),
        dscp_video: z.int().min(1).max(63).meta({ description: 'DSCP video.' }).exactOptional(),
        e2e_encryption: z
          .boolean()
          .meta({
            description:
              'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
          })
          .exactOptional(),
        entry_exit_chime: z
          .enum(['host', 'all', 'none'])
          .meta({
            description:
              'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
          })
          .exactOptional(),
        far_end_camera_control: z
          .boolean()
          .meta({
            description: 'Allow another user to take control of your camera during a meeting.',
          })
          .exactOptional(),
        feedback: z
          .boolean()
          .meta({
            description:
              'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
          })
          .exactOptional(),
        file_transfer: z
          .boolean()
          .meta({
            description:
              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
          })
          .exactOptional(),
        group_hd: z
          .boolean()
          .meta({
            description:
              'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
          })
          .exactOptional(),
        meeting_reactions: z
          .boolean()
          .meta({
            description:
              'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
          })
          .exactOptional(),
        original_audio: z
          .boolean()
          .meta({ description: 'Allow users to select original sound in their client settings.' })
          .exactOptional(),
        p2p_connetion: z
          .boolean()
          .meta({ description: 'Peer to peer connection while only two people are in a meeting.' })
          .exactOptional(),
        p2p_ports: z
          .boolean()
          .meta({ description: 'Peer to peer listening ports range.' })
          .exactOptional(),
        polling: z
          .boolean()
          .meta({ description: 'Add "Polls" to the meeting controls.' })
          .exactOptional(),
        ports_range: z
          .string()
          .default('')
          .meta({
            description:
              'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
          })
          .exactOptional(),
        post_meeting_feedback: z
          .boolean()
          .meta({ description: 'Display a thumbs up or down survey at the end of each meeting.' })
          .exactOptional(),
        private_chat: z
          .boolean()
          .meta({
            description:
              'Allow a meeting participant to send a private message to another participant.',
          })
          .exactOptional(),
        record_play_own_voice: z
          .boolean()
          .meta({ description: 'Record and play their own voice.' })
          .exactOptional(),
        remote_control: z
          .boolean()
          .meta({ description: 'Allow users to request remote control.' })
          .exactOptional(),
        request_permission_to_unmute: z
          .boolean()
          .meta({
            description:
              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
          })
          .exactOptional(),
        screen_sharing: z.boolean().meta({ description: 'Allow screen sharing.' }).exactOptional(),
        sending_default_email_invites: z
          .boolean()
          .meta({ description: 'Only show the default email when sending email invites.' })
          .exactOptional(),
        show_a_join_from_your_browser_link: z
          .boolean()
          .meta({
            description:
              'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
          })
          .exactOptional(),
        show_meeting_control_toolbar: z
          .boolean()
          .meta({ description: 'Always show the meeting control toolbar.' })
          .exactOptional(),
        stereo_audio: z
          .boolean()
          .meta({ description: 'Allow users to select stereo audio in their client settings.' })
          .exactOptional(),
        use_html_format_email: z
          .boolean()
          .meta({ description: 'Use HTML formatted email for the Outlook plugin.' })
          .exactOptional(),
        virtual_background: z
          .boolean()
          .meta({
            description:
              'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
          })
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
            enable: z.boolean().meta({ description: 'Enable virtual background.' }).exactOptional(),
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
                  name: z.string().meta({ description: 'File name.' }).exactOptional(),
                  size: z.string().meta({ description: 'File size.' }).exactOptional(),
                  type: z.string().meta({ description: 'File type.' }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings to manage virtual background.' })
          .exactOptional(),
        watermark: z
          .boolean()
          .meta({ description: 'Add a watermark when viewing a shared screen.' })
          .exactOptional(),
        webinar_question_answer: z
          .boolean()
          .meta({ description: 'Allow a Q&A in a webinar.' })
          .exactOptional(),
        whiteboard: z
          .boolean()
          .meta({
            description: 'Allow participants to share a whiteboard that includes annotation tools.',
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
        workplace_by_facebook: z
          .boolean()
          .meta({ description: 'Workplace by facebook.' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: In Meeting.' })
      .exactOptional(),
    integration: z
      .object({
        box: z
          .boolean()
          .meta({
            description:
              'Enable users who join a meeting from their mobile device to share content from their Box account.',
          })
          .exactOptional(),
        dropbox: z
          .boolean()
          .meta({
            description:
              'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
          })
          .exactOptional(),
        google_calendar: z
          .boolean()
          .meta({ description: 'Enable meetings to be scheduled using Google Calendar.' })
          .exactOptional(),
        google_drive: z
          .boolean()
          .meta({
            description:
              'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
          })
          .exactOptional(),
        kubi: z
          .boolean()
          .meta({
            description:
              'Enable users to control a connected Kubi device from within a Zoom meeting.',
          })
          .exactOptional(),
        microsoft_one_drive: z
          .boolean()
          .meta({
            description:
              'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Integration.' })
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
            value: z.string().meta({ description: 'Abbreviated country code.' }).exactOptional(),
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
              'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
          })
          .exactOptional(),
        allow_recovery_deleted_cloud_recordings: z
          .boolean()
          .meta({
            description:
              'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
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
                    description: 'Include in-meeting and/or in-webinar audio in the archive.',
                  })
                  .exactOptional(),
                cc_transcript_file: z
                  .boolean()
                  .meta({ description: 'Include closed caption or transcript in the archive.' })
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
              '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
          })
          .exactOptional(),
        auto_delete_cmr: z
          .boolean()
          .meta({
            description:
              'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
          })
          .exactOptional(),
        auto_delete_cmr_days: z
          .int()
          .meta({
            description:
              "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
          })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        cloud_recording: z
          .boolean()
          .meta({ description: 'Allow hosts to record and save the meeting in the cloud.' })
          .exactOptional(),
        cloud_recording_download: z
          .boolean()
          .meta({ description: 'Cloud recording downloads.' })
          .exactOptional(),
        cloud_recording_download_host: z
          .boolean()
          .meta({ description: 'Only the host can download cloud recordings.' })
          .exactOptional(),
        host_delete_cloud_recording: z
          .boolean()
          .meta({
            description:
              'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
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
            description: 'Allow hosts and participants to record the meeting using a local file.',
          })
          .exactOptional(),
        prevent_host_access_recording: z
          .boolean()
          .meta({
            description:
              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
          })
          .exactOptional(),
        record_audio_file: z
          .boolean()
          .meta({ description: 'Record an audio only file.' })
          .exactOptional(),
        record_gallery_view: z
          .boolean()
          .meta({ description: 'Record the gallery view with a shared screen.' })
          .exactOptional(),
        record_speaker_view: z
          .boolean()
          .meta({ description: 'Record the active speaker with a shared screen.' })
          .exactOptional(),
        recording_audio_transcript: z
          .boolean()
          .meta({
            description:
              'Automatically transcribe the audio of the meeting or webinar to the cloud.',
          })
          .exactOptional(),
        recording_disclaimer: z
          .boolean()
          .meta({ description: 'Show a disclaimer to participants before a recording starts\n' })
          .exactOptional(),
        recording_password_requirement: z
          .object({
            have_letter: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
              })
              .exactOptional(),
            have_number: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not password must contain at least one number(1, 2, 3..).',
              })
              .exactOptional(),
            have_special_character: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not password must contain at least one special character(!, @, #..).',
              })
              .exactOptional(),
            length: z
              .int()
              .max(10)
              .meta({ description: 'Minimum required length for the password.' })
              .exactOptional(),
            only_allow_numeric: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not password must contain only numeric characters.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
          })
          .exactOptional(),
        required_password_for_existing_cloud_recordings: z
          .boolean()
          .meta({ description: 'Require a passcode to access existing cloud recordings.' })
          .exactOptional(),
        save_chat_text: z
          .boolean()
          .meta({ description: 'Save the chat text from the meeting.' })
          .exactOptional(),
        show_timestamp: z
          .boolean()
          .meta({ description: 'Add a timestamp to the recording.' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Recording.' })
      .exactOptional(),
    schedule_meeting: z
      .object({
        audio_type: z
          .enum(['both', 'telephony', 'voip', 'thirdParty'])
          .default('both')
          .meta({
            description:
              'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({ description: 'Only Zoom users who are signed in can join meetings.' })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description: 'Only signed in users with a specified domain can join the meeting. ',
          })
          .exactOptional(),
        enforce_login_with_domains: z
          .boolean()
          .meta({ description: 'Only signed in users with a specific domain can join meetings.' })
          .exactOptional(),
        force_pmi_jbh_password: z
          .boolean()
          .meta({
            description:
              'Require a password for Personal Meetings if attendees can join before host.',
          })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start meetings with the host video on.' })
          .exactOptional(),
        join_before_host: z
          .boolean()
          .meta({ description: 'Allow participants to join the meeting before the host arrives.' })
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
                  'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
              })
              .exactOptional(),
            have_number: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
              })
              .exactOptional(),
            have_special_character: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, the password must have at least 1 special character (!,@,#...).',
              })
              .exactOptional(),
            have_upper_and_lower_characters: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, the password must include both uppercase and lowercase characters.',
              })
              .exactOptional(),
            length: z
              .int()
              .meta({
                description: 'The minimum length that the meeting/webinar password needs to have.',
              })
              .exactOptional(),
            only_allow_numeric: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, the password must only contain numbers and no other characters.',
              })
              .exactOptional(),
            weak_enhance_detection: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, users will be informed if the provided password is weak.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
          })
          .exactOptional(),
        not_store_meeting_topic: z
          .boolean()
          .meta({ description: 'Always display "Zoom Meeting" as the meeting topic.' })
          .exactOptional(),
        participant_video: z
          .boolean()
          .meta({
            description:
              'Start meetings with the participant video on. Participants can change this setting during the meeting.',
          })
          .exactOptional(),
        personal_meeting: z
          .boolean()
          .meta({
            description:
              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
          })
          .exactOptional(),
        require_password_for_instant_meetings: z
          .boolean()
          .meta({
            description:
              'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        require_password_for_pmi_meetings: z
          .enum(['jbh_only', 'all', 'none'])
          .meta({
            description:
              'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        require_password_for_scheduled_meetings: z
          .boolean()
          .meta({
            description: 'Require a password for meetings which have already been scheduled\n',
          })
          .exactOptional(),
        require_password_for_scheduling_new_meetings: z
          .boolean()
          .meta({
            description:
              'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
          })
          .exactOptional(),
        use_pmi_for_instant_meetings: z
          .boolean()
          .meta({ description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n' })
          .exactOptional(),
        use_pmi_for_scheduled_meetings: z
          .boolean()
          .meta({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Schedule Meeting.' })
      .exactOptional(),
    security: z
      .object({
        admin_change_name_pic: z
          .boolean()
          .meta({
            description: "Only account administrators can change a user's username and picture.",
          })
          .exactOptional(),
        hide_billing_info: z
          .boolean()
          .meta({ description: 'Hide billing information.' })
          .exactOptional(),
        import_photos_from_devices: z
          .boolean()
          .meta({ description: 'Allow users to import photos from a photo library on a  device.' })
          .exactOptional(),
        password_requirement: z
          .object({
            consecutive_characters_length: z
              .int()
              .meta({
                description:
                  '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
              })
              .exactOptional(),
            have_special_character: z
              .boolean()
              .meta({
                description:
                  'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
              })
              .exactOptional(),
            minimum_password_length: z
              .int()
              .min(8)
              .max(14)
              .meta({
                description:
                  'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
              })
              .exactOptional(),
            weak_enhance_detection: z
              .boolean()
              .meta({
                description:
                  'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
          })
          .exactOptional(),
        sign_again_period_for_inactivity_on_client: z
          .int()
          .meta({
            description:
              'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
          })
          .exactOptional(),
        sign_again_period_for_inactivity_on_web: z
          .int()
          .meta({
            description:
              'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
          })
          .exactOptional(),
        sign_in_with_two_factor_auth: z
          .enum(['all', 'group', 'role', 'none'])
          .meta({
            description:
              'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
          })
          .exactOptional(),
        sign_in_with_two_factor_auth_groups: z
          .array(z.string())
          .meta({
            description:
              'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
          })
          .exactOptional(),
        sign_in_with_two_factor_auth_roles: z
          .array(z.string())
          .meta({
            description:
              'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
      })
      .exactOptional(),
    telephony: z
      .object({
        audio_conference_info: z
          .string()
          .meta({ description: 'Third party audio conference info.' })
          .exactOptional(),
        telephony_regions: z
          .object({
            allowed_values: z
              .array(z.string())
              .meta({ description: 'Telephony region options provided by Zoom to select from.' })
              .exactOptional(),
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
              'Users can join the meeting using the existing third party audio configuration.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Telephony.' })
      .exactOptional(),
    tsp: z
      .object({
        call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
        call_out_countries: z
          .array(z.any())
          .meta({ description: 'Call Out Countries/Regions' })
          .exactOptional(),
        display_toll_free_numbers: z
          .boolean()
          .meta({ description: 'Display toll-free numbers' })
          .exactOptional(),
        show_international_numbers_link: z
          .boolean()
          .meta({ description: 'Show international numbers link on the invitation email' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: TSP.' })
      .exactOptional(),
    zoom_rooms: z
      .object({
        auto_start_stop_scheduled_meetings: z
          .boolean()
          .meta({ description: 'Automatic start and stop for scheduled meetings.' })
          .exactOptional(),
        cmr_for_instant_meeting: z
          .boolean()
          .meta({ description: 'Cloud recording for instant meetings.' })
          .exactOptional(),
        force_private_meeting: z
          .boolean()
          .meta({ description: 'Shift all meetings to private.' })
          .exactOptional(),
        hide_host_information: z
          .boolean()
          .meta({ description: 'Hide host and meeting ID from private meetings.' })
          .exactOptional(),
        list_meetings_with_calendar: z
          .boolean()
          .meta({ description: 'Display meeting list with calendar integration.' })
          .exactOptional(),
        start_airplay_manually: z
          .boolean()
          .meta({ description: 'Start AirPlay service manually.' })
          .exactOptional(),
        ultrasonic: z
          .boolean()
          .meta({ description: 'Automatic direct sharing using an ultrasonic proximity signal.' })
          .exactOptional(),
        upcoming_meeting_alert: z
          .boolean()
          .meta({ description: 'Upcoming meeting alert.' })
          .exactOptional(),
        weekly_system_restart: z
          .boolean()
          .meta({ description: 'Weekly system restart.' })
          .exactOptional(),
        zr_post_meeting_feedback: z
          .boolean()
          .meta({ description: 'Zoom Room post meeting feedback.' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Zoom Rooms.' })
      .exactOptional(),
  })
  .meta({ ref: 'AccountSettings' })

export type AccountSettings = z.infer<typeof AccountSettingsSchema>

export const AccountSettingsAuthenticationSchema = z
  .xor([
    z.object({
      authentication_options: z
        .array(
          z.object({
            default_option: z
              .boolean()
              .meta({ description: 'Authentication default option' })
              .exactOptional(),
            domains: z.string().meta({ description: 'Authentication domians' }).exactOptional(),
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
            visible: z.boolean().meta({ description: 'Authentication visible' }).exactOptional(),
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
            domains: z.string().meta({ description: 'Authentication domians' }).exactOptional(),
            id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
            name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
            type: z
              .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
              .meta({ description: 'Authentication type' })
              .exactOptional(),
            visible: z.boolean().meta({ description: 'Authentication visible' }).exactOptional(),
          }),
        )
        .exactOptional(),
      recording_authentication: z
        .boolean()
        .meta({ description: 'Only authenticated users can view cloud recordings' })
        .exactOptional(),
    }),
  ])
  .meta({ ref: 'AccountSettingsAuthentication' })

export type AccountSettingsAuthentication = z.infer<typeof AccountSettingsAuthenticationSchema>

export const AccountSettingsAuthenticationUpdateSchema = z
  .xor([
    z
      .object({
        authentication_option: z
          .object({
            action: z
              .enum(['update', 'delete', 'add'])
              .meta({
                description:
                  'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
              })
              .exactOptional(),
            default_option: z
              .boolean()
              .meta({
                description:
                  'Specify whether you would like to set this authentication option as the default option or not.',
              })
              .exactOptional(),
            domains: z
              .string()
              .meta({
                description:
                  'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description:
                  ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Unique name for the authentication option.' })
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
          })
          .meta({ description: 'Meeting Authentication Options' })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({
            description:
              'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      }),
    z
      .object({
        authentication_option: z
          .object({
            action: z
              .enum(['update', 'delete', 'add'])
              .meta({
                description:
                  'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
              })
              .exactOptional(),
            default_option: z
              .boolean()
              .meta({
                description:
                  'Specify whether you would like to set this authentication option as the default option or not.',
              })
              .exactOptional(),
            domains: z
              .string()
              .meta({
                description:
                  'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description:
                  ' Authentication ID. If you are creating an authentication profile, you do not need to provide this field. The id field will be generated in the response once this API request is completed successfully. You can also use the Get Account Settings API with query parameter set to `meeting_authentication` to list the authentication id.<br><br>\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Unique name for the authentication option.' })
              .exactOptional(),
            type: z
              .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
              .meta({
                description:
                  'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Specify the authentication options for this account.' })
          .exactOptional(),
        recording_authentication: z
          .boolean()
          .meta({
            description:
              'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
      }),
  ])
  .meta({ ref: 'AccountSettingsAuthenticationUpdate' })

export type AccountSettingsAuthenticationUpdate = z.infer<
  typeof AccountSettingsAuthenticationUpdateSchema
>

export const AccountSettingsEmailNotificationSchema = z
  .object({
    alternative_host_reminder: z
      .boolean()
      .meta({ description: 'Notify when an alternative host is set or removed from a meeting.' })
      .exactOptional(),
    cancel_meeting_reminder: z
      .boolean()
      .meta({ description: 'Notify the host and participants when a meeting is cancelled.' })
      .exactOptional(),
    cloud_recording_avaliable_reminder: z
      .boolean()
      .meta({ description: 'Notify host when cloud recording is available.' })
      .exactOptional(),
    jbh_reminder: z
      .boolean()
      .meta({ description: 'Notify the host when participants join the meeting before them.' })
      .exactOptional(),
    low_host_count_reminder: z
      .boolean()
      .meta({ description: 'Notify user when host licenses are running low.' })
      .exactOptional(),
    schedule_for_reminder: z
      .boolean()
      .meta({
        description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: Notification.' })
  .meta({ ref: 'AccountSettingsEmailNotification' })

export type AccountSettingsEmailNotification = z.infer<
  typeof AccountSettingsEmailNotificationSchema
>

export const AccountSettingsFeatureSchema = z
  .object({
    meeting_capacity: z
      .int()
      .meta({
        description: 'Set the maximum number of participants a host can have in a single meeting.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: Feature.' })
  .meta({ ref: 'AccountSettingsFeature' })

export type AccountSettingsFeature = z.infer<typeof AccountSettingsFeatureSchema>

export const AccountSettingsInMeetingSchema = z
  .object({
    alert_guest_join: z
      .boolean()
      .meta({ description: 'Identify guest participants in a meeting or webinar.' })
      .exactOptional(),
    allow_live_streaming: z
      .boolean()
      .meta({ description: 'Allow live streaming.' })
      .exactOptional(),
    allow_participants_to_rename: z
      .boolean()
      .meta({
        description:
          'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
      })
      .exactOptional(),
    allow_show_zoom_windows: z
      .boolean()
      .meta({ description: 'Show the Zoom desktop application when sharing screens. ' })
      .exactOptional(),
    annotation: z
      .boolean()
      .meta({
        description:
          'Allow participants to use annotation tools to add information to shared screens.',
      })
      .exactOptional(),
    anonymous_question_answer: z
      .boolean()
      .meta({ description: 'Allow an anonymous Q&A in a webinar.' })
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
          'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
      })
      .exactOptional(),
    auto_saving_chat: z
      .boolean()
      .meta({
        description:
          'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
      })
      .exactOptional(),
    breakout_room: z
      .boolean()
      .meta({
        description: 'Allow host to split meeting participants into separate, smaller rooms.',
      })
      .exactOptional(),
    chat: z
      .boolean()
      .meta({
        description:
          'Allow meeting participants to send a message that is visible to all participants.',
      })
      .exactOptional(),
    closed_caption: z
      .boolean()
      .meta({
        description:
          'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
      })
      .exactOptional(),
    co_host: z.boolean().meta({ description: 'Allow the host to add co-hosts.' }).exactOptional(),
    custom_data_center_regions: z
      .boolean()
      .meta({
        description:
          'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      })
      .exactOptional(),
    custom_live_streaming_service: z
      .boolean()
      .meta({ description: 'Custom live streaming.' })
      .exactOptional(),
    custom_service_instructions: z
      .string()
      .meta({ description: 'Custom service instructions.' })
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
    dscp_audio: z.int().min(1).max(63).meta({ description: 'DSCP audio.' }).exactOptional(),
    dscp_marking: z.boolean().meta({ description: 'DSCP marking.' }).exactOptional(),
    dscp_video: z.int().min(1).max(63).meta({ description: 'DSCP video.' }).exactOptional(),
    e2e_encryption: z
      .boolean()
      .meta({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      })
      .exactOptional(),
    entry_exit_chime: z
      .enum(['host', 'all', 'none'])
      .meta({
        description:
          'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
      })
      .exactOptional(),
    far_end_camera_control: z
      .boolean()
      .meta({ description: 'Allow another user to take control of your camera during a meeting.' })
      .exactOptional(),
    feedback: z
      .boolean()
      .meta({
        description:
          'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
      })
      .exactOptional(),
    file_transfer: z
      .boolean()
      .meta({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
      })
      .exactOptional(),
    group_hd: z
      .boolean()
      .meta({
        description:
          'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
      })
      .exactOptional(),
    meeting_reactions: z
      .boolean()
      .meta({
        description:
          'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
      })
      .exactOptional(),
    original_audio: z
      .boolean()
      .meta({ description: 'Allow users to select original sound in their client settings.' })
      .exactOptional(),
    p2p_connetion: z
      .boolean()
      .meta({ description: 'Peer to peer connection while only two people are in a meeting.' })
      .exactOptional(),
    p2p_ports: z
      .boolean()
      .meta({ description: 'Peer to peer listening ports range.' })
      .exactOptional(),
    polling: z
      .boolean()
      .meta({ description: 'Add "Polls" to the meeting controls.' })
      .exactOptional(),
    ports_range: z
      .string()
      .default('')
      .meta({
        description:
          'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
      })
      .exactOptional(),
    post_meeting_feedback: z
      .boolean()
      .meta({ description: 'Display a thumbs up or down survey at the end of each meeting.' })
      .exactOptional(),
    private_chat: z
      .boolean()
      .meta({
        description:
          'Allow a meeting participant to send a private message to another participant.',
      })
      .exactOptional(),
    record_play_own_voice: z
      .boolean()
      .meta({ description: 'Record and play their own voice.' })
      .exactOptional(),
    remote_control: z
      .boolean()
      .meta({ description: 'Allow users to request remote control.' })
      .exactOptional(),
    request_permission_to_unmute: z
      .boolean()
      .meta({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
      })
      .exactOptional(),
    screen_sharing: z.boolean().meta({ description: 'Allow screen sharing.' }).exactOptional(),
    sending_default_email_invites: z
      .boolean()
      .meta({ description: 'Only show the default email when sending email invites.' })
      .exactOptional(),
    show_a_join_from_your_browser_link: z
      .boolean()
      .meta({
        description:
          'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
      })
      .exactOptional(),
    show_meeting_control_toolbar: z
      .boolean()
      .meta({ description: 'Always show the meeting control toolbar.' })
      .exactOptional(),
    stereo_audio: z
      .boolean()
      .meta({ description: 'Allow users to select stereo audio in their client settings.' })
      .exactOptional(),
    use_html_format_email: z
      .boolean()
      .meta({ description: 'Use HTML formatted email for the Outlook plugin.' })
      .exactOptional(),
    virtual_background: z
      .boolean()
      .meta({
        description:
          'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
      })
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
        enable: z.boolean().meta({ description: 'Enable virtual background.' }).exactOptional(),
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
              name: z.string().meta({ description: 'File name.' }).exactOptional(),
              size: z.string().meta({ description: 'File size.' }).exactOptional(),
              type: z.string().meta({ description: 'File type.' }).exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Settings to manage virtual background.' })
      .exactOptional(),
    watermark: z
      .boolean()
      .meta({ description: 'Add a watermark when viewing a shared screen.' })
      .exactOptional(),
    webinar_question_answer: z
      .boolean()
      .meta({ description: 'Allow a Q&A in a webinar.' })
      .exactOptional(),
    whiteboard: z
      .boolean()
      .meta({
        description: 'Allow participants to share a whiteboard that includes annotation tools.',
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
    workplace_by_facebook: z
      .boolean()
      .meta({ description: 'Workplace by facebook.' })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: In Meeting.' })
  .meta({ ref: 'AccountSettingsInMeeting' })

export type AccountSettingsInMeeting = z.infer<typeof AccountSettingsInMeetingSchema>

export const AccountSettingsIntegrationSchema = z
  .object({
    box: z
      .boolean()
      .meta({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Box account.',
      })
      .exactOptional(),
    dropbox: z
      .boolean()
      .meta({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
      })
      .exactOptional(),
    google_calendar: z
      .boolean()
      .meta({ description: 'Enable meetings to be scheduled using Google Calendar.' })
      .exactOptional(),
    google_drive: z
      .boolean()
      .meta({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
      })
      .exactOptional(),
    kubi: z
      .boolean()
      .meta({
        description: 'Enable users to control a connected Kubi device from within a Zoom meeting.',
      })
      .exactOptional(),
    microsoft_one_drive: z
      .boolean()
      .meta({
        description:
          'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: Integration.' })
  .meta({ ref: 'AccountSettingsIntegration' })

export type AccountSettingsIntegration = z.infer<typeof AccountSettingsIntegrationSchema>

export const AccountSettingsRecordingSchema = z
  .object({
    account_user_access_recording: z
      .boolean()
      .meta({
        description:
          'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
      })
      .exactOptional(),
    allow_recovery_deleted_cloud_recordings: z
      .boolean()
      .meta({
        description:
          'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
      })
      .exactOptional(),
    archive: z
      .object({
        enable: z.boolean().meta({ description: 'Enable the archiving feature.' }).exactOptional(),
        settings: z
          .object({
            audio_file: z
              .boolean()
              .meta({ description: 'Include in-meeting and/or in-webinar audio in the archive.' })
              .exactOptional(),
            cc_transcript_file: z
              .boolean()
              .meta({ description: 'Include closed caption or transcript in the archive.' })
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
              .meta({ description: 'Include in-meeting and/or in-webinar video in the archive.' })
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
          '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
      })
      .exactOptional(),
    auto_delete_cmr: z
      .boolean()
      .meta({
        description:
          'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
      })
      .exactOptional(),
    auto_delete_cmr_days: z
      .int()
      .meta({
        description:
          "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
      })
      .exactOptional(),
    auto_recording: z
      .enum(['local', 'cloud', 'none'])
      .meta({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      })
      .exactOptional(),
    cloud_recording: z
      .boolean()
      .meta({ description: 'Allow hosts to record and save the meeting in the cloud.' })
      .exactOptional(),
    cloud_recording_download: z
      .boolean()
      .meta({ description: 'Cloud recording downloads.' })
      .exactOptional(),
    cloud_recording_download_host: z
      .boolean()
      .meta({ description: 'Only the host can download cloud recordings.' })
      .exactOptional(),
    host_delete_cloud_recording: z
      .boolean()
      .meta({
        description:
          'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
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
        description: 'Allow hosts and participants to record the meeting using a local file.',
      })
      .exactOptional(),
    prevent_host_access_recording: z
      .boolean()
      .meta({
        description:
          'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
      })
      .exactOptional(),
    record_audio_file: z
      .boolean()
      .meta({ description: 'Record an audio only file.' })
      .exactOptional(),
    record_gallery_view: z
      .boolean()
      .meta({ description: 'Record the gallery view with a shared screen.' })
      .exactOptional(),
    record_speaker_view: z
      .boolean()
      .meta({ description: 'Record the active speaker with a shared screen.' })
      .exactOptional(),
    recording_audio_transcript: z
      .boolean()
      .meta({
        description: 'Automatically transcribe the audio of the meeting or webinar to the cloud.',
      })
      .exactOptional(),
    recording_disclaimer: z
      .boolean()
      .meta({ description: 'Show a disclaimer to participants before a recording starts\n' })
      .exactOptional(),
    recording_password_requirement: z
      .object({
        have_letter: z
          .boolean()
          .meta({
            description:
              'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
          })
          .exactOptional(),
        have_number: z
          .boolean()
          .meta({
            description:
              'Indicates whether or not password must contain at least one number(1, 2, 3..).',
          })
          .exactOptional(),
        have_special_character: z
          .boolean()
          .meta({
            description:
              'Indicates whether or not password must contain at least one special character(!, @, #..).',
          })
          .exactOptional(),
        length: z
          .int()
          .max(10)
          .meta({ description: 'Minimum required length for the password.' })
          .exactOptional(),
        only_allow_numeric: z
          .boolean()
          .meta({
            description: 'Indicates whether or not password must contain only numeric characters.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
      })
      .exactOptional(),
    required_password_for_existing_cloud_recordings: z
      .boolean()
      .meta({ description: 'Require a passcode to access existing cloud recordings.' })
      .exactOptional(),
    save_chat_text: z
      .boolean()
      .meta({ description: 'Save the chat text from the meeting.' })
      .exactOptional(),
    show_timestamp: z
      .boolean()
      .meta({ description: 'Add a timestamp to the recording.' })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: Recording.' })
  .meta({ ref: 'AccountSettingsRecording' })

export type AccountSettingsRecording = z.infer<typeof AccountSettingsRecordingSchema>

export const AccountSettingsRecordingAuthenticationUpdateSchema = z
  .object({
    authentication_option: z
      .object({
        action: z.enum(['update', 'add', 'delete']).exactOptional(),
        default_option: z.boolean().exactOptional(),
        domains: z.string().exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        type: z.enum(['internally', 'enforce_login', 'enforce_login_with_domains']).exactOptional(),
      })
      .exactOptional(),
    recording_authentication: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'Only authenticated users can view cloud recordings\nThe viewers need to authenticate prior to viewing the cloud recordings, hosts can choose one of the authentication methods when sharing a cloud recording.',
  })
  .meta({ ref: 'AccountSettingsRecordingAuthenticationUpdate' })

export type AccountSettingsRecordingAuthenticationUpdate = z.infer<
  typeof AccountSettingsRecordingAuthenticationUpdateSchema
>

export const AccountSettingsScheduleMeetingSchema = z
  .object({
    audio_type: z
      .enum(['both', 'telephony', 'voip', 'thirdParty'])
      .default('both')
      .meta({
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
      })
      .exactOptional(),
    enforce_login: z
      .boolean()
      .meta({ description: 'Only Zoom users who are signed in can join meetings.' })
      .exactOptional(),
    enforce_login_domains: z
      .string()
      .meta({ description: 'Only signed in users with a specified domain can join the meeting. ' })
      .exactOptional(),
    enforce_login_with_domains: z
      .boolean()
      .meta({ description: 'Only signed in users with a specific domain can join meetings.' })
      .exactOptional(),
    force_pmi_jbh_password: z
      .boolean()
      .meta({
        description: 'Require a password for Personal Meetings if attendees can join before host.',
      })
      .exactOptional(),
    host_video: z
      .boolean()
      .meta({ description: 'Start meetings with the host video on.' })
      .exactOptional(),
    join_before_host: z
      .boolean()
      .meta({ description: 'Allow participants to join the meeting before the host arrives.' })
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
              'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
          })
          .exactOptional(),
        have_number: z
          .boolean()
          .meta({
            description:
              'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
          })
          .exactOptional(),
        have_special_character: z
          .boolean()
          .meta({
            description:
              'If set to `true`, the password must have at least 1 special character (!,@,#...).',
          })
          .exactOptional(),
        have_upper_and_lower_characters: z
          .boolean()
          .meta({
            description:
              'If set to `true`, the password must include both uppercase and lowercase characters.',
          })
          .exactOptional(),
        length: z
          .int()
          .meta({
            description: 'The minimum length that the meeting/webinar password needs to have.',
          })
          .exactOptional(),
        only_allow_numeric: z
          .boolean()
          .meta({
            description:
              'If set to `true`, the password must only contain numbers and no other characters.',
          })
          .exactOptional(),
        weak_enhance_detection: z
          .boolean()
          .meta({
            description:
              'If set to `true`, users will be informed if the provided password is weak.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
      })
      .exactOptional(),
    not_store_meeting_topic: z
      .boolean()
      .meta({ description: 'Always display "Zoom Meeting" as the meeting topic.' })
      .exactOptional(),
    participant_video: z
      .boolean()
      .meta({
        description:
          'Start meetings with the participant video on. Participants can change this setting during the meeting.',
      })
      .exactOptional(),
    personal_meeting: z
      .boolean()
      .meta({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      })
      .exactOptional(),
    require_password_for_instant_meetings: z
      .boolean()
      .meta({
        description:
          'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      })
      .exactOptional(),
    require_password_for_pmi_meetings: z
      .enum(['jbh_only', 'all', 'none'])
      .meta({
        description:
          'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      })
      .exactOptional(),
    require_password_for_scheduled_meetings: z
      .boolean()
      .meta({ description: 'Require a password for meetings which have already been scheduled\n' })
      .exactOptional(),
    require_password_for_scheduling_new_meetings: z
      .boolean()
      .meta({
        description:
          'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
      })
      .exactOptional(),
    use_pmi_for_instant_meetings: z
      .boolean()
      .meta({ description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n' })
      .exactOptional(),
    use_pmi_for_scheduled_meetings: z
      .boolean()
      .meta({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: Schedule Meeting.' })
  .meta({ ref: 'AccountSettingsScheduleMeeting' })

export type AccountSettingsScheduleMeeting = z.infer<typeof AccountSettingsScheduleMeetingSchema>

export const AccountSettingsSecuritySchema = z
  .object({
    admin_change_name_pic: z
      .boolean()
      .meta({
        description: "Only account administrators can change a user's username and picture.",
      })
      .exactOptional(),
    hide_billing_info: z
      .boolean()
      .meta({ description: 'Hide billing information.' })
      .exactOptional(),
    import_photos_from_devices: z
      .boolean()
      .meta({ description: 'Allow users to import photos from a photo library on a  device.' })
      .exactOptional(),
    password_requirement: z
      .object({
        consecutive_characters_length: z
          .int()
          .meta({
            description:
              '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
          })
          .exactOptional(),
        have_special_character: z
          .boolean()
          .meta({
            description:
              'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
          })
          .exactOptional(),
        minimum_password_length: z
          .int()
          .min(8)
          .max(14)
          .meta({
            description:
              'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
          })
          .exactOptional(),
        weak_enhance_detection: z
          .boolean()
          .meta({
            description:
              'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
      })
      .exactOptional(),
    sign_again_period_for_inactivity_on_client: z
      .int()
      .meta({
        description:
          'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
      })
      .exactOptional(),
    sign_again_period_for_inactivity_on_web: z
      .int()
      .meta({
        description:
          'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
      })
      .exactOptional(),
    sign_in_with_two_factor_auth: z
      .enum(['all', 'group', 'role', 'none'])
      .meta({
        description:
          'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
      })
      .exactOptional(),
    sign_in_with_two_factor_auth_groups: z
      .array(z.string())
      .meta({
        description:
          'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
      })
      .exactOptional(),
    sign_in_with_two_factor_auth_roles: z
      .array(z.string())
      .meta({
        description:
          'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
  })
  .meta({ ref: 'AccountSettingsSecurity' })

export type AccountSettingsSecurity = z.infer<typeof AccountSettingsSecuritySchema>

export const AccountSettingsTSPSchema = z
  .object({
    call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
    call_out_countries: z
      .array(z.any())
      .meta({ description: 'Call Out Countries/Regions' })
      .exactOptional(),
    display_toll_free_numbers: z
      .boolean()
      .meta({ description: 'Display toll-free numbers' })
      .exactOptional(),
    show_international_numbers_link: z
      .boolean()
      .meta({ description: 'Show international numbers link on the invitation email' })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: TSP.' })
  .meta({ ref: 'AccountSettingsTSP' })

export type AccountSettingsTSP = z.infer<typeof AccountSettingsTSPSchema>

export const AccountSettingsTelephonySchema = z
  .object({
    audio_conference_info: z
      .string()
      .meta({ description: 'Third party audio conference info.' })
      .exactOptional(),
    telephony_regions: z
      .object({
        allowed_values: z
          .array(z.string())
          .meta({ description: 'Telephony region options provided by Zoom to select from.' })
          .exactOptional(),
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
          'Users can join the meeting using the existing third party audio configuration.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: Telephony.' })
  .meta({ ref: 'AccountSettingsTelephony' })

export type AccountSettingsTelephony = z.infer<typeof AccountSettingsTelephonySchema>

export const AccountSettingsUpdateTelephonySchema = z
  .object({
    audio_conference_info: z
      .string()
      .meta({ description: 'Third party audio conference info.' })
      .exactOptional(),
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
          'Users can join the meeting using the existing third party audio configuration.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings Update: Telephony.' })
  .meta({ ref: 'AccountSettingsUpdateTelephony' })

export type AccountSettingsUpdateTelephony = z.infer<typeof AccountSettingsUpdateTelephonySchema>

export const AccountSettingsZoomRoomsSchema = z
  .object({
    auto_start_stop_scheduled_meetings: z
      .boolean()
      .meta({ description: 'Automatic start and stop for scheduled meetings.' })
      .exactOptional(),
    cmr_for_instant_meeting: z
      .boolean()
      .meta({ description: 'Cloud recording for instant meetings.' })
      .exactOptional(),
    force_private_meeting: z
      .boolean()
      .meta({ description: 'Shift all meetings to private.' })
      .exactOptional(),
    hide_host_information: z
      .boolean()
      .meta({ description: 'Hide host and meeting ID from private meetings.' })
      .exactOptional(),
    list_meetings_with_calendar: z
      .boolean()
      .meta({ description: 'Display meeting list with calendar integration.' })
      .exactOptional(),
    start_airplay_manually: z
      .boolean()
      .meta({ description: 'Start AirPlay service manually.' })
      .exactOptional(),
    ultrasonic: z
      .boolean()
      .meta({ description: 'Automatic direct sharing using an ultrasonic proximity signal.' })
      .exactOptional(),
    upcoming_meeting_alert: z
      .boolean()
      .meta({ description: 'Upcoming meeting alert.' })
      .exactOptional(),
    weekly_system_restart: z
      .boolean()
      .meta({ description: 'Weekly system restart.' })
      .exactOptional(),
    zr_post_meeting_feedback: z
      .boolean()
      .meta({ description: 'Zoom Room post meeting feedback.' })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: Zoom Rooms.' })
  .meta({ ref: 'AccountSettingsZoomRooms' })

export type AccountSettingsZoomRooms = z.infer<typeof AccountSettingsZoomRoomsSchema>

export const AccountUpdateSettingsSchema = z
  .object({
    email_notification: z
      .object({
        alternative_host_reminder: z
          .boolean()
          .meta({
            description: 'Notify when an alternative host is set or removed from a meeting.',
          })
          .exactOptional(),
        cancel_meeting_reminder: z
          .boolean()
          .meta({ description: 'Notify the host and participants when a meeting is cancelled.' })
          .exactOptional(),
        cloud_recording_avaliable_reminder: z
          .boolean()
          .meta({ description: 'Notify host when cloud recording is available.' })
          .exactOptional(),
        jbh_reminder: z
          .boolean()
          .meta({ description: 'Notify the host when participants join the meeting before them.' })
          .exactOptional(),
        low_host_count_reminder: z
          .boolean()
          .meta({ description: 'Notify user when host licenses are running low.' })
          .exactOptional(),
        schedule_for_reminder: z
          .boolean()
          .meta({
            description:
              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Notification.' })
      .exactOptional(),
    feature: z
      .object({
        meeting_capacity: z
          .int()
          .meta({
            description:
              'Set the maximum number of participants a host can have in a single meeting.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Feature.' })
      .exactOptional(),
    in_meeting: z
      .object({
        alert_guest_join: z
          .boolean()
          .meta({ description: 'Identify guest participants in a meeting or webinar.' })
          .exactOptional(),
        allow_live_streaming: z
          .boolean()
          .meta({ description: 'Allow live streaming.' })
          .exactOptional(),
        allow_participants_to_rename: z
          .boolean()
          .meta({
            description:
              'If the value of this field is set to `true`, meeting participants and webinar panelists can be allowed to rename themselves during a meeting or a webinar.\n',
          })
          .exactOptional(),
        allow_show_zoom_windows: z
          .boolean()
          .meta({ description: 'Show the Zoom desktop application when sharing screens. ' })
          .exactOptional(),
        annotation: z
          .boolean()
          .meta({
            description:
              'Allow participants to use annotation tools to add information to shared screens.',
          })
          .exactOptional(),
        anonymous_question_answer: z
          .boolean()
          .meta({ description: 'Allow an anonymous Q&A in a webinar.' })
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
              'Enable users to see and add contacts to the "auto-answer group" in the chat contact list. Any call from members of this group will automatically be answered.',
          })
          .exactOptional(),
        auto_saving_chat: z
          .boolean()
          .meta({
            description:
              'Automatically save all in-meeting chats so that the host does not need to manually save the chat transcript after the meeting starts.',
          })
          .exactOptional(),
        breakout_room: z
          .boolean()
          .meta({
            description: 'Allow host to split meeting participants into separate, smaller rooms.',
          })
          .exactOptional(),
        chat: z
          .boolean()
          .meta({
            description:
              'Allow meeting participants to send a message that is visible to all participants.',
          })
          .exactOptional(),
        closed_caption: z
          .boolean()
          .meta({
            description:
              'Allow a host to type closed captions. Enable a host to assign a participant or third party device to add closed captions. ',
          })
          .exactOptional(),
        co_host: z
          .boolean()
          .meta({ description: 'Allow the host to add co-hosts.' })
          .exactOptional(),
        custom_data_center_regions: z
          .boolean()
          .meta({
            description:
              'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
          })
          .exactOptional(),
        custom_live_streaming_service: z
          .boolean()
          .meta({ description: 'Custom live streaming.' })
          .exactOptional(),
        custom_service_instructions: z
          .string()
          .meta({ description: 'Custom service instructions.' })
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
        dscp_audio: z.int().min(1).max(63).meta({ description: 'DSCP audio.' }).exactOptional(),
        dscp_marking: z.boolean().meta({ description: 'DSCP marking.' }).exactOptional(),
        dscp_video: z.int().min(1).max(63).meta({ description: 'DSCP video.' }).exactOptional(),
        e2e_encryption: z
          .boolean()
          .meta({
            description:
              'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
          })
          .exactOptional(),
        entry_exit_chime: z
          .enum(['host', 'all', 'none'])
          .meta({
            description:
              'Play sound when participants join or leave.<br>`host` - Heard by host only.<br>`all` - Heard by host and all attendees.<br>`none` - Disable.',
          })
          .exactOptional(),
        far_end_camera_control: z
          .boolean()
          .meta({
            description: 'Allow another user to take control of your camera during a meeting.',
          })
          .exactOptional(),
        feedback: z
          .boolean()
          .meta({
            description:
              'Add a "Feedback" tab to the Windows Settings or Mac Preferences dialog. Enable users to provide feedback to Zoom at the end of the meeting.',
          })
          .exactOptional(),
        file_transfer: z
          .boolean()
          .meta({
            description:
              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled on the account or not.',
          })
          .exactOptional(),
        group_hd: z
          .boolean()
          .meta({
            description:
              'Activate higher quality video for host and participants.\nPlease note: This will use more bandwidth.',
          })
          .exactOptional(),
        meeting_reactions: z
          .boolean()
          .meta({
            description:
              'Enable or disable meeting reactions. <br>\n`true`: Allow meeting participants to communicate without interrupting by reacting with an emoji that shows on their video.<br>\n`false`: Do not enable meeting reactions.',
          })
          .exactOptional(),
        original_audio: z
          .boolean()
          .meta({ description: 'Allow users to select original sound in their client settings.' })
          .exactOptional(),
        p2p_connetion: z
          .boolean()
          .meta({ description: 'Peer to peer connection while only two people are in a meeting.' })
          .exactOptional(),
        p2p_ports: z
          .boolean()
          .meta({ description: 'Peer to peer listening ports range.' })
          .exactOptional(),
        polling: z
          .boolean()
          .meta({ description: 'Add "Polls" to the meeting controls.' })
          .exactOptional(),
        ports_range: z
          .string()
          .default('')
          .meta({
            description:
              'The listening ports range, separated by a comma (ex 55,56). The ports range must be between 1 to 65535.',
          })
          .exactOptional(),
        post_meeting_feedback: z
          .boolean()
          .meta({ description: 'Display a thumbs up or down survey at the end of each meeting.' })
          .exactOptional(),
        private_chat: z
          .boolean()
          .meta({
            description:
              'Allow a meeting participant to send a private message to another participant.',
          })
          .exactOptional(),
        record_play_own_voice: z
          .boolean()
          .meta({ description: 'Record and play their own voice.' })
          .exactOptional(),
        remote_control: z
          .boolean()
          .meta({ description: 'Allow users to request remote control.' })
          .exactOptional(),
        request_permission_to_unmute: z
          .boolean()
          .meta({
            description:
              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the account or not.',
          })
          .exactOptional(),
        screen_sharing: z.boolean().meta({ description: 'Allow screen sharing.' }).exactOptional(),
        sending_default_email_invites: z
          .boolean()
          .meta({ description: 'Only show the default email when sending email invites.' })
          .exactOptional(),
        show_a_join_from_your_browser_link: z
          .boolean()
          .meta({
            description:
              'If the value of this field is set to `true`, you will allow participants to join a meeting directly from their browser and bypass the Zoom application download process. This is a workaround for participants who are unable to download, install, or run applications. Note that the meeting experience from the browser is limited.',
          })
          .exactOptional(),
        show_meeting_control_toolbar: z
          .boolean()
          .meta({ description: 'Always show the meeting control toolbar.' })
          .exactOptional(),
        stereo_audio: z
          .boolean()
          .meta({ description: 'Allow users to select stereo audio in their client settings.' })
          .exactOptional(),
        use_html_format_email: z
          .boolean()
          .meta({ description: 'Use HTML formatted email for the Outlook plugin.' })
          .exactOptional(),
        virtual_background: z
          .boolean()
          .meta({
            description:
              'Allow users to replace their background with any selected image. Choose or upload an image in the Zoom desktop application settings.',
          })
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
            enable: z.boolean().meta({ description: 'Enable virtual background.' }).exactOptional(),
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
                  name: z.string().meta({ description: 'File name.' }).exactOptional(),
                  size: z.string().meta({ description: 'File size.' }).exactOptional(),
                  type: z.string().meta({ description: 'File type.' }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings to manage virtual background.' })
          .exactOptional(),
        watermark: z
          .boolean()
          .meta({ description: 'Add a watermark when viewing a shared screen.' })
          .exactOptional(),
        webinar_question_answer: z
          .boolean()
          .meta({ description: 'Allow a Q&A in a webinar.' })
          .exactOptional(),
        whiteboard: z
          .boolean()
          .meta({
            description: 'Allow participants to share a whiteboard that includes annotation tools.',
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
        workplace_by_facebook: z
          .boolean()
          .meta({ description: 'Workplace by facebook.' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: In Meeting.' })
      .exactOptional(),
    integration: z
      .object({
        box: z
          .boolean()
          .meta({
            description:
              'Enable users who join a meeting from their mobile device to share content from their Box account.',
          })
          .exactOptional(),
        dropbox: z
          .boolean()
          .meta({
            description:
              'Enable users who join a meeting from their mobile device to share content from their Dropbox account.',
          })
          .exactOptional(),
        google_calendar: z
          .boolean()
          .meta({ description: 'Enable meetings to be scheduled using Google Calendar.' })
          .exactOptional(),
        google_drive: z
          .boolean()
          .meta({
            description:
              'Enable users who join a meeting from their mobile device to share content from their Google Drive.',
          })
          .exactOptional(),
        kubi: z
          .boolean()
          .meta({
            description:
              'Enable users to control a connected Kubi device from within a Zoom meeting.',
          })
          .exactOptional(),
        microsoft_one_drive: z
          .boolean()
          .meta({
            description:
              'Enable users who join a meeting from their mobile device to share content from their Microsoft OneDrive account.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Integration.' })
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
            value: z.string().meta({ description: 'Abbreviated country code.' }).exactOptional(),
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
              'Cloud recordings are only accessible to account members. People outside of your organization cannot open links that provide access to cloud recordings.',
          })
          .exactOptional(),
        allow_recovery_deleted_cloud_recordings: z
          .boolean()
          .meta({
            description:
              'Allow recovery of deleted cloud recordings from trash. \nIf the value of this field is set to `true`, deleted cloud recordings will be kept in trash for 30 days after deletion and can be recovered within that period. ',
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
                    description: 'Include in-meeting and/or in-webinar audio in the archive.',
                  })
                  .exactOptional(),
                cc_transcript_file: z
                  .boolean()
                  .meta({ description: 'Include closed caption or transcript in the archive.' })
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
              '[Archiving solution](https://support.zoom.us/hc/en-us/articles/360050431572-Archiving-Meeting-and-Webinar-data) settings. This setting can only be used if you have been granted with archiving solution access by the Zoom support team.',
          })
          .exactOptional(),
        auto_delete_cmr: z
          .boolean()
          .meta({
            description:
              'Allow Zoom to permanantly delete recordings automatically after a specified number of days.',
          })
          .exactOptional(),
        auto_delete_cmr_days: z
          .int()
          .meta({
            description:
              "When `auto_delete_cmr` function is 'true' this value will set the number of days before the auto deletion of cloud recordings.",
          })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        cloud_recording: z
          .boolean()
          .meta({ description: 'Allow hosts to record and save the meeting in the cloud.' })
          .exactOptional(),
        cloud_recording_download: z
          .boolean()
          .meta({ description: 'Cloud recording downloads.' })
          .exactOptional(),
        cloud_recording_download_host: z
          .boolean()
          .meta({ description: 'Only the host can download cloud recordings.' })
          .exactOptional(),
        host_delete_cloud_recording: z
          .boolean()
          .meta({
            description:
              'If the value of this field is set to `true`, hosts will be able to delete the recordings. If this option is set to `false`, the recordings cannot be deleted by the host and only admin can delete them.\n',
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
            description: 'Allow hosts and participants to record the meeting using a local file.',
          })
          .exactOptional(),
        prevent_host_access_recording: z
          .boolean()
          .meta({
            description:
              'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
          })
          .exactOptional(),
        record_audio_file: z
          .boolean()
          .meta({ description: 'Record an audio only file.' })
          .exactOptional(),
        record_gallery_view: z
          .boolean()
          .meta({ description: 'Record the gallery view with a shared screen.' })
          .exactOptional(),
        record_speaker_view: z
          .boolean()
          .meta({ description: 'Record the active speaker with a shared screen.' })
          .exactOptional(),
        recording_audio_transcript: z
          .boolean()
          .meta({
            description:
              'Automatically transcribe the audio of the meeting or webinar to the cloud.',
          })
          .exactOptional(),
        recording_disclaimer: z
          .boolean()
          .meta({ description: 'Show a disclaimer to participants before a recording starts\n' })
          .exactOptional(),
        recording_password_requirement: z
          .object({
            have_letter: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not password must contain at least one alphabetical letter (a, b, c..).',
              })
              .exactOptional(),
            have_number: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not password must contain at least one number(1, 2, 3..).',
              })
              .exactOptional(),
            have_special_character: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not password must contain at least one special character(!, @, #..).',
              })
              .exactOptional(),
            length: z
              .int()
              .max(10)
              .meta({ description: 'Minimum required length for the password.' })
              .exactOptional(),
            only_allow_numeric: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not password must contain only numeric characters.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This object represents the minimum password requirements set for recordings via Account Recording Settings.',
          })
          .exactOptional(),
        required_password_for_existing_cloud_recordings: z
          .boolean()
          .meta({ description: 'Require a passcode to access existing cloud recordings.' })
          .exactOptional(),
        save_chat_text: z
          .boolean()
          .meta({ description: 'Save the chat text from the meeting.' })
          .exactOptional(),
        show_timestamp: z
          .boolean()
          .meta({ description: 'Add a timestamp to the recording.' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Recording.' })
      .exactOptional(),
    schedule_meeting: z
      .object({
        audio_type: z
          .enum(['both', 'telephony', 'voip', 'thirdParty'])
          .default('both')
          .meta({
            description:
              'Determine how participants can join the audio portion of the meeting.<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - 3rd party audio conference.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({ description: 'Only Zoom users who are signed in can join meetings.' })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description: 'Only signed in users with a specified domain can join the meeting. ',
          })
          .exactOptional(),
        enforce_login_with_domains: z
          .boolean()
          .meta({ description: 'Only signed in users with a specific domain can join meetings.' })
          .exactOptional(),
        force_pmi_jbh_password: z
          .boolean()
          .meta({
            description:
              'Require a password for Personal Meetings if attendees can join before host.',
          })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start meetings with the host video on.' })
          .exactOptional(),
        join_before_host: z
          .boolean()
          .meta({ description: 'Allow participants to join the meeting before the host arrives.' })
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
                  'If set to `true`, the password must contain at least 1 letter (such as a,b,c...).\n',
              })
              .exactOptional(),
            have_number: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, the password must contain at least 1 number (such as 1,2,3...).',
              })
              .exactOptional(),
            have_special_character: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, the password must have at least 1 special character (!,@,#...).',
              })
              .exactOptional(),
            have_upper_and_lower_characters: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, the password must include both uppercase and lowercase characters.',
              })
              .exactOptional(),
            length: z
              .int()
              .meta({
                description: 'The minimum length that the meeting/webinar password needs to have.',
              })
              .exactOptional(),
            only_allow_numeric: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, the password must only contain numbers and no other characters.',
              })
              .exactOptional(),
            weak_enhance_detection: z
              .boolean()
              .meta({
                description:
                  'If set to `true`, users will be informed if the provided password is weak.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Account wide meeting/webinar [password requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
          })
          .exactOptional(),
        not_store_meeting_topic: z
          .boolean()
          .meta({ description: 'Always display "Zoom Meeting" as the meeting topic.' })
          .exactOptional(),
        participant_video: z
          .boolean()
          .meta({
            description:
              'Start meetings with the participant video on. Participants can change this setting during the meeting.',
          })
          .exactOptional(),
        personal_meeting: z
          .boolean()
          .meta({
            description:
              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
          })
          .exactOptional(),
        require_password_for_instant_meetings: z
          .boolean()
          .meta({
            description:
              'Require a password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        require_password_for_pmi_meetings: z
          .enum(['jbh_only', 'all', 'none'])
          .meta({
            description:
              'Require a password for a meeting held using Personal Meeting ID (PMI) This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        require_password_for_scheduled_meetings: z
          .boolean()
          .meta({
            description: 'Require a password for meetings which have already been scheduled\n',
          })
          .exactOptional(),
        require_password_for_scheduling_new_meetings: z
          .boolean()
          .meta({
            description:
              'Require a password when scheduling new meetings. This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
          })
          .exactOptional(),
        use_pmi_for_instant_meetings: z
          .boolean()
          .meta({ description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n' })
          .exactOptional(),
        use_pmi_for_scheduled_meetings: z
          .boolean()
          .meta({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Schedule Meeting.' })
      .exactOptional(),
    security: z
      .object({
        admin_change_name_pic: z
          .boolean()
          .meta({
            description: "Only account administrators can change a user's username and picture.",
          })
          .exactOptional(),
        hide_billing_info: z
          .boolean()
          .meta({ description: 'Hide billing information.' })
          .exactOptional(),
        import_photos_from_devices: z
          .boolean()
          .meta({ description: 'Allow users to import photos from a photo library on a  device.' })
          .exactOptional(),
        password_requirement: z
          .object({
            consecutive_characters_length: z
              .int()
              .meta({
                description:
                  '\nSpecify the max length of consecutive characters(abcde...) that can be used in a password.\nIf you set the value of this field to `0`, no restriction will be applied on consecutive characters. \n\nIf you would like to set this restriction, you can specify a number between 4 and 8 that define the maximum allowed length for consecutive characters in a password.\n\nThe max allowed length will be `n-1` where `n` refers to the value you provide for this field.  For instance, if you provide `4` as the value, there can only be a maximum of `3` consecutive characters in a password(example: abc1x@8fdh).',
              })
              .exactOptional(),
            have_special_character: z
              .boolean()
              .meta({
                description:
                  'If the value of this field is set to `true`, the password must have at least one special character(!, @, #...).',
              })
              .exactOptional(),
            minimum_password_length: z
              .int()
              .min(8)
              .max(14)
              .meta({
                description:
                  'Specify a minimum length for the password. The password length can be from a minimum of 9 characters, up to 14 characters. If you provide `0` as the value of this field, this field will be disabled and not be used and the basic password length requirement (minimum of 8 characters) will be applied for the requirement.',
              })
              .exactOptional(),
            weak_enhance_detection: z
              .boolean()
              .meta({
                description:
                  'If the value of this field is set to `true`, user passwords will have to pass detection through a weak password dictionary in case hackers use simple passwords to sign in to your users’ accounts.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "This object refers to the [enhanced password rules](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) that allows Zoom account admins and owners to apply extra requiremets to the users' Zoom login password. ",
          })
          .exactOptional(),
        sign_again_period_for_inactivity_on_client: z
          .int()
          .meta({
            description:
              'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Client app after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Client. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`45`: 45 minutes<br>\n`60`: 60 minutes<br>\n`90`: 90 minutes<br>\n`120`: 120 minutes\n',
          })
          .exactOptional(),
        sign_again_period_for_inactivity_on_web: z
          .int()
          .meta({
            description:
              'Settings for User Sign In interval requirements after a period of inactivity. If enabled, this setting forces automatic logout of users in Zoom Web Portal after a set amount of time. <br>\n\nIf this setting is disabled, the value of this field will be `0`. If the setting is enabled, the value of this field will indicate the **period of inactivity** in minutes after which, an inactive user will be automatically logged out of the Zoom Web Portal. The value for the period of inactivity can be one of the following:<br>\n\n`5`: 5 minutes<br>\n`10`: 10 minutes<br>\n`15`: 15 minutes<br>\n`30`: 30 minutes<br>\n`60`: 60 minutes<br>\n`120`: 120 minutes\n\n    \n\n',
          })
          .exactOptional(),
        sign_in_with_two_factor_auth: z
          .enum(['all', 'group', 'role', 'none'])
          .meta({
            description:
              'Settings for 2FA( [two factor authentication](https://support.zoom.us/hc/en-us/articles/360038247071) ). The value can be one of the following:\n`all`: Two factor authentication will be enabled for all users in the account.<br>\n`none`: Two factor authentication is disabled.<br>\n`group`: Two factor authentication will be enabled for users belonging to specific groups. If 2FA is enabled for certain groups, the group IDs of the group(s) will be provided in the `sign_in_with_two_factor_auth_groups` field.<br>\n`role`: Two factor authentication will be enabled only for users assigned with specific roles in the account. If 2FA is enabled for specific roles, the role IDs will be provided in the\n`sign_in_with_two_factor_auth_roles` field.\n',
          })
          .exactOptional(),
        sign_in_with_two_factor_auth_groups: z
          .array(z.string())
          .meta({
            description:
              'This field contains group IDs of groups that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `group`',
          })
          .exactOptional(),
        sign_in_with_two_factor_auth_roles: z
          .array(z.string())
          .meta({
            description:
              'This field contains role IDs of roles that have 2FA enabled. This field is only returned if the value of `sign_in_with_two_factor_auth` is `role`.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          '[Security settings](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_bf8a25f6-9a66-447a-befd-f02ed3404f89) of an Account.',
      })
      .exactOptional(),
    telephony: z
      .object({
        audio_conference_info: z
          .string()
          .meta({ description: 'Third party audio conference info.' })
          .exactOptional(),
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
              'Users can join the meeting using the existing third party audio configuration.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings Update: Telephony.' })
      .exactOptional(),
    tsp: z
      .object({
        call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
        call_out_countries: z
          .array(z.any())
          .meta({ description: 'Call Out Countries/Regions' })
          .exactOptional(),
        display_toll_free_numbers: z
          .boolean()
          .meta({ description: 'Display toll-free numbers' })
          .exactOptional(),
        show_international_numbers_link: z
          .boolean()
          .meta({ description: 'Show international numbers link on the invitation email' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: TSP.' })
      .exactOptional(),
    zoom_rooms: z
      .object({
        auto_start_stop_scheduled_meetings: z
          .boolean()
          .meta({ description: 'Automatic start and stop for scheduled meetings.' })
          .exactOptional(),
        cmr_for_instant_meeting: z
          .boolean()
          .meta({ description: 'Cloud recording for instant meetings.' })
          .exactOptional(),
        force_private_meeting: z
          .boolean()
          .meta({ description: 'Shift all meetings to private.' })
          .exactOptional(),
        hide_host_information: z
          .boolean()
          .meta({ description: 'Hide host and meeting ID from private meetings.' })
          .exactOptional(),
        list_meetings_with_calendar: z
          .boolean()
          .meta({ description: 'Display meeting list with calendar integration.' })
          .exactOptional(),
        start_airplay_manually: z
          .boolean()
          .meta({ description: 'Start AirPlay service manually.' })
          .exactOptional(),
        ultrasonic: z
          .boolean()
          .meta({ description: 'Automatic direct sharing using an ultrasonic proximity signal.' })
          .exactOptional(),
        upcoming_meeting_alert: z
          .boolean()
          .meta({ description: 'Upcoming meeting alert.' })
          .exactOptional(),
        weekly_system_restart: z
          .boolean()
          .meta({ description: 'Weekly system restart.' })
          .exactOptional(),
        zr_post_meeting_feedback: z
          .boolean()
          .meta({ description: 'Zoom Room post meeting feedback.' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: Zoom Rooms.' })
      .exactOptional(),
  })
  .meta({ ref: 'AccountUpdateSettings' })

export type AccountUpdateSettings = z.infer<typeof AccountUpdateSettingsSchema>

export const BillingContactSchema = z
  .object({
    address: z.string().meta({ description: "Billing Contact's address." }).exactOptional(),
    apt: z.string().meta({ description: "Billing Contact's apartment/suite." }).exactOptional(),
    city: z.string().meta({ description: "Billing Contact's city." }).exactOptional(),
    country: z.string().meta({ description: "Billing Contact's country." }).exactOptional(),
    email: z.string().meta({ description: "Billing Contact's email address." }).exactOptional(),
    first_name: z.string().meta({ description: "Billing Contact's first name." }).exactOptional(),
    last_name: z.string().meta({ description: "Billing Contact's last name." }).exactOptional(),
    phone_number: z
      .string()
      .meta({ description: "Billing Contact's phone number." })
      .exactOptional(),
    state: z.string().meta({ description: "Billing Contact's state." }).exactOptional(),
    zip: z.string().meta({ description: "Billing Contact's zip/postal code." }).exactOptional(),
  })
  .meta({ description: 'Billing Contact object.' })
  .meta({ ref: 'BillingContact' })

export type BillingContact = z.infer<typeof BillingContactSchema>

export const BillingContactRequiredSchema = z
  .object({
    address: z.string().meta({ description: "Billing Contact's address." }),
    apt: z.string().meta({ description: "Billing Contact's apartment/suite." }).exactOptional(),
    city: z.string().meta({ description: "Billing Contact's city." }),
    country: z
      .string()
      .meta({
        description:
          "Billing Contact's Country [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) in abbreviated format.",
      }),
    email: z.string().meta({ description: "Billing Contact's email address." }),
    first_name: z.string().meta({ description: "Billing Contact's first name." }),
    last_name: z.string().meta({ description: "Billing Contact's last name." }),
    phone_number: z.string().meta({ description: "Billing Contact's phone number." }),
    state: z.string().meta({ description: "Billing Contact's state." }),
    zip: z.string().meta({ description: "Billing Contact's zip/postal code." }),
  })
  .meta({ description: 'Billing Contact object.' })
  .meta({ ref: 'BillingContactRequired' })

export type BillingContactRequired = z.infer<typeof BillingContactRequiredSchema>

export const ChannelSchema = z
  .object({
    id: z.string().meta({ description: 'Channel Id.' }).exactOptional(),
    name: z.string().max(128).meta({ description: 'Name of the channel.' }).exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description:
          'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
  })
  .meta({ ref: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const CloudArchivedFilesSchema = z
  .strictObject({
    archive_files: z
      .array(
        z.union([
          z.strictObject({
            download_url: z
              .string()
              .meta({
                description:
                  'The URL where the archived file can be downloaded. To download the archived file of a meeting or a webinar hosted in your account, create a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example. Example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{Your-JWT}}`.<br>If a user has authorized and installed your OAuth app that supports archiving, use the user’s [OAuth access token(https://marketplace.zoom.us/docs/guides/auth/oauth) to download the file.<br>For example: `https://{{base-domain}}/rec/archive/download/xxx?access_token={{ OAuth Access Token }}`.',
              }),
            file_extension: z
              .string()
              .meta({ description: 'The file extension of the recording.' }),
            file_size: z.int().meta({ description: 'The file size of the recording.' }),
            file_type: z
              .string()
              .meta({
                description:
                  'The file type of the recording. The value of this field could be one of the following:`MP4`: Video file of the recording.<br>`M4A`: Audio-only file of the recording.<br>`TRANSCRIPT`: Transcription file of the recording in VTT format.<br>`CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
              }),
            id: z.string().meta({ description: 'The unique identifier of the archived file.' }),
            recording_type: z
              .string()
              .meta({
                description:
                  'The value of this field can be one of the following:* `shared_screen_with_speaker_view(CC)`* `shared_screen_with_speaker_view`* `shared_screen_with_gallery_view`* `speaker_view`* `gallery_view`* `shared_screen`* `audio_only`* `audio_transcript`* `chat_file`,* `active_speaker`* `host_video`. See [Managing and sharing cloud recordings](https://support.zoom.us/hc/en-us/articles/205347605-Managing-and-sharing-cloud-recordings#h_9898497b-e736-4980-a749-d55608f10773) for details.',
              }),
            status: z.string().meta({ description: 'Status of the archived file.' }),
          }),
        ]),
      )
      .meta({ description: 'An explanation about the purpose of this instance.' }),
    duration: z.int().meta({ description: 'The duration.' }),
    host_id: z
      .string()
      .meta({ description: 'The ID of the user who set as the host of the meeting.' }),
    id: z
      .int()
      .meta({
        description: 'The Meeting ID, also known as the meeting number in long (int64) format.',
      }),
    recording_count: z
      .int()
      .meta({
        description: 'Number of recording files returned in the response of this API call.',
      }),
    start_time: z.iso.datetime({ offset: true }).meta({ description: 'Meeting start time.' }),
    timezone: z.string().meta({ description: 'Timezone to format the meeting start time.' }),
    topic: z.string().meta({ description: 'The meeting topic.' }),
    total_size: z.int().meta({ description: 'Total size of the archive.' }),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
      .meta({
        description:
          'The meeting type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
      }),
    uuid: z
      .string()
      .meta({
        description:
          'The Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
      }),
  })
  .meta({ ref: 'CloudArchivedFiles' })

export type CloudArchivedFiles = z.infer<typeof CloudArchivedFilesSchema>

export const CreateWebinarSettingsSchema = z
  .object({
    allow_multiple_devices: z
      .boolean()
      .meta({ description: 'Allow attendees to join from multiple devices.' })
      .exactOptional(),
    alternative_hosts: z
      .string()
      .meta({ description: 'Alternative host emails or IDs. Multiple values separated by comma.' })
      .exactOptional(),
    approval_type: z
      .union([z.literal(0), z.literal(1), z.literal(2)])
      .default(2)
      .meta({
        description:
          'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      })
      .exactOptional(),
    attendees_and_panelists_reminder_email_notification: z
      .object({
        enable: z
          .boolean()
          .meta({
            description:
              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
          })
          .exactOptional(),
        type: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Send reminder email to attendees and panelists.' })
      .exactOptional(),
    audio: z
      .enum(['both', 'telephony', 'voip'])
      .default('both')
      .meta({
        description: 'Determine how participants can join the audio portion of the meeting.',
      })
      .exactOptional(),
    authentication_domains: z
      .string()
      .meta({
        description:
          'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
      })
      .exactOptional(),
    authentication_option: z
      .string()
      .meta({
        description:
          'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
      })
      .exactOptional(),
    auto_recording: z
      .enum(['local', 'cloud', 'none'])
      .default('none')
      .meta({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      })
      .exactOptional(),
    close_registration: z
      .boolean()
      .meta({ description: 'Close registration after event date.' })
      .exactOptional(),
    contact_email: z
      .string()
      .meta({ description: 'Contact email for registration' })
      .exactOptional(),
    contact_name: z.string().meta({ description: 'Contact name for registration' }).exactOptional(),
    email_language: z
      .string()
      .meta({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      })
      .exactOptional(),
    enforce_login: z
      .boolean()
      .meta({
        description:
          'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
      })
      .exactOptional(),
    enforce_login_domains: z
      .string()
      .meta({
        description:
          'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
      })
      .exactOptional(),
    follow_up_absentees_email_notification: z
      .object({
        enable: z
          .boolean()
          .meta({
            description:
              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
          })
          .exactOptional(),
        type: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Send follow-up email to absentees.' })
      .exactOptional(),
    follow_up_attendees_email_notification: z
      .object({
        enable: z
          .boolean()
          .meta({
            description:
              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
          })
          .exactOptional(),
        type: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Send follow-up email to attendees.' })
      .exactOptional(),
    global_dial_in_countries: z
      .array(z.string())
      .meta({ description: 'List of global dial-in countries' })
      .exactOptional(),
    hd_video: z
      .boolean()
      .default(false)
      .meta({ description: 'Default to HD video.' })
      .exactOptional(),
    host_video: z
      .boolean()
      .meta({ description: 'Start video when host joins webinar.' })
      .exactOptional(),
    meeting_authentication: z
      .boolean()
      .meta({
        description:
          'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
      })
      .exactOptional(),
    on_demand: z
      .boolean()
      .default(false)
      .meta({ description: 'Make the webinar on-demand' })
      .exactOptional(),
    panelists_invitation_email_notification: z
      .boolean()
      .meta({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      })
      .exactOptional(),
    panelists_video: z
      .boolean()
      .meta({ description: 'Start video when panelists join webinar.' })
      .exactOptional(),
    post_webinar_survey: z
      .boolean()
      .meta({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      })
      .exactOptional(),
    practice_session: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable practice session.' })
      .exactOptional(),
    question_and_answer: z
      .object({
        allow_anonymous_questions: z
          .boolean()
          .meta({
            description:
              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
          })
          .exactOptional(),
        answer_questions: z
          .enum(['only', 'all'])
          .meta({
            description:
              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
          })
          .exactOptional(),
        attendees_can_comment: z
          .boolean()
          .meta({
            description:
              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
          })
          .exactOptional(),
        attendees_can_upvote: z
          .boolean()
          .meta({
            description:
              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
          })
          .exactOptional(),
        enable: z
          .boolean()
          .meta({
            description:
              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
          })
          .exactOptional(),
      })
      .meta({
        description:
          "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
      })
      .exactOptional(),
    registrants_email_notification: z
      .boolean()
      .meta({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      })
      .exactOptional(),
    registrants_restrict_number: z
      .int()
      .min(0)
      .max(20000)
      .default(0)
      .meta({
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
      })
      .exactOptional(),
    registration_type: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .default(1)
      .meta({
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
      })
      .exactOptional(),
    show_share_button: z
      .boolean()
      .meta({ description: 'Show social share buttons on the registration page.' })
      .exactOptional(),
    survey_url: z
      .string()
      .meta({ description: 'Survey url for post webinar survey' })
      .exactOptional(),
  })
  .meta({ description: 'Create Webinar settings.' })
  .meta({ ref: 'CreateWebinarSettings' })

export type CreateWebinarSettings = z.infer<typeof CreateWebinarSettingsSchema>

export const CustomQuestionSchema = z
  .object({ title: z.string().exactOptional(), value: z.string().exactOptional() })
  .meta({ description: 'Custom Question.' })
  .meta({ ref: 'CustomQuestion' })

export type CustomQuestion = z.infer<typeof CustomQuestionSchema>

export const DateTimeSchema = z
  .object({
    from: z.iso.date().meta({ description: 'Start Date.' }).exactOptional(),
    to: z.iso.date().meta({ description: 'End Date.' }).exactOptional(),
  })
  .meta({ description: 'DateTime Object.' })
  .meta({ ref: 'DateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const DeviceSchema = z
  .object({
    encryption: z
      .enum(['auto', 'yes', 'no'])
      .meta({ description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.' }),
    ip: z.string().meta({ description: 'Device IP.' }),
    name: z.string().max(64).meta({ description: 'Device name.' }),
    protocol: z
      .enum(['H.323', 'SIP'])
      .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
  })
  .meta({ description: 'The H.323/SIP device object.' })
  .meta({ ref: 'Device' })

export type Device = z.infer<typeof DeviceSchema>

export const DeviceListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      devices: z
        .array(
          z.intersection(
            z.object({ id: z.string().meta({ description: 'Device ID.' }).exactOptional() }),
            z
              .object({
                encryption: z
                  .enum(['auto', 'yes', 'no'])
                  .meta({
                    description:
                      'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                  }),
                ip: z.string().meta({ description: 'Device IP.' }),
                name: z.string().max(64).meta({ description: 'Device name.' }),
                protocol: z
                  .enum(['H.323', 'SIP'])
                  .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
              })
              .meta({ description: 'The H.323/SIP device object.' }),
          ),
        )
        .meta({ description: 'List of H.323/SIP Device objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of H.323/SIP Devices.' })
  .meta({ ref: 'DeviceList' })

export type DeviceList = z.infer<typeof DeviceListSchema>

export const DomainsListSchema = z
  .object({
    domains: z
      .array(
        z.object({
          domain: z.string().meta({ description: 'Domain name.' }).exactOptional(),
          status: z.string().meta({ description: 'Domain status.' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of managed domain objects.' })
      .exactOptional(),
    total_records: z.int().meta({ description: 'Total records.' }).exactOptional(),
  })
  .meta({ description: 'List of managed domains.' })
  .meta({ ref: 'DomainsList' })

export type DomainsList = z.infer<typeof DomainsListSchema>

export const GroupSchema = z
  .object({
    name: z.string().meta({ description: 'Group name.' }).exactOptional(),
    total_members: z
      .int()
      .meta({ description: 'Total number of members in this group.' })
      .exactOptional(),
  })
  .meta({ description: 'Group object.' })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const GroupListSchema = z
  .object({
    groups: z
      .array(
        z.intersection(
          z.object({ id: z.string().meta({ description: 'Group ID.' }).exactOptional() }),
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
  .meta({ description: 'List of Groups.' })
  .meta({ ref: 'GroupList' })

export type GroupList = z.infer<typeof GroupListSchema>

export const GroupMemberSchema = z
  .object({
    email: z.string().meta({ description: 'User email.' }).exactOptional(),
    first_name: z.string().meta({ description: 'User first name.' }).exactOptional(),
    id: z.string().meta({ description: 'User ID.' }).exactOptional(),
    last_name: z.string().meta({ description: 'User last name.' }).exactOptional(),
    type: z
      .int()
      .meta({ description: 'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem' })
      .exactOptional(),
  })
  .meta({ description: 'Group member object.' })
  .meta({ ref: 'GroupMember' })

export type GroupMember = z.infer<typeof GroupMemberSchema>

export const GroupMemberListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      members: z
        .array(
          z
            .object({
              email: z.string().meta({ description: 'User email.' }).exactOptional(),
              first_name: z.string().meta({ description: 'User first name.' }).exactOptional(),
              id: z.string().meta({ description: 'User ID.' }).exactOptional(),
              last_name: z.string().meta({ description: 'User last name.' }).exactOptional(),
              type: z
                .int()
                .meta({
                  description: 'User type.<br>\n`1` - Basic<br> `2` - Licensed<br> \n`3` - On-prem',
                })
                .exactOptional(),
            })
            .meta({ description: 'Group member object.' }),
        )
        .meta({ description: 'List of Group member objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of Group Members.' })
  .meta({ ref: 'GroupMemberList' })

export type GroupMemberList = z.infer<typeof GroupMemberListSchema>

export const GroupUserSettingsAuthenticationSchema = z
  .xor([
    z.object({
      authentication_options: z
        .array(
          z.object({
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
            visible: z.boolean().meta({ description: 'Authentication visible' }).exactOptional(),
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
            domains: z.string().meta({ description: 'Authentication domians' }).exactOptional(),
            id: z.string().meta({ description: 'Authentication id' }).exactOptional(),
            name: z.string().meta({ description: 'Authentication name' }).exactOptional(),
            type: z
              .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
              .meta({ description: 'Authentication type' })
              .exactOptional(),
            visible: z.boolean().meta({ description: 'Authentication visible' }).exactOptional(),
          }),
        )
        .meta({ description: 'Authentication Options' })
        .exactOptional(),
      recording_authentication: z
        .boolean()
        .meta({ description: 'Only authenticated users can view cloud recordings' })
        .exactOptional(),
    }),
  ])
  .meta({ ref: 'GroupUserSettingsAuthentication' })

export type GroupUserSettingsAuthentication = z.infer<typeof GroupUserSettingsAuthenticationSchema>

export const GroupUserSettingsAuthenticationUpdateSchema = z
  .xor([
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
  ])
  .meta({ ref: 'GroupUserSettingsAuthenticationUpdate' })

export type GroupUserSettingsAuthenticationUpdate = z.infer<
  typeof GroupUserSettingsAuthenticationUpdateSchema
>

export const IMGroupSchema = z
  .intersection(
    z
      .object({
        name: z.string().meta({ description: 'Group name.' }).exactOptional(),
        total_members: z
          .int()
          .meta({ description: 'Total number of members in this group.' })
          .exactOptional(),
      })
      .meta({ description: 'Group object.' }),
    z.object({
      search_by_account: z
        .boolean()
        .meta({ description: 'Members can search for others under same account.' })
        .exactOptional(),
      search_by_domain: z
        .boolean()
        .meta({ description: 'Members can search for others in the same email domain.' })
        .exactOptional(),
      search_by_ma_account: z
        .boolean()
        .meta({
          description:
            'Members can search for others under same master account - including all sub accounts.',
        })
        .exactOptional(),
      type: z
        .enum(['normal', 'shared', 'restricted'])
        .default('normal')
        .meta({
          description:
            'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'IM group object.' })
  .meta({ ref: 'IMGroup' })

export type IMGroup = z.infer<typeof IMGroupSchema>

export const IMGroupListSchema = z
  .intersection(
    z.object({
      total_records: z
        .int()
        .meta({ description: 'Total number of records returned.' })
        .exactOptional(),
    }),
    z.object({
      groups: z
        .array(
          z.intersection(
            z.object({ id: z.string().meta({ description: 'IM group ID.' }).exactOptional() }),
            z
              .intersection(
                z
                  .object({
                    name: z.string().meta({ description: 'Group name.' }).exactOptional(),
                    total_members: z
                      .int()
                      .meta({ description: 'Total number of members in this group.' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Group object.' }),
                z.object({
                  search_by_account: z
                    .boolean()
                    .meta({ description: 'Members can search for others under same account.' })
                    .exactOptional(),
                  search_by_domain: z
                    .boolean()
                    .meta({
                      description: 'Members can search for others in the same email domain.',
                    })
                    .exactOptional(),
                  search_by_ma_account: z
                    .boolean()
                    .meta({
                      description:
                        'Members can search for others under same master account - including all sub accounts.',
                    })
                    .exactOptional(),
                  type: z
                    .enum(['normal', 'shared', 'restricted'])
                    .default('normal')
                    .meta({
                      description:
                        'IM Group types:<br>`normal` - Only members can see the other members in the group. Other people can search for members in the group.<br>`shared` - Everyone in the account can see the group and members. <br>`restricted` - No one except group members can see the group or search for other group members. ',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'IM group object.' }),
          ),
        )
        .meta({ description: 'List of group objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of IM Groups.' })
  .meta({ ref: 'IMGroupList' })

export type IMGroupList = z.infer<typeof IMGroupListSchema>

export const MeetingSchema = z
  .object({
    agenda: z.string().meta({ description: 'Meeting description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Meeting duration (minutes). Used for scheduled meetings only.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .default(1)
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .enum(['1', '2', '3', '4', '5', '6', '7'])
          .default('1')
          .meta({
            description:
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .object({
        allow_multiple_devices: z
          .boolean()
          .meta({
            description:
              'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          })
          .exactOptional(),
        alternative_hosts: z
          .string()
          .meta({
            description:
              "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
          })
          .exactOptional(),
        alternative_hosts_email_notification: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
          })
          .exactOptional(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          })
          .exactOptional(),
        approved_or_denied_countries_or_regions: z
          .object({
            approved_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can join this meeting. ',
              })
              .exactOptional(),
            denied_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can not join this meeting. ',
              })
              .exactOptional(),
            enable: z
              .boolean()
              .meta({
                description:
                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
              })
              .exactOptional(),
            method: z
              .enum(['approve', 'deny'])
              .meta({
                description:
                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Approve or block users from specific regions/countries from joining this meeting. \n',
          })
          .exactOptional(),
        audio: z
          .enum(['both', 'telephony', 'voip'])
          .default('both')
          .meta({
            description:
              'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({
            description:
              'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
          })
          .exactOptional(),
        authentication_exception: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'Email address of the participant.' })
                .exactOptional(),
              name: z.string().meta({ description: 'Name of the participant.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'The participants added here will receive unique meeting invite links and bypass authentication.',
          })
          .exactOptional(),
        authentication_name: z
          .string()
          .meta({
            description:
              'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
          })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({ description: 'Meeting authentication option id.' })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('none')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        breakout_room: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
              })
              .exactOptional(),
            rooms: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'Name of the breakout room.' })
                    .exactOptional(),
                  participants: z
                    .array(z.string())
                    .meta({
                      description:
                        'Email addresses of the participants who are to be assigned to the breakout room.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Create room(s).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
          })
          .exactOptional(),
        close_registration: z
          .boolean()
          .default(false)
          .meta({ description: 'Close registration after event date' })
          .exactOptional(),
        cn_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in China.' })
          .exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Contact email for registration' })
          .exactOptional(),
        contact_name: z
          .string()
          .meta({ description: 'Contact name for registration' })
          .exactOptional(),
        custom_keys: z
          .array(
            z.object({
              key: z
                .string()
                .max(64)
                .meta({ description: 'Custom key associated with the user.' })
                .exactOptional(),
              value: z
                .string()
                .max(256)
                .meta({ description: 'Value of the custom key associated with the user.' })
                .exactOptional(),
            }),
          )
          .max(10)
          .meta({ description: 'Custom keys and values assigned to the meeting.' })
          .exactOptional(),
        encryption_type: z
          .enum(['enhanced_encryption', 'e2ee'])
          .meta({
            description:
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({
            description:
              'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description:
              'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          })
          .exactOptional(),
        global_dial_in_countries: z
          .array(z.string())
          .meta({ description: 'List of global dial-in countries' })
          .exactOptional(),
        global_dial_in_numbers: z
          .array(
            z.object({
              city: z
                .string()
                .meta({ description: 'City of the number, if any. For example, Chicago.' })
                .exactOptional(),
              country: z
                .string()
                .meta({ description: 'Country code. For example, BR.' })
                .exactOptional(),
              country_name: z
                .string()
                .meta({ description: 'Full name of country. For example, Brazil.' })
                .exactOptional(),
              number: z
                .string()
                .meta({ description: 'Phone number. For example, +1 2332357613.' })
                .exactOptional(),
              type: z
                .enum(['toll', 'tollfree'])
                .meta({ description: 'Type of number. ' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Global Dial-in Countries/Regions' })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start video when the host joins the meeting.' })
          .exactOptional(),
        in_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in India.' })
          .exactOptional(),
        jbh_time: z
          .union([z.literal(0), z.literal(5), z.literal(10)])
          .meta({
            description:
              'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
          })
          .exactOptional(),
        join_before_host: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
          })
          .exactOptional(),
        language_interpretation: z
          .object({
            enable: z.boolean().exactOptional(),
            interpreters: z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the interpreter.' })
                    .exactOptional(),
                  languages: z
                    .string()
                    .meta({
                      description:
                        'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information associated with the interpreter.' })
              .exactOptional(),
          })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({ description: '`true`- Only authenticated users can join meetings.' })
          .exactOptional(),
        mute_upon_entry: z
          .boolean()
          .default(false)
          .meta({ description: 'Mute participants upon entry.' })
          .exactOptional(),
        participant_video: z
          .boolean()
          .meta({ description: 'Start video when participants join the meeting.' })
          .exactOptional(),
        registrants_confirmation_email: z
          .boolean()
          .meta({
            description: 'Send confirmation email to registrants upon successful registration.',
          })
          .exactOptional(),
        registrants_email_notification: z
          .boolean()
          .meta({
            description:
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          })
          .exactOptional(),
        registration_type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .default(1)
          .meta({
            description:
              'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
          })
          .exactOptional(),
        show_share_button: z
          .boolean()
          .meta({
            description:
              'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          })
          .exactOptional(),
        use_pmi: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
          })
          .exactOptional(),
        waiting_room: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable waiting room' })
          .exactOptional(),
        watermark: z
          .boolean()
          .default(false)
          .meta({ description: 'Add watermark when viewing a shared screen.' })
          .exactOptional(),
      })
      .meta({ description: 'Meeting settings.' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
      .default(2)
      .meta({
        description:
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base object for sessions.' })
  .meta({ description: 'Meeting object.' })
  .meta({ ref: 'Meeting' })

export type Meeting = z.infer<typeof MeetingSchema>

export const MeetingCreateSchema = z
  .object({
    agenda: z.string().max(2000).meta({ description: 'Meeting description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Meeting duration (minutes). Used for scheduled meetings only.' })
      .exactOptional(),
    password: z
      .string()
      .max(10)
      .meta({
        description:
          'Passcode to join the meeting. By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .default(1)
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .enum(['1', '2', '3', '4', '5', '6', '7'])
          .default('1')
          .meta({
            description:
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
      })
      .exactOptional(),
    schedule_for: z
      .string()
      .meta({
        description:
          'If you would like to schedule this meeting for someone else in your account, provide the Zoom user id or email address of the user here.',
      })
      .exactOptional(),
    settings: z
      .object({
        additional_data_center_regions: z
          .array(z.string())
          .meta({
            description:
              'Enable additional [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) for this meeting. Provide the value in the form of array of country code(s) for the countries which are available as data center regions in the [account settings](https://zoom.us/account/setting) but have been opt out of in the user settings. For instance, let\'s say that in your account settings, the data center regions that have been selected are Europe, Honkong, Australia, India, Latin America, Japan, China, United States,and Canada. The complete list of available data center regions for your account is: ["EU", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]. In [user settings](https://zoom.us/profile/setting), you have opted out of India(IN) and Japan(TY) for meeting and webinar traffic routing. If you would like, you can still include India and Japan as additional data centers for this meeting using this field. To include India and Japan as additional data center regions, you would provide ["IN", "TY"] as the value.',
          })
          .exactOptional(),
        allow_multiple_devices: z
          .boolean()
          .meta({
            description:
              'If set to `true`, attendees will be allowed to join a meeting from multiple devices.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
          })
          .exactOptional(),
        alternative_hosts: z
          .string()
          .meta({
            description: "Alternative host's emails or IDs: multiple values separated by a comma.",
          })
          .exactOptional(),
        alternative_hosts_email_notification: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
          })
          .exactOptional(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              'The default value is `2`. To enable registration required, set the approval type to `0` or `1`. Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          })
          .exactOptional(),
        approved_or_denied_countries_or_regions: z
          .object({
            approved_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can join this meeting. ',
              })
              .exactOptional(),
            denied_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can not join this meeting. ',
              })
              .exactOptional(),
            enable: z
              .boolean()
              .meta({
                description:
                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
              })
              .exactOptional(),
            method: z
              .enum(['approve', 'deny'])
              .meta({
                description:
                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Approve or block users from specific regions/countries from joining this meeting. \n',
          })
          .exactOptional(),
        audio: z
          .enum(['both', 'telephony', 'voip'])
          .default('both')
          .meta({
            description:
              'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({
            description:
              'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the meeting. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
          })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({
            description:
              'Specify the authentication type for users to join a meeting with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
          })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('none')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        breakout_room: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
              })
              .exactOptional(),
            rooms: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'Name of the breakout room.' })
                    .exactOptional(),
                  participants: z
                    .array(z.string())
                    .meta({
                      description:
                        'Email addresses of the participants who are to be assigned to the breakout room.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Create room(s).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
          })
          .exactOptional(),
        close_registration: z
          .boolean()
          .default(false)
          .meta({ description: 'Close registration after event date' })
          .exactOptional(),
        cn_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in China.' })
          .exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Contact email for registration' })
          .exactOptional(),
        contact_name: z
          .string()
          .meta({ description: 'Contact name for registration' })
          .exactOptional(),
        encryption_type: z
          .enum(['enhanced_encryption', 'e2ee'])
          .meta({
            description:
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          })
          .exactOptional(),
        global_dial_in_countries: z
          .array(z.string())
          .meta({ description: 'List of global dial-in countries' })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start video when the host joins the meeting.' })
          .exactOptional(),
        in_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in India.' })
          .exactOptional(),
        jbh_time: z
          .union([z.literal(0), z.literal(5), z.literal(10)])
          .meta({
            description:
              'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
          })
          .exactOptional(),
        join_before_host: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow participants to join the meeting before the host starts the meeting. This field can only used for scheduled or recurring meetings.\n\n**Note:** If waiting room is enabled, the **join before host** setting will be disabled.',
          })
          .exactOptional(),
        language_interpretation: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  'Indicate whether or not you would like to enable [language interpretation](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for this meeting.',
              })
              .exactOptional(),
            interpreters: z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the interpreter.' })
                    .exactOptional(),
                  languages: z
                    .string()
                    .meta({
                      description:
                        'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information associated with the interpreter.' })
              .exactOptional(),
          })
          .meta({
            description:
              "Language interpretation [settings](https://support.zoom.us/hc/en-us/articles/360034919791-Language-interpretation-in-meetings-and-webinars#h_01EGGQFD3Q4BST3378SA762MJ1) for meetings. \n\n**Note:** This feature is only available on certain Webinar add-on, Education, Business and higher plans. If this feature is not enabled on the host's account, this setting will not be applied for the meeting.",
          })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({
            description:
              'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
          })
          .exactOptional(),
        mute_upon_entry: z
          .boolean()
          .default(false)
          .meta({ description: 'Mute participants upon entry.' })
          .exactOptional(),
        participant_video: z
          .boolean()
          .meta({ description: 'Start video when participants join the meeting.' })
          .exactOptional(),
        registrants_email_notification: z
          .boolean()
          .meta({
            description:
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          })
          .exactOptional(),
        registration_type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .default(1)
          .meta({
            description:
              'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
          })
          .exactOptional(),
        show_share_button: z
          .boolean()
          .meta({
            description:
              'If set to `true`, the registration page for the meeting will include social share buttons.\n\n**Note:** This setting is only applied for meetings that have enabled registration.',
          })
          .exactOptional(),
        use_pmi: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Use Personal Meeting ID instead of an automatically generated meeting ID. It can only be used for scheduled meetings, instant meetings and recurring meetings with no fixed time.',
          })
          .exactOptional(),
        waiting_room: z
          .boolean()
          .meta({
            description:
              'Enable waiting room. Note that if the value of this field is set to `true`, it will override and disable the `join_before_host` setting.',
          })
          .exactOptional(),
        watermark: z
          .boolean()
          .default(false)
          .meta({ description: 'Add watermark when viewing a shared screen.' })
          .exactOptional(),
      })
      .meta({ description: 'Meeting settings.' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Meeting start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`. Example: "2020-03-31T12:02:00Z"\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      })
      .exactOptional(),
    template_id: z
      .string()
      .meta({
        description:
          'Unique identifier of the **admin meeting template**. To create admin meeting templates, contact the Zoom support team.\n\nUse this field if you would like to [schedule the meeting from a admin meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/listmeetingtemplates) API.',
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Label of the tracking field.' }),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
      .default(2)
      .meta({
        description:
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base object for meeting.' })
  .meta({ ref: 'MeetingCreate' })

export type MeetingCreate = z.infer<typeof MeetingCreateSchema>

export const MeetingInfoSchema = z
  .object({
    agenda: z.string().meta({ description: 'Agenda' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time at which this meeting was created.' })
      .exactOptional(),
    duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
    h323_password: z
      .string()
      .meta({ description: 'H.323/SIP room system password' })
      .exactOptional(),
    join_url: z
      .string()
      .meta({
        description:
          'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
      })
      .exactOptional(),
    occurrences: z
      .array(
        z
          .object({
            duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
            occurrence_id: z
              .string()
              .meta({
                description:
                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              })
              .exactOptional(),
            start_time: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Start time.' })
              .exactOptional(),
            status: z.string().meta({ description: 'Occurrence status.' }).exactOptional(),
          })
          .meta({
            description: 'Occurence object. This object is only returned for Recurring Webinars.',
          }),
      )
      .meta({ description: 'Array of occurrence objects.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Meeting password. Password may only contain the following characters: `[a-z A-Z 0-9 @ - _ * !]`\n\nIf "Require a password when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the password field will be autogenerated in the response even if it is not provided in the API request. \n\n\n',
      })
      .exactOptional(),
    pmi: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .default(1)
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .enum(['1', '2', '3', '4', '5', '6', '7'])
          .default('1')
          .meta({
            description:
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .object({
        allow_multiple_devices: z
          .boolean()
          .meta({
            description:
              'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          })
          .exactOptional(),
        alternative_hosts: z
          .string()
          .meta({
            description:
              "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
          })
          .exactOptional(),
        alternative_hosts_email_notification: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
          })
          .exactOptional(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          })
          .exactOptional(),
        approved_or_denied_countries_or_regions: z
          .object({
            approved_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can join this meeting. ',
              })
              .exactOptional(),
            denied_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can not join this meeting. ',
              })
              .exactOptional(),
            enable: z
              .boolean()
              .meta({
                description:
                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
              })
              .exactOptional(),
            method: z
              .enum(['approve', 'deny'])
              .meta({
                description:
                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Approve or block users from specific regions/countries from joining this meeting. \n',
          })
          .exactOptional(),
        audio: z
          .enum(['both', 'telephony', 'voip'])
          .default('both')
          .meta({
            description:
              'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({
            description:
              'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
          })
          .exactOptional(),
        authentication_exception: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'Email address of the participant.' })
                .exactOptional(),
              name: z.string().meta({ description: 'Name of the participant.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'The participants added here will receive unique meeting invite links and bypass authentication.',
          })
          .exactOptional(),
        authentication_name: z
          .string()
          .meta({
            description:
              'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
          })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({ description: 'Meeting authentication option id.' })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('none')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        breakout_room: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
              })
              .exactOptional(),
            rooms: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'Name of the breakout room.' })
                    .exactOptional(),
                  participants: z
                    .array(z.string())
                    .meta({
                      description:
                        'Email addresses of the participants who are to be assigned to the breakout room.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Create room(s).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
          })
          .exactOptional(),
        close_registration: z
          .boolean()
          .default(false)
          .meta({ description: 'Close registration after event date' })
          .exactOptional(),
        cn_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in China.' })
          .exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Contact email for registration' })
          .exactOptional(),
        contact_name: z
          .string()
          .meta({ description: 'Contact name for registration' })
          .exactOptional(),
        custom_keys: z
          .array(
            z.object({
              key: z
                .string()
                .max(64)
                .meta({ description: 'Custom key associated with the user.' })
                .exactOptional(),
              value: z
                .string()
                .max(256)
                .meta({ description: 'Value of the custom key associated with the user.' })
                .exactOptional(),
            }),
          )
          .max(10)
          .meta({ description: 'Custom keys and values assigned to the meeting.' })
          .exactOptional(),
        encryption_type: z
          .enum(['enhanced_encryption', 'e2ee'])
          .meta({
            description:
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({
            description:
              'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description:
              'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          })
          .exactOptional(),
        global_dial_in_countries: z
          .array(z.string())
          .meta({ description: 'List of global dial-in countries' })
          .exactOptional(),
        global_dial_in_numbers: z
          .array(
            z.object({
              city: z
                .string()
                .meta({ description: 'City of the number, if any. For example, Chicago.' })
                .exactOptional(),
              country: z
                .string()
                .meta({ description: 'Country code. For example, BR.' })
                .exactOptional(),
              country_name: z
                .string()
                .meta({ description: 'Full name of country. For example, Brazil.' })
                .exactOptional(),
              number: z
                .string()
                .meta({ description: 'Phone number. For example, +1 2332357613.' })
                .exactOptional(),
              type: z
                .enum(['toll', 'tollfree'])
                .meta({ description: 'Type of number. ' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Global Dial-in Countries/Regions' })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start video when the host joins the meeting.' })
          .exactOptional(),
        in_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in India.' })
          .exactOptional(),
        jbh_time: z
          .union([z.literal(0), z.literal(5), z.literal(10)])
          .meta({
            description:
              'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
          })
          .exactOptional(),
        join_before_host: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
          })
          .exactOptional(),
        language_interpretation: z
          .object({
            enable: z.boolean().exactOptional(),
            interpreters: z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the interpreter.' })
                    .exactOptional(),
                  languages: z
                    .string()
                    .meta({
                      description:
                        'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information associated with the interpreter.' })
              .exactOptional(),
          })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({ description: '`true`- Only authenticated users can join meetings.' })
          .exactOptional(),
        mute_upon_entry: z
          .boolean()
          .default(false)
          .meta({ description: 'Mute participants upon entry.' })
          .exactOptional(),
        participant_video: z
          .boolean()
          .meta({ description: 'Start video when participants join the meeting.' })
          .exactOptional(),
        registrants_confirmation_email: z
          .boolean()
          .meta({
            description: 'Send confirmation email to registrants upon successful registration.',
          })
          .exactOptional(),
        registrants_email_notification: z
          .boolean()
          .meta({
            description:
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          })
          .exactOptional(),
        registration_type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .default(1)
          .meta({
            description:
              'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
          })
          .exactOptional(),
        show_share_button: z
          .boolean()
          .meta({
            description:
              'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          })
          .exactOptional(),
        use_pmi: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
          })
          .exactOptional(),
        waiting_room: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable waiting room' })
          .exactOptional(),
        watermark: z
          .boolean()
          .default(false)
          .meta({ description: 'Add watermark when viewing a shared screen.' })
          .exactOptional(),
      })
      .meta({ description: 'Meeting settings.' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Meeting start date-time in UTC/GMT. Example: "2020-03-31T12:02:00Z"' })
      .exactOptional(),
    start_url: z
      .string()
      .meta({
        description:
          'URL to start the meeting. This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
      })
      .exactOptional(),
    timezone: z.string().meta({ description: 'Timezone to format start_time' }).exactOptional(),
    topic: z.string().max(200).meta({ description: 'Meeting topic' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Label of the tracking field.' }).exactOptional(),
          value: z.string().meta({ description: 'Value for the field.' }).exactOptional(),
          visible: z
            .boolean()
            .meta({
              description:
                'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users in the meeting options in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
      .default(2)
      .meta({ description: 'Meeting Type' })
      .exactOptional(),
  })
  .meta({ description: 'Meeting object' })
  .meta({ ref: 'MeetingInfo' })

export type MeetingInfo = z.infer<typeof MeetingInfoSchema>

export const MeetingInfoGetSchema = z
  .object({
    agenda: z.string().max(2000).meta({ description: 'Meeting description' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time of creation. ' })
      .exactOptional(),
    duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
    encrypted_password: z
      .string()
      .meta({ description: 'Encrypted passcode for third party endpoints (H323/SIP).' })
      .exactOptional(),
    h323_password: z
      .string()
      .meta({ description: 'H.323/SIP room system passcode.' })
      .exactOptional(),
    join_url: z
      .string()
      .meta({
        description:
          'URL for participants to join the meeting. This URL should only be shared with users that you would like to invite for the meeting.',
      })
      .exactOptional(),
    occurrences: z
      .array(
        z
          .object({
            duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
            occurrence_id: z
              .string()
              .meta({
                description:
                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              })
              .exactOptional(),
            start_time: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Start time.' })
              .exactOptional(),
            status: z.string().meta({ description: 'Occurrence status.' }).exactOptional(),
          })
          .meta({
            description: 'Occurence object. This object is only returned for Recurring Webinars.',
          }),
      )
      .meta({ description: 'Array of occurrence objects.' })
      .exactOptional(),
    password: z.string().meta({ description: 'Meeting passcode.' }).exactOptional(),
    pmi: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Personal Meeting Id. Only used for scheduled meetings and recurring meetings with no fixed time.',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .default(1)
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .enum(['1', '2', '3', '4', '5', '6', '7'])
          .default('1')
          .meta({
            description:
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .object({
        allow_multiple_devices: z
          .boolean()
          .meta({
            description:
              'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          })
          .exactOptional(),
        alternative_hosts: z
          .string()
          .meta({
            description:
              "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
          })
          .exactOptional(),
        alternative_hosts_email_notification: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
          })
          .exactOptional(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          })
          .exactOptional(),
        approved_or_denied_countries_or_regions: z
          .object({
            approved_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can join this meeting. ',
              })
              .exactOptional(),
            denied_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can not join this meeting. ',
              })
              .exactOptional(),
            enable: z
              .boolean()
              .meta({
                description:
                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
              })
              .exactOptional(),
            method: z
              .enum(['approve', 'deny'])
              .meta({
                description:
                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Approve or block users from specific regions/countries from joining this meeting. \n',
          })
          .exactOptional(),
        audio: z
          .enum(['both', 'telephony', 'voip'])
          .default('both')
          .meta({
            description:
              'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({
            description:
              'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
          })
          .exactOptional(),
        authentication_exception: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'Email address of the participant.' })
                .exactOptional(),
              name: z.string().meta({ description: 'Name of the participant.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'The participants added here will receive unique meeting invite links and bypass authentication.',
          })
          .exactOptional(),
        authentication_name: z
          .string()
          .meta({
            description:
              'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
          })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({ description: 'Meeting authentication option id.' })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('none')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        breakout_room: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
              })
              .exactOptional(),
            rooms: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'Name of the breakout room.' })
                    .exactOptional(),
                  participants: z
                    .array(z.string())
                    .meta({
                      description:
                        'Email addresses of the participants who are to be assigned to the breakout room.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Create room(s).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
          })
          .exactOptional(),
        close_registration: z
          .boolean()
          .default(false)
          .meta({ description: 'Close registration after event date' })
          .exactOptional(),
        cn_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in China.' })
          .exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Contact email for registration' })
          .exactOptional(),
        contact_name: z
          .string()
          .meta({ description: 'Contact name for registration' })
          .exactOptional(),
        custom_keys: z
          .array(
            z.object({
              key: z
                .string()
                .max(64)
                .meta({ description: 'Custom key associated with the user.' })
                .exactOptional(),
              value: z
                .string()
                .max(256)
                .meta({ description: 'Value of the custom key associated with the user.' })
                .exactOptional(),
            }),
          )
          .max(10)
          .meta({ description: 'Custom keys and values assigned to the meeting.' })
          .exactOptional(),
        encryption_type: z
          .enum(['enhanced_encryption', 'e2ee'])
          .meta({
            description:
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({
            description:
              'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description:
              'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          })
          .exactOptional(),
        global_dial_in_countries: z
          .array(z.string())
          .meta({ description: 'List of global dial-in countries' })
          .exactOptional(),
        global_dial_in_numbers: z
          .array(
            z.object({
              city: z
                .string()
                .meta({ description: 'City of the number, if any. For example, Chicago.' })
                .exactOptional(),
              country: z
                .string()
                .meta({ description: 'Country code. For example, BR.' })
                .exactOptional(),
              country_name: z
                .string()
                .meta({ description: 'Full name of country. For example, Brazil.' })
                .exactOptional(),
              number: z
                .string()
                .meta({ description: 'Phone number. For example, +1 2332357613.' })
                .exactOptional(),
              type: z
                .enum(['toll', 'tollfree'])
                .meta({ description: 'Type of number. ' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Global Dial-in Countries/Regions' })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start video when the host joins the meeting.' })
          .exactOptional(),
        in_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in India.' })
          .exactOptional(),
        jbh_time: z
          .union([z.literal(0), z.literal(5), z.literal(10)])
          .meta({
            description:
              'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
          })
          .exactOptional(),
        join_before_host: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
          })
          .exactOptional(),
        language_interpretation: z
          .object({
            enable: z.boolean().exactOptional(),
            interpreters: z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the interpreter.' })
                    .exactOptional(),
                  languages: z
                    .string()
                    .meta({
                      description:
                        'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information associated with the interpreter.' })
              .exactOptional(),
          })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({ description: '`true`- Only authenticated users can join meetings.' })
          .exactOptional(),
        mute_upon_entry: z
          .boolean()
          .default(false)
          .meta({ description: 'Mute participants upon entry.' })
          .exactOptional(),
        participant_video: z
          .boolean()
          .meta({ description: 'Start video when participants join the meeting.' })
          .exactOptional(),
        registrants_confirmation_email: z
          .boolean()
          .meta({
            description: 'Send confirmation email to registrants upon successful registration.',
          })
          .exactOptional(),
        registrants_email_notification: z
          .boolean()
          .meta({
            description:
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          })
          .exactOptional(),
        registration_type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .default(1)
          .meta({
            description:
              'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
          })
          .exactOptional(),
        show_share_button: z
          .boolean()
          .meta({
            description:
              'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          })
          .exactOptional(),
        use_pmi: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
          })
          .exactOptional(),
        waiting_room: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable waiting room' })
          .exactOptional(),
        watermark: z
          .boolean()
          .default(false)
          .meta({ description: 'Add watermark when viewing a shared screen.' })
          .exactOptional(),
      })
      .meta({ description: 'Meeting settings.' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Meeting start time in GMT/UTC. Start time will not be returned if the meeting is an **instant** meeting. \n',
      })
      .exactOptional(),
    start_url: z
      .string()
      .meta({
        description:
          '<br><aside>The <code>start_url</code> of a Meeting is a URL using which a host or an alternative host can start the Meeting. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meetingcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the updated value for the <code>start_url</code> field programmatically (after the expiry time), you must call the [Retrieve a Meeting API](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting) and refer to the value of the <code>start_url</code> field in the response.</aside><br>This URL should only be used by the host of the meeting and **should not be shared with anyone other than the host** of the meeting as anyone with this URL will be able to login to the Zoom Client as the host of the meeting.',
      })
      .exactOptional(),
    status: z.enum(['waiting', 'started']).meta({ description: 'Meeting status' }).exactOptional(),
    timezone: z
      .string()
      .meta({ description: 'Timezone to format the meeting start time on the .' })
      .exactOptional(),
    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Label of the tracking field.' }).exactOptional(),
          value: z.string().meta({ description: 'Value for the field.' }).exactOptional(),
          visible: z
            .boolean()
            .meta({
              description:
                'Indicates whether the [tracking field](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) is visible in the meeting scheduling options in the Zoom Web Portal or not.\n\n`true`: Tracking field is visible. <br>\n\n`false`: Tracking field is not visible to the users when they look at the meeting details in the Zoom Web Portal but the field was used while scheduling this meeting via API. An invisible tracking field can be used by users while scheduling meetings via API only. ',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
      .default(2)
      .meta({
        description:
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`4` - PMI Meeting<br>\n`8` - Recurring meeting with a fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Meeting object.' })
  .meta({ ref: 'MeetingInfoGet' })

export type MeetingInfoGet = z.infer<typeof MeetingInfoGetSchema>

export const MeetingInstancesSchema = z
  .object({
    meetings: z
      .array(
        z.object({
          start_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Start time' })
            .exactOptional(),
          uuid: z
            .string()
            .meta({
              description:
                "Meeting UUID. Unique meeting ID. Each meeting instance will generate its own Meeting UUID (i.e., after a meeting ends, a new UUID will be generated for the next instance of the meeting). Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.\n\n",
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of ended meeting instances.' })
      .exactOptional(),
  })
  .meta({ description: 'List of Meetings' })
  .meta({ ref: 'MeetingInstances' })

export type MeetingInstances = z.infer<typeof MeetingInstancesSchema>

export const MeetingInvitationSchema = z
  .object({ invitation: z.string().meta({ description: 'Meeting invitation.' }).exactOptional() })
  .meta({ description: 'Meeting invitation details.' })
  .meta({ ref: 'MeetingInvitation' })

export type MeetingInvitation = z.infer<typeof MeetingInvitationSchema>

export const MeetingListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      meetings: z
        .array(
          z.object({
            agenda: z
              .string()
              .meta({
                description:
                  'Meeting description. The length of agenda gets truncated to 250 characters when you list all meetings for a user. To view the complete agenda of a meeting, retrieve details for a single meeting [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/meetings/meeting).',
              })
              .exactOptional(),
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of creation. ' })
              .exactOptional(),
            duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
            host_id: z
              .string()
              .meta({ description: 'ID of the user who is set as the host of the meeting.' })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Meeting ID - also known as the meeting number in double (int64) format.',
              })
              .exactOptional(),
            join_url: z.string().meta({ description: 'Join URL.' }).exactOptional(),
            start_time: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Meeting start time.' })
              .exactOptional(),
            timezone: z
              .string()
              .meta({ description: 'Timezone to format the meeting start time. ' })
              .exactOptional(),
            topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
            type: z
              .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
              .meta({
                description:
                  'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
              })
              .exactOptional(),
            uuid: z
              .string()
              .meta({
                description:
                  'Unique Meeting ID. Each meeting instance will generate its own Meeting UUID.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of Meeting objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of meetings.' })
  .meta({ ref: 'MeetingList' })

export type MeetingList = z.infer<typeof MeetingListSchema>

export const MeetingLiveStreamSchema = z
  .object({
    page_url: z.url().max(1024).meta({ description: 'The livestream page URL.' }).exactOptional(),
    stream_key: z.string().max(512).meta({ description: 'Stream name and key.' }),
    stream_url: z.string().max(1024).meta({ description: 'Streaming URL.' }),
  })
  .meta({ description: 'Meeting live stream.' })
  .meta({ ref: 'MeetingLiveStream' })

export type MeetingLiveStream = z.infer<typeof MeetingLiveStreamSchema>

export const MeetingLiveStreamStatusSchema = z
  .object({
    action: z
      .enum(['start', 'stop'])
      .meta({
        description:
          'Update the status of a livestream.\n\nThe value can be one of the following:<br>\n`start`: Start a live stream. <br>\n`stop`: Stop an ongoing live stream.',
      })
      .exactOptional(),
    settings: z
      .object({
        active_speaker_name: z
          .boolean()
          .meta({ description: 'Display the name of the active speaker during a live stream.' })
          .exactOptional(),
        display_name: z
          .string()
          .min(1)
          .max(50)
          .meta({ description: 'Display name of the live stream.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Update the settings of a live streaming session. The settings can only be updated for a live stream that has been stopped. You can not update the settings of an ongoing live stream.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Meeting live stream status.' })
  .meta({ ref: 'MeetingLiveStreamStatus' })

export type MeetingLiveStreamStatus = z.infer<typeof MeetingLiveStreamStatusSchema>

export const MeetingMetricSchema = z
  .object({
    custom_keys: z
      .array(
        z.object({
          key: z
            .string()
            .max(64)
            .meta({ description: 'Custom key associated with the meetinh.' })
            .exactOptional(),
          value: z
            .string()
            .max(256)
            .meta({ description: 'Value of the custom key associated with the meeting.' })
            .exactOptional(),
        }),
      )
      .max(10)
      .meta({ description: 'Custom keys and values assigned to the meeting.' })
      .exactOptional(),
    dept: z.string().meta({ description: 'Department of the host.' }).exactOptional(),
    duration: z.string().meta({ description: 'Meeting duration.' }).exactOptional(),
    email: z.string().meta({ description: 'Email address of the host.' }).exactOptional(),
    end_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Meeting end time.' })
      .exactOptional(),
    has_3rd_party_audio: z
      .boolean()
      .meta({
        description:
          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
      })
      .exactOptional(),
    has_pstn: z
      .boolean()
      .meta({ description: 'Indicates whether or not the PSTN was used in the meeting.' })
      .exactOptional(),
    has_recording: z
      .boolean()
      .meta({
        description: 'Indicates whether or not the recording feature was used in the meeting. ',
      })
      .exactOptional(),
    has_screen_share: z
      .boolean()
      .meta({
        description: 'Indicates whether or not screenshare feature was used in the meeting.',
      })
      .exactOptional(),
    has_sip: z
      .boolean()
      .meta({ description: 'Indicates whether or not someone joined the meeting using SIP.' })
      .exactOptional(),
    has_video: z
      .boolean()
      .meta({ description: 'Indicates whether or not video was used in the meeting.' })
      .exactOptional(),
    has_voip: z
      .boolean()
      .meta({ description: 'Indicates whether or not VoIP was used in the meeting.' })
      .exactOptional(),
    host: z.string().meta({ description: 'Host display name.' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      })
      .exactOptional(),
    in_room_participants: z
      .int()
      .meta({ description: 'The number of Zoom Room participants in the meeting.' })
      .exactOptional(),
    participants: z.int().meta({ description: 'Meeting participant count.' }).exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Meeting start time.' })
      .exactOptional(),
    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
    user_type: z.string().meta({ description: 'License type of the user.' }).exactOptional(),
    uuid: z
      .uuid()
      .meta({
        description:
          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Meeting metric details.' })
  .meta({ ref: 'MeetingMetric' })

export type MeetingMetric = z.infer<typeof MeetingMetricSchema>

export const MeetingRecordingRegistrantListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      registrants: z
        .array(
          z.intersection(
            z.object({ id: z.string().exactOptional() }),
            z
              .object({
                address: z.string().meta({ description: "Registrant's address." }).exactOptional(),
                city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
                comments: z
                  .string()
                  .meta({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  })
                  .exactOptional(),
                country: z
                  .string()
                  .meta({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  })
                  .exactOptional(),
                custom_questions: z
                  .array(
                    z
                      .object({
                        title: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      })
                      .meta({ description: 'Custom Question.' }),
                  )
                  .meta({ description: 'Custom questions.' })
                  .exactOptional(),
                email: z
                  .string()
                  .max(128)
                  .meta({ description: 'A valid email address of the registrant.' }),
                first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
                industry: z
                  .string()
                  .meta({ description: "Registrant's Industry." })
                  .exactOptional(),
                job_title: z
                  .string()
                  .meta({ description: "Registrant's job title." })
                  .exactOptional(),
                last_name: z
                  .string()
                  .max(64)
                  .meta({ description: "Registrant's last name." })
                  .exactOptional(),
                no_of_employees: z
                  .string()
                  .meta({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  })
                  .exactOptional(),
                org: z.string().meta({ description: "Registrant's Organization." }).exactOptional(),
                phone: z
                  .string()
                  .meta({ description: "Registrant's Phone number." })
                  .exactOptional(),
                purchasing_time_frame: z
                  .string()
                  .meta({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  })
                  .exactOptional(),
                role_in_purchase_process: z
                  .string()
                  .meta({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({ description: "Registrant's State/Province." })
                  .exactOptional(),
                zip: z
                  .string()
                  .meta({ description: "Registrant's Zip/Postal Code." })
                  .exactOptional(),
              })
              .meta({ description: 'Registrant base object.' })
              .meta({ description: ' Registrant.' }),
          ),
        )
        .meta({ description: 'List of Registrant objects' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of Recording Registration' })
  .meta({ description: 'List of meeting recording registrant' })
  .meta({ ref: 'MeetingRecordingRegistrantList' })

export type MeetingRecordingRegistrantList = z.infer<typeof MeetingRecordingRegistrantListSchema>

export const MeetingRegistrantSchema = z
  .object({
    address: z.string().meta({ description: "Registrant's address." }).exactOptional(),
    city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
    comments: z
      .string()
      .meta({
        description:
          'A field that allows registrants to provide any questions or comments that they might have.',
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
      })
      .exactOptional(),
    custom_questions: z
      .array(
        z
          .object({ title: z.string().exactOptional(), value: z.string().exactOptional() })
          .meta({ description: 'Custom Question.' }),
      )
      .meta({ description: 'Custom questions.' })
      .exactOptional(),
    email: z.string().max(128).meta({ description: 'A valid email address of the registrant.' }),
    first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
    industry: z.string().meta({ description: "Registrant's Industry." }).exactOptional(),
    job_title: z.string().meta({ description: "Registrant's job title." }).exactOptional(),
    last_name: z.string().max(64).meta({ description: "Registrant's last name." }).exactOptional(),
    no_of_employees: z
      .string()
      .meta({
        description:
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
      })
      .exactOptional(),
    org: z.string().meta({ description: "Registrant's Organization." }).exactOptional(),
    phone: z.string().meta({ description: "Registrant's Phone number." }).exactOptional(),
    purchasing_time_frame: z
      .string()
      .meta({
        description:
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
      })
      .exactOptional(),
    role_in_purchase_process: z
      .string()
      .meta({
        description:
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
      })
      .exactOptional(),
    state: z.string().meta({ description: "Registrant's State/Province." }).exactOptional(),
    zip: z.string().meta({ description: "Registrant's Zip/Postal Code." }).exactOptional(),
  })
  .meta({ description: 'Registrant base object.' })
  .meta({ description: ' Registrant.' })
  .meta({ ref: 'MeetingRegistrant' })

export type MeetingRegistrant = z.infer<typeof MeetingRegistrantSchema>

export const MeetingRegistrantListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      registrants: z
        .array(
          z.intersection(
            z.intersection(
              z.object({ id: z.string().meta({ description: 'Registrant ID.' }).exactOptional() }),
              z
                .object({
                  address: z
                    .string()
                    .meta({ description: "Registrant's address." })
                    .exactOptional(),
                  city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
                  comments: z
                    .string()
                    .meta({
                      description:
                        'A field that allows registrants to provide any questions or comments that they might have.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description:
                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                    })
                    .exactOptional(),
                  custom_questions: z
                    .array(
                      z
                        .object({
                          title: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        })
                        .meta({ description: 'Custom Question.' }),
                    )
                    .meta({ description: 'Custom questions.' })
                    .exactOptional(),
                  email: z
                    .string()
                    .max(128)
                    .meta({ description: 'A valid email address of the registrant.' }),
                  first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
                  industry: z
                    .string()
                    .meta({ description: "Registrant's Industry." })
                    .exactOptional(),
                  job_title: z
                    .string()
                    .meta({ description: "Registrant's job title." })
                    .exactOptional(),
                  last_name: z
                    .string()
                    .max(64)
                    .meta({ description: "Registrant's last name." })
                    .exactOptional(),
                  no_of_employees: z
                    .string()
                    .meta({
                      description:
                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                    })
                    .exactOptional(),
                  org: z
                    .string()
                    .meta({ description: "Registrant's Organization." })
                    .exactOptional(),
                  phone: z
                    .string()
                    .meta({ description: "Registrant's Phone number." })
                    .exactOptional(),
                  purchasing_time_frame: z
                    .string()
                    .meta({
                      description:
                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                    })
                    .exactOptional(),
                  role_in_purchase_process: z
                    .string()
                    .meta({
                      description:
                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: "Registrant's State/Province." })
                    .exactOptional(),
                  zip: z
                    .string()
                    .meta({ description: "Registrant's Zip/Postal Code." })
                    .exactOptional(),
                })
                .meta({ description: 'Registrant base object.' })
                .meta({ description: ' Registrant.' }),
            ),
            z.object({
              create_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time at which the registrant registered.' })
                .exactOptional(),
              join_url: z
                .string()
                .meta({
                  description: 'The URL using which an approved registrant can join the webinar.',
                })
                .exactOptional(),
              status: z
                .string()
                .meta({
                  description:
                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                })
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'List of registrant objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of users.' })
  .meta({ description: 'List of users.' })
  .meta({ ref: 'MeetingRegistrantList' })

export type MeetingRegistrantList = z.infer<typeof MeetingRegistrantListSchema>

export const MeetingRegistrantQuestionsSchema = z
  .object({
    custom_questions: z
      .array(
        z.object({
          answers: z
            .array(z.string())
            .meta({
              description:
                'Answer choices for the question. Can not be used for `short` question type as this type of question requires registrants to type out the answer.',
            })
            .exactOptional(),
          required: z
            .boolean()
            .meta({
              description:
                'Indicates whether or not the custom question is required to be answered by participants or not.',
            })
            .exactOptional(),
          title: z.string().meta({ description: 'Title of the custom question.' }).exactOptional(),
          type: z
            .enum(['short', 'single'])
            .meta({ description: 'Type of the question being asked.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of Registrant Custom Questions' })
      .exactOptional(),
    questions: z
      .array(
        z.object({
          field_name: z
            .enum([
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
            ])
            .meta({ description: 'Field name of the question.' })
            .exactOptional(),
          required: z
            .boolean()
            .meta({
              description:
                'Indicates whether or not the displayed fields are required to be filled out by registrants.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of Registrant Questions' })
      .exactOptional(),
  })
  .meta({ description: 'Meeting Registrant Questions' })
  .meta({ ref: 'MeetingRegistrantQuestions' })

export type MeetingRegistrantQuestions = z.infer<typeof MeetingRegistrantQuestionsSchema>

export const MeetingSecuritySettingsSchema = z
  .object({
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
                description: 'The minimum length that the meeting/webinar passcode needs to have.',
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
            description: 'Require a passcode for meetings which have already been scheduled.\n',
          })
          .exactOptional(),
        require_password_for_scheduled_webinar: z
          .boolean()
          .meta({
            description: 'Require a passcode for webinars which have already been scheduled.\n',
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
          .meta({ description: 'Specify the settings to be applied if waiting room is enabled.' })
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
  })
  .meta({ ref: 'MeetingSecuritySettings' })

export type MeetingSecuritySettings = z.infer<typeof MeetingSecuritySettingsSchema>

export const MeetingSettingsSchema = z
  .object({
    allow_multiple_devices: z
      .boolean()
      .meta({
        description:
          'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      })
      .exactOptional(),
    alternative_hosts: z
      .string()
      .meta({
        description:
          "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
      })
      .exactOptional(),
    alternative_hosts_email_notification: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
      })
      .exactOptional(),
    approval_type: z
      .union([z.literal(0), z.literal(1), z.literal(2)])
      .default(2)
      .meta({
        description:
          'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      })
      .exactOptional(),
    approved_or_denied_countries_or_regions: z
      .object({
        approved_list: z
          .array(z.string())
          .meta({
            description:
              'List of countries/regions from where participants can join this meeting. ',
          })
          .exactOptional(),
        denied_list: z
          .array(z.string())
          .meta({
            description:
              'List of countries/regions from where participants can not join this meeting. ',
          })
          .exactOptional(),
        enable: z
          .boolean()
          .meta({
            description:
              '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
          })
          .exactOptional(),
        method: z
          .enum(['approve', 'deny'])
          .meta({
            description:
              'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Approve or block users from specific regions/countries from joining this meeting. \n',
      })
      .exactOptional(),
    audio: z
      .enum(['both', 'telephony', 'voip'])
      .default('both')
      .meta({
        description:
          'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
      })
      .exactOptional(),
    authentication_domains: z
      .string()
      .meta({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      })
      .exactOptional(),
    authentication_exception: z
      .array(
        z.object({
          email: z
            .email()
            .meta({ description: 'Email address of the participant.' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of the participant.' }).exactOptional(),
        }),
      )
      .meta({
        description:
          'The participants added here will receive unique meeting invite links and bypass authentication.',
      })
      .exactOptional(),
    authentication_name: z
      .string()
      .meta({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      })
      .exactOptional(),
    authentication_option: z
      .string()
      .meta({ description: 'Meeting authentication option id.' })
      .exactOptional(),
    auto_recording: z
      .enum(['local', 'cloud', 'none'])
      .default('none')
      .meta({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      })
      .exactOptional(),
    breakout_room: z
      .object({
        enable: z
          .boolean()
          .meta({
            description:
              'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
          })
          .exactOptional(),
        rooms: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Name of the breakout room.' }).exactOptional(),
              participants: z
                .array(z.string())
                .meta({
                  description:
                    'Email addresses of the participants who are to be assigned to the breakout room.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Create room(s).' })
          .exactOptional(),
      })
      .meta({
        description:
          'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
      })
      .exactOptional(),
    close_registration: z
      .boolean()
      .default(false)
      .meta({ description: 'Close registration after event date' })
      .exactOptional(),
    cn_meeting: z
      .boolean()
      .default(false)
      .meta({ description: 'Host meeting in China.' })
      .exactOptional(),
    contact_email: z
      .string()
      .meta({ description: 'Contact email for registration' })
      .exactOptional(),
    contact_name: z.string().meta({ description: 'Contact name for registration' }).exactOptional(),
    custom_keys: z
      .array(
        z.object({
          key: z
            .string()
            .max(64)
            .meta({ description: 'Custom key associated with the user.' })
            .exactOptional(),
          value: z
            .string()
            .max(256)
            .meta({ description: 'Value of the custom key associated with the user.' })
            .exactOptional(),
        }),
      )
      .max(10)
      .meta({ description: 'Custom keys and values assigned to the meeting.' })
      .exactOptional(),
    encryption_type: z
      .enum(['enhanced_encryption', 'e2ee'])
      .meta({
        description:
          'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
      })
      .exactOptional(),
    enforce_login: z
      .boolean()
      .meta({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      })
      .exactOptional(),
    enforce_login_domains: z
      .string()
      .meta({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
      })
      .exactOptional(),
    global_dial_in_countries: z
      .array(z.string())
      .meta({ description: 'List of global dial-in countries' })
      .exactOptional(),
    global_dial_in_numbers: z
      .array(
        z.object({
          city: z
            .string()
            .meta({ description: 'City of the number, if any. For example, Chicago.' })
            .exactOptional(),
          country: z
            .string()
            .meta({ description: 'Country code. For example, BR.' })
            .exactOptional(),
          country_name: z
            .string()
            .meta({ description: 'Full name of country. For example, Brazil.' })
            .exactOptional(),
          number: z
            .string()
            .meta({ description: 'Phone number. For example, +1 2332357613.' })
            .exactOptional(),
          type: z
            .enum(['toll', 'tollfree'])
            .meta({ description: 'Type of number. ' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Global Dial-in Countries/Regions' })
      .exactOptional(),
    host_video: z
      .boolean()
      .meta({ description: 'Start video when the host joins the meeting.' })
      .exactOptional(),
    in_meeting: z
      .boolean()
      .default(false)
      .meta({ description: 'Host meeting in India.' })
      .exactOptional(),
    jbh_time: z
      .union([z.literal(0), z.literal(5), z.literal(10)])
      .meta({
        description:
          'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
      })
      .exactOptional(),
    join_before_host: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
      })
      .exactOptional(),
    language_interpretation: z
      .object({
        enable: z.boolean().exactOptional(),
        interpreters: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'Email address of the interpreter.' })
                .exactOptional(),
              languages: z
                .string()
                .meta({
                  description:
                    'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Information associated with the interpreter.' })
          .exactOptional(),
      })
      .exactOptional(),
    meeting_authentication: z
      .boolean()
      .meta({ description: '`true`- Only authenticated users can join meetings.' })
      .exactOptional(),
    mute_upon_entry: z
      .boolean()
      .default(false)
      .meta({ description: 'Mute participants upon entry.' })
      .exactOptional(),
    participant_video: z
      .boolean()
      .meta({ description: 'Start video when participants join the meeting.' })
      .exactOptional(),
    registrants_confirmation_email: z
      .boolean()
      .meta({ description: 'Send confirmation email to registrants upon successful registration.' })
      .exactOptional(),
    registrants_email_notification: z
      .boolean()
      .meta({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      })
      .exactOptional(),
    registration_type: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .default(1)
      .meta({
        description:
          'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
      })
      .exactOptional(),
    show_share_button: z
      .boolean()
      .meta({
        description:
          'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
      })
      .exactOptional(),
    use_pmi: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
      })
      .exactOptional(),
    waiting_room: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable waiting room' })
      .exactOptional(),
    watermark: z
      .boolean()
      .default(false)
      .meta({ description: 'Add watermark when viewing a shared screen.' })
      .exactOptional(),
  })
  .meta({ description: 'Meeting settings.' })
  .meta({ ref: 'MeetingSettings' })

export type MeetingSettings = z.infer<typeof MeetingSettingsSchema>

export const MeetingUpdateSchema = z
  .object({
    agenda: z.string().max(2000).meta({ description: 'Meeting description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Meeting duration (minutes). Used for scheduled meetings only.' })
      .exactOptional(),
    password: z
      .string()
      .max(10)
      .meta({
        description:
          'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .default(1)
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .enum(['1', '2', '3', '4', '5', '6', '7'])
          .default('1')
          .meta({
            description:
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .intersection(
        z
          .object({
            allow_multiple_devices: z
              .boolean()
              .meta({
                description:
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              })
              .exactOptional(),
            alternative_hosts: z
              .string()
              .meta({
                description:
                  "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
              })
              .exactOptional(),
            alternative_hosts_email_notification: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              })
              .exactOptional(),
            approval_type: z
              .union([z.literal(0), z.literal(1), z.literal(2)])
              .default(2)
              .meta({
                description:
                  'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              })
              .exactOptional(),
            approved_or_denied_countries_or_regions: z
              .object({
                approved_list: z
                  .array(z.string())
                  .meta({
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  })
                  .exactOptional(),
                denied_list: z
                  .array(z.string())
                  .meta({
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  })
                  .exactOptional(),
                enable: z
                  .boolean()
                  .meta({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  })
                  .exactOptional(),
                method: z
                  .enum(['approve', 'deny'])
                  .meta({
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              })
              .exactOptional(),
            audio: z
              .enum(['both', 'telephony', 'voip'])
              .default('both')
              .meta({
                description:
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              })
              .exactOptional(),
            authentication_domains: z
              .string()
              .meta({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              })
              .exactOptional(),
            authentication_exception: z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the participant.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the participant.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              })
              .exactOptional(),
            authentication_name: z
              .string()
              .meta({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              })
              .exactOptional(),
            authentication_option: z
              .string()
              .meta({ description: 'Meeting authentication option id.' })
              .exactOptional(),
            auto_recording: z
              .enum(['local', 'cloud', 'none'])
              .default('none')
              .meta({
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              })
              .exactOptional(),
            breakout_room: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  })
                  .exactOptional(),
                rooms: z
                  .array(
                    z.object({
                      name: z
                        .string()
                        .meta({ description: 'Name of the breakout room.' })
                        .exactOptional(),
                      participants: z
                        .array(z.string())
                        .meta({
                          description:
                            'Email addresses of the participants who are to be assigned to the breakout room.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Create room(s).' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
              })
              .exactOptional(),
            close_registration: z
              .boolean()
              .default(false)
              .meta({ description: 'Close registration after event date' })
              .exactOptional(),
            cn_meeting: z
              .boolean()
              .default(false)
              .meta({ description: 'Host meeting in China.' })
              .exactOptional(),
            contact_email: z
              .string()
              .meta({ description: 'Contact email for registration' })
              .exactOptional(),
            contact_name: z
              .string()
              .meta({ description: 'Contact name for registration' })
              .exactOptional(),
            custom_keys: z
              .array(
                z.object({
                  key: z
                    .string()
                    .max(64)
                    .meta({ description: 'Custom key associated with the user.' })
                    .exactOptional(),
                  value: z
                    .string()
                    .max(256)
                    .meta({ description: 'Value of the custom key associated with the user.' })
                    .exactOptional(),
                }),
              )
              .max(10)
              .meta({ description: 'Custom keys and values assigned to the meeting.' })
              .exactOptional(),
            encryption_type: z
              .enum(['enhanced_encryption', 'e2ee'])
              .meta({
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              })
              .exactOptional(),
            enforce_login: z
              .boolean()
              .meta({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              })
              .exactOptional(),
            enforce_login_domains: z
              .string()
              .meta({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              })
              .exactOptional(),
            global_dial_in_countries: z
              .array(z.string())
              .meta({ description: 'List of global dial-in countries' })
              .exactOptional(),
            global_dial_in_numbers: z
              .array(
                z.object({
                  city: z
                    .string()
                    .meta({ description: 'City of the number, if any. For example, Chicago.' })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({ description: 'Country code. For example, BR.' })
                    .exactOptional(),
                  country_name: z
                    .string()
                    .meta({ description: 'Full name of country. For example, Brazil.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({ description: 'Phone number. For example, +1 2332357613.' })
                    .exactOptional(),
                  type: z
                    .enum(['toll', 'tollfree'])
                    .meta({ description: 'Type of number. ' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Global Dial-in Countries/Regions' })
              .exactOptional(),
            host_video: z
              .boolean()
              .meta({ description: 'Start video when the host joins the meeting.' })
              .exactOptional(),
            in_meeting: z
              .boolean()
              .default(false)
              .meta({ description: 'Host meeting in India.' })
              .exactOptional(),
            jbh_time: z
              .union([z.literal(0), z.literal(5), z.literal(10)])
              .meta({
                description:
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              })
              .exactOptional(),
            join_before_host: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              })
              .exactOptional(),
            language_interpretation: z
              .object({
                enable: z.boolean().exactOptional(),
                interpreters: z
                  .array(
                    z.object({
                      email: z
                        .email()
                        .meta({ description: 'Email address of the interpreter.' })
                        .exactOptional(),
                      languages: z
                        .string()
                        .meta({
                          description:
                            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Information associated with the interpreter.' })
                  .exactOptional(),
              })
              .exactOptional(),
            meeting_authentication: z
              .boolean()
              .meta({ description: '`true`- Only authenticated users can join meetings.' })
              .exactOptional(),
            mute_upon_entry: z
              .boolean()
              .default(false)
              .meta({ description: 'Mute participants upon entry.' })
              .exactOptional(),
            participant_video: z
              .boolean()
              .meta({ description: 'Start video when participants join the meeting.' })
              .exactOptional(),
            registrants_confirmation_email: z
              .boolean()
              .meta({
                description: 'Send confirmation email to registrants upon successful registration.',
              })
              .exactOptional(),
            registrants_email_notification: z
              .boolean()
              .meta({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              })
              .exactOptional(),
            registration_type: z
              .union([z.literal(1), z.literal(2), z.literal(3)])
              .default(1)
              .meta({
                description:
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              })
              .exactOptional(),
            show_share_button: z
              .boolean()
              .meta({
                description:
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              })
              .exactOptional(),
            use_pmi: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              })
              .exactOptional(),
            waiting_room: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable waiting room' })
              .exactOptional(),
            watermark: z
              .boolean()
              .default(false)
              .meta({ description: 'Add watermark when viewing a shared screen.' })
              .exactOptional(),
          })
          .meta({ description: 'Meeting settings.' }),
        z.object({
          registrants_confirmation_email: z
            .boolean()
            .meta({ description: 'Send confirmation Email to Registrants' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
      })
      .exactOptional(),
    template_id: z
      .string()
      .meta({
        description:
          'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
      .default(2)
      .meta({
        description:
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base object for sessions.' })
  .meta({ description: 'Meeting object' })
  .meta({ ref: 'MeetingUpdate' })

export type MeetingUpdate = z.infer<typeof MeetingUpdateSchema>

export const OccurrenceSchema = z
  .object({
    duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
    occurrence_id: z
      .string()
      .meta({
        description:
          'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
      })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start time.' })
      .exactOptional(),
    status: z.string().meta({ description: 'Occurrence status.' }).exactOptional(),
  })
  .meta({ description: 'Occurence object. This object is only returned for Recurring Webinars.' })
  .meta({ ref: 'Occurrence' })

export type Occurrence = z.infer<typeof OccurrenceSchema>

export const OccurrencesSchema = z
  .array(
    z
      .object({
        duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
        occurrence_id: z
          .string()
          .meta({
            description:
              'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
          })
          .exactOptional(),
        start_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Start time.' })
          .exactOptional(),
        status: z.string().meta({ description: 'Occurrence status.' }).exactOptional(),
      })
      .meta({
        description: 'Occurence object. This object is only returned for Recurring Webinars.',
      }),
  )
  .meta({ description: 'Array of occurrence objects.' })
  .meta({ ref: 'Occurrences' })

export type Occurrences = z.infer<typeof OccurrencesSchema>

export const PACSchema = z
  .object({
    conference_id: z.int().meta({ description: 'Conference ID.' }).exactOptional(),
    dedicated_dial_in_number: z
      .array(
        z.object({
          country: z.string().meta({ description: 'Country code.' }).exactOptional(),
          number: z
            .string()
            .meta({ description: 'Dial-in number: length is less than 16.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of dedicated dial-in numbers.' })
      .exactOptional(),
    global_dial_in_numbers: z
      .array(
        z.object({
          country: z.string().meta({ description: 'Country code.' }).exactOptional(),
          number: z
            .string()
            .meta({ description: 'Dial-in number: length is less than 16.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of global dial-in numbers.' })
      .exactOptional(),
    listen_only_password: z
      .string()
      .max(6)
      .meta({ description: 'Listen-Only passcode: numeric value - length is less than 6.' })
      .exactOptional(),
    participant_password: z
      .string()
      .min(1)
      .max(6)
      .meta({ description: 'Participant passcode: numeric value - length is less than 6.' })
      .exactOptional(),
  })
  .meta({ description: 'List of PAC accounts.' })
  .meta({ ref: 'PAC' })

export type PAC = z.infer<typeof PACSchema>

export const PaginationSchema = z
  .object({
    next_page_token: z
      .string()
      .meta({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      })
      .exactOptional(),
    page_count: z
      .int()
      .meta({ description: 'The number of pages returned for the request made.' })
      .exactOptional(),
    page_number: z
      .int()
      .default(1)
      .meta({
        description:
          '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
      })
      .exactOptional(),
    page_size: z
      .int()
      .max(300)
      .default(30)
      .meta({ description: 'The number of records returned with a single API call.' })
      .exactOptional(),
    total_records: z
      .int()
      .meta({ description: 'The total number of all the records available across pages.' })
      .exactOptional(),
  })
  .meta({ description: 'Pagination Object.' })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const PaginationTokenSchema = z
  .object({
    next_page_token: z
      .string()
      .meta({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      })
      .exactOptional(),
    page_count: z
      .int()
      .meta({ description: 'The number of pages returned for the request made.' })
      .exactOptional(),
    page_size: z
      .int()
      .max(300)
      .default(30)
      .meta({ description: 'The number of records returned within a single API call.' })
      .exactOptional(),
    total_records: z
      .int()
      .meta({ description: 'The number of all records available across pages.' })
      .exactOptional(),
  })
  .meta({ description: 'Pagination object.' })
  .meta({ ref: 'PaginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const PaginationToken4IMChatSchema = z
  .object({
    next_page_token: z
      .string()
      .meta({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of the available result list exceeds the page size. The expiration period is 15 minutes.',
      })
      .exactOptional(),
    page_size: z
      .int()
      .max(300)
      .default(30)
      .meta({ description: 'The amount of records returns within a single API call. ' })
      .exactOptional(),
  })
  .meta({ description: 'Pagination object.' })
  .meta({ ref: 'PaginationToken4IMChat' })

export type PaginationToken4IMChat = z.infer<typeof PaginationToken4IMChatSchema>

export const PaginationToken4QosSchema = z
  .object({
    next_page_token: z
      .string()
      .meta({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
      })
      .exactOptional(),
    page_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of pages returned for the request made.' })
      .exactOptional(),
    page_size: z
      .int()
      .max(10)
      .default(1)
      .meta({ description: 'The number of items per page.' })
      .exactOptional(),
    total_records: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of all records available across pages.' })
      .exactOptional(),
  })
  .meta({ description: 'Pagination object.' })
  .meta({ ref: 'PaginationToken4Qos' })

export type PaginationToken4Qos = z.infer<typeof PaginationToken4QosSchema>

export const PanelistSchema = z
  .object({
    email: z.email().meta({ description: "Panelist's email." }).exactOptional(),
    name: z.string().meta({ description: "Panelist's full name." }).exactOptional(),
  })
  .meta({ description: 'Panelist base object.' })
  .meta({ ref: 'Panelist' })

export type Panelist = z.infer<typeof PanelistSchema>

export const PanelistListSchema = z
  .object({
    panelists: z
      .array(
        z.intersection(
          z.intersection(
            z.object({ id: z.string().meta({ description: "Panelist's ID." }).exactOptional() }),
            z
              .object({
                email: z.email().meta({ description: "Panelist's email." }).exactOptional(),
                name: z.string().meta({ description: "Panelist's full name." }).exactOptional(),
              })
              .meta({ description: 'Panelist base object.' }),
          ),
          z.object({ join_url: z.string().meta({ description: 'Join URL.' }).exactOptional() }),
        ),
      )
      .meta({ description: 'List of panelist objects.' })
      .exactOptional(),
    total_records: z.int().meta({ description: 'Total records.' }).exactOptional(),
  })
  .meta({ description: 'List of panelists.' })
  .meta({ ref: 'PanelistList' })

export type PanelistList = z.infer<typeof PanelistListSchema>

export const PhonePlanSchema = z
  .object({
    plan_base: z
      .object({
        callout_countries: z
          .string()
          .meta({
            description:
              'Call-out countries: multiple values should separated by  commas. For a list of allowed values, refer to the "ID" field in [this](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#tsp-call-out-countries) table.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Additional phone base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
          })
          .exactOptional(),
      })
      .meta({ description: 'Additional phone base plans.' })
      .exactOptional(),
    plan_calling: z
      .array(
        z.object({
          hosts: z.int().exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'Additional phone calling <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Additional phone calling plans.' })
      .exactOptional(),
    plan_number: z
      .array(
        z.object({
          hosts: z.int().exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'Additional phone number <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#additional-zoom-phone-plans">plan type.</a>',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Additional phone number plans.' })
      .exactOptional(),
  })
  .meta({ description: 'Phone Plan Object' })
  .meta({ ref: 'PhonePlan' })

export type PhonePlan = z.infer<typeof PhonePlanSchema>

export const PollSchema = z
  .object({
    questions: z
      .array(
        z.object({
          answers: z
            .array(z.string())
            .meta({ description: 'Answers to the questions' })
            .exactOptional(),
          name: z
            .string()
            .meta({ description: 'Question to be asked to the attendees.' })
            .exactOptional(),
          type: z
            .enum(['single', 'multiple'])
            .meta({
              description:
                'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of Polls' })
      .exactOptional(),
    title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
  })
  .meta({ description: 'Poll' })
  .meta({ ref: 'Poll' })

export type Poll = z.infer<typeof PollSchema>

export const PollListSchema = z
  .object({
    polls: z
      .array(
        z.intersection(
          z.object({
            id: z.string().meta({ description: 'ID of Poll' }).exactOptional(),
            status: z
              .enum(['notstart', 'started', 'ended', 'sharing'])
              .meta({
                description:
                  'Status of Poll:<br>`notstart` - Poll not started<br>`started` - Poll started<br>`ended` - Poll ended<br>`sharing` - Sharing poll results',
              })
              .exactOptional(),
          }),
          z
            .object({
              questions: z
                .array(
                  z.object({
                    answers: z
                      .array(z.string())
                      .meta({ description: 'Answers to the questions' })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Question to be asked to the attendees.' })
                      .exactOptional(),
                    type: z
                      .enum(['single', 'multiple'])
                      .meta({
                        description:
                          'Poll Question & Answer type:<br>`single` - Single choice<br>`mutliple` - Multiple choice',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Array of Polls' })
                .exactOptional(),
              title: z.string().meta({ description: 'Title for the poll.' }).exactOptional(),
            })
            .meta({ description: 'Poll' }),
        ),
      )
      .meta({ description: 'Array of Polls' })
      .exactOptional(),
    total_records: z
      .int()
      .meta({ description: 'The number of all records available across pages' })
      .exactOptional(),
  })
  .meta({ description: 'Poll List' })
  .meta({ ref: 'PollList' })

export type PollList = z.infer<typeof PollListSchema>

export const ProfileSchema = z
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
        value: z.string().meta({ description: 'Abbreviated country code.' }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Profile' })

export type Profile = z.infer<typeof ProfileSchema>

export const QOSAudioSchema = z
  .object({
    avg_loss: z
      .string()
      .meta({
        description:
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
      })
      .exactOptional(),
    bitrate: z
      .string()
      .meta({
        description:
          'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
      })
      .exactOptional(),
    jitter: z
      .string()
      .meta({
        description:
          'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
      })
      .exactOptional(),
    latency: z
      .string()
      .meta({
        description:
          'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
      })
      .exactOptional(),
    max_loss: z
      .string()
      .meta({
        description:
          'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Quality of Service object.' })
  .meta({ ref: 'QOSAudio' })

export type QOSAudio = z.infer<typeof QOSAudioSchema>

export const QOSParticipantSchema = z
  .object({
    device: z
      .string()
      .meta({ description: 'The type of device using which the participant joined the meeting.' })
      .exactOptional(),
    domain: z.string().meta({ description: "Participant's PC domain." }).exactOptional(),
    harddisk_id: z.string().meta({ description: "Participant's hard disk ID." }).exactOptional(),
    ip_address: z.string().meta({ description: "Participant's IP address." }).exactOptional(),
    join_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time at which participant joined the meeting.' })
      .exactOptional(),
    leave_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time at which participant left the meeting.' })
      .exactOptional(),
    location: z.string().meta({ description: "Participant's location." }).exactOptional(),
    mac_addr: z.string().meta({ description: "Participant's MAC address." }).exactOptional(),
    pc_name: z.string().meta({ description: "Participant's PC name." }).exactOptional(),
    user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
    user_name: z.string().meta({ description: 'Participant display name.' }).exactOptional(),
    user_qos: z
      .array(
        z.object({
          as_device_from_crc: z
            .object({
              avg_loss: z
                .string()
                .meta({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                })
                .exactOptional(),
              bitrate: z
                .string()
                .meta({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                })
                .exactOptional(),
              jitter: z
                .string()
                .meta({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              latency: z
                .string()
                .meta({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              max_loss: z
                .string()
                .meta({
                  description:
                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
            })
            .exactOptional(),
          as_device_to_crc: z
            .object({
              avg_loss: z
                .string()
                .meta({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                })
                .exactOptional(),
              bitrate: z
                .string()
                .meta({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                })
                .exactOptional(),
              jitter: z
                .string()
                .meta({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              latency: z
                .string()
                .meta({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              max_loss: z
                .string()
                .meta({
                  description:
                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
            })
            .exactOptional(),
          as_input: z
            .intersection(
              z
                .object({
                  avg_loss: z
                    .string()
                    .meta({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    })
                    .exactOptional(),
                  bitrate: z
                    .string()
                    .meta({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    })
                    .exactOptional(),
                  jitter: z
                    .string()
                    .meta({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    })
                    .exactOptional(),
                  latency: z
                    .string()
                    .meta({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    })
                    .exactOptional(),
                  max_loss: z
                    .string()
                    .meta({
                      description:
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Quality of Service object.' }),
              z.object({
                frame_rate: z
                  .string()
                  .meta({
                    description:
                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                  })
                  .exactOptional(),
                resolution: z
                  .string()
                  .meta({
                    description:
                      'The number of pixels in each dimension that can be displayed by your video camera.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Quality of service object.' })
            .exactOptional(),
          as_output: z
            .intersection(
              z
                .object({
                  avg_loss: z
                    .string()
                    .meta({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    })
                    .exactOptional(),
                  bitrate: z
                    .string()
                    .meta({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    })
                    .exactOptional(),
                  jitter: z
                    .string()
                    .meta({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    })
                    .exactOptional(),
                  latency: z
                    .string()
                    .meta({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    })
                    .exactOptional(),
                  max_loss: z
                    .string()
                    .meta({
                      description:
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Quality of Service object.' }),
              z.object({
                frame_rate: z
                  .string()
                  .meta({
                    description:
                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                  })
                  .exactOptional(),
                resolution: z
                  .string()
                  .meta({
                    description:
                      'The number of pixels in each dimension that can be displayed by your video camera.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Quality of service object.' })
            .exactOptional(),
          audio_device_from_crc: z
            .object({
              avg_loss: z
                .string()
                .meta({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                })
                .exactOptional(),
              bitrate: z
                .string()
                .meta({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                })
                .exactOptional(),
              jitter: z
                .string()
                .meta({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              latency: z
                .string()
                .meta({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              max_loss: z
                .string()
                .meta({
                  description:
                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
            })
            .exactOptional(),
          audio_device_to_crc: z
            .object({
              avg_loss: z
                .string()
                .meta({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                })
                .exactOptional(),
              bitrate: z
                .string()
                .meta({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                })
                .exactOptional(),
              jitter: z
                .string()
                .meta({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              latency: z
                .string()
                .meta({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              max_loss: z
                .string()
                .meta({
                  description:
                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
            })
            .exactOptional(),
          audio_input: z
            .object({
              avg_loss: z
                .string()
                .meta({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                })
                .exactOptional(),
              bitrate: z
                .string()
                .meta({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                })
                .exactOptional(),
              jitter: z
                .string()
                .meta({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              latency: z
                .string()
                .meta({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              max_loss: z
                .string()
                .meta({
                  description:
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Quality of Service object.' })
            .exactOptional(),
          audio_output: z
            .object({
              avg_loss: z
                .string()
                .meta({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                })
                .exactOptional(),
              bitrate: z
                .string()
                .meta({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                })
                .exactOptional(),
              jitter: z
                .string()
                .meta({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              latency: z
                .string()
                .meta({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              max_loss: z
                .string()
                .meta({
                  description:
                    'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Quality of Service object.' })
            .exactOptional(),
          cpu_usage: z
            .object({
              system_max_cpu_usage: z
                .string()
                .meta({ description: 'System Maximum CPU Usage' })
                .exactOptional(),
              zoom_avg_cpu_usage: z
                .string()
                .meta({ description: 'Zoom Average CPU Usage' })
                .exactOptional(),
              zoom_max_cpu_usage: z
                .string()
                .meta({ description: 'Zoom Maximum CPU Usage' })
                .exactOptional(),
              zoom_min_cpu_usage: z
                .string()
                .meta({ description: 'Zoom Minimum CPU Usage' })
                .exactOptional(),
            })
            .exactOptional(),
          date_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Date-time of QOS' })
            .exactOptional(),
          video_device_from_crc: z
            .object({
              avg_loss: z
                .string()
                .meta({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                })
                .exactOptional(),
              bitrate: z
                .string()
                .meta({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                })
                .exactOptional(),
              jitter: z
                .string()
                .meta({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              latency: z
                .string()
                .meta({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              max_loss: z
                .string()
                .meta({
                  description:
                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
            })
            .exactOptional(),
          video_device_to_crc: z
            .object({
              avg_loss: z
                .string()
                .meta({
                  description:
                    'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                })
                .exactOptional(),
              bitrate: z
                .string()
                .meta({
                  description:
                    'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                })
                .exactOptional(),
              jitter: z
                .string()
                .meta({
                  description:
                    'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              latency: z
                .string()
                .meta({
                  description:
                    'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                })
                .exactOptional(),
              max_loss: z
                .string()
                .meta({
                  description:
                    'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
            })
            .exactOptional(),
          video_input: z
            .intersection(
              z
                .object({
                  avg_loss: z
                    .string()
                    .meta({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    })
                    .exactOptional(),
                  bitrate: z
                    .string()
                    .meta({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    })
                    .exactOptional(),
                  jitter: z
                    .string()
                    .meta({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    })
                    .exactOptional(),
                  latency: z
                    .string()
                    .meta({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    })
                    .exactOptional(),
                  max_loss: z
                    .string()
                    .meta({
                      description:
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Quality of Service object.' }),
              z.object({
                frame_rate: z
                  .string()
                  .meta({
                    description:
                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                  })
                  .exactOptional(),
                resolution: z
                  .string()
                  .meta({
                    description:
                      'The number of pixels in each dimension that can be displayed by your video camera.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Quality of service object.' })
            .exactOptional(),
          video_output: z
            .intersection(
              z
                .object({
                  avg_loss: z
                    .string()
                    .meta({
                      description:
                        'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                    })
                    .exactOptional(),
                  bitrate: z
                    .string()
                    .meta({
                      description:
                        'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                    })
                    .exactOptional(),
                  jitter: z
                    .string()
                    .meta({
                      description:
                        'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                    })
                    .exactOptional(),
                  latency: z
                    .string()
                    .meta({
                      description:
                        'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                    })
                    .exactOptional(),
                  max_loss: z
                    .string()
                    .meta({
                      description:
                        'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Quality of Service object.' }),
              z.object({
                frame_rate: z
                  .string()
                  .meta({
                    description:
                      'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                  })
                  .exactOptional(),
                resolution: z
                  .string()
                  .meta({
                    description:
                      'The number of pixels in each dimension that can be displayed by your video camera.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Quality of service object.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Quality of service provided to the user.' })
      .exactOptional(),
    version: z.string().meta({ description: "Participant's Zoom Client version." }).exactOptional(),
  })
  .meta({ description: 'Participant QOS.' })
  .meta({ ref: 'QOSParticipant' })

export type QOSParticipant = z.infer<typeof QOSParticipantSchema>

export const QOSParticipantListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceed the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_size: z
          .int()
          .max(10)
          .default(1)
          .meta({ description: 'The number of items per page.' })
          .exactOptional(),
        total_records: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of all records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination object.' }),
    z.object({
      participants: z
        .array(
          z
            .object({
              device: z
                .string()
                .meta({
                  description: 'The type of device using which the participant joined the meeting.',
                })
                .exactOptional(),
              domain: z.string().meta({ description: "Participant's PC domain." }).exactOptional(),
              harddisk_id: z
                .string()
                .meta({ description: "Participant's hard disk ID." })
                .exactOptional(),
              ip_address: z
                .string()
                .meta({ description: "Participant's IP address." })
                .exactOptional(),
              join_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time at which participant joined the meeting.' })
                .exactOptional(),
              leave_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time at which participant left the meeting.' })
                .exactOptional(),
              location: z.string().meta({ description: "Participant's location." }).exactOptional(),
              mac_addr: z
                .string()
                .meta({ description: "Participant's MAC address." })
                .exactOptional(),
              pc_name: z.string().meta({ description: "Participant's PC name." }).exactOptional(),
              user_id: z.uuid().meta({ description: 'Participant ID.' }).exactOptional(),
              user_name: z
                .string()
                .meta({ description: 'Participant display name.' })
                .exactOptional(),
              user_qos: z
                .array(
                  z.object({
                    as_device_from_crc: z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'QoS metrics on screen shares by a participant who joined the meeting via a Cloud Room Connector.',
                      })
                      .exactOptional(),
                    as_device_to_crc: z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'QoS metrics on screen shares output being received by a participant who joined the meeting via a Cloud Room Connector.',
                      })
                      .exactOptional(),
                    as_input: z
                      .intersection(
                        z
                          .object({
                            avg_loss: z
                              .string()
                              .meta({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              })
                              .exactOptional(),
                            bitrate: z
                              .string()
                              .meta({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              })
                              .exactOptional(),
                            jitter: z
                              .string()
                              .meta({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              })
                              .exactOptional(),
                            latency: z
                              .string()
                              .meta({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              })
                              .exactOptional(),
                            max_loss: z
                              .string()
                              .meta({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Quality of Service object.' }),
                        z.object({
                          frame_rate: z
                            .string()
                            .meta({
                              description:
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                            })
                            .exactOptional(),
                          resolution: z
                            .string()
                            .meta({
                              description:
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service object.' })
                      .exactOptional(),
                    as_output: z
                      .intersection(
                        z
                          .object({
                            avg_loss: z
                              .string()
                              .meta({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              })
                              .exactOptional(),
                            bitrate: z
                              .string()
                              .meta({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              })
                              .exactOptional(),
                            jitter: z
                              .string()
                              .meta({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              })
                              .exactOptional(),
                            latency: z
                              .string()
                              .meta({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              })
                              .exactOptional(),
                            max_loss: z
                              .string()
                              .meta({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Quality of Service object.' }),
                        z.object({
                          frame_rate: z
                            .string()
                            .meta({
                              description:
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                            })
                            .exactOptional(),
                          resolution: z
                            .string()
                            .meta({
                              description:
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service object.' })
                      .exactOptional(),
                    audio_device_from_crc: z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'QoS metrics on audio being sent by a participant who joined the meeting via a Cloud Room Connector.',
                      })
                      .exactOptional(),
                    audio_device_to_crc: z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'QoS metrics on audio received by a participant who joined the meeting via a Cloud Room Connector.',
                      })
                      .exactOptional(),
                    audio_input: z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' })
                      .exactOptional(),
                    audio_output: z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Quality of Service object.' })
                      .exactOptional(),
                    cpu_usage: z
                      .object({
                        system_max_cpu_usage: z
                          .string()
                          .meta({ description: 'System Maximum CPU Usage' })
                          .exactOptional(),
                        zoom_avg_cpu_usage: z
                          .string()
                          .meta({ description: 'Zoom Average CPU Usage' })
                          .exactOptional(),
                        zoom_max_cpu_usage: z
                          .string()
                          .meta({ description: 'Zoom Maximum CPU Usage' })
                          .exactOptional(),
                        zoom_min_cpu_usage: z
                          .string()
                          .meta({ description: 'Zoom Minimum CPU Usage' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    date_time: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Date-time of QOS' })
                      .exactOptional(),
                    video_device_from_crc: z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'QoS metrics on video input being sent from a Cloud Room Connector used by the participant to join the meeting.',
                      })
                      .exactOptional(),
                    video_device_to_crc: z
                      .object({
                        avg_loss: z
                          .string()
                          .meta({
                            description:
                              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                          })
                          .exactOptional(),
                        bitrate: z
                          .string()
                          .meta({
                            description:
                              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                          })
                          .exactOptional(),
                        jitter: z
                          .string()
                          .meta({
                            description:
                              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        latency: z
                          .string()
                          .meta({
                            description:
                              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                          })
                          .exactOptional(),
                        max_loss: z
                          .string()
                          .meta({
                            description:
                              'The max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'QoS metrics on video output received by a participant who joined the meeting via a Cloud Room Connector.',
                      })
                      .exactOptional(),
                    video_input: z
                      .intersection(
                        z
                          .object({
                            avg_loss: z
                              .string()
                              .meta({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              })
                              .exactOptional(),
                            bitrate: z
                              .string()
                              .meta({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              })
                              .exactOptional(),
                            jitter: z
                              .string()
                              .meta({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              })
                              .exactOptional(),
                            latency: z
                              .string()
                              .meta({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              })
                              .exactOptional(),
                            max_loss: z
                              .string()
                              .meta({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Quality of Service object.' }),
                        z.object({
                          frame_rate: z
                            .string()
                            .meta({
                              description:
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                            })
                            .exactOptional(),
                          resolution: z
                            .string()
                            .meta({
                              description:
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service object.' })
                      .exactOptional(),
                    video_output: z
                      .intersection(
                        z
                          .object({
                            avg_loss: z
                              .string()
                              .meta({
                                description:
                                  'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
                              })
                              .exactOptional(),
                            bitrate: z
                              .string()
                              .meta({
                                description:
                                  'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
                              })
                              .exactOptional(),
                            jitter: z
                              .string()
                              .meta({
                                description:
                                  'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
                              })
                              .exactOptional(),
                            latency: z
                              .string()
                              .meta({
                                description:
                                  'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
                              })
                              .exactOptional(),
                            max_loss: z
                              .string()
                              .meta({
                                description:
                                  'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Quality of Service object.' }),
                        z.object({
                          frame_rate: z
                            .string()
                            .meta({
                              description:
                                'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
                            })
                            .exactOptional(),
                          resolution: z
                            .string()
                            .meta({
                              description:
                                'The number of pixels in each dimension that can be displayed by your video camera.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Quality of service object.' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Quality of service provided to the user.' })
                .exactOptional(),
              version: z
                .string()
                .meta({ description: "Participant's Zoom Client version." })
                .exactOptional(),
            })
            .meta({ description: 'Participant QOS.' }),
        )
        .meta({ description: 'Array of user objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Participant QOS list.' })
  .meta({ ref: 'QOSParticipantList' })

export type QOSParticipantList = z.infer<typeof QOSParticipantListSchema>

export const QOSVideoSchema = z
  .intersection(
    z
      .object({
        avg_loss: z
          .string()
          .meta({
            description:
              'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination. ',
          })
          .exactOptional(),
        bitrate: z
          .string()
          .meta({
            description:
              'The number of bits per second that can be transmitted along a digital network. The value of this field is expressed in kbps.',
          })
          .exactOptional(),
        jitter: z
          .string()
          .meta({
            description:
              'The variation in the delay of received packets. The value of this field is expressed in milliseconds. ',
          })
          .exactOptional(),
        latency: z
          .string()
          .meta({
            description:
              'The amount of time it takes for a packet to travel from one point to another. The value of this field is expressed in milliseconds. ',
          })
          .exactOptional(),
        max_loss: z
          .string()
          .meta({
            description:
              'Max loss: the max amount of packet loss, that is the max percentage of packets that fail to arrive at their destination.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Quality of Service object.' }),
    z.object({
      frame_rate: z
        .string()
        .meta({
          description:
            'The rate at which your video camera can produce unique images, or frames. Zoom supports a frame rate of up to 30fps.',
        })
        .exactOptional(),
      resolution: z
        .string()
        .meta({
          description:
            'The number of pixels in each dimension that can be displayed by your video camera.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Quality of service object.' })
  .meta({ ref: 'QOSVideo' })

export type QOSVideo = z.infer<typeof QOSVideoSchema>

export const QoSPhoneSchema = z
  .object({
    avg_loss: z
      .string()
      .meta({
        description:
          'The average amount of packet loss, i.e., the percentage of packets that fail to arrive at their destination.',
      })
      .exactOptional(),
    bitrate: z
      .string()
      .meta({
        description:
          'The number of bits per second that can be transmitted along a digital network.',
      })
      .exactOptional(),
    jitter: z
      .string()
      .meta({ description: 'The variation in the delay of received packets.' })
      .exactOptional(),
    max_loss: z
      .string()
      .meta({
        description:
          'The max amount of packet loss, i.e., the max percentage of packets that fail to arrive at their destination.',
      })
      .exactOptional(),
    mos: z
      .string()
      .meta({
        description:
          'Mean Opinion Score(MOS) measures voice quality on a scale of 1 to 5. A MOS greater than or equal to 3.5 means good quality, while below 3.5 means poor quality.',
      })
      .exactOptional(),
    network_delay: z
      .string()
      .meta({
        description:
          'The amount of time it takes for a VoIP packet to travel from one point to another.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Quality of Service object.' })
  .meta({ ref: 'QoSPhone' })

export type QoSPhone = z.infer<typeof QoSPhoneSchema>

export const RecordingSchema = z
  .object({
    deleted_time: z
      .string()
      .meta({
        description:
          'The time at which recording was deleted. Returned in the response only for trash query.',
      })
      .exactOptional(),
    download_url: z
      .string()
      .meta({
        description:
          "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
      })
      .exactOptional(),
    file_size: z.number().meta({ description: 'The recording file size.' }).exactOptional(),
    file_type: z
      .string()
      .meta({
        description:
          'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The recording file ID. Included in the response of general query.' })
      .exactOptional(),
    meeting_id: z.string().meta({ description: 'The meeting ID. ' }).exactOptional(),
    play_url: z
      .string()
      .meta({ description: 'The URL using which a recording file can be played.' })
      .exactOptional(),
    recording_end: z
      .string()
      .meta({ description: 'The recording end time. Response in general query.' })
      .exactOptional(),
    recording_start: z.string().meta({ description: 'The recording start time.' }).exactOptional(),
    recording_type: z
      .string()
      .meta({
        description:
          'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
      })
      .exactOptional(),
    status: z.literal('completed').meta({ description: 'The recording status.' }).exactOptional(),
  })
  .meta({ description: 'Recording file object.' })
  .meta({ ref: 'Recording' })

export type Recording = z.infer<typeof RecordingSchema>

export const RecordingListSchema = z
  .object({
    recording_files: z
      .array(
        z
          .object({
            deleted_time: z
              .string()
              .meta({
                description:
                  'The time at which recording was deleted. Returned in the response only for trash query.',
              })
              .exactOptional(),
            download_url: z
              .string()
              .meta({
                description:
                  "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
              })
              .exactOptional(),
            file_size: z.number().meta({ description: 'The recording file size.' }).exactOptional(),
            file_type: z
              .string()
              .meta({
                description:
                  'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'The recording file ID. Included in the response of general query.',
              })
              .exactOptional(),
            meeting_id: z.string().meta({ description: 'The meeting ID. ' }).exactOptional(),
            play_url: z
              .string()
              .meta({ description: 'The URL using which a recording file can be played.' })
              .exactOptional(),
            recording_end: z
              .string()
              .meta({ description: 'The recording end time. Response in general query.' })
              .exactOptional(),
            recording_start: z
              .string()
              .meta({ description: 'The recording start time.' })
              .exactOptional(),
            recording_type: z
              .string()
              .meta({
                description:
                  'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
              })
              .exactOptional(),
            status: z
              .literal('completed')
              .meta({ description: 'The recording status.' })
              .exactOptional(),
          })
          .meta({ description: 'Recording file object.' }),
      )
      .meta({ description: 'List of recording file.' })
      .exactOptional(),
  })
  .meta({ description: 'List of recording file.' })
  .meta({ ref: 'RecordingList' })

export type RecordingList = z.infer<typeof RecordingListSchema>

export const RecordingMeetingSchema = z
  .intersection(
    z.object({
      account_id: z
        .string()
        .meta({ description: 'Unique Identifier of the user account.' })
        .exactOptional(),
      duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
      host_id: z
        .string()
        .meta({ description: 'ID of the user set as host of meeting.' })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Meeting ID - also known as the meeting number.' })
        .exactOptional(),
      recording_count: z
        .string()
        .meta({
          description: 'Number of recording files returned in the response of this API call.',
        })
        .exactOptional(),
      start_time: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time at which the meeting started.' })
        .exactOptional(),
      topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
      total_size: z.string().meta({ description: 'Total size of the recording.' }).exactOptional(),
      type: z
        .string()
        .meta({
          description:
            'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
        })
        .exactOptional(),
      uuid: z
        .string()
        .meta({
          description:
            'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
        })
        .exactOptional(),
    }),
    z
      .object({
        recording_files: z
          .array(
            z
              .object({
                deleted_time: z
                  .string()
                  .meta({
                    description:
                      'The time at which recording was deleted. Returned in the response only for trash query.',
                  })
                  .exactOptional(),
                download_url: z
                  .string()
                  .meta({
                    description:
                      "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                  })
                  .exactOptional(),
                file_size: z
                  .number()
                  .meta({ description: 'The recording file size.' })
                  .exactOptional(),
                file_type: z
                  .string()
                  .meta({
                    description:
                      'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                  })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description:
                      'The recording file ID. Included in the response of general query.',
                  })
                  .exactOptional(),
                meeting_id: z.string().meta({ description: 'The meeting ID. ' }).exactOptional(),
                play_url: z
                  .string()
                  .meta({ description: 'The URL using which a recording file can be played.' })
                  .exactOptional(),
                recording_end: z
                  .string()
                  .meta({ description: 'The recording end time. Response in general query.' })
                  .exactOptional(),
                recording_start: z
                  .string()
                  .meta({ description: 'The recording start time.' })
                  .exactOptional(),
                recording_type: z
                  .string()
                  .meta({
                    description:
                      'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                  })
                  .exactOptional(),
                status: z
                  .literal('completed')
                  .meta({ description: 'The recording status.' })
                  .exactOptional(),
              })
              .meta({ description: 'Recording file object.' }),
          )
          .meta({ description: 'List of recording file.' })
          .exactOptional(),
      })
      .meta({ description: 'List of recording file.' }),
  )
  .meta({ description: 'The recording meeting object.' })
  .meta({ ref: 'RecordingMeeting' })

export type RecordingMeeting = z.infer<typeof RecordingMeetingSchema>

export const RecordingMeetingListSchema = z
  .intersection(
    z.intersection(
      z
        .object({
          from: z.iso.date().meta({ description: 'Start Date.' }).exactOptional(),
          to: z.iso.date().meta({ description: 'End Date.' }).exactOptional(),
        })
        .meta({ description: 'DateTime Object.' }),
      z
        .object({
          next_page_token: z
            .string()
            .meta({
              description:
                'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
            })
            .exactOptional(),
          page_count: z
            .int()
            .meta({ description: 'The number of pages returned for the request made.' })
            .exactOptional(),
          page_size: z
            .int()
            .max(300)
            .default(30)
            .meta({ description: 'The number of records returned within a single API call.' })
            .exactOptional(),
          total_records: z
            .int()
            .meta({ description: 'The number of all records available across pages.' })
            .exactOptional(),
        })
        .meta({ description: 'Pagination object.' }),
    ),
    z.object({
      meetings: z
        .array(
          z
            .intersection(
              z.object({
                account_id: z
                  .string()
                  .meta({ description: 'Unique Identifier of the user account.' })
                  .exactOptional(),
                duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
                host_id: z
                  .string()
                  .meta({ description: 'ID of the user set as host of meeting.' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Meeting ID - also known as the meeting number.' })
                  .exactOptional(),
                recording_count: z
                  .string()
                  .meta({
                    description:
                      'Number of recording files returned in the response of this API call.',
                  })
                  .exactOptional(),
                start_time: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'The time at which the meeting started.' })
                  .exactOptional(),
                topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
                total_size: z
                  .string()
                  .meta({ description: 'Total size of the recording.' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description:
                      'Type of the meeting that was recorded.\n\nMeeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
                  })
                  .exactOptional(),
                uuid: z
                  .string()
                  .meta({
                    description:
                      'Unique Meeting Identifier. Each instance of the meeting will have its own UUID.',
                  })
                  .exactOptional(),
              }),
              z
                .object({
                  recording_files: z
                    .array(
                      z
                        .object({
                          deleted_time: z
                            .string()
                            .meta({
                              description:
                                'The time at which recording was deleted. Returned in the response only for trash query.',
                            })
                            .exactOptional(),
                          download_url: z
                            .string()
                            .meta({
                              description:
                                "The URL using which the recording file can be downloaded. **To access a private or password protected cloud recording of a user in your account, you can use a [Zoom JWT App Type](https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-jwt-app). Use the generated JWT token as the value of the `access_token` query parameter and include this query parameter at the end of the URL as shown in the example.**  \n<br>\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ JWT Token }}`\n\n**Similarly, if the user has installed your OAuth app that contains recording scope(s), you can also use the user's [OAuth access token](https://marketplace.zoom.us/docs/guides/auth/oauth) to download the Cloud Recording.**<br>\n\nExample: `https://api.zoom.us/recording/download/{{ Download Path }}?access_token={{ OAuth Access Token }}`\n\n",
                            })
                            .exactOptional(),
                          file_size: z
                            .number()
                            .meta({ description: 'The recording file size.' })
                            .exactOptional(),
                          file_type: z
                            .string()
                            .meta({
                              description:
                                'The recording file type. The value of this field could be one of the following:<br>\n`MP4`: Video file of the recording.<br>`M4A` Audio-only file of the recording.<br>`TIMELINE`: Timestamp file of the recording in JSON file format. To get a timeline file, the "Add a timestamp to the recording" setting must be enabled in the [recording settings](https://support.zoom.us/hc/en-us/articles/203741855-Cloud-recording#h_3f14c3a4-d16b-4a3c-bbe5-ef7d24500048). The time will display in the host\'s timezone, set on their Zoom profile.\n<br> `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>`CC`: File containing closed captions of the recording in VTT file format.<br>`CSV`: File containing polling data in csv format.\n\n<br>\n\nA recording file object with file type of either `CC` or `TIMELINE` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                            })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({
                              description:
                                'The recording file ID. Included in the response of general query.',
                            })
                            .exactOptional(),
                          meeting_id: z
                            .string()
                            .meta({ description: 'The meeting ID. ' })
                            .exactOptional(),
                          play_url: z
                            .string()
                            .meta({
                              description: 'The URL using which a recording file can be played.',
                            })
                            .exactOptional(),
                          recording_end: z
                            .string()
                            .meta({
                              description: 'The recording end time. Response in general query.',
                            })
                            .exactOptional(),
                          recording_start: z
                            .string()
                            .meta({ description: 'The recording start time.' })
                            .exactOptional(),
                          recording_type: z
                            .string()
                            .meta({
                              description:
                                'The recording type. The value of this field can be one of the following:<br>`shared_screen_with_speaker_view(CC)`<br>`shared_screen_with_speaker_view`<br>`shared_screen_with_gallery_view`<br>`speaker_view`<br>`gallery_view`<br>`shared_screen`<br>`audio_only`<br>`audio_transcript`<br>`chat_file`<br>`active_speaker`<br>`poll`',
                            })
                            .exactOptional(),
                          status: z
                            .literal('completed')
                            .meta({ description: 'The recording status.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Recording file object.' }),
                    )
                    .meta({ description: 'List of recording file.' })
                    .exactOptional(),
                })
                .meta({ description: 'List of recording file.' }),
            )
            .meta({ description: 'The recording meeting object.' }),
        )
        .meta({ description: 'List of recordings.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of recordings.' })
  .meta({ ref: 'RecordingMeetingList' })

export type RecordingMeetingList = z.infer<typeof RecordingMeetingListSchema>

export const RecordingRegistrantListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      registrants: z
        .array(
          z.intersection(
            z.object({ id: z.string().exactOptional() }),
            z
              .object({
                address: z.string().meta({ description: "Registrant's address." }).exactOptional(),
                city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
                comments: z
                  .string()
                  .meta({
                    description:
                      'A field that allows registrants to provide any questions or comments that they might have.',
                  })
                  .exactOptional(),
                country: z
                  .string()
                  .meta({
                    description:
                      "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                  })
                  .exactOptional(),
                custom_questions: z
                  .array(
                    z
                      .object({
                        title: z.string().exactOptional(),
                        value: z.string().exactOptional(),
                      })
                      .meta({ description: 'Custom Question.' }),
                  )
                  .meta({ description: 'Custom questions.' })
                  .exactOptional(),
                email: z
                  .string()
                  .max(128)
                  .meta({ description: 'A valid email address of the registrant.' }),
                first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
                industry: z
                  .string()
                  .meta({ description: "Registrant's Industry." })
                  .exactOptional(),
                job_title: z
                  .string()
                  .meta({ description: "Registrant's job title." })
                  .exactOptional(),
                last_name: z
                  .string()
                  .max(64)
                  .meta({ description: "Registrant's last name." })
                  .exactOptional(),
                no_of_employees: z
                  .string()
                  .meta({
                    description:
                      'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                  })
                  .exactOptional(),
                org: z.string().meta({ description: "Registrant's Organization." }).exactOptional(),
                phone: z
                  .string()
                  .meta({ description: "Registrant's Phone number." })
                  .exactOptional(),
                purchasing_time_frame: z
                  .string()
                  .meta({
                    description:
                      'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                  })
                  .exactOptional(),
                role_in_purchase_process: z
                  .string()
                  .meta({
                    description:
                      'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                  })
                  .exactOptional(),
                state: z
                  .string()
                  .meta({ description: "Registrant's State/Province." })
                  .exactOptional(),
                zip: z
                  .string()
                  .meta({ description: "Registrant's Zip/Postal Code." })
                  .exactOptional(),
              })
              .meta({ description: 'Registrant base object.' })
              .meta({ description: ' Registrant.' }),
          ),
        )
        .meta({ description: 'List of Registrant objects' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of Recording Registration' })
  .meta({ ref: 'RecordingRegistrantList' })

export type RecordingRegistrantList = z.infer<typeof RecordingRegistrantListSchema>

export const RecordingRegistrantQuestionsSchema = z
  .object({
    custom_questions: z
      .array(
        z.object({
          answers: z
            .array(z.string())
            .meta({
              description:
                'Answer choices for the question. Can not be used with Short answer type.',
            })
            .exactOptional(),
          required: z
            .boolean()
            .meta({
              description:
                'State whether registrants are required to answer custom questions or not.',
            })
            .exactOptional(),
          title: z.string().meta({ description: 'Title of the question.' }).exactOptional(),
          type: z
            .enum(['short', 'single', 'multiple'])
            .meta({ description: 'The type of registration question and answers.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of Registrant Custom Questions' })
      .exactOptional(),
    questions: z
      .array(
        z.object({
          field_name: z
            .enum([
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
            ])
            .meta({ description: 'Field name.' })
            .exactOptional(),
          required: z
            .boolean()
            .meta({
              description:
                'State whether the field is required to be answered by the registrant or not.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of Registrant Questions' })
      .exactOptional(),
  })
  .meta({ description: 'Recording Registrant Questions' })
  .meta({ ref: 'RecordingRegistrantQuestions' })

export type RecordingRegistrantQuestions = z.infer<typeof RecordingRegistrantQuestionsSchema>

export const RecordingRegistrantStatusSchema = z
  .object({
    action: z.enum(['approve', 'deny']),
    registrants: z
      .array(z.object({ id: z.string().exactOptional() }))
      .meta({ description: 'List of registrants' })
      .exactOptional(),
  })
  .meta({ description: 'Registrant Status' })
  .meta({ ref: 'RecordingRegistrantStatus' })

export type RecordingRegistrantStatus = z.infer<typeof RecordingRegistrantStatusSchema>

export const RecordingSettingsSchema = z
  .object({
    approval_type: z
      .union([z.literal(0), z.literal(1), z.literal(2)])
      .meta({
        description:
          'Approval type for the registration.<br>\n`0`- Automatically approve the registration when a user registers.<br>\n`1` - Manually approve or deny the registration of a user.<br>\n`2` - No registration required to view the recording.',
      })
      .exactOptional(),
    authentication_domains: z
      .string()
      .meta({ description: 'Authentication domains.' })
      .exactOptional(),
    authentication_option: z
      .string()
      .meta({ description: 'Authentication Options.' })
      .exactOptional(),
    on_demand: z
      .boolean()
      .meta({ description: 'Determine whether registration  isrequired to view the recording.' })
      .exactOptional(),
    password: z
      .string()
      .min(8)
      .max(10)
      .meta({
        description:
          'Enable password protection for the recording by setting a password. The password must have a minimum of **eight** characters with a mix of numbers, letters and special characters.<br><br>\n**Note:** If the account owner or the admin has set minimum password strength requirements for recordings via Account Settings, the password value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      })
      .exactOptional(),
    recording_authentication: z
      .boolean()
      .meta({ description: 'Only authenticated users can view.' })
      .exactOptional(),
    send_email_to_host: z
      .boolean()
      .meta({
        description:
          'Send an email to host when someone registers to view the recording. This applies for On-demand recordings only.',
      })
      .exactOptional(),
    share_recording: z
      .enum(['publicly', 'internally', 'none'])
      .meta({ description: 'Determine how the meeting recording is shared.' })
      .exactOptional(),
    show_social_share_buttons: z
      .boolean()
      .meta({
        description:
          'Show social share buttons on registration page. This applies for On-demand recordings only.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Name of the recording.' }).exactOptional(),
    viewer_download: z
      .boolean()
      .meta({ description: 'Determine whether a viewer can download the recording file or not.' })
      .exactOptional(),
  })
  .meta({ ref: 'RecordingSettings' })

export type RecordingSettings = z.infer<typeof RecordingSettingsSchema>

export const RecurrenceSchema = z
  .object({
    end_date_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      })
      .exactOptional(),
    end_times: z
      .int()
      .max(365)
      .default(1)
      .meta({
        description:
          'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
      })
      .exactOptional(),
    monthly_day: z
      .int()
      .default(1)
      .meta({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      })
      .exactOptional(),
    monthly_week: z
      .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .meta({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      })
      .exactOptional(),
    monthly_week_day: z
      .union([
        z.literal(1),
        z.literal(2),
        z.literal(3),
        z.literal(4),
        z.literal(5),
        z.literal(6),
        z.literal(7),
      ])
      .meta({
        description:
          "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      })
      .exactOptional(),
    repeat_interval: z
      .int()
      .meta({
        description:
          'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
      })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description: 'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
      }),
    weekly_days: z
      .enum(['1', '2', '3', '4', '5', '6', '7'])
      .default('1')
      .meta({
        description:
          'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
  })
  .meta({ ref: 'Recurrence' })

export type Recurrence = z.infer<typeof RecurrenceSchema>

export const RegistrantSchema = z
  .object({
    address: z.string().meta({ description: "Registrant's address." }).exactOptional(),
    city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
    comments: z
      .string()
      .meta({
        description:
          'A field that allows registrants to provide any questions or comments that they might have.',
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
      })
      .exactOptional(),
    custom_questions: z
      .array(
        z
          .object({ title: z.string().exactOptional(), value: z.string().exactOptional() })
          .meta({ description: 'Custom Question.' }),
      )
      .meta({ description: 'Custom questions.' })
      .exactOptional(),
    email: z.string().max(128).meta({ description: 'A valid email address of the registrant.' }),
    first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
    industry: z.string().meta({ description: "Registrant's Industry." }).exactOptional(),
    job_title: z.string().meta({ description: "Registrant's job title." }).exactOptional(),
    last_name: z.string().max(64).meta({ description: "Registrant's last name." }).exactOptional(),
    no_of_employees: z
      .string()
      .meta({
        description:
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
      })
      .exactOptional(),
    org: z.string().meta({ description: "Registrant's Organization." }).exactOptional(),
    phone: z.string().meta({ description: "Registrant's Phone number." }).exactOptional(),
    purchasing_time_frame: z
      .string()
      .meta({
        description:
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
      })
      .exactOptional(),
    role_in_purchase_process: z
      .string()
      .meta({
        description:
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
      })
      .exactOptional(),
    state: z.string().meta({ description: "Registrant's State/Province." }).exactOptional(),
    zip: z.string().meta({ description: "Registrant's Zip/Postal Code." }).exactOptional(),
  })
  .meta({ description: 'Registrant base object.' })
  .meta({ ref: 'Registrant' })

export type Registrant = z.infer<typeof RegistrantSchema>

export const RegistrantListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      registrants: z
        .array(
          z.intersection(
            z.intersection(
              z.object({ id: z.string().meta({ description: 'Registrant ID.' }).exactOptional() }),
              z
                .object({
                  address: z
                    .string()
                    .meta({ description: "Registrant's address." })
                    .exactOptional(),
                  city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
                  comments: z
                    .string()
                    .meta({
                      description:
                        'A field that allows registrants to provide any questions or comments that they might have.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description:
                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                    })
                    .exactOptional(),
                  custom_questions: z
                    .array(
                      z
                        .object({
                          title: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        })
                        .meta({ description: 'Custom Question.' }),
                    )
                    .meta({ description: 'Custom questions.' })
                    .exactOptional(),
                  email: z
                    .string()
                    .max(128)
                    .meta({ description: 'A valid email address of the registrant.' }),
                  first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
                  industry: z
                    .string()
                    .meta({ description: "Registrant's Industry." })
                    .exactOptional(),
                  job_title: z
                    .string()
                    .meta({ description: "Registrant's job title." })
                    .exactOptional(),
                  last_name: z
                    .string()
                    .max(64)
                    .meta({ description: "Registrant's last name." })
                    .exactOptional(),
                  no_of_employees: z
                    .string()
                    .meta({
                      description:
                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                    })
                    .exactOptional(),
                  org: z
                    .string()
                    .meta({ description: "Registrant's Organization." })
                    .exactOptional(),
                  phone: z
                    .string()
                    .meta({ description: "Registrant's Phone number." })
                    .exactOptional(),
                  purchasing_time_frame: z
                    .string()
                    .meta({
                      description:
                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                    })
                    .exactOptional(),
                  role_in_purchase_process: z
                    .string()
                    .meta({
                      description:
                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: "Registrant's State/Province." })
                    .exactOptional(),
                  zip: z
                    .string()
                    .meta({ description: "Registrant's Zip/Postal Code." })
                    .exactOptional(),
                })
                .meta({ description: 'Registrant base object.' })
                .meta({ description: ' Registrant.' }),
            ),
            z.object({
              create_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time at which the registrant registered.' })
                .exactOptional(),
              join_url: z
                .string()
                .meta({
                  description: 'The URL using which an approved registrant can join the webinar.',
                })
                .exactOptional(),
              status: z
                .string()
                .meta({
                  description:
                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                })
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'List of registrant objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of users.' })
  .meta({ ref: 'RegistrantList' })

export type RegistrantList = z.infer<typeof RegistrantListSchema>

export const RegistrantStatusSchema = z
  .object({
    action: z
      .enum(['approve', 'cancel', 'deny'])
      .meta({
        description:
          "Registrant Status:<br>`approve` - Approve registrant.<br>`cancel` - Cancel previously approved registrant's registration.<br>`deny` - Deny registrant.",
      }),
    registrants: z
      .array(z.object({ email: z.string().exactOptional(), id: z.string().exactOptional() }))
      .meta({ description: 'List of registrants.' })
      .exactOptional(),
  })
  .meta({ ref: 'RegistrantStatus' })

export type RegistrantStatus = z.infer<typeof RegistrantStatusSchema>

export const RoleListSchema = z
  .object({
    roles: z
      .array(
        z.object({
          description: z.string().meta({ description: 'Role Description' }).exactOptional(),
          id: z.string().meta({ description: 'Role Id' }).exactOptional(),
          name: z.string().meta({ description: 'Role Name' }).exactOptional(),
          total_members: z
            .int()
            .meta({ description: 'Total members in this role' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of Roles objects' })
      .exactOptional(),
    total_records: z
      .int()
      .meta({ description: 'The number of all records available across pages' })
      .exactOptional(),
  })
  .meta({ description: 'List of Roles' })
  .meta({ ref: 'RoleList' })

export type RoleList = z.infer<typeof RoleListSchema>

export const RoleMembersAddSchema = z
  .object({
    members: z
      .array(
        z.object({
          email: z
            .string()
            .meta({
              description:
                'User email address. Must have id or email, if given id, the email is ignored.',
            })
            .exactOptional(),
          id: z.string().meta({ description: 'User ID' }).exactOptional(),
        }),
      )
      .meta({ description: "List of Role's members" })
      .exactOptional(),
  })
  .meta({ description: 'Add Role Members' })
  .meta({ ref: 'RoleMembersAdd' })

export type RoleMembersAdd = z.infer<typeof RoleMembersAddSchema>

export const RoleMembersListSchema = z
  .object({
    members: z
      .array(
        z.object({
          department: z.string().meta({ description: 'Member Department' }).exactOptional(),
          email: z.string().meta({ description: 'Member Email' }).exactOptional(),
          first_name: z.string().meta({ description: 'Member First Name' }).exactOptional(),
          id: z.string().meta({ description: 'Member ID' }).exactOptional(),
          last_name: z.string().meta({ description: 'Member Last Name' }).exactOptional(),
          type: z.int().meta({ description: 'Member Type' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of a Role Members' })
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
      .meta({ description: 'The number of pages returned for the request made.' })
      .exactOptional(),
    page_number: z
      .int()
      .default(1)
      .meta({ description: 'The page number of the current results.' })
      .exactOptional(),
    page_size: z
      .int()
      .max(300)
      .default(30)
      .meta({ description: 'The number of records returned within a single API call.' })
      .exactOptional(),
    total_records: z
      .int()
      .meta({ description: 'The total number of all the records available across pages.' })
      .exactOptional(),
  })
  .meta({ description: 'List of a Role Members' })
  .meta({ ref: 'RoleMembersList' })

export type RoleMembersList = z.infer<typeof RoleMembersListSchema>

export const SessionSchema = z
  .object({
    agenda: z.string().meta({ description: 'Meeting description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Meeting duration (minutes). Used for scheduled meetings only.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Password to join the meeting. Password may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .default(1)
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .enum(['1', '2', '3', '4', '5', '6', '7'])
          .default('1')
          .meta({
            description:
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .object({
        allow_multiple_devices: z
          .boolean()
          .meta({
            description:
              'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          })
          .exactOptional(),
        alternative_hosts: z
          .string()
          .meta({
            description:
              "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
          })
          .exactOptional(),
        alternative_hosts_email_notification: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
          })
          .exactOptional(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          })
          .exactOptional(),
        approved_or_denied_countries_or_regions: z
          .object({
            approved_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can join this meeting. ',
              })
              .exactOptional(),
            denied_list: z
              .array(z.string())
              .meta({
                description:
                  'List of countries/regions from where participants can not join this meeting. ',
              })
              .exactOptional(),
            enable: z
              .boolean()
              .meta({
                description:
                  '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
              })
              .exactOptional(),
            method: z
              .enum(['approve', 'deny'])
              .meta({
                description:
                  'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Approve or block users from specific regions/countries from joining this meeting. \n',
          })
          .exactOptional(),
        audio: z
          .enum(['both', 'telephony', 'voip'])
          .default('both')
          .meta({
            description:
              'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({
            description:
              'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
          })
          .exactOptional(),
        authentication_exception: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'Email address of the participant.' })
                .exactOptional(),
              name: z.string().meta({ description: 'Name of the participant.' }).exactOptional(),
            }),
          )
          .meta({
            description:
              'The participants added here will receive unique meeting invite links and bypass authentication.',
          })
          .exactOptional(),
        authentication_name: z
          .string()
          .meta({
            description:
              'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
          })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({ description: 'Meeting authentication option id.' })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('none')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        breakout_room: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
              })
              .exactOptional(),
            rooms: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'Name of the breakout room.' })
                    .exactOptional(),
                  participants: z
                    .array(z.string())
                    .meta({
                      description:
                        'Email addresses of the participants who are to be assigned to the breakout room.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Create room(s).' })
              .exactOptional(),
          })
          .meta({
            description:
              'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
          })
          .exactOptional(),
        close_registration: z
          .boolean()
          .default(false)
          .meta({ description: 'Close registration after event date' })
          .exactOptional(),
        cn_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in China.' })
          .exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Contact email for registration' })
          .exactOptional(),
        contact_name: z
          .string()
          .meta({ description: 'Contact name for registration' })
          .exactOptional(),
        custom_keys: z
          .array(
            z.object({
              key: z
                .string()
                .max(64)
                .meta({ description: 'Custom key associated with the user.' })
                .exactOptional(),
              value: z
                .string()
                .max(256)
                .meta({ description: 'Value of the custom key associated with the user.' })
                .exactOptional(),
            }),
          )
          .max(10)
          .meta({ description: 'Custom keys and values assigned to the meeting.' })
          .exactOptional(),
        encryption_type: z
          .enum(['enhanced_encryption', 'e2ee'])
          .meta({
            description:
              'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({
            description:
              'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description:
              'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
          })
          .exactOptional(),
        global_dial_in_countries: z
          .array(z.string())
          .meta({ description: 'List of global dial-in countries' })
          .exactOptional(),
        global_dial_in_numbers: z
          .array(
            z.object({
              city: z
                .string()
                .meta({ description: 'City of the number, if any. For example, Chicago.' })
                .exactOptional(),
              country: z
                .string()
                .meta({ description: 'Country code. For example, BR.' })
                .exactOptional(),
              country_name: z
                .string()
                .meta({ description: 'Full name of country. For example, Brazil.' })
                .exactOptional(),
              number: z
                .string()
                .meta({ description: 'Phone number. For example, +1 2332357613.' })
                .exactOptional(),
              type: z
                .enum(['toll', 'tollfree'])
                .meta({ description: 'Type of number. ' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Global Dial-in Countries/Regions' })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start video when the host joins the meeting.' })
          .exactOptional(),
        in_meeting: z
          .boolean()
          .default(false)
          .meta({ description: 'Host meeting in India.' })
          .exactOptional(),
        jbh_time: z
          .union([z.literal(0), z.literal(5), z.literal(10)])
          .meta({
            description:
              'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
          })
          .exactOptional(),
        join_before_host: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
          })
          .exactOptional(),
        language_interpretation: z
          .object({
            enable: z.boolean().exactOptional(),
            interpreters: z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the interpreter.' })
                    .exactOptional(),
                  languages: z
                    .string()
                    .meta({
                      description:
                        'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Information associated with the interpreter.' })
              .exactOptional(),
          })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({ description: '`true`- Only authenticated users can join meetings.' })
          .exactOptional(),
        mute_upon_entry: z
          .boolean()
          .default(false)
          .meta({ description: 'Mute participants upon entry.' })
          .exactOptional(),
        participant_video: z
          .boolean()
          .meta({ description: 'Start video when participants join the meeting.' })
          .exactOptional(),
        registrants_confirmation_email: z
          .boolean()
          .meta({
            description: 'Send confirmation email to registrants upon successful registration.',
          })
          .exactOptional(),
        registrants_email_notification: z
          .boolean()
          .meta({
            description:
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          })
          .exactOptional(),
        registration_type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .default(1)
          .meta({
            description:
              'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
          })
          .exactOptional(),
        show_share_button: z
          .boolean()
          .meta({
            description:
              'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
          })
          .exactOptional(),
        use_pmi: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
          })
          .exactOptional(),
        waiting_room: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable waiting room' })
          .exactOptional(),
        watermark: z
          .boolean()
          .default(false)
          .meta({ description: 'Add watermark when viewing a shared screen.' })
          .exactOptional(),
      })
      .meta({ description: 'Meeting settings.' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and specify the time zone. This is only used for scheduled meetings and recurring meetings with a fixed time.",
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
      .default(2)
      .meta({
        description:
          'Meeting Type:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base object for sessions.' })
  .meta({ ref: 'Session' })

export type Session = z.infer<typeof SessionSchema>

export const SessionUpdateSchema = z
  .object({
    agenda: z.string().max(2000).meta({ description: 'Meeting description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Meeting duration (minutes). Used for scheduled meetings only.' })
      .exactOptional(),
    password: z
      .string()
      .max(10)
      .meta({
        description:
          'Meeting passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. ',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .default(1)
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .enum(['1', '2', '3', '4', '5', '6', '7'])
          .default('1')
          .meta({
            description:
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .intersection(
        z
          .object({
            allow_multiple_devices: z
              .boolean()
              .meta({
                description:
                  'Allow attendees to join the meeting from multiple devices. This setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              })
              .exactOptional(),
            alternative_hosts: z
              .string()
              .meta({
                description:
                  "Alternative host's emails or IDs: multiple values are separated by a semicolon.",
              })
              .exactOptional(),
            alternative_hosts_email_notification: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'Flag to determine whether to send email notifications to alternative hosts, default value is true.',
              })
              .exactOptional(),
            approval_type: z
              .union([z.literal(0), z.literal(1), z.literal(2)])
              .default(2)
              .meta({
                description:
                  'Enable registration and set approval for the registration. Note that this feature requires the host to be of **Licensed** user type. **Registration cannot be enabled for a basic user.** <br><br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              })
              .exactOptional(),
            approved_or_denied_countries_or_regions: z
              .object({
                approved_list: z
                  .array(z.string())
                  .meta({
                    description:
                      'List of countries/regions from where participants can join this meeting. ',
                  })
                  .exactOptional(),
                denied_list: z
                  .array(z.string())
                  .meta({
                    description:
                      'List of countries/regions from where participants can not join this meeting. ',
                  })
                  .exactOptional(),
                enable: z
                  .boolean()
                  .meta({
                    description:
                      '`true`: Setting enabled to either allow users or block users from specific regions to join your meetings. <br>\n\n`false`: Setting disabled.',
                  })
                  .exactOptional(),
                method: z
                  .enum(['approve', 'deny'])
                  .meta({
                    description:
                      'Specify whether to allow users from specific regions to join this meeting; or block users from specific regions from joining this meeting. <br><br>\n`approve`: Allow users from specific regions/countries to join this meeting. If this setting is selected, the approved regions/countries must be included in the `approved_list`.<br><br>\n`deny`: Block users from specific regions/countries from joining this meeting. If this setting is selected, the approved regions/countries must be included in the `denied_list`',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Approve or block users from specific regions/countries from joining this meeting. \n',
              })
              .exactOptional(),
            audio: z
              .enum(['both', 'telephony', 'voip'])
              .default('both')
              .meta({
                description:
                  'Determine how participants can join the audio portion of the meeting.<br>`both` - Both Telephony and VoIP.<br>`telephony` - Telephony only.<br>`voip` - VoIP only.',
              })
              .exactOptional(),
            authentication_domains: z
              .string()
              .meta({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              })
              .exactOptional(),
            authentication_exception: z
              .array(
                z.object({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the participant.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the participant.' })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  'The participants added here will receive unique meeting invite links and bypass authentication.',
              })
              .exactOptional(),
            authentication_name: z
              .string()
              .meta({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              })
              .exactOptional(),
            authentication_option: z
              .string()
              .meta({ description: 'Meeting authentication option id.' })
              .exactOptional(),
            auto_recording: z
              .enum(['local', 'cloud', 'none'])
              .default('none')
              .meta({
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              })
              .exactOptional(),
            breakout_room: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description:
                      'Set the value of this field to `true` if you would like to enable the [breakout room pre-assign](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4) option.',
                  })
                  .exactOptional(),
                rooms: z
                  .array(
                    z.object({
                      name: z
                        .string()
                        .meta({ description: 'Name of the breakout room.' })
                        .exactOptional(),
                      participants: z
                        .array(z.string())
                        .meta({
                          description:
                            'Email addresses of the participants who are to be assigned to the breakout room.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Create room(s).' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Setting to [pre-assign breakout rooms](https://support.zoom.us/hc/en-us/articles/360032752671-Pre-assigning-participants-to-breakout-rooms#h_36f71353-4190-48a2-b999-ca129861c1f4).',
              })
              .exactOptional(),
            close_registration: z
              .boolean()
              .default(false)
              .meta({ description: 'Close registration after event date' })
              .exactOptional(),
            cn_meeting: z
              .boolean()
              .default(false)
              .meta({ description: 'Host meeting in China.' })
              .exactOptional(),
            contact_email: z
              .string()
              .meta({ description: 'Contact email for registration' })
              .exactOptional(),
            contact_name: z
              .string()
              .meta({ description: 'Contact name for registration' })
              .exactOptional(),
            custom_keys: z
              .array(
                z.object({
                  key: z
                    .string()
                    .max(64)
                    .meta({ description: 'Custom key associated with the user.' })
                    .exactOptional(),
                  value: z
                    .string()
                    .max(256)
                    .meta({ description: 'Value of the custom key associated with the user.' })
                    .exactOptional(),
                }),
              )
              .max(10)
              .meta({ description: 'Custom keys and values assigned to the meeting.' })
              .exactOptional(),
            encryption_type: z
              .enum(['enhanced_encryption', 'e2ee'])
              .meta({
                description:
                  'Choose between enhanced encryption and [end-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871) when starting or a meeting. When using end-to-end encryption, several features (e.g. cloud recording, phone/SIP/H.323 dial-in) will be **automatically disabled**. <br><br>The value of this field can be one of the following:<br>\n`enhanced_encryption`: Enhanced encryption. Encryption is stored in the cloud if you enable this option. <br>\n\n`e2ee`: [End-to-end encryption](https://support.zoom.us/hc/en-us/articles/360048660871). The encryption key is stored in your local device and can not be obtained by anyone else. Enabling this setting also **disables** the following features: join before host, cloud recording, streaming, live transcription, breakout rooms, polling, 1:1 private chat, and meeting reactions.',
              })
              .exactOptional(),
            enforce_login: z
              .boolean()
              .meta({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              })
              .exactOptional(),
            enforce_login_domains: z
              .string()
              .meta({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the meeting.',
              })
              .exactOptional(),
            global_dial_in_countries: z
              .array(z.string())
              .meta({ description: 'List of global dial-in countries' })
              .exactOptional(),
            global_dial_in_numbers: z
              .array(
                z.object({
                  city: z
                    .string()
                    .meta({ description: 'City of the number, if any. For example, Chicago.' })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({ description: 'Country code. For example, BR.' })
                    .exactOptional(),
                  country_name: z
                    .string()
                    .meta({ description: 'Full name of country. For example, Brazil.' })
                    .exactOptional(),
                  number: z
                    .string()
                    .meta({ description: 'Phone number. For example, +1 2332357613.' })
                    .exactOptional(),
                  type: z
                    .enum(['toll', 'tollfree'])
                    .meta({ description: 'Type of number. ' })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Global Dial-in Countries/Regions' })
              .exactOptional(),
            host_video: z
              .boolean()
              .meta({ description: 'Start video when the host joins the meeting.' })
              .exactOptional(),
            in_meeting: z
              .boolean()
              .default(false)
              .meta({ description: 'Host meeting in India.' })
              .exactOptional(),
            jbh_time: z
              .union([z.literal(0), z.literal(5), z.literal(10)])
              .meta({
                description:
                  'If the value of "join_before_host" field is set to true, this field can be used to indicate time limits within which a participant may join a meeting before a host. The value of this field can be one of the following:\n\n*  `0`: Allow participant to join anytime.\n*  `5`: Allow participant to join 5 minutes before meeting start time.\n * `10`: Allow participant to join 10 minutes before meeting start time.',
              })
              .exactOptional(),
            join_before_host: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Allow participants to join the meeting before the host starts the meeting. Only used for scheduled or recurring meetings.',
              })
              .exactOptional(),
            language_interpretation: z
              .object({
                enable: z.boolean().exactOptional(),
                interpreters: z
                  .array(
                    z.object({
                      email: z
                        .email()
                        .meta({ description: 'Email address of the interpreter.' })
                        .exactOptional(),
                      languages: z
                        .string()
                        .meta({
                          description:
                            'Languages for interpretation. The string must contain two [country Ids](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) separated by a comma. \n\nFor example, if the language is to be interpreted from English to Chinese, the value of this field should be "US,CN".',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Information associated with the interpreter.' })
                  .exactOptional(),
              })
              .exactOptional(),
            meeting_authentication: z
              .boolean()
              .meta({ description: '`true`- Only authenticated users can join meetings.' })
              .exactOptional(),
            mute_upon_entry: z
              .boolean()
              .default(false)
              .meta({ description: 'Mute participants upon entry.' })
              .exactOptional(),
            participant_video: z
              .boolean()
              .meta({ description: 'Start video when participants join the meeting.' })
              .exactOptional(),
            registrants_confirmation_email: z
              .boolean()
              .meta({
                description: 'Send confirmation email to registrants upon successful registration.',
              })
              .exactOptional(),
            registrants_email_notification: z
              .boolean()
              .meta({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              })
              .exactOptional(),
            registration_type: z
              .union([z.literal(1), z.literal(2), z.literal(3)])
              .default(1)
              .meta({
                description:
                  'Registration type. Used for recurring meeting with fixed time only. <br>`1` Attendees register once and can attend any of the occurrences.<br>`2` Attendees need to register for each occurrence to attend.<br>`3` Attendees register once and can choose one or more occurrences to attend.',
              })
              .exactOptional(),
            show_share_button: z
              .boolean()
              .meta({
                description:
                  'Show social share buttons on the meeting registration page.\nThis setting only works for meetings that require [registration](https://support.zoom.us/hc/en-us/articles/211579443-Setting-up-registration-for-a-meeting).',
              })
              .exactOptional(),
            use_pmi: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Use a personal meeting ID. Only used for scheduled meetings and recurring meetings with no fixed time.',
              })
              .exactOptional(),
            waiting_room: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable waiting room' })
              .exactOptional(),
            watermark: z
              .boolean()
              .default(false)
              .meta({ description: 'Add watermark when viewing a shared screen.' })
              .exactOptional(),
          })
          .meta({ description: 'Meeting settings.' }),
        z.object({
          registrants_confirmation_email: z
            .boolean()
            .meta({ description: 'Send confirmation Email to Registrants' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Meeting start time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss'Z'\", always use GMT time. When using a format like \"yyyy-MM-dd'T'HH:mm:ss\", you should use local time and  specify the time zone. Only used for scheduled meetings and recurring meetings with a fixed time.",
      })
      .exactOptional(),
    template_id: z
      .string()
      .meta({
        description:
          'Unique identifier of the meeting template. \n\nUse this field if you would like to [schedule the meeting from a meeting template](https://support.zoom.us/hc/en-us/articles/360036559151-Meeting-templates#h_86f06cff-0852-4998-81c5-c83663c176fb). You can retrieve the value of this field by calling the [List meeting templates]() API.',
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(8)])
      .default(2)
      .meta({
        description:
          'Meeting Types:<br>`1` - Instant meeting.<br>`2` - Scheduled meeting.<br>`3` - Recurring meeting with no fixed time.<br>`8` - Recurring meeting with a fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base object for sessions.' })
  .meta({ ref: 'SessionUpdate' })

export type SessionUpdate = z.infer<typeof SessionUpdateSchema>

export const SessionWebinarSchema = z
  .object({
    agenda: z.string().meta({ description: 'Webinar description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Webinar duration (minutes). Used for scheduled webinars only.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .string()
          .meta({
            description:
              'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .object({
        allow_multiple_devices: z
          .boolean()
          .meta({ description: 'Allow attendees to join from multiple devices.' })
          .exactOptional(),
        alternative_hosts: z
          .string()
          .meta({
            description: 'Alternative host emails or IDs. Multiple values separated by comma.',
          })
          .exactOptional(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          })
          .exactOptional(),
        attendees_and_panelists_reminder_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send reminder email to attendees and panelists.' })
          .exactOptional(),
        audio: z
          .enum(['both', 'telephony', 'voip'])
          .default('both')
          .meta({
            description: 'Determine how participants can join the audio portion of the webinar.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({
            description:
              'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
          })
          .exactOptional(),
        authentication_name: z
          .string()
          .meta({
            description:
              'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
          })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({ description: 'Webinar authentication option id.' })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('none')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        close_registration: z
          .boolean()
          .meta({ description: 'Close registration after event date.' })
          .exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Contact email for registration' })
          .exactOptional(),
        contact_name: z
          .string()
          .meta({ description: 'Contact name for registration' })
          .exactOptional(),
        email_language: z
          .string()
          .meta({
            description:
              'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({
            description:
              'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
          })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description:
              'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
          })
          .exactOptional(),
        follow_up_absentees_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send follow-up email to absentees.' })
          .exactOptional(),
        follow_up_attendees_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send follow-up email to attendees.' })
          .exactOptional(),
        global_dial_in_countries: z
          .array(z.string())
          .meta({ description: 'List of global dial-in countries' })
          .exactOptional(),
        hd_video: z
          .boolean()
          .default(false)
          .meta({ description: 'Default to HD video.' })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start video when host joins webinar.' })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({ description: '`true`- Only authenticated users can join Webinar.' })
          .exactOptional(),
        notify_registrants: z
          .boolean()
          .meta({
            description: 'Send notification email to registrants when the host updates a webinar.',
          })
          .exactOptional(),
        on_demand: z
          .boolean()
          .default(false)
          .meta({ description: 'Make the webinar on-demand' })
          .exactOptional(),
        panelists_invitation_email_notification: z
          .boolean()
          .meta({
            description:
              '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
          })
          .exactOptional(),
        panelists_video: z
          .boolean()
          .meta({ description: 'Start video when panelists join webinar.' })
          .exactOptional(),
        post_webinar_survey: z
          .boolean()
          .meta({
            description:
              "Zoom will open a survey page in attendees' browsers after leaving the webinar",
          })
          .exactOptional(),
        practice_session: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable practice session.' })
          .exactOptional(),
        question_and_answer: z
          .object({
            allow_anonymous_questions: z
              .boolean()
              .meta({
                description:
                  '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
              })
              .exactOptional(),
            answer_questions: z
              .enum(['only', 'all'])
              .meta({
                description:
                  'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
              })
              .exactOptional(),
            attendees_can_comment: z
              .boolean()
              .meta({
                description:
                  '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
              })
              .exactOptional(),
            attendees_can_upvote: z
              .boolean()
              .meta({
                description:
                  '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
              })
              .exactOptional(),
            enable: z
              .boolean()
              .meta({
                description:
                  "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
              })
              .exactOptional(),
          })
          .meta({
            description:
              "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
          })
          .exactOptional(),
        registrants_confirmation_email: z
          .boolean()
          .meta({ description: 'Send confirmation email to registrants' })
          .exactOptional(),
        registrants_email_notification: z
          .boolean()
          .meta({
            description:
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          })
          .exactOptional(),
        registrants_restrict_number: z
          .int()
          .min(0)
          .max(20000)
          .default(0)
          .meta({
            description:
              'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
          })
          .exactOptional(),
        registration_type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .default(1)
          .meta({
            description:
              'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
          })
          .exactOptional(),
        show_share_button: z
          .boolean()
          .meta({ description: 'Show social share buttons on the registration page.' })
          .exactOptional(),
        survey_url: z
          .string()
          .meta({ description: 'Survey url for post webinar survey' })
          .exactOptional(),
      })
      .meta({ description: 'Webinar settings.' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(5), z.literal(6), z.literal(9)])
      .default(5)
      .meta({
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base webinar object for sessions.' })
  .meta({ ref: 'SessionWebinar' })

export type SessionWebinar = z.infer<typeof SessionWebinarSchema>

export const SessionWebinarUpdateSchema = z
  .object({
    agenda: z.string().meta({ description: 'Webinar description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Webinar duration (minutes). Used for scheduled webinar only.' })
      .exactOptional(),
    password: z
      .string()
      .max(10)
      .meta({
        description:
          '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .default(1)
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .enum(['1', '2', '3', '4', '5', '6', '7'])
          .default('1')
          .meta({
            description:
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .intersection(
        z
          .object({
            allow_multiple_devices: z
              .boolean()
              .meta({ description: 'Allow attendees to join from multiple devices.' })
              .exactOptional(),
            alternative_hosts: z
              .string()
              .meta({
                description: 'Alternative host emails or IDs. Multiple values separated by comma.',
              })
              .exactOptional(),
            approval_type: z
              .union([z.literal(0), z.literal(1), z.literal(2)])
              .default(2)
              .meta({
                description:
                  '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              })
              .exactOptional(),
            attendees_and_panelists_reminder_email_notification: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  })
                  .exactOptional(),
                type: z
                  .union([
                    z.literal(0),
                    z.literal(1),
                    z.literal(2),
                    z.literal(3),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                  ])
                  .meta({
                    description:
                      '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Send reminder email to attendees and panelists.' })
              .exactOptional(),
            audio: z
              .enum(['both', 'telephony', 'voip'])
              .default('both')
              .meta({
                description:
                  'Determine how participants can join the audio portion of the webinar.',
              })
              .exactOptional(),
            authentication_domains: z
              .string()
              .meta({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              })
              .exactOptional(),
            authentication_name: z
              .string()
              .meta({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              })
              .exactOptional(),
            authentication_option: z
              .string()
              .meta({ description: 'Webinar authentication option id.' })
              .exactOptional(),
            auto_recording: z
              .enum(['local', 'cloud', 'none'])
              .default('none')
              .meta({
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              })
              .exactOptional(),
            close_registration: z
              .boolean()
              .meta({ description: 'Close registration after event date.' })
              .exactOptional(),
            contact_email: z
              .string()
              .meta({ description: 'Contact email for registration' })
              .exactOptional(),
            contact_name: z
              .string()
              .meta({ description: 'Contact name for registration' })
              .exactOptional(),
            email_language: z
              .string()
              .meta({
                description:
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
              })
              .exactOptional(),
            enforce_login: z
              .boolean()
              .meta({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              })
              .exactOptional(),
            enforce_login_domains: z
              .string()
              .meta({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              })
              .exactOptional(),
            follow_up_absentees_email_notification: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  })
                  .exactOptional(),
                type: z
                  .union([
                    z.literal(0),
                    z.literal(1),
                    z.literal(2),
                    z.literal(3),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                  ])
                  .meta({
                    description:
                      '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Send follow-up email to absentees.' })
              .exactOptional(),
            follow_up_attendees_email_notification: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  })
                  .exactOptional(),
                type: z
                  .union([
                    z.literal(0),
                    z.literal(1),
                    z.literal(2),
                    z.literal(3),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                  ])
                  .meta({
                    description:
                      '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Send follow-up email to attendees.' })
              .exactOptional(),
            global_dial_in_countries: z
              .array(z.string())
              .meta({ description: 'List of global dial-in countries' })
              .exactOptional(),
            hd_video: z
              .boolean()
              .default(false)
              .meta({ description: 'Default to HD video.' })
              .exactOptional(),
            host_video: z
              .boolean()
              .meta({ description: 'Start video when host joins webinar.' })
              .exactOptional(),
            meeting_authentication: z
              .boolean()
              .meta({ description: '`true`- Only authenticated users can join Webinar.' })
              .exactOptional(),
            notify_registrants: z
              .boolean()
              .meta({
                description:
                  'Send notification email to registrants when the host updates a webinar.',
              })
              .exactOptional(),
            on_demand: z
              .boolean()
              .default(false)
              .meta({ description: 'Make the webinar on-demand' })
              .exactOptional(),
            panelists_invitation_email_notification: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
              })
              .exactOptional(),
            panelists_video: z
              .boolean()
              .meta({ description: 'Start video when panelists join webinar.' })
              .exactOptional(),
            post_webinar_survey: z
              .boolean()
              .meta({
                description:
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
              })
              .exactOptional(),
            practice_session: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable practice session.' })
              .exactOptional(),
            question_and_answer: z
              .object({
                allow_anonymous_questions: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  })
                  .exactOptional(),
                answer_questions: z
                  .enum(['only', 'all'])
                  .meta({
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                  })
                  .exactOptional(),
                attendees_can_comment: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  })
                  .exactOptional(),
                attendees_can_upvote: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  })
                  .exactOptional(),
                enable: z
                  .boolean()
                  .meta({
                    description:
                      "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
              })
              .exactOptional(),
            registrants_confirmation_email: z
              .boolean()
              .meta({ description: 'Send confirmation email to registrants' })
              .exactOptional(),
            registrants_email_notification: z
              .boolean()
              .meta({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              })
              .exactOptional(),
            registrants_restrict_number: z
              .int()
              .min(0)
              .max(20000)
              .default(0)
              .meta({
                description:
                  'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              })
              .exactOptional(),
            registration_type: z
              .union([z.literal(1), z.literal(2), z.literal(3)])
              .default(1)
              .meta({
                description:
                  'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              })
              .exactOptional(),
            show_share_button: z
              .boolean()
              .meta({ description: 'Show social share buttons on the registration page.' })
              .exactOptional(),
            survey_url: z
              .string()
              .meta({ description: 'Survey url for post webinar survey' })
              .exactOptional(),
          })
          .meta({ description: 'Webinar settings.' }),
        z.object({
          registrants_confirmation_email: z
            .boolean()
            .meta({ description: 'Send confirmation email to registrants.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(5), z.literal(6), z.literal(9)])
      .default(5)
      .meta({
        description:
          'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base webinar object for sessions.' })
  .meta({ ref: 'SessionWebinarUpdate' })

export type SessionWebinarUpdate = z.infer<typeof SessionWebinarUpdateSchema>

export const SettingsUpdateTelephonySchema = z
  .object({
    audio_conference_info: z
      .string()
      .max(2048)
      .default('')
      .meta({ description: 'Third party audio conference info.' })
      .exactOptional(),
    show_international_numbers_link: z
      .boolean()
      .meta({ description: 'Show the international numbers link on the invitation email.' })
      .exactOptional(),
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
      .meta({ description: 'Third party audio conference.' })
      .exactOptional(),
  })
  .meta({ ref: 'SettingsUpdateTelephony' })

export type SettingsUpdateTelephony = z.infer<typeof SettingsUpdateTelephonySchema>

export const TSPSchema = z
  .object({
    conference_code: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'Conference code: numeric value, length is less than 16.' }),
    dial_in_numbers: z
      .array(
        z.object({
          code: z.string().max(6).meta({ description: 'Country code.' }).exactOptional(),
          country_label: z
            .string()
            .max(10)
            .meta({ description: 'Country Label, if passed, will display in place of code.' })
            .exactOptional(),
          number: z
            .string()
            .min(1)
            .max(16)
            .meta({ description: 'Dial-in number: length is less than 16.' })
            .exactOptional(),
          type: z
            .enum(['toll', 'tollfree', 'media_link'])
            .meta({
              description:
                'Dial-in number types:<br>`toll` - Toll number.<br>`tollfree` -Toll free number.<br>\n`media_link` - Media link.',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of dial in numbers.' })
      .exactOptional(),
    leader_pin: z
      .string()
      .min(1)
      .max(16)
      .meta({ description: 'Leader PIN: numeric value, length is less than 16.' }),
    tsp_bridge: z
      .enum(['US_TSP_TB', 'EU_TSP_TB'])
      .meta({ description: 'Telephony bridge' })
      .exactOptional(),
  })
  .meta({ description: 'List of TSP accounts.' })
  .meta({ ref: 'TSP' })

export type TSP = z.infer<typeof TSPSchema>

export const TrackingFieldSchema = z
  .object({
    field: z.string().meta({ description: 'Label/ Name for the tracking field.' }).exactOptional(),
    recommended_values: z
      .array(z.string())
      .meta({ description: 'Array of recommended values' })
      .exactOptional(),
    required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
    visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
  })
  .meta({ description: 'Tracking Field' })
  .meta({ ref: 'TrackingField' })

export type TrackingField = z.infer<typeof TrackingFieldSchema>

export const TrackingFieldListSchema = z
  .object({
    total_records: z
      .int()
      .meta({ description: 'The number of all records available across pages' })
      .exactOptional(),
    tracking_fields: z
      .array(
        z.intersection(
          z.object({
            id: z.string().meta({ description: 'ID of Tracking Field' }).exactOptional(),
          }),
          z
            .object({
              field: z
                .string()
                .meta({ description: 'Label/ Name for the tracking field.' })
                .exactOptional(),
              recommended_values: z
                .array(z.string())
                .meta({ description: 'Array of recommended values' })
                .exactOptional(),
              required: z
                .boolean()
                .meta({ description: 'Tracking Field Required' })
                .exactOptional(),
              visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
            })
            .meta({ description: 'Tracking Field' }),
        ),
      )
      .meta({ description: 'Array of Tracking Fields' })
      .exactOptional(),
  })
  .meta({ description: 'Tracking Field List' })
  .meta({ ref: 'TrackingFieldList' })

export type TrackingFieldList = z.infer<typeof TrackingFieldListSchema>

export const UserSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User create time.' })
      .exactOptional(),
    dept: z.string().meta({ description: 'Department.' }).exactOptional(),
    email: z.string().default('john.doe@email.com').meta({ description: "User's email address." }),
    first_name: z.string().max(64).meta({ description: "User's first name." }).exactOptional(),
    last_client_version: z
      .string()
      .meta({ description: 'User last login client version.' })
      .exactOptional(),
    last_login_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User last login time.' })
      .exactOptional(),
    last_name: z.string().max(64).meta({ description: "User's last name." }).exactOptional(),
    pmi: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Personal meeting ID.' })
      .exactOptional(),
    role_name: z
      .string()
      .meta({
        description:
          "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
      })
      .exactOptional(),
    timezone: z.string().meta({ description: 'The time zone of the user.' }).exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
      .meta({
        description:
          "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
      }),
    use_pmi: z
      .boolean()
      .default(false)
      .meta({ description: 'Use Personal Meeting ID for instant meetings.' })
      .exactOptional(),
  })
  .meta({ description: 'The user object represents a specific user on Zoom.' })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserAssistantsListSchema = z
  .object({
    assistants: z
      .array(
        z.object({
          email: z.string().meta({ description: "Assistant's email address." }).exactOptional(),
          id: z.string().meta({ description: "Assistant's user ID." }).exactOptional(),
        }),
      )
      .meta({ description: "List of User's assistants." })
      .exactOptional(),
  })
  .meta({ description: "List of user's assistants." })
  .meta({ ref: 'UserAssistantsList' })

export type UserAssistantsList = z.infer<typeof UserAssistantsListSchema>

export const UserListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      users: z
        .array(
          z.intersection(
            z.intersection(
              z.object({ id: z.string().meta({ description: 'User ID.' }).exactOptional() }),
              z
                .object({
                  created_at: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'User create time.' })
                    .exactOptional(),
                  dept: z.string().meta({ description: 'Department.' }).exactOptional(),
                  email: z
                    .string()
                    .default('john.doe@email.com')
                    .meta({ description: "User's email address." }),
                  first_name: z
                    .string()
                    .max(64)
                    .meta({ description: "User's first name." })
                    .exactOptional(),
                  last_client_version: z
                    .string()
                    .meta({ description: 'User last login client version.' })
                    .exactOptional(),
                  last_login_time: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'User last login time.' })
                    .exactOptional(),
                  last_name: z
                    .string()
                    .max(64)
                    .meta({ description: "User's last name." })
                    .exactOptional(),
                  pmi: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Personal meeting ID.' })
                    .exactOptional(),
                  role_name: z
                    .string()
                    .meta({
                      description:
                        "User's [role](https://support.zoom.us/hc/en-us/articles/115001078646-Role-Based-Access-Control) name.",
                    })
                    .exactOptional(),
                  timezone: z
                    .string()
                    .meta({ description: 'The time zone of the user.' })
                    .exactOptional(),
                  type: z
                    .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
                    .meta({
                      description:
                        "User's plan type:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).",
                    }),
                  use_pmi: z
                    .boolean()
                    .default(false)
                    .meta({ description: 'Use Personal Meeting ID for instant meetings.' })
                    .exactOptional(),
                })
                .meta({ description: 'The user object represents a specific user on Zoom.' }),
            ),
            z.object({
              group_ids: z.array(z.string()).exactOptional(),
              im_group_ids: z.array(z.string()).exactOptional(),
            }),
          ),
        )
        .meta({ description: 'List of user objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of users.' })
  .meta({ ref: 'UserList' })

export type UserList = z.infer<typeof UserListSchema>

export const UserPermissionsSchema = z
  .object({
    permissions: z
      .array(z.string())
      .meta({ description: 'List of user permissions.' })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'UserPermissions' })

export type UserPermissions = z.infer<typeof UserPermissionsSchema>

export const UserSchedulersListSchema = z
  .object({
    schedulers: z
      .array(
        z.object({
          email: z
            .string()
            .meta({ description: 'Email address of the scheduler.' })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'Unique Identifier (User ID) of the Scheduler.' })
            .exactOptional(),
          pmi: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'PMI of the meeting host in long (int64) format.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of users for whom the current user can schedule meetings.' })
      .exactOptional(),
  })
  .meta({ description: "List of user's schedulers." })
  .meta({ ref: 'UserSchedulersList' })

export type UserSchedulersList = z.infer<typeof UserSchedulersListSchema>

export const UserSettingsSchema = z
  .object({
    email_notification: z
      .object({
        alternative_host_reminder: z
          .boolean()
          .default(false)
          .meta({ description: 'When an alternative host is set or removed from a meeting.' })
          .exactOptional(),
        cancel_meeting_reminder: z
          .boolean()
          .default(false)
          .meta({ description: 'When a meeting is cancelled.' })
          .exactOptional(),
        jbh_reminder: z
          .boolean()
          .default(false)
          .meta({ description: 'When attendees join meeting before host.' })
          .exactOptional(),
        schedule_for_reminder: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
          })
          .exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    feature: z
      .object({
        cn_meeting: z.boolean().meta({ description: 'Host meeting in China.' }).exactOptional(),
        in_meeting: z.boolean().meta({ description: 'Host meeting in India.' }).exactOptional(),
        large_meeting: z.boolean().meta({ description: 'Large meeting feature.' }).exactOptional(),
        large_meeting_capacity: z
          .int()
          .meta({
            description:
              'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
          })
          .exactOptional(),
        meeting_capacity: z.int().meta({ description: 'User’s meeting capacity.' }).exactOptional(),
        webinar: z.boolean().meta({ description: 'Webinar feature.' }).exactOptional(),
        webinar_capacity: z
          .int()
          .meta({
            description:
              'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
          })
          .exactOptional(),
        zoom_phone: z.boolean().meta({ description: 'Zoom phone feature.' }).exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    in_meeting: z
      .object({
        allow_live_streaming: z
          .boolean()
          .meta({ description: 'Allow live streaming.' })
          .exactOptional(),
        annotation: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow participants to use annotation tools.' })
          .exactOptional(),
        attendee_on_hold: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
          })
          .exactOptional(),
        auto_saving_chat: z
          .boolean()
          .default(false)
          .meta({ description: 'Auto save all in-meeting chats.' })
          .exactOptional(),
        breakout_room: z
          .boolean()
          .default(false)
          .meta({
            description: 'Allow host to split meeting participants into separate breakout rooms.',
          })
          .exactOptional(),
        chat: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable chat during meeting for all participants.' })
          .exactOptional(),
        closed_caption: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable closed captions.' })
          .exactOptional(),
        co_host: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow the host to add co-hosts.' })
          .exactOptional(),
        custom_data_center_regions: z
          .boolean()
          .meta({
            description:
              'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
          })
          .exactOptional(),
        custom_live_streaming_service: z
          .boolean()
          .meta({ description: 'Allow custom live streaming.' })
          .exactOptional(),
        custom_service_instructions: z
          .string()
          .meta({ description: 'Custom service instructions.' })
          .exactOptional(),
        data_center_regions: z
          .union([
            z.literal('HK'),
            z.literal('AU'),
            z.literal('IN'),
            z.literal('TY'),
            z.literal('CN'),
            z.literal('US'),
            z.literal('CA'),
            z.literal('DE'),
            z.literal('NL'),
            z.literal('LA'),
          ])
          .meta({
            description:
              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
          })
          .exactOptional(),
        e2e_encryption: z
          .boolean()
          .meta({
            description:
              'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
          })
          .exactOptional(),
        entry_exit_chime: z
          .enum(['host', 'all', 'none'])
          .default('all')
          .meta({
            description:
              'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
          })
          .exactOptional(),
        far_end_camera_control: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow another user to take control of the camera.' })
          .exactOptional(),
        feedback: z
          .boolean()
          .default(false)
          .meta({
            description: 'Enable option to send feedback to Zoom at the end of the meeting.',
          })
          .exactOptional(),
        file_transfer: z
          .boolean()
          .meta({
            description:
              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
          })
          .exactOptional(),
        group_hd: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable group HD video.' })
          .exactOptional(),
        non_verbal_feedback: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable non-verbal feedback through screens.' })
          .exactOptional(),
        polling: z
          .boolean()
          .default(false)
          .meta({ description: 'Add polls to the meeting controls.' })
          .exactOptional(),
        private_chat: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable 1:1 private chat between participants during meetings.' })
          .exactOptional(),
        record_play_voice: z
          .boolean()
          .meta({ description: 'Record and play their own voice.' })
          .exactOptional(),
        remote_control: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable remote control during screensharing.' })
          .exactOptional(),
        remote_support: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow host to provide 1:1 remote support to a participant.' })
          .exactOptional(),
        request_permission_to_unmute: z
          .boolean()
          .meta({
            description:
              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
          })
          .exactOptional(),
        screen_sharing: z
          .boolean()
          .meta({
            description:
              'Allow host and participants to share their screen or content during meetings\n',
          })
          .exactOptional(),
        share_dual_camera: z
          .boolean()
          .default(false)
          .meta({ description: 'Share dual camera (deprecated).' })
          .exactOptional(),
        show_meeting_control_toolbar: z
          .boolean()
          .meta({ description: 'Always show meeting controls during a meeting.' })
          .exactOptional(),
        virtual_background: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable virtual background.' })
          .exactOptional(),
        virtual_background_settings: z
          .object({
            allow_upload_custom: z
              .boolean()
              .meta({ description: 'Allow user to upload custom backgrounds.' })
              .exactOptional(),
            allow_videos: z
              .boolean()
              .meta({ description: 'Allow use of videos for virtual backgrounds.' })
              .exactOptional(),
            enable: z.boolean().meta({ description: 'Enable virtual background.' }).exactOptional(),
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
                  name: z.string().meta({ description: 'File name.' }).exactOptional(),
                  size: z.string().meta({ description: 'File size.' }).exactOptional(),
                  type: z.string().meta({ description: 'File type.' }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings to manage virtual background.' })
          .exactOptional(),
        waiting_room: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Enable Waiting room - if enabled, attendees can only join after host approves.',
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
        workplace_by_facebook: z
          .boolean()
          .meta({ description: 'Allow livestreaming by host through Workplace by Facebook.' })
          .exactOptional(),
      })
      .meta({ description: '' })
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
            value: z.string().meta({ description: 'Abbreviated country code.' }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    recording: z
      .object({
        ask_host_to_confirm_disclaimer: z
          .boolean()
          .meta({ description: 'Ask host to confirm the disclaimer.' })
          .exactOptional(),
        ask_participants_to_consent_disclaimer: z
          .boolean()
          .meta({
            description:
              'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
          })
          .exactOptional(),
        auto_delete_cmr: z
          .boolean()
          .default(false)
          .meta({ description: 'Auto delete cloud recordings.' })
          .exactOptional(),
        auto_delete_cmr_days: z
          .int()
          .min(1)
          .max(60)
          .meta({ description: 'A specified number of days of auto delete cloud recordings.' })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('local')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        cloud_recording: z
          .boolean()
          .default(false)
          .meta({ description: 'Cloud recording.' })
          .exactOptional(),
        host_pause_stop_recording: z
          .boolean()
          .default(false)
          .meta({ description: 'Host can pause/stop the auto recording in the cloud.' })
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
        local_recording: z.boolean().meta({ description: 'Local recording.' }).exactOptional(),
        record_audio_file: z
          .boolean()
          .default(false)
          .meta({ description: 'Record an audio only file.' })
          .exactOptional(),
        record_gallery_view: z
          .boolean()
          .default(false)
          .meta({ description: 'Record the gallery view.' })
          .exactOptional(),
        record_speaker_view: z
          .boolean()
          .default(false)
          .meta({ description: 'Record the active speaker view.' })
          .exactOptional(),
        recording_audio_transcript: z
          .boolean()
          .meta({ description: 'Audio transcript.' })
          .exactOptional(),
        recording_disclaimer: z
          .boolean()
          .meta({ description: 'Show a disclaimer to participants before a recording starts\n' })
          .exactOptional(),
        recording_password_requirement: z
          .object({
            have_letter: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
              })
              .exactOptional(),
            have_number: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
              })
              .exactOptional(),
            have_special_character: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
              })
              .exactOptional(),
            length: z
              .int()
              .max(10)
              .meta({ description: 'Minimum required length for the passcode.' })
              .exactOptional(),
            only_allow_numeric: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not passcode must contain only numeric characters.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
          })
          .exactOptional(),
        save_chat_text: z
          .boolean()
          .default(false)
          .meta({ description: 'Save chat text from the meeting.' })
          .exactOptional(),
        show_timestamp: z
          .boolean()
          .default(false)
          .meta({ description: 'Show timestamp on video.' })
          .exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    schedule_meeting: z
      .object({
        audio_type: z
          .enum(['both', 'telephony', 'voip', 'thirdParty'])
          .default('voip')
          .meta({
            description:
              'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
          })
          .exactOptional(),
        default_password_for_scheduled_meetings: z
          .string()
          .meta({ description: 'Passcode for already scheduled meetings\n' })
          .exactOptional(),
        embed_password_in_join_link: z
          .boolean()
          .meta({
            description:
              'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
          })
          .exactOptional(),
        force_pmi_jbh_password: z
          .boolean()
          .meta({
            description:
              'Require a passcode for personal meetings if attendees can join before host.',
          })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start meetings with host video on.' })
          .exactOptional(),
        join_before_host: z
          .boolean()
          .meta({ description: 'Join the meeting before host arrives.' })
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
                description: 'The minimum length that the meeting/webinar passcode needs to have.',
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
              'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
          })
          .exactOptional(),
        participants_video: z
          .boolean()
          .meta({ description: 'Start meetings with participants video on.' })
          .exactOptional(),
        personal_meeting: z
          .boolean()
          .meta({
            description:
              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
          })
          .exactOptional(),
        pmi_password: z.string().meta({ description: 'PMI passcode\n' }).exactOptional(),
        pstn_password_protected: z
          .boolean()
          .meta({ description: 'Generate and require passcode for participants joining by phone.' })
          .exactOptional(),
        require_password_for_instant_meetings: z
          .boolean()
          .meta({
            description:
              'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        require_password_for_pmi_meetings: z
          .enum(['jbh_only', 'all', 'none'])
          .meta({
            description:
              'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        require_password_for_scheduled_meetings: z
          .boolean()
          .meta({
            description: 'Require a passcode for meetings which have already been scheduled\n',
          })
          .exactOptional(),
        require_password_for_scheduling_new_meetings: z
          .boolean()
          .meta({
            description:
              'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        use_pmi_for_instant_meetings: z
          .boolean()
          .meta({ description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n' })
          .exactOptional(),
        use_pmi_for_scheduled_meetings: z
          .boolean()
          .meta({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' })
          .exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    telephony: z
      .object({
        audio_conference_info: z
          .string()
          .max(2048)
          .default('')
          .meta({ description: 'Third party audio conference info.' })
          .exactOptional(),
        show_international_numbers_link: z
          .boolean()
          .meta({ description: 'Show the international numbers link on the invitation email.' })
          .exactOptional(),
        telephony_regions: z
          .object({
            allowed_values: z
              .array(z.string())
              .meta({ description: 'Telephony region options provided by Zoom to select from.' })
              .exactOptional(),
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
          .meta({ description: 'Third party audio conference.' })
          .exactOptional(),
      })
      .exactOptional(),
    tsp: z
      .object({
        call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
        call_out_countries: z
          .array(z.any())
          .meta({ description: 'Call Out Countries/Regions' })
          .exactOptional(),
        show_international_numbers_link: z
          .boolean()
          .meta({ description: 'Show international numbers link on the invitation email' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: TSP.' })
      .exactOptional(),
  })
  .meta({ ref: 'UserSettings' })

export type UserSettings = z.infer<typeof UserSettingsSchema>

export const UserSettingsEmailNotificationSchema = z
  .object({
    alternative_host_reminder: z
      .boolean()
      .default(false)
      .meta({ description: 'When an alternative host is set or removed from a meeting.' })
      .exactOptional(),
    cancel_meeting_reminder: z
      .boolean()
      .default(false)
      .meta({ description: 'When a meeting is cancelled.' })
      .exactOptional(),
    jbh_reminder: z
      .boolean()
      .default(false)
      .meta({ description: 'When attendees join meeting before host.' })
      .exactOptional(),
    schedule_for_reminder: z
      .boolean()
      .default(false)
      .meta({
        description: 'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
      })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'UserSettingsEmailNotification' })

export type UserSettingsEmailNotification = z.infer<typeof UserSettingsEmailNotificationSchema>

export const UserSettingsFeatureSchema = z
  .object({
    cn_meeting: z.boolean().meta({ description: 'Host meeting in China.' }).exactOptional(),
    in_meeting: z.boolean().meta({ description: 'Host meeting in India.' }).exactOptional(),
    large_meeting: z.boolean().meta({ description: 'Large meeting feature.' }).exactOptional(),
    large_meeting_capacity: z
      .int()
      .meta({
        description:
          'Large meeting capacity: can be 500 or 1000, depending on if the user has a large meeting capacity plan subscription or not.',
      })
      .exactOptional(),
    meeting_capacity: z.int().meta({ description: 'User’s meeting capacity.' }).exactOptional(),
    webinar: z.boolean().meta({ description: 'Webinar feature.' }).exactOptional(),
    webinar_capacity: z
      .int()
      .meta({
        description:
          'Webinar capacity: can be 100, 500, 1000, 3000, 5000 or 10000, depending on if the user has a webinar capacity plan subscription or not.',
      })
      .exactOptional(),
    zoom_phone: z.boolean().meta({ description: 'Zoom phone feature.' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'UserSettingsFeature' })

export type UserSettingsFeature = z.infer<typeof UserSettingsFeatureSchema>

export const UserSettingsFeatureUpdateSchema = z
  .object({
    large_meeting: z
      .boolean()
      .meta({
        description:
          'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
      })
      .exactOptional(),
    large_meeting_capacity: z
      .int()
      .meta({
        description:
          'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
      })
      .exactOptional(),
    meeting_capacity: z
      .int()
      .meta({
        description:
          "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
      })
      .exactOptional(),
    webinar: z
      .boolean()
      .meta({ description: 'Enable Webinar feature for the user.' })
      .exactOptional(),
    webinar_capacity: z
      .int()
      .meta({
        description:
          'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
      })
      .exactOptional(),
    zoom_phone: z.boolean().meta({ description: 'Zoom phone feature.' }).exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'UserSettingsFeatureUpdate' })

export type UserSettingsFeatureUpdate = z.infer<typeof UserSettingsFeatureUpdateSchema>

export const UserSettingsInMeetingSchema = z
  .object({
    allow_live_streaming: z
      .boolean()
      .meta({ description: 'Allow live streaming.' })
      .exactOptional(),
    annotation: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow participants to use annotation tools.' })
      .exactOptional(),
    attendee_on_hold: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
      })
      .exactOptional(),
    auto_saving_chat: z
      .boolean()
      .default(false)
      .meta({ description: 'Auto save all in-meeting chats.' })
      .exactOptional(),
    breakout_room: z
      .boolean()
      .default(false)
      .meta({
        description: 'Allow host to split meeting participants into separate breakout rooms.',
      })
      .exactOptional(),
    chat: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable chat during meeting for all participants.' })
      .exactOptional(),
    closed_caption: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable closed captions.' })
      .exactOptional(),
    co_host: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow the host to add co-hosts.' })
      .exactOptional(),
    custom_data_center_regions: z
      .boolean()
      .meta({
        description:
          'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
      })
      .exactOptional(),
    custom_live_streaming_service: z
      .boolean()
      .meta({ description: 'Allow custom live streaming.' })
      .exactOptional(),
    custom_service_instructions: z
      .string()
      .meta({ description: 'Custom service instructions.' })
      .exactOptional(),
    data_center_regions: z
      .union([
        z.literal('HK'),
        z.literal('AU'),
        z.literal('IN'),
        z.literal('TY'),
        z.literal('CN'),
        z.literal('US'),
        z.literal('CA'),
        z.literal('DE'),
        z.literal('NL'),
        z.literal('LA'),
      ])
      .meta({
        description:
          'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
      })
      .exactOptional(),
    e2e_encryption: z
      .boolean()
      .meta({
        description:
          'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
      })
      .exactOptional(),
    entry_exit_chime: z
      .enum(['host', 'all', 'none'])
      .default('all')
      .meta({
        description:
          'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
      })
      .exactOptional(),
    far_end_camera_control: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow another user to take control of the camera.' })
      .exactOptional(),
    feedback: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable option to send feedback to Zoom at the end of the meeting.' })
      .exactOptional(),
    file_transfer: z
      .boolean()
      .meta({
        description:
          'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
      })
      .exactOptional(),
    group_hd: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable group HD video.' })
      .exactOptional(),
    non_verbal_feedback: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable non-verbal feedback through screens.' })
      .exactOptional(),
    polling: z
      .boolean()
      .default(false)
      .meta({ description: 'Add polls to the meeting controls.' })
      .exactOptional(),
    private_chat: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable 1:1 private chat between participants during meetings.' })
      .exactOptional(),
    record_play_voice: z
      .boolean()
      .meta({ description: 'Record and play their own voice.' })
      .exactOptional(),
    remote_control: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable remote control during screensharing.' })
      .exactOptional(),
    remote_support: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow host to provide 1:1 remote support to a participant.' })
      .exactOptional(),
    request_permission_to_unmute: z
      .boolean()
      .meta({
        description:
          'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
      })
      .exactOptional(),
    screen_sharing: z
      .boolean()
      .meta({
        description:
          'Allow host and participants to share their screen or content during meetings\n',
      })
      .exactOptional(),
    share_dual_camera: z
      .boolean()
      .default(false)
      .meta({ description: 'Share dual camera (deprecated).' })
      .exactOptional(),
    show_meeting_control_toolbar: z
      .boolean()
      .meta({ description: 'Always show meeting controls during a meeting.' })
      .exactOptional(),
    virtual_background: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable virtual background.' })
      .exactOptional(),
    virtual_background_settings: z
      .object({
        allow_upload_custom: z
          .boolean()
          .meta({ description: 'Allow user to upload custom backgrounds.' })
          .exactOptional(),
        allow_videos: z
          .boolean()
          .meta({ description: 'Allow use of videos for virtual backgrounds.' })
          .exactOptional(),
        enable: z.boolean().meta({ description: 'Enable virtual background.' }).exactOptional(),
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
              name: z.string().meta({ description: 'File name.' }).exactOptional(),
              size: z.string().meta({ description: 'File size.' }).exactOptional(),
              type: z.string().meta({ description: 'File type.' }).exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Settings to manage virtual background.' })
      .exactOptional(),
    waiting_room: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Enable Waiting room - if enabled, attendees can only join after host approves.',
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
    workplace_by_facebook: z
      .boolean()
      .meta({ description: 'Allow livestreaming by host through Workplace by Facebook.' })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'UserSettingsInMeeting' })

export type UserSettingsInMeeting = z.infer<typeof UserSettingsInMeetingSchema>

export const UserSettingsRecordingSchema = z
  .object({
    ask_host_to_confirm_disclaimer: z
      .boolean()
      .meta({ description: 'Ask host to confirm the disclaimer.' })
      .exactOptional(),
    ask_participants_to_consent_disclaimer: z
      .boolean()
      .meta({
        description:
          'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
      })
      .exactOptional(),
    auto_delete_cmr: z
      .boolean()
      .default(false)
      .meta({ description: 'Auto delete cloud recordings.' })
      .exactOptional(),
    auto_delete_cmr_days: z
      .int()
      .min(1)
      .max(60)
      .meta({ description: 'A specified number of days of auto delete cloud recordings.' })
      .exactOptional(),
    auto_recording: z
      .enum(['local', 'cloud', 'none'])
      .default('local')
      .meta({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
      })
      .exactOptional(),
    cloud_recording: z
      .boolean()
      .default(false)
      .meta({ description: 'Cloud recording.' })
      .exactOptional(),
    host_pause_stop_recording: z
      .boolean()
      .default(false)
      .meta({ description: 'Host can pause/stop the auto recording in the cloud.' })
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
    local_recording: z.boolean().meta({ description: 'Local recording.' }).exactOptional(),
    record_audio_file: z
      .boolean()
      .default(false)
      .meta({ description: 'Record an audio only file.' })
      .exactOptional(),
    record_gallery_view: z
      .boolean()
      .default(false)
      .meta({ description: 'Record the gallery view.' })
      .exactOptional(),
    record_speaker_view: z
      .boolean()
      .default(false)
      .meta({ description: 'Record the active speaker view.' })
      .exactOptional(),
    recording_audio_transcript: z
      .boolean()
      .meta({ description: 'Audio transcript.' })
      .exactOptional(),
    recording_disclaimer: z
      .boolean()
      .meta({ description: 'Show a disclaimer to participants before a recording starts\n' })
      .exactOptional(),
    recording_password_requirement: z
      .object({
        have_letter: z
          .boolean()
          .meta({
            description:
              'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
          })
          .exactOptional(),
        have_number: z
          .boolean()
          .meta({
            description:
              'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
          })
          .exactOptional(),
        have_special_character: z
          .boolean()
          .meta({
            description:
              'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
          })
          .exactOptional(),
        length: z
          .int()
          .max(10)
          .meta({ description: 'Minimum required length for the passcode.' })
          .exactOptional(),
        only_allow_numeric: z
          .boolean()
          .meta({
            description: 'Indicates whether or not passcode must contain only numeric characters.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
      })
      .exactOptional(),
    save_chat_text: z
      .boolean()
      .default(false)
      .meta({ description: 'Save chat text from the meeting.' })
      .exactOptional(),
    show_timestamp: z
      .boolean()
      .default(false)
      .meta({ description: 'Show timestamp on video.' })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'UserSettingsRecording' })

export type UserSettingsRecording = z.infer<typeof UserSettingsRecordingSchema>

export const UserSettingsScheduleMeetingSchema = z
  .object({
    audio_type: z
      .enum(['both', 'telephony', 'voip', 'thirdParty'])
      .default('voip')
      .meta({
        description:
          'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
      })
      .exactOptional(),
    default_password_for_scheduled_meetings: z
      .string()
      .meta({ description: 'Passcode for already scheduled meetings\n' })
      .exactOptional(),
    embed_password_in_join_link: z
      .boolean()
      .meta({
        description:
          'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
      })
      .exactOptional(),
    force_pmi_jbh_password: z
      .boolean()
      .meta({
        description: 'Require a passcode for personal meetings if attendees can join before host.',
      })
      .exactOptional(),
    host_video: z
      .boolean()
      .meta({ description: 'Start meetings with host video on.' })
      .exactOptional(),
    join_before_host: z
      .boolean()
      .meta({ description: 'Join the meeting before host arrives.' })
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
            description: 'The minimum length that the meeting/webinar passcode needs to have.',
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
          'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
      })
      .exactOptional(),
    participants_video: z
      .boolean()
      .meta({ description: 'Start meetings with participants video on.' })
      .exactOptional(),
    personal_meeting: z
      .boolean()
      .meta({
        description:
          'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
      })
      .exactOptional(),
    pmi_password: z.string().meta({ description: 'PMI passcode\n' }).exactOptional(),
    pstn_password_protected: z
      .boolean()
      .meta({ description: 'Generate and require passcode for participants joining by phone.' })
      .exactOptional(),
    require_password_for_instant_meetings: z
      .boolean()
      .meta({
        description:
          'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      })
      .exactOptional(),
    require_password_for_pmi_meetings: z
      .enum(['jbh_only', 'all', 'none'])
      .meta({
        description:
          'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      })
      .exactOptional(),
    require_password_for_scheduled_meetings: z
      .boolean()
      .meta({ description: 'Require a passcode for meetings which have already been scheduled\n' })
      .exactOptional(),
    require_password_for_scheduling_new_meetings: z
      .boolean()
      .meta({
        description:
          'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
      })
      .exactOptional(),
    use_pmi_for_instant_meetings: z
      .boolean()
      .meta({ description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n' })
      .exactOptional(),
    use_pmi_for_scheduled_meetings: z
      .boolean()
      .meta({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' })
      .exactOptional(),
  })
  .meta({ description: '' })
  .meta({ ref: 'UserSettingsScheduleMeeting' })

export type UserSettingsScheduleMeeting = z.infer<typeof UserSettingsScheduleMeetingSchema>

export const UserSettingsTSPSchema = z
  .object({
    call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
    call_out_countries: z
      .array(z.any())
      .meta({ description: 'Call Out Countries/Regions' })
      .exactOptional(),
    show_international_numbers_link: z
      .boolean()
      .meta({ description: 'Show international numbers link on the invitation email' })
      .exactOptional(),
  })
  .meta({ description: 'Account Settings: TSP.' })
  .meta({ ref: 'UserSettingsTSP' })

export type UserSettingsTSP = z.infer<typeof UserSettingsTSPSchema>

export const UserSettingsTelephonySchema = z
  .object({
    audio_conference_info: z
      .string()
      .max(2048)
      .default('')
      .meta({ description: 'Third party audio conference info.' })
      .exactOptional(),
    show_international_numbers_link: z
      .boolean()
      .meta({ description: 'Show the international numbers link on the invitation email.' })
      .exactOptional(),
    telephony_regions: z
      .object({
        allowed_values: z
          .array(z.string())
          .meta({ description: 'Telephony region options provided by Zoom to select from.' })
          .exactOptional(),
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
      .meta({ description: 'Third party audio conference.' })
      .exactOptional(),
  })
  .meta({ ref: 'UserSettingsTelephony' })

export type UserSettingsTelephony = z.infer<typeof UserSettingsTelephonySchema>

export const UserSettingsUpdateSchema = z
  .object({
    email_notification: z
      .object({
        alternative_host_reminder: z
          .boolean()
          .default(false)
          .meta({ description: 'When an alternative host is set or removed from a meeting.' })
          .exactOptional(),
        cancel_meeting_reminder: z
          .boolean()
          .default(false)
          .meta({ description: 'When a meeting is cancelled.' })
          .exactOptional(),
        jbh_reminder: z
          .boolean()
          .default(false)
          .meta({ description: 'When attendees join meeting before host.' })
          .exactOptional(),
        schedule_for_reminder: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
          })
          .exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    feature: z
      .object({
        large_meeting: z
          .boolean()
          .meta({
            description:
              'Enable [large meeting](https://support.zoom.us/hc/en-us/articles/201362823-What-is-a-Large-Meeting-) feature for the user.',
          })
          .exactOptional(),
        large_meeting_capacity: z
          .int()
          .meta({
            description:
              'Set the meeting capacity for the user if the user has **Large meeting** feature enabled. The value for the field can be either 500 or 1000.',
          })
          .exactOptional(),
        meeting_capacity: z
          .int()
          .meta({
            description:
              "Set a user's meeting capacity. User’s meeting capacity denotes the maximum number of participants that can join a meeting scheduled by the user.",
          })
          .exactOptional(),
        webinar: z
          .boolean()
          .meta({ description: 'Enable Webinar feature for the user.' })
          .exactOptional(),
        webinar_capacity: z
          .int()
          .meta({
            description:
              'Set the Webinar capacity for a user who has the Webinar feature enabled. The value of this field can be 100, 500, 1000, 3000, 5000 or 10000.',
          })
          .exactOptional(),
        zoom_phone: z.boolean().meta({ description: 'Zoom phone feature.' }).exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    in_meeting: z
      .object({
        allow_live_streaming: z
          .boolean()
          .meta({ description: 'Allow live streaming.' })
          .exactOptional(),
        annotation: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow participants to use annotation tools.' })
          .exactOptional(),
        attendee_on_hold: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow host to put attendee on hold.\n\n**This field has been deprecated and is no longer supported.**',
          })
          .exactOptional(),
        auto_saving_chat: z
          .boolean()
          .default(false)
          .meta({ description: 'Auto save all in-meeting chats.' })
          .exactOptional(),
        breakout_room: z
          .boolean()
          .default(false)
          .meta({
            description: 'Allow host to split meeting participants into separate breakout rooms.',
          })
          .exactOptional(),
        chat: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable chat during meeting for all participants.' })
          .exactOptional(),
        closed_caption: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable closed captions.' })
          .exactOptional(),
        co_host: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow the host to add co-hosts.' })
          .exactOptional(),
        custom_data_center_regions: z
          .boolean()
          .meta({
            description:
              'If set to `true`, you can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting your real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field. If set to `false`, the regions cannot be customized and the default regions will be used.',
          })
          .exactOptional(),
        custom_live_streaming_service: z
          .boolean()
          .meta({ description: 'Allow custom live streaming.' })
          .exactOptional(),
        custom_service_instructions: z
          .string()
          .meta({ description: 'Custom service instructions.' })
          .exactOptional(),
        data_center_regions: z
          .union([
            z.literal('HK'),
            z.literal('AU'),
            z.literal('IN'),
            z.literal('TY'),
            z.literal('CN'),
            z.literal('US'),
            z.literal('CA'),
            z.literal('DE'),
            z.literal('NL'),
            z.literal('LA'),
          ])
          .meta({
            description:
              'If you have set the value of `custom_data_center_regions` to `true`, specify the data center regions that you would like to opt in to (country codes from among: ["DE", "NL", "HK", "AU", "IN", "LA", "TY", "CN", "US", "CA"]).\n',
          })
          .exactOptional(),
        e2e_encryption: z
          .boolean()
          .meta({
            description:
              'Zoom requires encryption for all data between the Zoom cloud, Zoom client, and Zoom Room. Require encryption for 3rd party endpoints (H323/SIP).',
          })
          .exactOptional(),
        entry_exit_chime: z
          .enum(['host', 'all', 'none'])
          .default('all')
          .meta({
            description:
              'Play sound when participants join or leave:<br>`host` - When host joins or leaves.<br>`all` - When any participant joins or leaves.<br>`none` - No join or leave sound.',
          })
          .exactOptional(),
        far_end_camera_control: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow another user to take control of the camera.' })
          .exactOptional(),
        feedback: z
          .boolean()
          .default(false)
          .meta({
            description: 'Enable option to send feedback to Zoom at the end of the meeting.',
          })
          .exactOptional(),
        file_transfer: z
          .boolean()
          .meta({
            description:
              'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for the user or not.',
          })
          .exactOptional(),
        group_hd: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable group HD video.' })
          .exactOptional(),
        non_verbal_feedback: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable non-verbal feedback through screens.' })
          .exactOptional(),
        polling: z
          .boolean()
          .default(false)
          .meta({ description: 'Add polls to the meeting controls.' })
          .exactOptional(),
        private_chat: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable 1:1 private chat between participants during meetings.' })
          .exactOptional(),
        record_play_voice: z
          .boolean()
          .meta({ description: 'Record and play their own voice.' })
          .exactOptional(),
        remote_control: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable remote control during screensharing.' })
          .exactOptional(),
        remote_support: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow host to provide 1:1 remote support to a participant.' })
          .exactOptional(),
        request_permission_to_unmute: z
          .boolean()
          .meta({
            description:
              'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option has been enabled for the user or not.',
          })
          .exactOptional(),
        screen_sharing: z
          .boolean()
          .meta({
            description:
              'Allow host and participants to share their screen or content during meetings\n',
          })
          .exactOptional(),
        share_dual_camera: z
          .boolean()
          .default(false)
          .meta({ description: 'Share dual camera (deprecated).' })
          .exactOptional(),
        show_meeting_control_toolbar: z
          .boolean()
          .meta({ description: 'Always show meeting controls during a meeting.' })
          .exactOptional(),
        virtual_background: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable virtual background.' })
          .exactOptional(),
        virtual_background_settings: z
          .object({
            allow_upload_custom: z
              .boolean()
              .meta({ description: 'Allow user to upload custom backgrounds.' })
              .exactOptional(),
            allow_videos: z
              .boolean()
              .meta({ description: 'Allow use of videos for virtual backgrounds.' })
              .exactOptional(),
            enable: z.boolean().meta({ description: 'Enable virtual background.' }).exactOptional(),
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
                  name: z.string().meta({ description: 'File name.' }).exactOptional(),
                  size: z.string().meta({ description: 'File size.' }).exactOptional(),
                  type: z.string().meta({ description: 'File type.' }).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Settings to manage virtual background.' })
          .exactOptional(),
        waiting_room: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Enable Waiting room - if enabled, attendees can only join after host approves.',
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
        workplace_by_facebook: z
          .boolean()
          .meta({ description: 'Allow livestreaming by host through Workplace by Facebook.' })
          .exactOptional(),
      })
      .meta({ description: '' })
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
            value: z.string().meta({ description: 'Abbreviated country code.' }).exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    recording: z
      .object({
        ask_host_to_confirm_disclaimer: z
          .boolean()
          .meta({ description: 'Ask host to confirm the disclaimer.' })
          .exactOptional(),
        ask_participants_to_consent_disclaimer: z
          .boolean()
          .meta({
            description:
              'This field can be used if `recording_disclaimer` is set to true. This field indicates whether or not you would like to ask participants for consent when a recording starts. The value can be one of the following:<br>\n* `true`: Ask participants for consent when a recording starts. <br>\n* `false`: Do not ask participants for consent when a recording starts.',
          })
          .exactOptional(),
        auto_delete_cmr: z
          .boolean()
          .default(false)
          .meta({ description: 'Auto delete cloud recordings.' })
          .exactOptional(),
        auto_delete_cmr_days: z
          .int()
          .min(1)
          .max(60)
          .meta({ description: 'A specified number of days of auto delete cloud recordings.' })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('local')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` - Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        cloud_recording: z
          .boolean()
          .default(false)
          .meta({ description: 'Cloud recording.' })
          .exactOptional(),
        host_pause_stop_recording: z
          .boolean()
          .default(false)
          .meta({ description: 'Host can pause/stop the auto recording in the cloud.' })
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
        local_recording: z.boolean().meta({ description: 'Local recording.' }).exactOptional(),
        record_audio_file: z
          .boolean()
          .default(false)
          .meta({ description: 'Record an audio only file.' })
          .exactOptional(),
        record_gallery_view: z
          .boolean()
          .default(false)
          .meta({ description: 'Record the gallery view.' })
          .exactOptional(),
        record_speaker_view: z
          .boolean()
          .default(false)
          .meta({ description: 'Record the active speaker view.' })
          .exactOptional(),
        recording_audio_transcript: z
          .boolean()
          .meta({ description: 'Audio transcript.' })
          .exactOptional(),
        recording_disclaimer: z
          .boolean()
          .meta({ description: 'Show a disclaimer to participants before a recording starts\n' })
          .exactOptional(),
        recording_password_requirement: z
          .object({
            have_letter: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not passcode must contain at least one alphabetical letter (a, b, c..).',
              })
              .exactOptional(),
            have_number: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not passcode must contain at least one number(1, 2, 3..).',
              })
              .exactOptional(),
            have_special_character: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not passcode must contain at least one special character(!, @, #..).',
              })
              .exactOptional(),
            length: z
              .int()
              .max(10)
              .meta({ description: 'Minimum required length for the passcode.' })
              .exactOptional(),
            only_allow_numeric: z
              .boolean()
              .meta({
                description:
                  'Indicates whether or not passcode must contain only numeric characters.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'This object represents the minimum passcode requirements set for recordings via Account Recording Settings.',
          })
          .exactOptional(),
        save_chat_text: z
          .boolean()
          .default(false)
          .meta({ description: 'Save chat text from the meeting.' })
          .exactOptional(),
        show_timestamp: z
          .boolean()
          .default(false)
          .meta({ description: 'Show timestamp on video.' })
          .exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    schedule_meeting: z
      .object({
        audio_type: z
          .enum(['both', 'telephony', 'voip', 'thirdParty'])
          .default('voip')
          .meta({
            description:
              'Determine how participants can join the audio portion of the meeting:<br>`both` - Telephony and VoIP.<br>`telephony` - Audio PSTN telephony only.<br>`voip` - VoIP only.<br>`thirdParty` - Third party audio conference.',
          })
          .exactOptional(),
        default_password_for_scheduled_meetings: z
          .string()
          .meta({ description: 'Passcode for already scheduled meetings\n' })
          .exactOptional(),
        embed_password_in_join_link: z
          .boolean()
          .meta({
            description:
              'If the value is set to `true`, the meeting passcode will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the passcode.\n ',
          })
          .exactOptional(),
        force_pmi_jbh_password: z
          .boolean()
          .meta({
            description:
              'Require a passcode for personal meetings if attendees can join before host.',
          })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start meetings with host video on.' })
          .exactOptional(),
        join_before_host: z
          .boolean()
          .meta({ description: 'Join the meeting before host arrives.' })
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
                description: 'The minimum length that the meeting/webinar passcode needs to have.',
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
              'Account wide meeting/webinar [passcode requirements](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604).',
          })
          .exactOptional(),
        participants_video: z
          .boolean()
          .meta({ description: 'Start meetings with participants video on.' })
          .exactOptional(),
        personal_meeting: z
          .boolean()
          .meta({
            description:
              'Personal Meeting Setting.<br><br>\n`true`: Indicates that the **"Enable Personal Meeting ID"** setting is turned on. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Indicates that the **"Enable Personal Meeting ID"** setting is [turned off](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a). If this setting is disabled, meetings that were scheduled with PMI will be invalid. Scheduled meetings will need to be manually updated.\nFor Zoom Phone only:If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
          })
          .exactOptional(),
        pmi_password: z.string().meta({ description: 'PMI passcode\n' }).exactOptional(),
        pstn_password_protected: z
          .boolean()
          .meta({ description: 'Generate and require passcode for participants joining by phone.' })
          .exactOptional(),
        require_password_for_instant_meetings: z
          .boolean()
          .meta({
            description:
              'Require a passcode for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        require_password_for_pmi_meetings: z
          .enum(['jbh_only', 'all', 'none'])
          .meta({
            description:
              'Require a passcode for Personal Meeting ID (PMI). This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        require_password_for_scheduled_meetings: z
          .boolean()
          .meta({
            description: 'Require a passcode for meetings which have already been scheduled\n',
          })
          .exactOptional(),
        require_password_for_scheduling_new_meetings: z
          .boolean()
          .meta({
            description:
              'Require a passcode when scheduling new meetings.This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.\n',
          })
          .exactOptional(),
        use_pmi_for_instant_meetings: z
          .boolean()
          .meta({ description: 'Use Personal Meeting ID (PMI) when starting an instant meeting\n' })
          .exactOptional(),
        use_pmi_for_scheduled_meetings: z
          .boolean()
          .meta({ description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n' })
          .exactOptional(),
      })
      .meta({ description: '' })
      .exactOptional(),
    telephony: z
      .object({
        audio_conference_info: z
          .string()
          .max(2048)
          .default('')
          .meta({ description: 'Third party audio conference info.' })
          .exactOptional(),
        show_international_numbers_link: z
          .boolean()
          .meta({ description: 'Show the international numbers link on the invitation email.' })
          .exactOptional(),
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
          .meta({ description: 'Third party audio conference.' })
          .exactOptional(),
      })
      .exactOptional(),
    tsp: z
      .object({
        call_out: z.boolean().meta({ description: 'Call Out' }).exactOptional(),
        call_out_countries: z
          .array(z.any())
          .meta({ description: 'Call Out Countries/Regions' })
          .exactOptional(),
        show_international_numbers_link: z
          .boolean()
          .meta({ description: 'Show international numbers link on the invitation email' })
          .exactOptional(),
      })
      .meta({ description: 'Account Settings: TSP.' })
      .exactOptional(),
  })
  .meta({ ref: 'UserSettingsUpdate' })

export type UserSettingsUpdate = z.infer<typeof UserSettingsUpdateSchema>

export const UserUpdateSchema = z
  .object({
    cms_user_id: z.string().meta({ description: 'Kaltura user ID.' }).exactOptional(),
    company: z.string().max(255).meta({ description: "User's company." }).exactOptional(),
    custom_attributes: z
      .object({
        key: z
          .string()
          .meta({ description: 'Identifier for the custom attribute.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the custom attribute.' }).exactOptional(),
        value: z.string().meta({ description: 'Value of the custom attribute.' }).exactOptional(),
      })
      .meta({ description: 'Custom attribute(s) of the user.' })
      .exactOptional(),
    dept: z
      .string()
      .meta({ description: 'Department for user profile: use for report.' })
      .exactOptional(),
    first_name: z
      .string()
      .max(64)
      .meta({ description: "User's first name. Cannot contain more than 5 Chinese characters." })
      .exactOptional(),
    group_id: z
      .string()
      .meta({
        description:
          'Provide unique identifier of the group that you would like to add a [pending user](https://support.zoom.us/hc/en-us/articles/201363183-Managing-users#h_13c87a2a-ecd6-40ad-be61-a9935e660edb) to. The value of this field can be retrieved from [List Groups](https://marketplace.zoom.us/docs/api-reference/zoom-api/groups/groups) API.',
      })
      .exactOptional(),
    host_key: z
      .string()
      .min(6)
      .max(10)
      .meta({ description: 'Host key. It should be a 6-10 digit number.' })
      .exactOptional(),
    job_title: z.string().max(128).meta({ description: "User's job title." }).exactOptional(),
    language: z.string().meta({ description: 'language' }).exactOptional(),
    last_name: z
      .string()
      .max(64)
      .meta({ description: "User's last name. Cannot contain more than 5 Chinese characters." })
      .exactOptional(),
    location: z.string().max(256).meta({ description: "User's location." }).exactOptional(),
    manager: z.email().meta({ description: 'The manager for the user.' }).exactOptional(),
    phone_country: z
      .string()
      .meta({
        description:
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **country** field of the **phone_numbers** object instead to select the country for the phone number.\n\n\n\n[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `phone_number` field is a Brazil based number, the value of the `phone_country` field should be `BR`.',
      })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({
        description:
          '**Note:** This field has been **deprecated** and will not be supported in the future. Use the **phone_numbers** field instead to assign phone number(s) to a user.\n\n\nPhone number of the user. To update a phone number, you must also provide the `phone_country` field.',
      })
      .exactOptional(),
    phone_numbers: z
      .object({
        code: z
          .string()
          .meta({
            description:
              'Country code of the phone number. For example, for United States phone numbers, the value of this field should be "+1".',
          })
          .exactOptional(),
        country: z
          .string()
          .meta({
            description:
              '[Country ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) of the phone number. For example, if the phone number provided in the `number` field is a Brazil based number, the value of the `country` field should be `BR`.',
          })
          .exactOptional(),
        number: z.string().meta({ description: 'Phone number of the user.' }).exactOptional(),
      })
      .exactOptional(),
    pmi: z.int().meta({ description: 'Personal meeting ID: length must be 10.' }).exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'The time zone ID for a user profile. For this parameter value please refer to the ID value in the [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list.',
      })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3), z.literal(99)])
      .meta({
        description:
          'User types:<br>`1` - Basic.<br>`2` - Licensed.<br>`3` - On-prem.<br>`99` - None (this can only be set with `ssoCreate`).',
      })
      .exactOptional(),
    use_pmi: z
      .boolean()
      .default(false)
      .meta({ description: 'Use Personal Meeting ID for instant meetings.' })
      .exactOptional(),
    vanity_name: z.string().meta({ description: 'Personal meeting room name.' }).exactOptional(),
  })
  .meta({ description: 'The user update object represents a user on Zoom.' })
  .meta({ ref: 'UserUpdate' })

export type UserUpdate = z.infer<typeof UserUpdateSchema>

export const WebinarSchema = z
  .object({
    agenda: z.string().meta({ description: 'Webinar description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Webinar duration (minutes). Used for scheduled webinars only.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Webinar Passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ *]. Max of 10 characters.',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .string()
          .meta({
            description:
              'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .object({
        allow_multiple_devices: z
          .boolean()
          .meta({ description: 'Allow attendees to join from multiple devices.' })
          .exactOptional(),
        alternative_hosts: z
          .string()
          .meta({
            description: 'Alternative host emails or IDs. Multiple values separated by comma.',
          })
          .exactOptional(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          })
          .exactOptional(),
        attendees_and_panelists_reminder_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send reminder email to attendees and panelists.' })
          .exactOptional(),
        audio: z
          .enum(['both', 'telephony', 'voip'])
          .default('both')
          .meta({
            description: 'Determine how participants can join the audio portion of the webinar.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({
            description:
              'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
          })
          .exactOptional(),
        authentication_name: z
          .string()
          .meta({
            description:
              'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
          })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({ description: 'Webinar authentication option id.' })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('none')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        close_registration: z
          .boolean()
          .meta({ description: 'Close registration after event date.' })
          .exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Contact email for registration' })
          .exactOptional(),
        contact_name: z
          .string()
          .meta({ description: 'Contact name for registration' })
          .exactOptional(),
        email_language: z
          .string()
          .meta({
            description:
              'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({
            description:
              'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
          })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description:
              'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
          })
          .exactOptional(),
        follow_up_absentees_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send follow-up email to absentees.' })
          .exactOptional(),
        follow_up_attendees_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send follow-up email to attendees.' })
          .exactOptional(),
        global_dial_in_countries: z
          .array(z.string())
          .meta({ description: 'List of global dial-in countries' })
          .exactOptional(),
        hd_video: z
          .boolean()
          .default(false)
          .meta({ description: 'Default to HD video.' })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start video when host joins webinar.' })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({ description: '`true`- Only authenticated users can join Webinar.' })
          .exactOptional(),
        notify_registrants: z
          .boolean()
          .meta({
            description: 'Send notification email to registrants when the host updates a webinar.',
          })
          .exactOptional(),
        on_demand: z
          .boolean()
          .default(false)
          .meta({ description: 'Make the webinar on-demand' })
          .exactOptional(),
        panelists_invitation_email_notification: z
          .boolean()
          .meta({
            description:
              '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
          })
          .exactOptional(),
        panelists_video: z
          .boolean()
          .meta({ description: 'Start video when panelists join webinar.' })
          .exactOptional(),
        post_webinar_survey: z
          .boolean()
          .meta({
            description:
              "Zoom will open a survey page in attendees' browsers after leaving the webinar",
          })
          .exactOptional(),
        practice_session: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable practice session.' })
          .exactOptional(),
        question_and_answer: z
          .object({
            allow_anonymous_questions: z
              .boolean()
              .meta({
                description:
                  '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
              })
              .exactOptional(),
            answer_questions: z
              .enum(['only', 'all'])
              .meta({
                description:
                  'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
              })
              .exactOptional(),
            attendees_can_comment: z
              .boolean()
              .meta({
                description:
                  '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
              })
              .exactOptional(),
            attendees_can_upvote: z
              .boolean()
              .meta({
                description:
                  '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
              })
              .exactOptional(),
            enable: z
              .boolean()
              .meta({
                description:
                  "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
              })
              .exactOptional(),
          })
          .meta({
            description:
              "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
          })
          .exactOptional(),
        registrants_confirmation_email: z
          .boolean()
          .meta({ description: 'Send confirmation email to registrants' })
          .exactOptional(),
        registrants_email_notification: z
          .boolean()
          .meta({
            description:
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          })
          .exactOptional(),
        registrants_restrict_number: z
          .int()
          .min(0)
          .max(20000)
          .default(0)
          .meta({
            description:
              'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
          })
          .exactOptional(),
        registration_type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .default(1)
          .meta({
            description:
              'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
          })
          .exactOptional(),
        show_share_button: z
          .boolean()
          .meta({ description: 'Show social share buttons on the registration page.' })
          .exactOptional(),
        survey_url: z
          .string()
          .meta({ description: 'Survey url for post webinar survey' })
          .exactOptional(),
      })
      .meta({ description: 'Webinar settings.' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(5), z.literal(6), z.literal(9)])
      .default(5)
      .meta({
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base webinar object for sessions.' })
  .meta({ description: 'Webinar object.' })
  .meta({ ref: 'Webinar' })

export type Webinar = z.infer<typeof WebinarSchema>

export const WebinarInfoSchema = z
  .object({
    agenda: z.string().meta({ description: 'Webinar agenda.' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Create time.' })
      .exactOptional(),
    duration: z.int().meta({ description: 'Webinar duration.' }).exactOptional(),
    join_url: z
      .string()
      .meta({
        description:
          'URL to join the Webinar. This URL should only be shared with the users who should be invited to the Webinar.',
      })
      .exactOptional(),
    occurrences: z
      .array(
        z
          .object({
            duration: z.int().meta({ description: 'Duration.' }).exactOptional(),
            occurrence_id: z
              .string()
              .meta({
                description:
                  'Occurrence ID: Unique Identifier that identifies an occurrence of a recurring webinar. [Recurring webinars](https://support.zoom.us/hc/en-us/articles/216354763-How-to-Schedule-A-Recurring-Webinar) can have a maximum of 50 occurrences.',
              })
              .exactOptional(),
            start_time: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Start time.' })
              .exactOptional(),
            status: z.string().meta({ description: 'Occurrence status.' }).exactOptional(),
          })
          .meta({
            description: 'Occurence object. This object is only returned for Recurring Webinars.',
          }),
      )
      .meta({ description: 'Array of occurrence objects.' })
      .exactOptional(),
    password: z
      .string()
      .max(10)
      .meta({
        description:
          'Webinar passcode. \n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n\n\n',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .string()
          .meta({
            description:
              'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .object({
        allow_multiple_devices: z
          .boolean()
          .meta({ description: 'Allow attendees to join from multiple devices.' })
          .exactOptional(),
        alternative_hosts: z
          .string()
          .meta({
            description: 'Alternative host emails or IDs. Multiple values separated by comma.',
          })
          .exactOptional(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          })
          .exactOptional(),
        attendees_and_panelists_reminder_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send reminder email to attendees and panelists.' })
          .exactOptional(),
        audio: z
          .enum(['both', 'telephony', 'voip'])
          .default('both')
          .meta({
            description: 'Determine how participants can join the audio portion of the webinar.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({
            description:
              'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
          })
          .exactOptional(),
        authentication_name: z
          .string()
          .meta({
            description:
              'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
          })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({ description: 'Webinar authentication option id.' })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('none')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        close_registration: z
          .boolean()
          .meta({ description: 'Close registration after event date.' })
          .exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Contact email for registration' })
          .exactOptional(),
        contact_name: z
          .string()
          .meta({ description: 'Contact name for registration' })
          .exactOptional(),
        email_language: z
          .string()
          .meta({
            description:
              'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({
            description:
              'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
          })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description:
              'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
          })
          .exactOptional(),
        follow_up_absentees_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send follow-up email to absentees.' })
          .exactOptional(),
        follow_up_attendees_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send follow-up email to attendees.' })
          .exactOptional(),
        global_dial_in_countries: z
          .array(z.string())
          .meta({ description: 'List of global dial-in countries' })
          .exactOptional(),
        hd_video: z
          .boolean()
          .default(false)
          .meta({ description: 'Default to HD video.' })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start video when host joins webinar.' })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({ description: '`true`- Only authenticated users can join Webinar.' })
          .exactOptional(),
        notify_registrants: z
          .boolean()
          .meta({
            description: 'Send notification email to registrants when the host updates a webinar.',
          })
          .exactOptional(),
        on_demand: z
          .boolean()
          .default(false)
          .meta({ description: 'Make the webinar on-demand' })
          .exactOptional(),
        panelists_invitation_email_notification: z
          .boolean()
          .meta({
            description:
              '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
          })
          .exactOptional(),
        panelists_video: z
          .boolean()
          .meta({ description: 'Start video when panelists join webinar.' })
          .exactOptional(),
        post_webinar_survey: z
          .boolean()
          .meta({
            description:
              "Zoom will open a survey page in attendees' browsers after leaving the webinar",
          })
          .exactOptional(),
        practice_session: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable practice session.' })
          .exactOptional(),
        question_and_answer: z
          .object({
            allow_anonymous_questions: z
              .boolean()
              .meta({
                description:
                  '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
              })
              .exactOptional(),
            answer_questions: z
              .enum(['only', 'all'])
              .meta({
                description:
                  'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
              })
              .exactOptional(),
            attendees_can_comment: z
              .boolean()
              .meta({
                description:
                  '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
              })
              .exactOptional(),
            attendees_can_upvote: z
              .boolean()
              .meta({
                description:
                  '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
              })
              .exactOptional(),
            enable: z
              .boolean()
              .meta({
                description:
                  "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
              })
              .exactOptional(),
          })
          .meta({
            description:
              "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
          })
          .exactOptional(),
        registrants_confirmation_email: z
          .boolean()
          .meta({ description: 'Send confirmation email to registrants' })
          .exactOptional(),
        registrants_email_notification: z
          .boolean()
          .meta({
            description:
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          })
          .exactOptional(),
        registrants_restrict_number: z
          .int()
          .min(0)
          .max(20000)
          .default(0)
          .meta({
            description:
              'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
          })
          .exactOptional(),
        registration_type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .default(1)
          .meta({
            description:
              'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
          })
          .exactOptional(),
        show_share_button: z
          .boolean()
          .meta({ description: 'Show social share buttons on the registration page.' })
          .exactOptional(),
        survey_url: z
          .string()
          .meta({ description: 'Survey url for post webinar survey' })
          .exactOptional(),
      })
      .meta({ description: 'Webinar settings.' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Webinar start time in GMT/UTC.' })
      .exactOptional(),
    start_url: z
      .string()
      .meta({
        description:
          '<br><aside>The <code>start_url</code> of a Webinar is a URL using which a host or an alternative host can start the Webinar. This URL should only be used by the host of the meeting and should not be shared with anyone other than the host of the Webinar. \n\nThe expiration time for the <code>start_url</code> field listed in the response of [Create a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinarcreate) is two hours for all regular users. \n\t\nFor users created using the <code>custCreate</code> option via the [Create Users](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usercreate) API, the expiration time of the <code>start_url</code> field is 90 days.\n\t\nFor security reasons, to retrieve the latest value for the <code>start_url</code> field programmatically (after expiry), you must call the [Retrieve a Webinar API](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar) and refer to the value of the <code>start_url</code> field in the response.</aside><br><br><br>',
      })
      .exactOptional(),
    timezone: z.string().meta({ description: 'Time zone to format start_time.' }).exactOptional(),
    topic: z.string().max(200).meta({ description: 'Webinar topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(5), z.literal(6), z.literal(9)])
      .default(5)
      .meta({
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Webinar object.' })
  .meta({ ref: 'WebinarInfo' })

export type WebinarInfo = z.infer<typeof WebinarInfoSchema>

export const WebinarInstancesSchema = z
  .object({
    webinars: z
      .array(
        z.object({
          start_time: z.iso
            .datetime({ offset: true })
            .meta({ description: 'Start time.' })
            .exactOptional(),
          uuid: z.string().meta({ description: 'Webinar UUID.' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of ended webinar instances.' })
      .exactOptional(),
  })
  .meta({ description: 'List of webinars.' })
  .meta({ ref: 'WebinarInstances' })

export type WebinarInstances = z.infer<typeof WebinarInstancesSchema>

export const WebinarListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      webinars: z
        .array(
          z.object({
            agenda: z
              .string()
              .meta({
                description:
                  'Webinar Description. The length of agenda gets truncated to 250 characters when you list all webinars for a user. To view the complete agenda, retrieve details for a single webinar [here](https://marketplace.zoom.us/docs/api-reference/zoom-api/webinars/webinar).',
              })
              .exactOptional(),
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Time of webinar creation.' })
              .exactOptional(),
            duration: z.int().meta({ description: 'Meeting duration.' }).exactOptional(),
            host_id: z
              .string()
              .meta({ description: 'ID of the host of the webinar.' })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
              })
              .exactOptional(),
            join_url: z
              .string()
              .meta({
                description: 'Join URL of the webinar (using which others can join the webinar).',
              })
              .exactOptional(),
            start_time: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Scheduled start time of the Webinar.' })
              .exactOptional(),
            timezone: z
              .string()
              .meta({
                description:
                  '[Timezone ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) for the Webinar.',
              })
              .exactOptional(),
            topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
            type: z
              .string()
              .meta({
                description:
                  'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
              })
              .exactOptional(),
            uuid: z
              .string()
              .meta({
                description:
                  'Unique identifier of a Webinar. Each webinar instance will generate its own UUID. Once a Webinar ends, the value of uuid for the same webinar will be different from when it was scheduled.',
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of webinar objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of webinars.' })
  .meta({ ref: 'WebinarList' })

export type WebinarList = z.infer<typeof WebinarListSchema>

export const WebinarMetricSchema = z
  .object({
    custom_keys: z
      .array(
        z.object({
          key: z
            .string()
            .max(64)
            .meta({ description: 'Custom key associated with the Webinar.' })
            .exactOptional(),
          value: z
            .string()
            .max(256)
            .meta({ description: 'Value of the custom key associated with the Webinar.' })
            .exactOptional(),
        }),
      )
      .max(10)
      .meta({ description: 'Custom keys and values assigned to the Webinar.' })
      .exactOptional(),
    dept: z.string().meta({ description: 'Department of the host.' }).exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'Webinar duration, formatted as hh:mm:ss, for example: `10:00` for ten minutes.',
      })
      .exactOptional(),
    email: z.string().meta({ description: 'User email.' }).exactOptional(),
    end_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Webinar end time.' })
      .exactOptional(),
    has_3rd_party_audio: z
      .boolean()
      .meta({ description: 'Indicates whether or not TSP was used for the Webinar.' })
      .exactOptional(),
    has_pstn: z
      .boolean()
      .meta({ description: 'Indicates whether or not PSTN was used for the Webinar.' })
      .exactOptional(),
    has_recording: z
      .boolean()
      .meta({ description: 'Indicates whether or not recording was used for the Webinar.' })
      .exactOptional(),
    has_screen_share: z
      .boolean()
      .meta({ description: 'Indicates whether or not screen sharing was used for the Webinar.' })
      .exactOptional(),
    has_sip: z
      .boolean()
      .meta({ description: 'Indicates whether or not SIP was used for the Webinar.' })
      .exactOptional(),
    has_video: z
      .boolean()
      .meta({ description: 'Indicates whether or not video was used for the Webinar.' })
      .exactOptional(),
    has_voip: z
      .boolean()
      .meta({ description: 'Indicates whether or not VoIP was used for the Webinar.' })
      .exactOptional(),
    host: z.string().meta({ description: 'User display name.' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Webinar ID in "**long**" format(represented as int64 data type in JSON), also known as the webinar number.',
      })
      .exactOptional(),
    participants: z.int().meta({ description: 'Webinar participant count.' }).exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Webinar start time.' })
      .exactOptional(),
    topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
    user_type: z.string().meta({ description: 'User type.' }).exactOptional(),
    uuid: z.uuid().meta({ description: 'Webinar UUID.' }).exactOptional(),
  })
  .meta({ description: 'Webinar metric details.' })
  .meta({ ref: 'WebinarMetric' })

export type WebinarMetric = z.infer<typeof WebinarMetricSchema>

export const WebinarPanelistSchema = z
  .object({
    panelists: z
      .array(
        z
          .object({
            email: z.email().meta({ description: "Panelist's email." }).exactOptional(),
            name: z.string().meta({ description: "Panelist's full name." }).exactOptional(),
          })
          .meta({ description: 'Panelist base object.' }),
      )
      .meta({ description: 'List of panelist objects.' })
      .exactOptional(),
  })
  .meta({ description: 'Webinar panelist.' })
  .meta({ ref: 'WebinarPanelist' })

export type WebinarPanelist = z.infer<typeof WebinarPanelistSchema>

export const WebinarPanelistListSchema = z
  .object({
    panelists: z
      .array(
        z.intersection(
          z.intersection(
            z.object({ id: z.string().meta({ description: "Panelist's ID." }).exactOptional() }),
            z
              .object({
                email: z.email().meta({ description: "Panelist's email." }).exactOptional(),
                name: z.string().meta({ description: "Panelist's full name." }).exactOptional(),
              })
              .meta({ description: 'Panelist base object.' }),
          ),
          z.object({ join_url: z.string().meta({ description: 'Join URL.' }).exactOptional() }),
        ),
      )
      .meta({ description: 'List of panelist objects.' })
      .exactOptional(),
    total_records: z.int().meta({ description: 'Total records.' }).exactOptional(),
  })
  .meta({ description: 'List of panelists.' })
  .meta({ description: 'Webinar panelist.' })
  .meta({ ref: 'WebinarPanelistList' })

export type WebinarPanelistList = z.infer<typeof WebinarPanelistListSchema>

export const WebinarRegistrantSchema = z
  .object({
    address: z.string().meta({ description: "Registrant's address." }).exactOptional(),
    city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
    comments: z
      .string()
      .meta({
        description:
          'A field that allows registrants to provide any questions or comments that they might have.',
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
      })
      .exactOptional(),
    custom_questions: z
      .array(
        z
          .object({ title: z.string().exactOptional(), value: z.string().exactOptional() })
          .meta({ description: 'Custom Question.' }),
      )
      .meta({ description: 'Custom questions.' })
      .exactOptional(),
    email: z.string().max(128).meta({ description: 'A valid email address of the registrant.' }),
    first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
    industry: z.string().meta({ description: "Registrant's Industry." }).exactOptional(),
    job_title: z.string().meta({ description: "Registrant's job title." }).exactOptional(),
    last_name: z.string().max(64).meta({ description: "Registrant's last name." }).exactOptional(),
    no_of_employees: z
      .string()
      .meta({
        description:
          'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
      })
      .exactOptional(),
    org: z.string().meta({ description: "Registrant's Organization." }).exactOptional(),
    phone: z.string().meta({ description: "Registrant's Phone number." }).exactOptional(),
    purchasing_time_frame: z
      .string()
      .meta({
        description:
          'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
      })
      .exactOptional(),
    role_in_purchase_process: z
      .string()
      .meta({
        description:
          'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
      })
      .exactOptional(),
    state: z.string().meta({ description: "Registrant's State/Province." }).exactOptional(),
    zip: z.string().meta({ description: "Registrant's Zip/Postal Code." }).exactOptional(),
  })
  .meta({ description: 'Registrant base object.' })
  .meta({ description: 'Webinar registrant.' })
  .meta({ ref: 'WebinarRegistrant' })

export type WebinarRegistrant = z.infer<typeof WebinarRegistrantSchema>

export const WebinarRegistrantListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z
          .string()
          .meta({
            description:
              'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
          })
          .exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({
            description:
              '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      registrants: z
        .array(
          z.intersection(
            z.intersection(
              z.object({ id: z.string().meta({ description: 'Registrant ID.' }).exactOptional() }),
              z
                .object({
                  address: z
                    .string()
                    .meta({ description: "Registrant's address." })
                    .exactOptional(),
                  city: z.string().meta({ description: "Registrant's city." }).exactOptional(),
                  comments: z
                    .string()
                    .meta({
                      description:
                        'A field that allows registrants to provide any questions or comments that they might have.',
                    })
                    .exactOptional(),
                  country: z
                    .string()
                    .meta({
                      description:
                        "Registrant's country. The value of this field must be in two-letter abbreviated form and must match the ID field provided in the [Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) table.",
                    })
                    .exactOptional(),
                  custom_questions: z
                    .array(
                      z
                        .object({
                          title: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        })
                        .meta({ description: 'Custom Question.' }),
                    )
                    .meta({ description: 'Custom questions.' })
                    .exactOptional(),
                  email: z
                    .string()
                    .max(128)
                    .meta({ description: 'A valid email address of the registrant.' }),
                  first_name: z.string().max(64).meta({ description: "Registrant's first name." }),
                  industry: z
                    .string()
                    .meta({ description: "Registrant's Industry." })
                    .exactOptional(),
                  job_title: z
                    .string()
                    .meta({ description: "Registrant's job title." })
                    .exactOptional(),
                  last_name: z
                    .string()
                    .max(64)
                    .meta({ description: "Registrant's last name." })
                    .exactOptional(),
                  no_of_employees: z
                    .string()
                    .meta({
                      description:
                        'Number of Employees:<br>`1-20`<br>`21-50`<br>`51-100`<br>`101-500`<br>`500-1,000`<br>`1,001-5,000`<br>`5,001-10,000`<br>`More than 10,000`',
                    })
                    .exactOptional(),
                  org: z
                    .string()
                    .meta({ description: "Registrant's Organization." })
                    .exactOptional(),
                  phone: z
                    .string()
                    .meta({ description: "Registrant's Phone number." })
                    .exactOptional(),
                  purchasing_time_frame: z
                    .string()
                    .meta({
                      description:
                        'This field can be included to gauge interest of webinar attendees towards buying your product or service.\n\nPurchasing Time Frame:<br>`Within a month`<br>`1-3 months`<br>`4-6 months`<br>`More than 6 months`<br>`No timeframe`',
                    })
                    .exactOptional(),
                  role_in_purchase_process: z
                    .string()
                    .meta({
                      description:
                        'Role in Purchase Process:<br>`Decision Maker`<br>`Evaluator/Recommender`<br>`Influencer`<br>`Not involved` ',
                    })
                    .exactOptional(),
                  state: z
                    .string()
                    .meta({ description: "Registrant's State/Province." })
                    .exactOptional(),
                  zip: z
                    .string()
                    .meta({ description: "Registrant's Zip/Postal Code." })
                    .exactOptional(),
                })
                .meta({ description: 'Registrant base object.' })
                .meta({ description: ' Registrant.' }),
            ),
            z.object({
              create_time: z.iso
                .datetime({ offset: true })
                .meta({ description: 'The time at which the registrant registered.' })
                .exactOptional(),
              join_url: z
                .string()
                .meta({
                  description: 'The URL using which an approved registrant can join the webinar.',
                })
                .exactOptional(),
              status: z
                .string()
                .meta({
                  description:
                    "The status of the registrant's registration. <br> `approved`: User has been successfully approved for the webinar.<br> `pending`:  The registration is still pending.<br> `denied`: User has been denied from joining the webinar.",
                })
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'List of registrant objects.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'List of users.' })
  .meta({ description: 'List of users.' })
  .meta({ ref: 'WebinarRegistrantList' })

export type WebinarRegistrantList = z.infer<typeof WebinarRegistrantListSchema>

export const WebinarRegistrantQuestionsSchema = z
  .object({
    custom_questions: z
      .array(
        z.object({
          answers: z
            .array(z.string())
            .meta({
              description: "An array of answer choices. Can't be used for short answer type.",
            })
            .exactOptional(),
          required: z
            .boolean()
            .meta({
              description:
                'State whether or not the custom question is required to be answered by a registrant.',
            })
            .exactOptional(),
          title: z.string().meta({ description: 'Custom question.' }).exactOptional(),
          type: z
            .enum(['short', 'single_radio', 'single_dropdown', 'multiple'])
            .meta({ description: 'The question-answer type.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of Registrant Custom Questions.' })
      .exactOptional(),
    questions: z
      .array(
        z.object({
          field_name: z
            .enum([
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
            ])
            .meta({ description: 'Field name' })
            .exactOptional(),
          required: z
            .boolean()
            .meta({ description: 'State whether the selected fields are required or optional.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Array of registration fields whose values should be provided by registrants during registration.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Webinar Registrant Questions' })
  .meta({ ref: 'WebinarRegistrantQuestions' })

export type WebinarRegistrantQuestions = z.infer<typeof WebinarRegistrantQuestionsSchema>

export const WebinarSettingsSchema = z
  .object({
    allow_multiple_devices: z
      .boolean()
      .meta({ description: 'Allow attendees to join from multiple devices.' })
      .exactOptional(),
    alternative_hosts: z
      .string()
      .meta({ description: 'Alternative host emails or IDs. Multiple values separated by comma.' })
      .exactOptional(),
    approval_type: z
      .union([z.literal(0), z.literal(1), z.literal(2)])
      .default(2)
      .meta({
        description:
          '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
      })
      .exactOptional(),
    attendees_and_panelists_reminder_email_notification: z
      .object({
        enable: z
          .boolean()
          .meta({
            description:
              '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
          })
          .exactOptional(),
        type: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Send reminder email to attendees and panelists.' })
      .exactOptional(),
    audio: z
      .enum(['both', 'telephony', 'voip'])
      .default('both')
      .meta({
        description: 'Determine how participants can join the audio portion of the webinar.',
      })
      .exactOptional(),
    authentication_domains: z
      .string()
      .meta({
        description:
          'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
      })
      .exactOptional(),
    authentication_name: z
      .string()
      .meta({
        description:
          'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
      })
      .exactOptional(),
    authentication_option: z
      .string()
      .meta({ description: 'Webinar authentication option id.' })
      .exactOptional(),
    auto_recording: z
      .enum(['local', 'cloud', 'none'])
      .default('none')
      .meta({
        description:
          'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
      })
      .exactOptional(),
    close_registration: z
      .boolean()
      .meta({ description: 'Close registration after event date.' })
      .exactOptional(),
    contact_email: z
      .string()
      .meta({ description: 'Contact email for registration' })
      .exactOptional(),
    contact_name: z.string().meta({ description: 'Contact name for registration' }).exactOptional(),
    email_language: z
      .string()
      .meta({
        description:
          'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
      })
      .exactOptional(),
    enforce_login: z
      .boolean()
      .meta({
        description:
          'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      })
      .exactOptional(),
    enforce_login_domains: z
      .string()
      .meta({
        description:
          'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
      })
      .exactOptional(),
    follow_up_absentees_email_notification: z
      .object({
        enable: z
          .boolean()
          .meta({
            description:
              '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
          })
          .exactOptional(),
        type: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Send follow-up email to absentees.' })
      .exactOptional(),
    follow_up_attendees_email_notification: z
      .object({
        enable: z
          .boolean()
          .meta({
            description:
              '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
          })
          .exactOptional(),
        type: z
          .union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Send follow-up email to attendees.' })
      .exactOptional(),
    global_dial_in_countries: z
      .array(z.string())
      .meta({ description: 'List of global dial-in countries' })
      .exactOptional(),
    hd_video: z
      .boolean()
      .default(false)
      .meta({ description: 'Default to HD video.' })
      .exactOptional(),
    host_video: z
      .boolean()
      .meta({ description: 'Start video when host joins webinar.' })
      .exactOptional(),
    meeting_authentication: z
      .boolean()
      .meta({ description: '`true`- Only authenticated users can join Webinar.' })
      .exactOptional(),
    notify_registrants: z
      .boolean()
      .meta({
        description: 'Send notification email to registrants when the host updates a webinar.',
      })
      .exactOptional(),
    on_demand: z
      .boolean()
      .default(false)
      .meta({ description: 'Make the webinar on-demand' })
      .exactOptional(),
    panelists_invitation_email_notification: z
      .boolean()
      .meta({
        description:
          '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
      })
      .exactOptional(),
    panelists_video: z
      .boolean()
      .meta({ description: 'Start video when panelists join webinar.' })
      .exactOptional(),
    post_webinar_survey: z
      .boolean()
      .meta({
        description:
          "Zoom will open a survey page in attendees' browsers after leaving the webinar",
      })
      .exactOptional(),
    practice_session: z
      .boolean()
      .default(false)
      .meta({ description: 'Enable practice session.' })
      .exactOptional(),
    question_and_answer: z
      .object({
        allow_anonymous_questions: z
          .boolean()
          .meta({
            description:
              '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
          })
          .exactOptional(),
        answer_questions: z
          .enum(['only', 'all'])
          .meta({
            description:
              'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
          })
          .exactOptional(),
        attendees_can_comment: z
          .boolean()
          .meta({
            description:
              '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
          })
          .exactOptional(),
        attendees_can_upvote: z
          .boolean()
          .meta({
            description:
              '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
          })
          .exactOptional(),
        enable: z
          .boolean()
          .meta({
            description:
              "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
          })
          .exactOptional(),
      })
      .meta({
        description:
          "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
      })
      .exactOptional(),
    registrants_confirmation_email: z
      .boolean()
      .meta({ description: 'Send confirmation email to registrants' })
      .exactOptional(),
    registrants_email_notification: z
      .boolean()
      .meta({
        description:
          'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
      })
      .exactOptional(),
    registrants_restrict_number: z
      .int()
      .min(0)
      .max(20000)
      .default(0)
      .meta({
        description:
          'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
      })
      .exactOptional(),
    registration_type: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .default(1)
      .meta({
        description:
          'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
      })
      .exactOptional(),
    show_share_button: z
      .boolean()
      .meta({ description: 'Show social share buttons on the registration page.' })
      .exactOptional(),
    survey_url: z
      .string()
      .meta({ description: 'Survey url for post webinar survey' })
      .exactOptional(),
  })
  .meta({ description: 'Webinar settings.' })
  .meta({ ref: 'WebinarSettings' })

export type WebinarSettings = z.infer<typeof WebinarSettingsSchema>

export const WebinarUpdateSchema = z
  .object({
    agenda: z.string().meta({ description: 'Webinar description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Webinar duration (minutes). Used for scheduled webinar only.' })
      .exactOptional(),
    password: z
      .string()
      .max(10)
      .meta({
        description:
          '[Webinar passcode](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords). By default, passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !] and can have a maximum of 10 characters.\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling either the [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings) or the  [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\nIf "**Require a passcode when scheduling new meetings**" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n\n\n\n\n\n\n',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select the final date on which the meeting will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the meeting should recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .default(1)
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state which day in a month, the meeting should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the meeting to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the meeting to recur every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state the week of the month when the meeting should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the meeting should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring meeting of type** `3` to state a specific day in a week when the monthly meeting should recur. To use this field, you must also use the `monthly_week` field. \n\n<br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the meeting should recur. For instance, if you would like to schedule a meeting that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily meeting, the maximum interval you can set is `90` days. For a weekly meeting the maximum interval that you can set is  of `12` weeks. For a monthly meeting, there is a maximum of `3` months.\n\n',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence meeting types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .enum(['1', '2', '3', '4', '5', '6', '7'])
          .default('1')
          .meta({
            description:
              'This field is required **if you\'re scheduling a recurring meeting of type** `2` to state which day(s) of the week the meeting should repeat. <br> <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the meeting should recur on Sunday, provide `"1"` as the value of this field.<br><br> **Note:** If you would like the meeting to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the meeting should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n <br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a meeting with type `8` i.e., a recurring meeting with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .intersection(
        z
          .object({
            allow_multiple_devices: z
              .boolean()
              .meta({ description: 'Allow attendees to join from multiple devices.' })
              .exactOptional(),
            alternative_hosts: z
              .string()
              .meta({
                description: 'Alternative host emails or IDs. Multiple values separated by comma.',
              })
              .exactOptional(),
            approval_type: z
              .union([z.literal(0), z.literal(1), z.literal(2)])
              .default(2)
              .meta({
                description:
                  '`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
              })
              .exactOptional(),
            attendees_and_panelists_reminder_email_notification: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
                  })
                  .exactOptional(),
                type: z
                  .union([
                    z.literal(0),
                    z.literal(1),
                    z.literal(2),
                    z.literal(3),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                  ])
                  .meta({
                    description:
                      '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Send reminder email to attendees and panelists.' })
              .exactOptional(),
            audio: z
              .enum(['both', 'telephony', 'voip'])
              .default('both')
              .meta({
                description:
                  'Determine how participants can join the audio portion of the webinar.',
              })
              .exactOptional(),
            authentication_domains: z
              .string()
              .meta({
                description:
                  'If user has configured ["Sign Into Zoom with Specified Domains"](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f) option, this will list the domains that are authenticated.',
              })
              .exactOptional(),
            authentication_name: z
              .string()
              .meta({
                description:
                  'Authentication name set in the [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars#h_5c0df2e1-cfd2-469f-bb4a-c77d7c0cca6f).',
              })
              .exactOptional(),
            authentication_option: z
              .string()
              .meta({ description: 'Webinar authentication option id.' })
              .exactOptional(),
            auto_recording: z
              .enum(['local', 'cloud', 'none'])
              .default('none')
              .meta({
                description:
                  'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
              })
              .exactOptional(),
            close_registration: z
              .boolean()
              .meta({ description: 'Close registration after event date.' })
              .exactOptional(),
            contact_email: z
              .string()
              .meta({ description: 'Contact email for registration' })
              .exactOptional(),
            contact_name: z
              .string()
              .meta({ description: 'Contact name for registration' })
              .exactOptional(),
            email_language: z
              .string()
              .meta({
                description:
                  'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
              })
              .exactOptional(),
            enforce_login: z
              .boolean()
              .meta({
                description:
                  'Only signed in users can join this meeting.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              })
              .exactOptional(),
            enforce_login_domains: z
              .string()
              .meta({
                description:
                  'Only signed in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in the future.**  <br><br>As an alternative, use the "meeting_authentication", "authentication_option" and "authentication_domains" fields to understand the [authentication configurations](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) set for the Webinar.',
              })
              .exactOptional(),
            follow_up_absentees_email_notification: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
                  })
                  .exactOptional(),
                type: z
                  .union([
                    z.literal(0),
                    z.literal(1),
                    z.literal(2),
                    z.literal(3),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                  ])
                  .meta({
                    description:
                      '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Send follow-up email to absentees.' })
              .exactOptional(),
            follow_up_attendees_email_notification: z
              .object({
                enable: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
                  })
                  .exactOptional(),
                type: z
                  .union([
                    z.literal(0),
                    z.literal(1),
                    z.literal(2),
                    z.literal(3),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                  ])
                  .meta({
                    description:
                      '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Send follow-up email to attendees.' })
              .exactOptional(),
            global_dial_in_countries: z
              .array(z.string())
              .meta({ description: 'List of global dial-in countries' })
              .exactOptional(),
            hd_video: z
              .boolean()
              .default(false)
              .meta({ description: 'Default to HD video.' })
              .exactOptional(),
            host_video: z
              .boolean()
              .meta({ description: 'Start video when host joins webinar.' })
              .exactOptional(),
            meeting_authentication: z
              .boolean()
              .meta({ description: '`true`- Only authenticated users can join Webinar.' })
              .exactOptional(),
            notify_registrants: z
              .boolean()
              .meta({
                description:
                  'Send notification email to registrants when the host updates a webinar.',
              })
              .exactOptional(),
            on_demand: z
              .boolean()
              .default(false)
              .meta({ description: 'Make the webinar on-demand' })
              .exactOptional(),
            panelists_invitation_email_notification: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
              })
              .exactOptional(),
            panelists_video: z
              .boolean()
              .meta({ description: 'Start video when panelists join webinar.' })
              .exactOptional(),
            post_webinar_survey: z
              .boolean()
              .meta({
                description:
                  "Zoom will open a survey page in attendees' browsers after leaving the webinar",
              })
              .exactOptional(),
            practice_session: z
              .boolean()
              .default(false)
              .meta({ description: 'Enable practice session.' })
              .exactOptional(),
            question_and_answer: z
              .object({
                allow_anonymous_questions: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
                  })
                  .exactOptional(),
                answer_questions: z
                  .enum(['only', 'all'])
                  .meta({
                    description:
                      'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
                  })
                  .exactOptional(),
                attendees_can_comment: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
                  })
                  .exactOptional(),
                attendees_can_upvote: z
                  .boolean()
                  .meta({
                    description:
                      '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
                  })
                  .exactOptional(),
                enable: z
                  .boolean()
                  .meta({
                    description:
                      "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
              })
              .exactOptional(),
            registrants_confirmation_email: z
              .boolean()
              .meta({ description: 'Send confirmation email to registrants' })
              .exactOptional(),
            registrants_email_notification: z
              .boolean()
              .meta({
                description:
                  'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
              })
              .exactOptional(),
            registrants_restrict_number: z
              .int()
              .min(0)
              .max(20000)
              .default(0)
              .meta({
                description:
                  'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
              })
              .exactOptional(),
            registration_type: z
              .union([z.literal(1), z.literal(2), z.literal(3)])
              .default(1)
              .meta({
                description:
                  'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
              })
              .exactOptional(),
            show_share_button: z
              .boolean()
              .meta({ description: 'Show social share buttons on the registration page.' })
              .exactOptional(),
            survey_url: z
              .string()
              .meta({ description: 'Survey url for post webinar survey' })
              .exactOptional(),
          })
          .meta({ description: 'Webinar settings.' }),
        z.object({
          registrants_confirmation_email: z
            .boolean()
            .meta({ description: 'Send confirmation email to registrants.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Webinar start time, in the format \"yyyy-MM-dd'T'HH:mm:ss'Z'.\" Should be in GMT time. In the format \"yyyy-MM-dd'T'HH:mm:ss.\" This should be in local time and the timezone should be specified. Only used for scheduled webinars and recurring webinars with a fixed time.",
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [time zone](#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }).exactOptional(),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(5), z.literal(6), z.literal(9)])
      .default(5)
      .meta({
        description:
          'Webinar Types:<br>`5` - webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base webinar object for sessions.' })
  .meta({ description: 'Webinar object' })
  .meta({ ref: 'WebinarUpdate' })

export type WebinarUpdate = z.infer<typeof WebinarUpdateSchema>

export const ZoomRoomSchema = z
  .object({
    account_type: z.string().meta({ description: 'Zoom room email type.' }).exactOptional(),
    calender_name: z.string().meta({ description: 'Zoom calendar name.' }).exactOptional(),
    camera: z.string().meta({ description: 'Zoom room camera.' }).exactOptional(),
    device_ip: z.string().meta({ description: 'Zoom room device IP.' }).exactOptional(),
    email: z.string().meta({ description: 'Zoom room email.' }).exactOptional(),
    health: z.string().exactOptional(),
    id: z.string().meta({ description: 'Zoom room ID.' }).exactOptional(),
    issues: z.array(z.string()).meta({ description: 'Zoom Room issues.' }).exactOptional(),
    last_start_time: z.string().meta({ description: 'Zoom room last start time.' }).exactOptional(),
    location: z.string().meta({ description: 'Zoom room location.' }).exactOptional(),
    microphone: z.string().meta({ description: 'Zoom room microphone.' }).exactOptional(),
    room_name: z.string().meta({ description: 'Zoom room name.' }).exactOptional(),
    speaker: z.string().meta({ description: 'Zoom room speaker.' }).exactOptional(),
    status: z.string().meta({ description: 'Zoom room status.' }).exactOptional(),
  })
  .meta({ description: 'Zoom room.' })
  .meta({ ref: 'ZoomRoom' })

export type ZoomRoom = z.infer<typeof ZoomRoomSchema>

export const ZoomRoomListSchema = z
  .intersection(
    z
      .object({
        next_page_token: z.string().exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .default(1)
          .meta({ description: 'The page number of the current results.' })
          .exactOptional(),
        page_size: z
          .int()
          .max(300)
          .default(30)
          .meta({ description: 'The number of records returned with a single API call.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      })
      .meta({ description: 'Pagination Object.' }),
    z.object({
      zoom_rooms: z
        .array(
          z
            .object({
              account_type: z
                .string()
                .meta({ description: 'Zoom room email type.' })
                .exactOptional(),
              calender_name: z
                .string()
                .meta({ description: 'Zoom calendar name.' })
                .exactOptional(),
              camera: z.string().meta({ description: 'Zoom room camera.' }).exactOptional(),
              device_ip: z.string().meta({ description: 'Zoom room device IP.' }).exactOptional(),
              email: z.string().meta({ description: 'Zoom room email.' }).exactOptional(),
              health: z.string().exactOptional(),
              id: z.string().meta({ description: 'Zoom room ID.' }).exactOptional(),
              issues: z
                .array(z.string())
                .meta({ description: 'Zoom Room issues.' })
                .exactOptional(),
              last_start_time: z
                .string()
                .meta({ description: 'Zoom room last start time.' })
                .exactOptional(),
              location: z.string().meta({ description: 'Zoom room location.' }).exactOptional(),
              microphone: z.string().meta({ description: 'Zoom room microphone.' }).exactOptional(),
              room_name: z.string().meta({ description: 'Zoom room name.' }).exactOptional(),
              speaker: z.string().meta({ description: 'Zoom room speaker.' }).exactOptional(),
              status: z.string().meta({ description: 'Zoom room status.' }).exactOptional(),
            })
            .meta({ description: 'Zoom room.' }),
        )
        .meta({ description: 'Array of Zoom Rooms' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Zoom Room List' })
  .meta({ ref: 'ZoomRoomList' })

export type ZoomRoomList = z.infer<typeof ZoomRoomListSchema>

export const AuthenticationusersettingsSchema = z
  .xor([
    z
      .object({
        authentication_option: z
          .object({
            action: z
              .enum(['update', 'delete', 'add'])
              .meta({
                description:
                  'Specify the action that you would like to take via this API request:<br>\n* `add` : Choose this value if you are adding an authentication option.\n* `update`: Choose this value if you are updating an existing authentication option.\n* `delete`: Choose this value if you are deleting an existing authentication option.',
              })
              .exactOptional(),
            default_option: z
              .boolean()
              .meta({
                description:
                  'Specify whether you would like to set this authentication option as the default option or not.',
              })
              .exactOptional(),
            domains: z
              .string()
              .meta({
                description:
                  'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to join your meetings or webinars. ',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description:
                  ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `meeting_authentication`.<br><br>\n Use this field or the `name` field to identify the associated authentication option that you would like to update.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Unique name for the authentication option.' })
              .exactOptional(),
            type: z
              .enum(['enforce_login', 'enforce_login_with_domains'])
              .meta({
                description:
                  ' Authentication type. Specify one of the following authentication types for the authentication profile:<br>\n * `enforce_login`: This option allows any users to join the meeting or webinar, as long as they are signed into their Zoom account.\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can join the meeting or webinar. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Meeting Authentication Options' })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({
            description:
              'If set to "true", only authenticated users can join meetings. The method for authentication can be defined in the "authentication_option". ',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Set/ update [authentication profile](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars).<br><br> The authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
      }),
    z
      .object({
        authentication_option: z
          .object({
            action: z
              .enum(['update', 'delete', 'add'])
              .meta({
                description:
                  'Specify the action that you would like to take via this API request:<br>\n\n* `update`: Choose this value if you are updating an existing authentication option.\n* `show` : Choose this value if you would like this option to be one of the authentication options that the host can use for sharing the recording settings. \n* `hide`:  Choose this value if you would like this option to not be made available to the host for recording sharing settings.  ',
              })
              .exactOptional(),
            default_option: z
              .boolean()
              .meta({
                description:
                  'Specify whether you would like to set this authentication option as the default option or not.',
              })
              .exactOptional(),
            domains: z
              .string()
              .meta({
                description:
                  'If you chose `enforce_login_with_domains` as the authentication type, specify the domain(s) that you want to allow to view the recordings. ',
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description:
                  ' Authentication ID. You can get the ID from Get User Settings API with query parameter `option` set to `recording_authentication`.<br><br>\n\nUse this field or the `name` field to identify the associated authentication option that you would like to update or delete.',
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Unique name for the authentication option.' })
              .exactOptional(),
            type: z
              .enum(['internally', 'enforce_login', 'enforce_login_with_domains'])
              .meta({
                description:
                  'Specify one authentication type that is to be associated with this authentication configuration:<br>\n* `internally`: This option allows you specify a rule that only signed in users within your account can view the recording.<br>\n * `enforce_login`: This option allows any users to view the recording, as long as they are signed into their Zoom account.<br>\n * `enforce_login_with_domains`: This option, allows you to specify a rule so that only those Zoom users whose email addresses contain a certain domain, can view the recording. You can either add multiple domains using a comma in between and/or use a wildcard for listing domains.\n\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Specify the authentication options for this account.' })
          .exactOptional(),
        recording_authentication: z
          .boolean()
          .meta({
            description:
              'If set to `true`, only authenticated users can view the cloud recordings.<br><br>\nThe authentication profile **must first be set at the account level via the account settings**, and later can be disabled after enabling on the preferred level - i.e. user level using user settings or at group level via group settings  (if you do not want the settings to be enabled on the entire account).',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Set/Update [authentication profile for Cloud Recordings](https://support.zoom.us/hc/en-us/articles/360037756671-Authentication-Profiles-for-Cloud-Recordings).',
      }),
  ])
  .meta({ ref: 'authenticationusersettings' })

export type Authenticationusersettings = z.infer<typeof AuthenticationusersettingsSchema>

export const CreateWebinarSchema = z
  .object({
    agenda: z.string().meta({ description: 'Webinar description.' }).exactOptional(),
    duration: z
      .int()
      .meta({ description: 'Webinar duration (minutes). Used for scheduled webinars only.' })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'Webinar passcode. Passcode may only contain the following characters: [a-z A-Z 0-9 @ - _ * !]. Max of 10 characters.\n\nIf "Require a passcode when scheduling new meetings" setting has been **enabled** **and** [locked](https://support.zoom.us/hc/en-us/articles/115005269866-Using-Tiered-Settings#locked) for the user, the passcode field will be autogenerated for the Webinar in the response even if it is not provided in the API request. <br><br>\n\n**Note:** If the account owner or the admin has configured [minimum passcode requirement settings](https://support.zoom.us/hc/en-us/articles/360033559832-Meeting-and-webinar-passwords#h_a427384b-e383-4f80-864d-794bf0a37604), the passcode value provided here must meet those requirements. <br><br>If the requirements are enabled, you can view those requirements by calling [Get Account Settings](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) API. \n\n\n\n',
      })
      .exactOptional(),
    recurrence: z
      .object({
        end_date_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
          })
          .exactOptional(),
        end_times: z
          .int()
          .max(365)
          .default(1)
          .meta({
            description:
              'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
          })
          .exactOptional(),
        monthly_day: z
          .int()
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
          })
          .exactOptional(),
        monthly_week: z
          .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
          })
          .exactOptional(),
        monthly_week_day: z
          .union([
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
          ])
          .meta({
            description:
              "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
          })
          .exactOptional(),
        repeat_interval: z
          .int()
          .meta({
            description:
              'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
          })
          .exactOptional(),
        type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .meta({
            description:
              'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
          }),
        weekly_days: z
          .string()
          .meta({
            description:
              'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
      })
      .exactOptional(),
    settings: z
      .object({
        allow_multiple_devices: z
          .boolean()
          .meta({ description: 'Allow attendees to join from multiple devices.' })
          .exactOptional(),
        alternative_hosts: z
          .string()
          .meta({
            description: 'Alternative host emails or IDs. Multiple values separated by comma.',
          })
          .exactOptional(),
        approval_type: z
          .union([z.literal(0), z.literal(1), z.literal(2)])
          .default(2)
          .meta({
            description:
              'The default value is `2`. To enable registration required, set the approval type to `0` or `1`.  Values include:<br>\n\n`0` - Automatically approve.<br>`1` - Manually approve.<br>`2` - No registration required.',
          })
          .exactOptional(),
        attendees_and_panelists_reminder_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send reminder email to attendees and panelists.\n\n* `false`: Do not send reminder email to attendees and panelists.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 hour before webinar.<br>`2` - Send 1 day before webinar.<br>`3` - Send 1 hour and 1 day before webinar.<br>`4` - Send 1 week before webinar.<br>`5` - Send 1 hour and 1 week before webinar.<br>`6` - Send 1 day and 1 week before webinar.<br>`7` - Send 1 hour, 1 day and 1 week before webinar.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send reminder email to attendees and panelists.' })
          .exactOptional(),
        audio: z
          .enum(['both', 'telephony', 'voip'])
          .default('both')
          .meta({
            description: 'Determine how participants can join the audio portion of the meeting.',
          })
          .exactOptional(),
        authentication_domains: z
          .string()
          .meta({
            description:
              'Meeting authentication domains. This option, allows you to specify the rule so that Zoom users, whose email address contains a certain domain, can join the Webinar. You can either provide multiple domains, using a comma in between and/or use a wildcard for listing domains.',
          })
          .exactOptional(),
        authentication_option: z
          .string()
          .meta({
            description:
              'Specify the authentication type for users to join a Webinar with`meeting_authentication` setting set to `true`. The value of this field can be retrieved from the `id` field within `authentication_options` array in the response of [Get User Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/users/usersettings).',
          })
          .exactOptional(),
        auto_recording: z
          .enum(['local', 'cloud', 'none'])
          .default('none')
          .meta({
            description:
              'Automatic recording:<br>`local` - Record on local.<br>`cloud` -  Record on cloud.<br>`none` - Disabled.',
          })
          .exactOptional(),
        close_registration: z
          .boolean()
          .meta({ description: 'Close registration after event date.' })
          .exactOptional(),
        contact_email: z
          .string()
          .meta({ description: 'Contact email for registration' })
          .exactOptional(),
        contact_name: z
          .string()
          .meta({ description: 'Contact name for registration' })
          .exactOptional(),
        email_language: z
          .string()
          .meta({
            description:
              'Set the email language to one of the following:\n`en-US`,`de-DE`,`es-ES`,`fr-FR`,`jp-JP`,`pt-PT`,`ru-RU`,`zh-CN`, `zh-TW`, `ko-KO`, `it-IT`, `vi-VN`.',
          })
          .exactOptional(),
        enforce_login: z
          .boolean()
          .meta({
            description:
              'Only signed-in users can join this meeting. \n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "meeting_authentication", "authentication_option" and/or "authentication_domains" fields to establish the authentication mechanism for this Webinar. ',
          })
          .exactOptional(),
        enforce_login_domains: z
          .string()
          .meta({
            description:
              'Only signed-in users with specified domains can join meetings.\n\n**This field is deprecated and will not be supported in future.** <br><br> Instead of this field, use the "authentication_domains" field for this Webinar. ',
          })
          .exactOptional(),
        follow_up_absentees_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send follow-up email to absentees.\n\n* `false`: Do not send follow-up email to absentees.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 days after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send follow-up email to absentees.' })
          .exactOptional(),
        follow_up_attendees_email_notification: z
          .object({
            enable: z
              .boolean()
              .meta({
                description:
                  '* `true`: Send follow-up email to attendees.\n\n* `false`: Do not send follow-up email to attendees.',
              })
              .exactOptional(),
            type: z
              .union([
                z.literal(0),
                z.literal(1),
                z.literal(2),
                z.literal(3),
                z.literal(4),
                z.literal(5),
                z.literal(6),
                z.literal(7),
              ])
              .meta({
                description:
                  '`0` - No plan.<br>`1` - Send 1 day after the scheduled end date.<br>`2` - Send 2 days after the scheduled end date.<br>`3` - Send 3 days after the scheduled end date.<br>`4` - Send 4 days after the scheduled end date.<br>`5` - Send 5 days after the scheduled end date.<br>`6` - Send 6 days after the scheduled end date.<br>`7` - Send 7 days after the scheduled end date.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Send follow-up email to attendees.' })
          .exactOptional(),
        global_dial_in_countries: z
          .array(z.string())
          .meta({ description: 'List of global dial-in countries' })
          .exactOptional(),
        hd_video: z
          .boolean()
          .default(false)
          .meta({ description: 'Default to HD video.' })
          .exactOptional(),
        host_video: z
          .boolean()
          .meta({ description: 'Start video when host joins webinar.' })
          .exactOptional(),
        meeting_authentication: z
          .boolean()
          .meta({
            description:
              'Only [authenticated](https://support.zoom.us/hc/en-us/articles/360037117472-Authentication-Profiles-for-Meetings-and-Webinars) users can join meeting if the value of this field is set to `true`.',
          })
          .exactOptional(),
        on_demand: z
          .boolean()
          .default(false)
          .meta({ description: 'Make the webinar on-demand' })
          .exactOptional(),
        panelists_invitation_email_notification: z
          .boolean()
          .meta({
            description:
              '* `true`: Send invitation email to panelists.\n\n* `false`: Do not send invitation email to panelists.',
          })
          .exactOptional(),
        panelists_video: z
          .boolean()
          .meta({ description: 'Start video when panelists join webinar.' })
          .exactOptional(),
        post_webinar_survey: z
          .boolean()
          .meta({
            description:
              "Zoom will open a survey page in attendees' browsers after leaving the webinar",
          })
          .exactOptional(),
        practice_session: z
          .boolean()
          .default(false)
          .meta({ description: 'Enable practice session.' })
          .exactOptional(),
        question_and_answer: z
          .object({
            allow_anonymous_questions: z
              .boolean()
              .meta({
                description:
                  '* `true`: Allow participants to send questions without providing their name to the host, co-host, and panelists..\n\n* `false`: Do not allow anonymous questions.',
              })
              .exactOptional(),
            answer_questions: z
              .enum(['only', 'all'])
              .meta({
                description:
                  'Indicate whether you want attendees to be able to view answered questions only or view all questions.\n\n* `only`: Attendees are able to view answered questions only.\n\n*  `all`: Attendees are able to view all questions submitted in the Q&A.',
              })
              .exactOptional(),
            attendees_can_comment: z
              .boolean()
              .meta({
                description:
                  '* `true`: Attendees can answer questions or leave a comment in the question thread.\n\n* `false`: Attendees can not answer questions or leave a comment in the question thread',
              })
              .exactOptional(),
            attendees_can_upvote: z
              .boolean()
              .meta({
                description:
                  '* `true`: Attendees can click the thumbs up button to bring popular questions to the top of the Q&A window.\n\n* `false`: Attendees can not click the thumbs up butoon on questions.',
              })
              .exactOptional(),
            enable: z
              .boolean()
              .meta({
                description:
                  "* `true`: Enable [Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.\n\n* `false`: Disable Q&A for webinar.",
              })
              .exactOptional(),
          })
          .meta({
            description:
              "[Q&A](https://support.zoom.us/hc/en-us/articles/203686015-Using-Q-A-as-the-webinar-host#:~:text=Overview,and%20upvote%20each%20other's%20questions.) for webinar.",
          })
          .exactOptional(),
        registrants_email_notification: z
          .boolean()
          .meta({
            description:
              'Send email notifications to registrants about approval, cancellation, denial of the registration. The value of this field must be set to true in order to use the `registrants_confirmation_email` field.',
          })
          .exactOptional(),
        registrants_restrict_number: z
          .int()
          .min(0)
          .max(20000)
          .default(0)
          .meta({
            description:
              'Restrict number of registrants for a webinar. By default, it is set to `0`. A `0` value means that the restriction option is disabled. Provide a number higher than 0 to restrict the webinar registrants by the that number.',
          })
          .exactOptional(),
        registration_type: z
          .union([z.literal(1), z.literal(2), z.literal(3)])
          .default(1)
          .meta({
            description:
              'Registration types. Only used for recurring webinars with a fixed time.<br>`1` - Attendees register once and can attend any of the webinar sessions.<br>`2` - Attendees need to register for each session in order to attend.<br>`3` - Attendees register once and can choose one or more sessions to attend.',
          })
          .exactOptional(),
        show_share_button: z
          .boolean()
          .meta({ description: 'Show social share buttons on the registration page.' })
          .exactOptional(),
        survey_url: z
          .string()
          .meta({ description: 'Survey url for post webinar survey' })
          .exactOptional(),
      })
      .meta({ description: 'Create Webinar settings.' })
      .exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Webinar start time. We support two formats for `start_time` - local time and GMT.<br> \n\nTo set time as GMT the format should be `yyyy-MM-dd`T`HH:mm:ssZ`.\n\nTo set time using a specific timezone, use `yyyy-MM-dd`T`HH:mm:ss` format and specify the timezone [ID](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) in the `timezone` field OR leave it blank and the timezone set on your Zoom account will be used. You can also set the time as UTC as the timezone field.\n\nThe `start_time` should only be used for scheduled and / or recurring webinars with fixed time.',
      })
      .exactOptional(),
    timezone: z
      .string()
      .meta({
        description:
          'Time zone to format start_time. For example, "America/Los_Angeles". For scheduled meetings only. Please reference our [timezone](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#timezones) list for supported time zones and their formats.',
      })
      .exactOptional(),
    topic: z.string().meta({ description: 'Webinar topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z.string().meta({ description: 'Tracking fields type' }),
          value: z.string().meta({ description: 'Tracking fields value' }).exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields' })
      .exactOptional(),
    type: z
      .union([z.literal(5), z.literal(6), z.literal(9)])
      .default(5)
      .meta({
        description:
          'Webinar Types:<br>`5` - Webinar.<br>`6` - Recurring webinar with no fixed time.<br>`9` - Recurring webinar with a fixed time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Base webinar object for sessions.' })
  .meta({ ref: 'create_webinar' })

export type CreateWebinar = z.infer<typeof CreateWebinarSchema>

export const ListmeetingmetricsSchema = z
  .object({
    custom_keys: z
      .array(
        z.object({
          key: z
            .string()
            .max(64)
            .meta({ description: 'Custom key associated with the meeting.' })
            .exactOptional(),
          value: z
            .string()
            .max(256)
            .meta({ description: 'Value of the custom key associated with the meeting.' })
            .exactOptional(),
        }),
      )
      .max(10)
      .meta({ description: 'Custom keys and values assigned to the meeting.' })
      .exactOptional(),
    dept: z.string().meta({ description: 'Department of the host.' }).exactOptional(),
    duration: z
      .string()
      .meta({
        description:
          'Meeting duration. Formatted as hh:mm:ss, for example: `16:08` for 16 minutes and 8 seconds.',
      })
      .exactOptional(),
    email: z.string().meta({ description: 'Email address of the host.' }).exactOptional(),
    end_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Meeting end time.' })
      .exactOptional(),
    has_3rd_party_audio: z
      .boolean()
      .meta({
        description:
          'Indicates whether or not [third party audio](https://support.zoom.us/hc/en-us/articles/202470795-3rd-Party-Audio-Conference) was used in the meeting.',
      })
      .exactOptional(),
    has_pstn: z
      .boolean()
      .meta({ description: 'Indicates whether or not the PSTN was used in the meeting.' })
      .exactOptional(),
    has_recording: z
      .boolean()
      .meta({
        description: 'Indicates whether or not the recording feature was used in the meeting. ',
      })
      .exactOptional(),
    has_screen_share: z
      .boolean()
      .meta({
        description: 'Indicates whether or not screenshare feature was used in the meeting.',
      })
      .exactOptional(),
    has_sip: z
      .boolean()
      .meta({ description: 'Indicates whether or not someone joined the meeting using SIP.' })
      .exactOptional(),
    has_video: z
      .boolean()
      .meta({ description: 'Indicates whether or not video was used in the meeting.' })
      .exactOptional(),
    has_voip: z
      .boolean()
      .meta({ description: 'Indicates whether or not VoIP was used in the meeting.' })
      .exactOptional(),
    host: z.string().meta({ description: 'Host display name.' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          '[Meeting ID](https://support.zoom.us/hc/en-us/articles/201362373-What-is-a-Meeting-ID-): Unique identifier of the meeting in "**long**" format(represented as int64 data type in JSON), also known as the meeting number.',
      })
      .exactOptional(),
    in_room_participants: z
      .int()
      .meta({ description: 'The number of Zoom Room participants in the meeting.' })
      .exactOptional(),
    participants: z.int().meta({ description: 'Meeting participant count.' }).exactOptional(),
    start_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Meeting start time.' })
      .exactOptional(),
    topic: z.string().meta({ description: 'Meeting topic.' }).exactOptional(),
    tracking_fields: z
      .array(
        z.object({
          field: z
            .string()
            .max(64)
            .meta({ description: 'Label of the tracking field.' })
            .exactOptional(),
          value: z
            .string()
            .max(256)
            .meta({ description: 'Value of the tracking field.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Tracking fields and values assigned to the meeting.' })
      .exactOptional(),
    user_type: z.string().meta({ description: 'License type of the user.' }).exactOptional(),
    uuid: z
      .uuid()
      .meta({
        description:
          "Meeting UUID. Please double encode your UUID when using it for API calls if the UUID begins with a '/'or contains '//' in it.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Meeting metric details.' })
  .meta({ ref: 'listmeetingmetrics' })

export type Listmeetingmetrics = z.infer<typeof ListmeetingmetricsSchema>

export const RecurrenceWebinarSchema = z
  .object({
    end_date_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Select a date when the webinar will recur before it is canceled. Should be in UTC time, such as 2017-11-25T12:00:00Z. (Cannot be used with "end_times".)',
      })
      .exactOptional(),
    end_times: z
      .int()
      .max(365)
      .default(1)
      .meta({
        description:
          'Select how many times the webinar will recur before it is canceled. (Cannot be used with "end_date_time".)',
      })
      .exactOptional(),
    monthly_day: z
      .int()
      .meta({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state which day in a month, the webinar should recur. The value range is from 1 to 31.\n\nFor instance, if you would like the webinar to recur on 23rd of each month, provide `23` as the value of this field and `1` as the value of the `repeat_interval` field. Instead, if you would like the webinar to recur once every three months, on 23rd of the month, change the value of the `repeat_interval` field to `3`.",
      })
      .exactOptional(),
    monthly_week: z
      .union([z.literal(-1), z.literal(1), z.literal(2), z.literal(3), z.literal(4)])
      .meta({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state the week of the month when the webinar should recur. If you use this field, **you must also use the `monthly_week_day` field to state the day of the week when the webinar should recur.** <br>`-1` - Last week of the month.<br>`1` - First week of the month.<br>`2` - Second week of the month.<br>`3` - Third week of the month.<br>`4` - Fourth week of the month.",
      })
      .exactOptional(),
    monthly_week_day: z
      .union([
        z.literal(1),
        z.literal(2),
        z.literal(3),
        z.literal(4),
        z.literal(5),
        z.literal(6),
        z.literal(7),
      ])
      .meta({
        description:
          "Use this field **only if you're scheduling a recurring webinar of type** `3` to state a specific day in a week when the monthly webinar should recur. To use this field, you must also use the `monthly_week` field. <br>`1` - Sunday.<br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` - Thursday.<br>`6` - Friday.<br>`7` - Saturday.",
      })
      .exactOptional(),
    repeat_interval: z
      .int()
      .meta({
        description:
          'Define the interval at which the webinar should recur. For instance, if you would like to schedule a Webinar that recurs every two months, you must set the value of this field as `2` and the value of the `type` parameter as `3`. \n\nFor a daily webinar, the maximum interval you can set is `90` days. For a weekly webinar, the maximum interval that you can set is `12` weeks. For a monthly webinar, the maximum interval that you can set is `3` months.',
      })
      .exactOptional(),
    type: z
      .union([z.literal(1), z.literal(2), z.literal(3)])
      .meta({
        description: 'Recurrence webinar types:<br>`1` - Daily.<br>`2` - Weekly.<br>`3` - Monthly.',
      }),
    weekly_days: z
      .string()
      .meta({
        description:
          'Use this field **only if you\'re scheduling a recurring webinar of type** `2` to state which day(s) of the week the webinar should repeat. <br> The value for this field could be a number between `1` to `7` in string format. For instance, if the Webinar should recur on Sunday, provide `"1"` as the value of this field.  <br><br> **Note:** If you would like the webinar to occur on multiple days of a week, you should provide comma separated values for this field. For instance, if the Webinar should recur on Sundays and Tuesdays provide `"1,3"` as the value of this field.\n\n<br>`1`  - Sunday. <br>`2` - Monday.<br>`3` - Tuesday.<br>`4` -  Wednesday.<br>`5` -  Thursday.<br>`6` - Friday.<br>`7` - Saturday.\n\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Recurrence object. Use this object only for a webinar of type `9` i.e., a recurring webinar with fixed time. ',
  })
  .meta({ ref: 'recurrence-webinar' })

export type RecurrenceWebinar = z.infer<typeof RecurrenceWebinarSchema>

export const TspGlobalDialInSchema = z
  .object({
    audio_url: z
      .string()
      .max(512)
      .meta({
        description:
          'The global dial-in URL for a TSP enabled account. The URL must be valid with a max-length of 512 characters.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'tsp-global-dial-in' })

export type TspGlobalDialIn = z.infer<typeof TspGlobalDialInSchema>

export const AccountIdParamsSchema = resolver(z.string())
export const DeviceIdParamsSchema = resolver(z.string())
export const FeedbackIdParamsSchema = resolver(z.string())
export const FromDateParamsSchema = resolver(z.iso.date())
export const GroupIdParamsSchema = resolver(z.string())
export const LoginTypeParamsSchema = resolver(z.enum(['0', '1', '99', '100', '101']))
export const McParamsSchema = resolver(z.string().default('false'))
export const MeetingIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const MeetingId4MetricsParamsSchema = resolver(z.string())
export const MeetingId4RecordingParamsSchema = resolver(z.string())
export const MeetingIdNumberParamsSchema = resolver(z.string())
export const MeetingTypeParamsSchema = resolver(
  z.enum(['scheduled', 'live', 'upcoming']).default('live'),
)
export const MeetingTypePastParamsSchema = resolver(
  z.enum(['past', 'pastOne', 'live']).default('live'),
)
export const MeetingTypePast2ParamsSchema = resolver(
  z.enum(['past', 'pastOne', 'live']).default('live'),
)
export const MeetingTypePast3ParamsSchema = resolver(
  z.enum(['past', 'pastOne', 'live']).default('live'),
)
export const MeetingUUIDParamsSchema = resolver(z.string())
export const MemberIdParamsSchema = resolver(z.string())
export const NextPageTokenParamsSchema = resolver(z.string())
export const OccurrenceIdParamsSchema = resolver(z.string())
export const PageNumberParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(1),
)
export const PageSizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(300),
    )
    .default(30),
)
export const PageSize4QosParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(10),
    )
    .default(1),
)
export const PageTokenParamsSchema = resolver(z.string())
export const ParticipantIdParamsSchema = resolver(z.string())
export const RecordingDeleteActionParamsSchema = resolver(
  z.enum(['trash', 'delete']).default('trash'),
)
export const RecordingIdParamsSchema = resolver(z.string())
export const RegistrantIdParamsSchema = resolver(z.string())
export const RegistrantStatusParamsSchema = resolver(
  z.enum(['pending', 'approved', 'denied']).default('approved'),
)
export const RoleIdParamsSchema = resolver(z.string())
export const SessionIdParamsSchema = resolver(z.string())
export const TSPIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.union([z.literal(1), z.literal(2)]),
  ),
)
export const ToDateParamsSchema = resolver(z.iso.date())
export const TrackingSourceIdParamsSchema = resolver(z.string())
export const TransferEmailParamsSchema = resolver(z.string())
export const TransferMeetingParamsSchema = resolver(z.stringbool())
export const TransferRecordingParamsSchema = resolver(z.stringbool())
export const TransferWebinarParamsSchema = resolver(z.stringbool())
export const TrashParamsSchema = resolver(z.stringbool().default(false))
export const UserIdParamsSchema = resolver(z.string())
export const WebhookIdParamsSchema = resolver(z.string())
export const WebinarIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const WebinarId4MetricsParamsSchema = resolver(z.string())
export const WebinarTypePastParamsSchema = resolver(z.enum(['past', 'live']).default('live'))
export const WebinarTypePast2ParamsSchema = resolver(z.enum(['past', 'live']).default('live'))
export const WebinarUUIDParamsSchema = resolver(z.string())
export const ZoomRoomIdParamsSchema = resolver(z.string())
export const TrashTypeParamsSchema = resolver(z.string().default('meeting_recordings'))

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
      schema: resolver(z.object({ action: z.literal('recover').exactOptional() })),
    },
    'multipart/form-data': {
      schema: resolver(z.object({ action: z.literal('recover').exactOptional() })),
    },
  },
  required: true,
  'x-examples': { 'application/json': { action: 'recover' } },
}
export const UpdateChannelBodyRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
      ),
    },
    'multipart/form-data': {
      schema: resolver(
        z.object({ name: z.string().meta({ description: 'A new name for the channel.' }) }),
      ),
    },
  },
  'x-examples': { 'application/json': { name: 'Share happiness channel' } },
}
export const UploadVBRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        z.object({
          file: z.string().meta({ description: "Provide the file's path here." }).exactOptional(),
        }),
      ),
    },
  },
}
