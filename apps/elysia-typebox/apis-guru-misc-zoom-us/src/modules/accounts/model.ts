import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  accountsQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    page_number: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    next_page_token: t.Optional(t.String()),
  }),
  accountsResponse200: t.Intersect(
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
  ),
  accountCreateBody: t.Object(
    {
      account_name: t.Optional(
        t.String({
          maxLength: 64,
          description:
            'Name of the account. If you do not provide a value for this field, by default, the value will be set as a concatenation of "first_name" and "last_name". ',
        }),
      ),
      email: t.String({ maxLength: 128, description: "User's email address." }),
      first_name: t.String({ maxLength: 64, description: "User's first name." }),
      last_name: t.String({ maxLength: 64, description: "User's last name." }),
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
      password: t.String({
        description:
          "User's password.\n\n**Note:** If the account owner or admin has enabled [enhanced password requirements](https://support.zoom.us/hc/en-us/articles/360034675592-Advanced-security-settings#h_fa9186e4-6818-4f7a-915c-2e25c19f0acd), the value provided in this field must meet those requirements. These requirements can be retrieved by calling the [Get Account Settings API](https://marketplace.zoom.us/docs/api-reference/zoom-api/accounts/accountsettings) and referring to the `password_requirement` field present in the `security` object.",
      }),
    },
    {
      description:
        "The account object represents an account on Zoom. The account owner is the user who created the account or had an account created for them. You can read more about the Zoom account structure <a href='https://medium.com/zoom-developer-blog/a-brief-look-at-zoom-account-structures-1d19c745bf8a' target='_blank'>here</a>.",
    },
  ),
  accountCreateResponse201: t.Object({
    created_at: t.Optional(t.String({ description: 'Account created date time.' })),
    id: t.Optional(t.String({ description: 'Account ID.' })),
    owner_email: t.Optional(t.String({ description: 'Account owner email.' })),
    owner_id: t.Optional(t.String({ description: 'Account owner ID.' })),
  }),
  accountParams: t.Object({ accountId: t.String() }),
  accountResponse200: t.Object({
    created_at: t.Optional(t.Date({ description: 'Account creation date and time.' })),
    id: t.Optional(t.String({ description: 'Account ID.' })),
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
    owner_email: t.Optional(t.String({ description: 'Account owner email.' })),
    owner_id: t.Optional(t.String({ description: 'Account owner ID.' })),
    vanity_url: t.Optional(t.String({ description: 'Account Vanity URL' })),
  }),
  accountDisassociateParams: t.Object({ accountId: t.String() }),
  accountBillingParams: t.Object({ accountId: t.String() }),
  accountBillingResponse200: t.Object(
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
  ),
  accountBillingUpdateParams: t.Object({ accountId: t.String() }),
  accountBillingUpdateBody: t.Object(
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
  ),
  accountBillingInvoicesParams: t.Object({ accountId: t.String() }),
  accountBillingInvoicesQuery: t.Object({ from: t.Optional(t.Date()), to: t.Optional(t.Date()) }),
  accountBillingInvoicesResponse200: t.Object({
    currency: t.Optional(t.String({ description: 'Currency used in the invoice.' })),
    invoices: t.Optional(
      t.Array(
        t.Object({
          balance: t.Optional(
            t.Number({
              format: 'double',
              description:
                'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
            }),
          ),
          due_date: t.Optional(
            t.String({ description: 'The date by which the payment for this invoice is due.\n\n' }),
          ),
          id: t.Optional(t.String({ description: 'Unique identifier of the invoice.' })),
          invoice_date: t.Optional(
            t.String({ description: 'The date when the invoice was generated.\n' }),
          ),
          invoice_number: t.Optional(t.String({ description: 'Invoice number.' })),
          status: t.Optional(
            t.String({ description: 'Status of the invoice.', default: '"Draft"' }),
          ),
          target_date: t.Optional(
            t.String({
              description:
                'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
            }),
          ),
          tax_amount: t.Optional(t.Number({ format: 'double', description: 'Tax amount.' })),
          total_amount: t.Optional(
            t.Number({ format: 'double', description: 'Total invoice amount.' }),
          ),
        }),
      ),
    ),
  }),
  getAccountBillingInvoiceParams: t.Object({ accountId: t.String(), invoiceId: t.String() }),
  getAccountBillingInvoiceResponse200: t.Object({
    balance: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The remaining balance of the invoice after all payments, adjustments, and refunds are applied.\n\n',
      }),
    ),
    currency: t.Optional(t.String({ description: 'Billing currency.' })),
    due_date: t.Optional(
      t.String({ description: 'The date by which the payment for this invoice is due.\n\n' }),
    ),
    id: t.Optional(t.String({ description: 'Unique identifier of the invoice.' })),
    invoice_date: t.Optional(
      t.String({ description: 'The date when the invoice was generated.\n' }),
    ),
    invoice_items: t.Optional(
      t.Array(
        t.Object({
          charge_name: t.Optional(t.String({ description: 'Description for the charge.' })),
          charge_number: t.Optional(t.String({ description: 'Identifier for the charge.' })),
          charge_type: t.Optional(t.String({ description: 'Charge type.' })),
          end_date: t.Optional(t.Date({ description: 'Billing end date.' })),
          quantity: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Quantity.' })),
          start_date: t.Optional(t.Date({ description: 'Billing start date.' })),
          tax_amount: t.Optional(t.Number({ format: 'double', description: 'Tax amount.' })),
          total_amount: t.Optional(t.Number({ format: 'double', description: 'Total amount.' })),
        }),
      ),
    ),
    invoice_number: t.Optional(t.String({ description: 'Invoice number.' })),
    status: t.Optional(t.String({ description: 'Status of the invoice.', default: '"Draft"' })),
    target_date: t.Optional(
      t.String({
        description:
          'This date is used to determine which charges are to be billed. All charges that are to be billed on this date or prior will be included in the invoice.\n',
      }),
    ),
    tax_amount: t.Optional(t.Number({ format: 'double', description: 'Tax amount.' })),
    total_amount: t.Optional(t.Number({ format: 'double', description: 'Total invoice amount.' })),
  }),
  getAccountLockSettingsParams: t.Object({ accountId: t.String() }),
  getAccountLockSettingsQuery: t.Object({
    option: t.Optional(t.String()),
    custom_query_fields: t.Optional(t.String()),
  }),
  getAccountLockSettingsResponse200: t.Union([
    t.Object({
      email_notification: t.Optional(
        t.Object({
          alternative_host_reminder: t.Optional(
            t.Boolean({ description: 'Notify the alternative host who is set or removed.' }),
          ),
          cancel_meeting_reminder: t.Optional(
            t.Boolean({
              description: 'Notify host and participants when the meeting is cancelled.',
            }),
          ),
          cloud_recording_available_reminder: t.Optional(
            t.Boolean({ description: 'Notify host when cloud recording is available.' }),
          ),
          jbh_reminder: t.Optional(
            t.Boolean({
              description: 'Notify host when participants join the meeting before them.',
            }),
          ),
          schedule_for_host_reminder: t.Optional(
            t.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            }),
          ),
        }),
      ),
      in_meeting: t.Optional(
        t.Object({
          alert_guest_join: t.Optional(
            t.Boolean({
              description:
                'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
            }),
          ),
          allow_show_zoom_windows: t.Optional(
            t.Boolean({ description: 'Show Zoom windows during screen share.' }),
          ),
          annotation: t.Optional(
            t.Boolean({
              description:
                'Allow participants to use annotation tools to add information to shared screens.',
            }),
          ),
          anonymous_question_answer: t.Optional(t.Boolean({ description: '' })),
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
                "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
            }),
          ),
          auto_saving_chat: t.Optional(
            t.Boolean({ description: 'Automatically save all in-meeting chats.' }),
          ),
          breakout_room: t.Optional(
            t.Boolean({
              description: 'Allow host to split meeting participants into separate, smaller rooms.',
            }),
          ),
          chat: t.Optional(
            t.Boolean({
              description:
                'Allow meeting participants to send chat message visible to all participants.',
            }),
          ),
          closed_caption: t.Optional(
            t.Boolean({
              description:
                'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
            }),
          ),
          co_host: t.Optional(
            t.Boolean({
              description:
                'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
            }),
          ),
          custom_data_center_regions: t.Optional(
            t.Boolean({
              description:
                'Displays whether or not custom [data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) have been selected for meetings/webinars hosted by the account.',
            }),
          ),
          dscp_marking: t.Optional(
            t.Boolean({
              description:
                'Enable DSCP marking for signaling and media packets. (Default is 56 for audio, 40 for video, and 40 for signaling.) ',
            }),
          ),
          e2e_encryption: t.Optional(
            t.Boolean({ description: 'Require that all meetings are encrypted using AES.' }),
          ),
          entry_exit_chime: t.Optional(
            t.String({ description: 'Play sound when participants join or leave.' }),
          ),
          far_end_camera_control: t.Optional(
            t.Boolean({
              description: 'Allow another user to take control of the camera during a meeting.',
            }),
          ),
          feedback: t.Optional(
            t.Boolean({
              description: 'Enable users to provide feedback to Zoom at the end of the meeting.',
            }),
          ),
          file_transfer: t.Optional(
            t.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
            }),
          ),
          group_hd: t.Optional(
            t.Boolean({
              description:
                'Enable higher quality video for host and participants. This will require more bandwidth.',
            }),
          ),
          original_audio: t.Optional(
            t.Boolean({ description: 'Allow users to select original sound during a meeting.' }),
          ),
          polling: t.Optional(
            t.Boolean({
              description:
                "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
            }),
          ),
          post_meeting_feedback: t.Optional(
            t.Boolean({ description: 'Display end-of-meeting experience feedback survey.' }),
          ),
          private_chat: t.Optional(
            t.Boolean({
              description:
                'Allow meeting participants to send a private 1:1 message to another participant.',
            }),
          ),
          remote_control: t.Optional(
            t.Boolean({
              description:
                'During screen sharing, allow the person who is sharing to let others control the shared content.',
            }),
          ),
          request_permission_to_unmute: t.Optional(
            t.Boolean({
              description:
                'Indicates whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option is enabled and locked for the account or not.',
            }),
          ),
          screen_sharing: t.Optional(
            t.Boolean({
              description:
                'Allow host and participants to share their screen or content during meetings.',
            }),
          ),
          sending_default_email_invites: t.Optional(
            t.Boolean({
              description: 'Allow users to invite participants by email only by default.',
            }),
          ),
          show_meeting_control_toolbar: t.Optional(
            t.Boolean({ description: 'Always show meeting controls during a meeting.' }),
          ),
          stereo_audio: t.Optional(
            t.Boolean({ description: 'Allow users to select stereo audio during a meeting.' }),
          ),
          use_html_format_email: t.Optional(
            t.Boolean({
              description:
                'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
            }),
          ),
          virtual_background: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
          webinar_question_answer: t.Optional(
            t.Boolean({
              description:
                'Allow attendees to ask questions for the host and panelists to answer in the webinar.',
            }),
          ),
          whiteboard: t.Optional(
            t.Boolean({
              description:
                'Allow participants to share a whiteboard that includes annotation tools.',
            }),
          ),
        }),
      ),
      recording: t.Optional(
        t.Object({
          account_user_access_recording: t.Optional(
            t.Boolean({ description: 'Make cloud recordings accessible to account members only.' }),
          ),
          auto_delete_cmr: t.Optional(
            t.Boolean({
              description:
                'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
            }),
          ),
          auto_recording: t.Optional(
            t.String({ description: 'Record meetings automatically as they start.' }),
          ),
          cloud_recording: t.Optional(
            t.Boolean({
              description: 'Allow hosts to record and save the meeting / webinar in the cloud.',
            }),
          ),
          cloud_recording_download: t.Optional(
            t.Boolean({
              description: 'Allow anyone with a link to the cloud recording to download.',
            }),
          ),
          host_delete_cloud_recording: t.Optional(
            t.Boolean({
              description:
                'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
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
              description: 'Allow hosts and participants to record the meeting to a local file.',
            }),
          ),
          prevent_host_access_recording: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
            }),
          ),
          recording_authentication: t.Optional(
            t.String({ description: 'Only authenticated users can view cloud recordings' }),
          ),
        }),
      ),
      schedule_meeting: t.Optional(
        t.Object({
          audio_type: t.Optional(
            t.Boolean({
              description: 'Determine how participants can join the audio portion of the meeting.',
            }),
          ),
          embed_password_in_join_link: t.Optional(
            t.Boolean({
              description:
                'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({ description: 'Allow only signed-in users to join meetings.\n' }),
          ),
          enforce_login_domains: t.Optional(
            t.String({ description: 'Specify the domains from which users can join a meeting.\n' }),
          ),
          enforce_login_with_domains: t.Optional(
            t.Boolean({
              description: 'Allow only signed-in users with specified domains to join meetings.\n',
            }),
          ),
          host_video: t.Optional(t.Boolean({ description: 'Start meetings with host video on.' })),
          join_before_host: t.Optional(
            t.Boolean({
              description: 'Allow participants to join the meeting before the host arrives',
            }),
          ),
          meeting_authentication: t.Optional(
            t.Boolean({ description: 'Only authenticated users can join meetings' }),
          ),
          not_store_meeting_topic: t.Optional(
            t.Boolean({
              description:
                'Hide actual meeting topic and display "Zoom Meeting" for your scheduled meetings',
            }),
          ),
          participant_video: t.Optional(
            t.Boolean({ description: 'Start meetings with participant video on.' }),
          ),
          require_password_for_instant_meetings: t.Optional(
            t.Boolean({
              description:
                'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
          require_password_for_pmi_meetings: t.Optional(
            t.Boolean({
              description:
                'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
          require_password_for_scheduling_new_meetings: t.Optional(
            t.Boolean({
              description:
                'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
        }),
      ),
      telephony: t.Optional(
        t.Object({
          telephony_regions: t.Optional(t.Boolean()),
          third_party_audio: t.Optional(
            t.Boolean({
              description:
                'Allow users to join the meeting using the existing 3rd party audio configuration.',
            }),
          ),
        }),
      ),
      tsp: t.Optional(
        t.Object({
          call_out: t.Optional(t.Boolean({ description: '' })),
          show_international_numbers_link: t.Optional(t.Boolean({ description: '' })),
        }),
      ),
    }),
    t.Object(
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
    ),
  ]),
  updateAccountLockSettingsParams: t.Object({ accountId: t.String() }),
  updateAccountLockSettingsBody: t.Union([
    t.Object({
      email_notification: t.Optional(
        t.Object({
          alternative_host_reminder: t.Optional(
            t.Boolean({ description: 'Notify the alternative host who is set or removed.' }),
          ),
          cancel_meeting_reminder: t.Optional(
            t.Boolean({
              description: 'Notify host and participants when the meeting is cancelled.',
            }),
          ),
          cloud_recording_available_reminder: t.Optional(
            t.Boolean({ description: 'Notify host when cloud recording is available.' }),
          ),
          jbh_reminder: t.Optional(
            t.Boolean({
              description: 'Notify host when participants join the meeting before them.',
            }),
          ),
          schedule_for_host_reminder: t.Optional(
            t.Boolean({
              description:
                'Notify the host there is a meeting is scheduled, rescheduled, or cancelled.',
            }),
          ),
        }),
      ),
      in_meeting: t.Optional(
        t.Object({
          alert_guest_join: t.Optional(
            t.Boolean({
              description:
                'Allow participants who belong to your account to see that a guest (someone who does not belong to your account) is participating in the meeting/webinar.',
            }),
          ),
          allow_show_zoom_windows: t.Optional(
            t.Boolean({ description: 'Show Zoom windows during screen share.' }),
          ),
          annotation: t.Optional(
            t.Boolean({
              description:
                'Allow participants to use annotation tools to add information to shared screens.',
            }),
          ),
          anonymous_question_answer: t.Optional(t.Boolean({ description: '' })),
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
                "Enable users to see and add contacts to 'auto-answer group' in the contact list on chat. Any call from members of this group will be automatically answered.",
            }),
          ),
          auto_saving_chat: t.Optional(
            t.Boolean({ description: 'Automatically save all in-meeting chats.' }),
          ),
          breakout_room: t.Optional(
            t.Boolean({
              description: 'Allow host to split meeting participants into separate, smaller rooms.',
            }),
          ),
          chat: t.Optional(
            t.Boolean({
              description:
                'Allow meeting participants to send chat message visible to all participants.',
            }),
          ),
          closed_caption: t.Optional(
            t.Boolean({
              description:
                'Allow host to type closed captions or assign a participant/third party device to add closed captions.',
            }),
          ),
          co_host: t.Optional(
            t.Boolean({
              description:
                'Allow the host to add co-hosts. Co-hosts have the same in-meeting controls as the host.',
            }),
          ),
          custom_data_center_regions: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, account owners and admins on paid accounts can [select data center regions](https://support.zoom.us/hc/en-us/articles/360042411451-Selecting-data-center-regions-for-hosted-meetings-and-webinars) to use for hosting their real-time meeting and webinar traffic. These regions can be provided in the `data_center_regions` field in the account settings. If set to `false`, the regions cannot be customized and the default regions will be used.',
            }),
          ),
          dscp_marking: t.Optional(
            t.Boolean({ description: 'Allow users to select stereo audio during a meeting.' }),
          ),
          e2e_encryption: t.Optional(
            t.Boolean({ description: 'Require that all meetings are encrypted using AES.' }),
          ),
          entry_exit_chime: t.Optional(
            t.String({ description: 'Play sound when participants join or leave.' }),
          ),
          far_end_camera_control: t.Optional(
            t.Boolean({
              description: 'Allow another user to take control of the camera during a meeting.',
            }),
          ),
          feedback: t.Optional(
            t.Boolean({
              description: 'Enable users to provide feedback to Zoom at the end of the meeting.',
            }),
          ),
          file_transfer: t.Optional(
            t.Boolean({
              description:
                'Indicates whether [in-meeting file transfer](https://support.zoom.us/hc/en-us/articles/209605493-In-meeting-file-transfer) setting has been enabled for all users on the account or not.',
            }),
          ),
          group_hd: t.Optional(
            t.Boolean({
              description:
                'Enable higher quality video for host and participants. This will require more bandwidth.',
            }),
          ),
          original_audio: t.Optional(
            t.Boolean({ description: 'Allow users to select original sound during a meeting.' }),
          ),
          polling: t.Optional(
            t.Boolean({
              description:
                "Add 'Polls' to the meeting controls. This allows the host to survey the attendees.",
            }),
          ),
          post_meeting_feedback: t.Optional(
            t.Boolean({ description: 'Display end-of-meeting experience feedback survey.' }),
          ),
          private_chat: t.Optional(
            t.Boolean({
              description:
                'Allow meeting participants to send a private 1:1 message to another participant.',
            }),
          ),
          remote_control: t.Optional(
            t.Boolean({
              description:
                'During screen sharing, allow the person who is sharing to let others control the shared content.',
            }),
          ),
          request_permission_to_unmute: t.Optional(
            t.Boolean({
              description:
                'Indicate whether the [**Request permission to unmute participants**](https://support.zoom.us/hc/en-us/articles/203435537-Muting-and-unmuting-participants-in-a-meeting#h_01EGK4XFWS1SJGZ71MYGKF7260) option should be enabled and locked for the account or not.',
            }),
          ),
          screen_sharing: t.Optional(
            t.Boolean({
              description:
                'Allow host and participants to share their screen or content during meetings.',
            }),
          ),
          sending_default_email_invites: t.Optional(
            t.Boolean({
              description: 'Allow users to invite participants by email only by default.',
            }),
          ),
          show_meeting_control_toolbar: t.Optional(
            t.Boolean({ description: 'Always show meeting controls during a meeting.' }),
          ),
          stereo_audio: t.Optional(
            t.Boolean({ description: 'Allow users to select stereo audio during a meeting.' }),
          ),
          use_html_format_email: t.Optional(
            t.Boolean({
              description:
                'Allow  HTML formatting instead of plain text for meeting invitations scheduled with the Outlook plugin.',
            }),
          ),
          virtual_background: t.Optional(t.Boolean({ description: 'Enable virtual background.' })),
          webinar_question_answer: t.Optional(t.Boolean({ description: '' })),
          whiteboard: t.Optional(
            t.Boolean({
              description:
                'Allow participants to share a whiteboard that includes annotation tools.',
            }),
          ),
        }),
      ),
      recording: t.Optional(
        t.Object({
          account_user_access_recording: t.Optional(
            t.Boolean({ description: 'Make cloud recordings accessible to account members only.' }),
          ),
          auto_delete_cmr: t.Optional(
            t.Boolean({
              description:
                'Allow Zoom to automatically delete recordings permanently after a specified number of days.',
            }),
          ),
          auto_recording: t.Optional(
            t.String({ description: 'Record meetings automatically as they start.' }),
          ),
          cloud_recording: t.Optional(
            t.Boolean({
              description: 'Allow hosts to record and save the meeting / webinar in the cloud.',
            }),
          ),
          cloud_recording_download: t.Optional(
            t.Boolean({
              description: 'Allow anyone with a link to the cloud recording to download.',
            }),
          ),
          host_delete_cloud_recording: t.Optional(
            t.Boolean({
              description:
                'Allow the host to delete the recordings. If this option is disabled, the recordings cannot be deleted by the host and only admin can delete them.',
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
              description: 'Allow hosts and participants to record the meeting to a local file.',
            }),
          ),
          prevent_host_access_recording: t.Optional(
            t.Boolean({
              description:
                'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n\n',
            }),
          ),
          recording_authentication: t.Optional(t.String()),
        }),
      ),
      schedule_meeting: t.Optional(
        t.Object({
          audio_type: t.Optional(
            t.Boolean({
              description: 'Determine how participants can join the audio portion of the meeting.',
            }),
          ),
          embed_password_in_join_link: t.Optional(
            t.Boolean({
              description:
                'If the value is set to `true`, the meeting password will be encrypted and included in the join meeting link to allow participants to join with just one click without having to enter the password.\n ',
            }),
          ),
          enforce_login: t.Optional(
            t.Boolean({
              description: 'Participants must always sign in before joining the scheduled meeting.',
            }),
          ),
          enforce_login_domains: t.Optional(t.String()),
          enforce_login_with_domains: t.Optional(t.Boolean()),
          host_video: t.Optional(t.Boolean({ description: 'Start meetings with host video on.' })),
          join_before_host: t.Optional(
            t.Boolean({
              description: 'Allow participants to join the meeting before the host arrives',
            }),
          ),
          meeting_authentication: t.Optional(t.Boolean()),
          not_store_meeting_topic: t.Optional(t.Boolean()),
          participant_video: t.Optional(
            t.Boolean({ description: 'Start meetings with participant video on.' }),
          ),
          personal_meeting: t.Optional(
            t.Boolean({
              description:
                'Turn the lock setting on or off for the **Enable Personal Meeting ID** setting for an entire account.<br><br>\n`true`: Turn the **"Enable Personal Meeting ID"** setting **on** for all users in the account. Users can choose to use personal meeting ID for their meetings. <br><br>\n`false`: Turn **off** the **"Enable Personal Meeting ID"** setting. **If this setting is [disabled](https://support.zoom.us/hc/en-us/articles/201362843-Personal-meeting-ID-PMI-and-personal-link?flash_digest=eb7ac62d8c7fb4daf285916e3e15d87537806133#h_aa0335c8-3b06-41bc-bc1f-a8b84ef17f2a), meetings that were scheduled with PMI by the users in the account will be invalid. Users will have to update previously scheduled PMI meetings.**<br><br>\nFor Zoom Phone only: If a user has been assigned a desk phone, **"Elevate to Zoom Meeting"** on desk phone will be disabled.\n\n\n',
            }),
          ),
          require_password_for_instant_meetings: t.Optional(
            t.Boolean({
              description:
                'Require password for instant meetings. If you use PMI for your instant meetings, this option will be disabled. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
          require_password_for_pmi_meetings: t.Optional(
            t.Boolean({
              description:
                'Require participants to enter password for PMI meetings. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
          require_password_for_scheduling_new_meetings: t.Optional(
            t.Boolean({
              description:
                'This setting applies for regular meetings that do not use PMI. If enabled, a password will be generated while a host schedules a new meeting and participants will be required to enter the password before they can join the meeting. This setting is always enabled for free accounts and Pro accounts with a single host and cannot be modified for these accounts.',
            }),
          ),
        }),
      ),
      telephony: t.Optional(
        t.Object({
          telephony_regions: t.Optional(t.Boolean()),
          third_party_audio: t.Optional(
            t.Boolean({
              description:
                'Allow users to join the meeting using the existing 3rd party audio configuration.',
            }),
          ),
        }),
      ),
      tsp: t.Optional(
        t.Object({
          call_out: t.Optional(t.Boolean({ description: '' })),
          show_international_numbers_link: t.Optional(t.Boolean({ description: '' })),
        }),
      ),
    }),
    t.Object(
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
    ),
  ]),
  updateAccountLockSettingsResponse200: t.Unknown(),
  updateAccountLockSettingsResponse204: t.Object({}),
  accountManagedDomainParams: t.Object({ accountId: t.String() }),
  accountManagedDomainResponse200: t.Object(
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
  ),
  accountOptionsUpdateParams: t.Object({ accountId: t.String() }),
  accountOptionsUpdateBody: t.Object(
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
  updateAccountOwnerParams: t.Object({ accountId: t.String() }),
  updateAccountOwnerBody: t.Object({
    email: t.String({ format: 'email', description: 'Email address of the new owner.' }),
  }),
  updateAccountOwnerResponse204: t.Unknown(),
  updatePhoneSettingsParams: t.Object({ accountId: t.String() }),
  updatePhoneSettingsBody: t.Object({
    byoc: t.Optional(
      t.Object({
        enable: t.Optional(
          t.Boolean({
            description:
              'Set the value of this field to `true` to allow a sub account to add BYOC numbers from the Zoom web admin portal.',
          }),
        ),
      }),
    ),
  }),
  updatePhoneSettingsResponse204: t.Unknown(),
  setUpAccountParams: t.Object({ accountId: t.String() }),
  setUpAccountBody: t.Object({
    emergency_address: t.Object(
      {
        address_line1: t.String({ description: 'Specify the street address.' }),
        address_line2: t.Optional(
          t.String({ description: 'Specify any building number, floor number, or unit number.' }),
        ),
        city: t.Optional(
          t.String({
            description:
              'City of the emergency address. Required or optional dependent on different countries.',
          }),
        ),
        country: t.String({
          description:
            'Specify the two letter [country code](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#countries) (Alpha-2 code in ISO-3166).',
        }),
        state_code: t.Optional(
          t.String({
            description:
              'State code of the emergency address. Required or optional dependent on the country and state.',
          }),
        ),
        zip: t.Optional(
          t.String({
            description:
              'Zip code of the emergency address. Required or optional dependent on different countries.',
          }),
        ),
      },
      { description: 'Specify emergency address for the account.' },
    ),
    extension_number: t.String({
      description:
        'Specify extension number that will be associated with the owner of the account.',
      default: '800',
    }),
  }),
  postPhoneSIPTrunkParams: t.Object({ accountId: t.String() }),
  postPhoneSIPTrunkBody: t.Object({
    sip_trunks: t.Optional(
      t.Array(
        t.Object({
          carrier_account: t.Optional(
            t.String({ description: 'The account associated to the carrier.' }),
          ),
          id: t.Optional(
            t.String({ description: "Unique identifier of the master account's SIP trunk." }),
          ),
          name: t.Optional(
            t.String({
              description:
                'The name of the SIP Trunk. If this is not used, the master SIP Trunk name will be the default.\n',
              default: 'master SIP Trunk name',
            }),
          ),
        }),
        { maxItems: 3, description: 'SIP trunk configurations.' },
      ),
    ),
  }),
  postPhoneSIPTrunkResponse201: t.Object({
    sip_trunks: t.Optional(
      t.Array(
        t.Object({
          carrier_account: t.Optional(t.String({ description: 'Carrier account.' })),
          id: t.Optional(
            t.String({ description: 'Unique identifier of the SIP trunk of the sub account.' }),
          ),
          name: t.Optional(t.String({ description: 'Name of the SIP trunk.' })),
        }),
      ),
    ),
  }),
  updatePhoneSIPTrunkParams: t.Object({ sipTrunkId: t.String(), accountId: t.String() }),
  updatePhoneSIPTrunkBody: t.Object({
    carrier_account: t.Optional(t.String({ description: 'Account associated with the carrier.' })),
    name: t.Optional(t.String({ description: 'Name of the SIP Trunk.' })),
  }),
  updatePhoneSIPTrunkResponse204: t.Unknown(),
  accountPlansParams: t.Object({ accountId: t.String() }),
  accountPlansResponse200: t.Object({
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
          next_invoice_date: t.Optional(
            t.String({ description: 'Next invoice date for the plan.' }),
          ),
          premium_countries: t.Optional(
            t.String({
              description:
                'Premium countries: multiple values should be separated by commas. For a list of allowed values, refer to the "ID" field in the [Premium Countries](https://marketplace.zoom.us/docs/api-reference/other-references/abbreviation-lists#premium-countries) table.',
            }),
          ),
          service_effective_date: t.Optional(
            t.String({ description: 'Date at which the plan became effective on the account.' }),
          ),
          status: t.Optional(
            t.UnionEnum(['active', 'cancel', 'expired'], {
              description: 'Status of the plan.',
              default: undefined,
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
                'Additional audio conferencing <a href="/api-reference/other-references/plans">plan type.</a>',
            }),
          ),
        },
        {
          description:
            'Additional audio conferencing <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans#audio-conferencing-plans">plan type.</a>',
        },
      ),
    ),
    plan_base: t.Optional(
      t.Object({
        hosts: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'Account base plan number of hosts. For a Pro Plan please select a value between 1 and 9. For a Business Plan please select a value between 10 and 49. For a Education Plan please select a value between 20 and 149. For a Free Trial Plan please select a value between 1 and 9999.',
          }),
        ),
        next_invoice_date: t.Optional(t.String({ description: 'Next invoice date for the plan.' })),
        service_effective_date: t.Optional(
          t.String({ description: 'Date at which the plan became effective on the account.' }),
        ),
        status: t.Optional(
          t.UnionEnum(['active', 'cancel', 'expired'], {
            description: 'Status of the plan.',
            default: undefined,
          }),
        ),
        type: t.Optional(
          t.String({
            description:
              'Account base <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
        ),
      }),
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
            next_invoice_date: t.Optional(
              t.String({ description: 'Next invoice date for the plan.' }),
            ),
            service_effective_date: t.Optional(
              t.String({ description: 'Date at which the plan became effective on the account.' }),
            ),
            status: t.Optional(
              t.UnionEnum(['active', 'cancel', 'expired'], {
                description: 'Status of the plan.',
                default: undefined,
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
                next_invoice_date: t.Optional(
                  t.String({ description: 'Next invoice date for the plan.' }),
                ),
                service_effective_date: t.Optional(
                  t.String({
                    description: 'Date at which the plan became effective on the account.',
                  }),
                ),
                status: t.Optional(
                  t.UnionEnum(['active', 'cancel', 'expired'], {
                    description: 'Status of the plan.',
                    default: undefined,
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
                next_invoice_date: t.Optional(
                  t.String({ description: 'Next invoice date for the plan.' }),
                ),
                service_effective_date: t.Optional(
                  t.String({
                    description: 'Date at which the plan became effective on the account.',
                  }),
                ),
                status: t.Optional(
                  t.UnionEnum(['active', 'cancel', 'expired'], {
                    description: 'Status of the plan.',
                    default: undefined,
                  }),
                ),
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
                next_invoice_date: t.Optional(
                  t.String({ description: 'Next invoice date for the plan.' }),
                ),
                service_effective_date: t.Optional(
                  t.String({
                    description: 'Date at which the plan became effective on the account.',
                  }),
                ),
                status: t.Optional(
                  t.UnionEnum(['active', 'cancel', 'expired'], {
                    description: 'Status of the plan.',
                    default: undefined,
                  }),
                ),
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
    plan_recording: t.Optional(t.String({ description: 'Additional Cloud Recording plan.' })),
    plan_recording_next_invoice_date: t.Optional(
      t.String({ description: 'Next invoice date of Additional Cloud Recording plan.' }),
    ),
    plan_recording_service_effective_date: t.Optional(
      t.String({ description: 'Plan start date of Additional Cloud Recording plan.' }),
    ),
    plan_recording_status: t.Optional(
      t.UnionEnum(['Active', 'Cancelled'], {
        description: 'Status of additional Cloud Recording plan.',
        default: undefined,
      }),
    ),
    plan_room_connector: t.Optional(
      t.Object({
        hosts: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Account plan number of hosts.' }),
        ),
        next_invoice_date: t.Optional(t.String({ description: 'Next invoice date for the plan.' })),
        service_effective_date: t.Optional(
          t.String({ description: 'Date at which the plan became effective on the account.' }),
        ),
        status: t.Optional(
          t.UnionEnum(['active', 'cancel', 'expired'], {
            description: 'Status of the plan.',
            default: undefined,
          }),
        ),
        type: t.Optional(
          t.String({
            description:
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
        ),
      }),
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
            next_invoice_date: t.Optional(
              t.String({ description: 'Next invoice date for the plan.' }),
            ),
            service_effective_date: t.Optional(
              t.String({ description: 'Date at which the plan became effective on the account.' }),
            ),
            status: t.Optional(
              t.UnionEnum(['active', 'cancel', 'expired'], {
                description: 'Status of the plan.',
                default: undefined,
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
      ),
    ),
    plan_zoom_rooms: t.Optional(
      t.Object({
        hosts: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Account plan number of hosts.' }),
        ),
        next_invoice_date: t.Optional(t.String({ description: 'Next invoice date for the plan.' })),
        service_effective_date: t.Optional(
          t.String({ description: 'Date at which the plan became effective on the account.' }),
        ),
        status: t.Optional(
          t.UnionEnum(['active', 'cancel', 'expired'], {
            description: 'Status of the plan.',
            default: undefined,
          }),
        ),
        type: t.Optional(
          t.String({
            description:
              'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
          }),
        ),
      }),
    ),
  }),
  accountPlanCreateParams: t.Object({ accountId: t.String() }),
  accountPlanCreateBody: t.Intersect([
    t.Object({
      contact: t.Optional(
        t.Object(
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
        ),
      ),
    }),
    t.Object(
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
        ),
      },
      { description: 'Account Plans object.' },
    ),
  ]),
  accountPlanCreateResponse200: t.Unknown(),
  accountPlanCreateResponse201: t.Object(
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
      ),
    },
    { description: 'Account Plans object.' },
  ),
  accountPlanAddonUpdateParams: t.Object({ accountId: t.String() }),
  accountPlanAddonUpdateBody: t.Object(
    {
      hosts: t.Integer({
        maximum: 9007199254740991,
        description: 'Number of hosts for this plan.',
      }),
      type: t.String({
        description:
          'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
      }),
    },
    { description: 'Account plan object.' },
  ),
  accountPlanAddonCreateParams: t.Object({ accountId: t.String() }),
  accountPlanAddonCreateBody: t.Union([
    t.Object(
      {
        hosts: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of hosts for this plan.',
        }),
        type: t.String({
          description:
            'Account <a href="https://marketplace.zoom.us/docs/api-reference/other-references/plans">plan type.</a>',
        }),
      },
      { description: 'Account plan object.' },
    ),
    t.Object(
      {
        plan_details: t.Object(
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
        type: t.String({ description: 'Zoom Phone Plan `plan_phone`' }),
      },
      { description: 'Zoom Phone Plan Object' },
    ),
  ]),
  accountPlanAddonCancelParams: t.Object({ accountId: t.String() }),
  accountPlanAddonCancelBody: t.Object(
    {
      action: t.Optional(
        t.Literal('cancel', {
          description:
            'The action that needs to be taken for this sub account. Value must be set to "cancel".',
        }),
      ),
      comment: t.Optional(
        t.String({ description: 'Additional comments about the cancellation decision.' }),
      ),
      reason: t.Optional(
        t.UnionEnum([1, 2, 3, 4, 5, 6], {
          description:
            'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
          default: undefined,
        }),
      ),
      type: t.Optional(
        t.String({
          description:
            'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans).',
        }),
      ),
    },
    { description: 'Account plan object' },
  ),
  accountPlanAddonCancelResponse204: t.Unknown(),
  accountPlanBaseUpdateParams: t.Object({ accountId: t.String() }),
  accountPlanBaseUpdateBody: t.Object(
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
  accountPlanBaseDeleteParams: t.Object({ accountId: t.String() }),
  accountPlanBaseDeleteBody: t.Object({
    action: t.String({
      description:
        'The action that needs to be taken for this sub account. Value must be set to "cancel".',
    }),
    comment: t.Optional(
      t.String({ description: 'Additional comments about the cancellation decision.' }),
    ),
    reason: t.Optional(
      t.UnionEnum([1, 2, 3, 4, 5, 6], {
        description:
          'The reason for the cancellation of plan. Reason options:<br>`1` - I am no longer working remote.<br>`2` - I had challenges getting the support I needed.<br>`3` - Features in the Basic Free Plan are sufficient.<br>`4` - The expense is too high.<br>`5` - I purchased the wrong product.<br> `6` - Paid purchase not needed right now, will repurchase in the future.',
        default: undefined,
      }),
    ),
  }),
  accountPlanBaseDeleteResponse204: t.Object({}),
  getPlanUsageParams: t.Object({ accountId: t.String() }),
  getPlanUsageResponse200: t.Object({
    plan_base: t.Optional(
      t.Array(
        t.Object({
          hosts: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of hosts under the base plan.',
            }),
          ),
          type: t.Optional(t.String({ description: 'Type of the base plan. ' })),
          usage: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Total number of usage of this plan.',
            }),
          ),
        }),
        { description: 'The base plan subscribed for the sub account.' },
      ),
    ),
    plan_large_meeting: t.Optional(
      t.Array(
        t.Object({
          hosts: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of hosts in this plan. ' }),
          ),
          type: t.Optional(t.String({ description: 'Large meeting Plan Type' })),
          usage: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of usages for this account plan.',
            }),
          ),
        }),
        { description: 'Large Meeting Plan' },
      ),
    ),
    plan_recording: t.Optional(
      t.Object(
        {
          free_storage: t.Optional(t.String({ description: 'Recording free storage.' })),
          free_storage_usage: t.Optional(t.String({ description: 'Amount of free storage used.' })),
          plan_storage: t.Optional(t.String({ description: 'Recording plan storage.' })),
          plan_storage_exceed: t.Optional(t.String()),
          plan_storage_usage: t.Optional(t.String({ description: 'Recording storage usage.' })),
          type: t.Optional(t.String({ description: 'Recording plan type.' })),
        },
        { description: 'Recording Plan' },
      ),
    ),
    plan_united: t.Optional(
      t.Object(
        {
          hosts: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of licenses purchased.' }),
          ),
          name: t.Optional(t.String({ description: 'Name of the plan.' })),
          type: t.Optional(
            t.String({
              description:
                'Plan [type](https://marketplace.zoom.us/docs/api-reference/other-references/plans#zoom-united-plans).',
            }),
          ),
          usage: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of licenses that are already being used.',
            }),
          ),
        },
        { description: '[Zoom United](https://zoom.us/pricing/zoom-bundles) plan.' },
      ),
    ),
    plan_webinar: t.Optional(
      t.Array(
        t.Object({
          hosts: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of hosts in this plan.',
            }),
          ),
          type: t.Optional(t.String({ description: 'The type of Webinar plan for the account.' })),
          usage: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of plan usage.',
            }),
          ),
        }),
        { description: 'Webinar Plan' },
      ),
    ),
    plan_zoom_rooms: t.Optional(
      t.Array(
        t.Object({
          hosts: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The number of hosts in this plan.',
            }),
          ),
          type: t.Optional(t.String({ description: 'THe plan type for Zoom room plan.' })),
          usage: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of usage for this plan.',
            }),
          ),
        }),
        { description: 'Zoom Rooms Plan' },
      ),
    ),
  }),
  getAccountCloudRecordingParams: t.Object({ accountId: t.String() }),
  getAccountCloudRecordingQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
  }),
  getAccountCloudRecordingResponse200: t.Object({
    from: t.Optional(
      t.Date({
        description:
          "The start date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month. If no value is provided for this field, the default will be current date. For example, if you make the API request on June 30, 2020, without providing the “from” and “to” parameters, by default the value of 'from' field will be “2020-06-30” and the value of the 'to' field will be “2020-07-01”.",
      }),
    ),
    meetings: t.Optional(
      t.Array(
        t.Object({
          duration: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The scheduled duration of the meeting.',
            }),
          ),
          host_id: t.Optional(
            t.String({ description: 'User ID of the user who is set as the host of the meeting.' }),
          ),
          id: t.Optional(
            t.String({
              description:
                'Meeting ID - Unique Identifier of a meeting, also known as Meeting Number.',
            }),
          ),
          recording_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total number of recordings retrieved from the account.',
            }),
          ),
          recording_files: t.Optional(
            t.Array(
              t.Object({
                download_url: t.Optional(
                  t.String({ description: 'The URL using which the recording can be downloaded' }),
                ),
                file_size: t.Optional(
                  t.Number({ description: 'The size of the recording file in bytes.' }),
                ),
                file_type: t.Optional(
                  t.UnionEnum(['MP4', 'M4A', 'CHAT', 'TRANSCRIPT', 'CC', 'CSV', 'TB'], {
                    description:
                      'The recording file type. The value of this field could be one of the following:<br>\n* `MP4`: Video file of the recording.<br>\n* `M4A` Audio-only file of the recording.<br>\n* `TB`: Timestamp file of the recording in JSON format.<br> \n* `TRANSCRIPT`: Transcription file of the recording in VTT format.<br> \n* `CHAT`: A TXT file containing in-meeting chat messages that were sent during the meeting.<br>\n* `CC`: File containing closed captions of the recording in VTT file format.<br>\n* `CSV`: File containing polling data in csv format.\n\nA recording file object with file type of either `CC` or `TB` **does not have** the following properties:<br>\n\t`id`, `status`, `file_size`, `recording_type`, and `play_url`.',
                    default: undefined,
                  }),
                ),
                id: t.Optional(
                  t.String({ description: 'Recording ID. Identifier for the recording.' }),
                ),
                meeting_id: t.Optional(
                  t.String({
                    description:
                      'Universally unique identifier of the meeting instance that was being recorded.',
                  }),
                ),
                play_url: t.Optional(
                  t.String({ description: 'The URL using which recording can be played.' }),
                ),
                recording_end: t.Optional(
                  t.String({ description: 'The date and time at which the recording ended.' }),
                ),
                recording_start: t.Optional(
                  t.String({ description: 'The date and time at which the recording started.' }),
                ),
                recording_type: t.Optional(
                  t.UnionEnum(
                    [
                      'shared_screen_with_speaker_view(CC)',
                      'shared_screen_with_speaker_view',
                      'shared_screen_with_gallery_view',
                      'active_speaker',
                      'gallery_view',
                      'shared_screen',
                      'audio_only',
                      'audio_transcript',
                      'chat_file',
                      'poll',
                      'host_video',
                      'closed_caption',
                      'timeline',
                      'thumbnail',
                    ],
                    {
                      description:
                        'The recording type. The value of this field can be one of the following:<br>\n* `shared_screen_with_speaker_view(CC)`\n* `shared_screen_with_speaker_view`\n* `shared_screen_with_gallery_view`\n* `shared_screen`\n* `active_speaker`\n* `gallery_view`\n* `audio_only`\n* `audio_transcript`\n* `chat_file`\n* `host_video`\n* `closed_caption`\n* `poll`\n* `timeline`\n* `thumbnail`\n',
                      default: undefined,
                    },
                  ),
                ),
                status: t.Optional(
                  t.UnionEnum(['completed', 'processing'], {
                    description:
                      'The status of the recording, either `completed` or `processing`. ',
                    default: undefined,
                  }),
                ),
              }),
              { description: 'Recording files object' },
            ),
          ),
          start_time: t.Optional(
            t.Date({ description: 'The date and time at which the meeting started.' }),
          ),
          topic: t.Optional(t.String({ description: 'Meeting topic.' })),
          total_size: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The total size of the meeting in bytes.',
            }),
          ),
          uuid: t.Optional(
            t.String({
              description:
                'Universally Unique Identifier of a meeting instance. Each meeting instance will have its own meeting UUID.',
            }),
          ),
        }),
        { description: 'Meetings Object' },
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records returned within a single API call.',
      }),
    ),
    to: t.Optional(
      t.Date({
        description:
          'The end date for the monthly range for which you would like to retrieve recordings. The maximum range can be a month.',
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of records found for this request across all pages.',
      }),
    ),
  }),
  accountSettingsParams: t.Object({ accountId: t.String() }),
  accountSettingsQuery: t.Object({
    option: t.Optional(
      t.UnionEnum(['meeting_authentication', 'recording_authentication'], { default: undefined }),
    ),
    custom_query_fields: t.Optional(t.String()),
  }),
  accountSettingsResponse200: t.Union([
    t.Object(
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
                t.Boolean({
                  description: 'Show the Zoom desktop application when sharing screens. ',
                }),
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
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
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
                  description:
                    'Allow another user to take control of your camera during a meeting.',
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
              p2p_ports: t.Optional(
                t.Boolean({ description: 'Peer to peer listening ports range.' }),
              ),
              polling: t.Optional(
                t.Boolean({ description: 'Add "Polls" to the meeting controls.' }),
              ),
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
                t.Boolean({
                  description: 'Only show the default email when sending email invites.',
                }),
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
                          id: t.Optional(
                            t.String({ description: 'Unique identifier of the file.' }),
                          ),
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
              workplace_by_facebook: t.Optional(
                t.Boolean({ description: 'Workplace by facebook.' }),
              ),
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
                t.Boolean({
                  description: 'Enable meetings to be scheduled using Google Calendar.',
                }),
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
                            description:
                              'Include in-meeting and/or in-webinar audio in the archive.',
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
                            description:
                              'Include in-meeting and/or in-webinar video in the archive.',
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
                t.Boolean({
                  description: 'Allow hosts to record and save the meeting in the cloud.',
                }),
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
                  description:
                    'Allow hosts and participants to record the meeting using a local file.',
                }),
              ),
              prevent_host_access_recording: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                }),
              ),
              record_audio_file: t.Optional(
                t.Boolean({ description: 'Record an audio only file.' }),
              ),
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
                t.Boolean({
                  description: 'Require a passcode to access existing cloud recordings.',
                }),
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
                  description:
                    'Only signed in users with a specified domain can join the meeting. ',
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
                  description:
                    'Require a password for meetings which have already been scheduled\n',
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
                t.Boolean({
                  description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                }),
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
                  description:
                    "Only account administrators can change a user's username and picture.",
                }),
              ),
              hide_billing_info: t.Optional(
                t.Boolean({ description: 'Hide billing information.' }),
              ),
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
                t.Boolean({
                  description: 'Show international numbers link on the invitation email',
                }),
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
              upcoming_meeting_alert: t.Optional(
                t.Boolean({ description: 'Upcoming meeting alert.' }),
              ),
              weekly_system_restart: t.Optional(
                t.Boolean({ description: 'Weekly system restart.' }),
              ),
              zr_post_meeting_feedback: t.Optional(
                t.Boolean({ description: 'Zoom Room post meeting feedback.' }),
              ),
            },
            { description: 'Account Settings: Zoom Rooms.' },
          ),
        ),
      },
      { title: 'Account settings' },
    ),
    t.Union(
      [
        t.Object({
          authentication_options: t.Optional(
            t.Array(
              t.Object({
                default_option: t.Optional(
                  t.Boolean({ description: 'Authentication default option' }),
                ),
                domains: t.Optional(t.String({ description: 'Authentication domians' })),
                id: t.Optional(t.String({ description: 'Authentication id' })),
                name: t.Optional(t.String({ description: 'Authentication name' })),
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
                default_option: t.Optional(
                  t.Boolean({ description: 'Authentication default option' }),
                ),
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
    ),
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
    t.Object(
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
    ),
  ]),
  accountSettingsUpdateParams: t.Object({ accountId: t.String() }),
  accountSettingsUpdateQuery: t.Object({
    option: t.Optional(
      t.UnionEnum(
        ['meeting_authentication', 'recording_authentication', 'security', 'meeting_security'],
        { default: undefined },
      ),
    ),
  }),
  accountSettingsUpdateBody: t.Union([
    t.Object(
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
                t.Boolean({
                  description: 'Show the Zoom desktop application when sharing screens. ',
                }),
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
                  description:
                    'Allow host to split meeting participants into separate, smaller rooms.',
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
                  description:
                    'Allow another user to take control of your camera during a meeting.',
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
              p2p_ports: t.Optional(
                t.Boolean({ description: 'Peer to peer listening ports range.' }),
              ),
              polling: t.Optional(
                t.Boolean({ description: 'Add "Polls" to the meeting controls.' }),
              ),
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
                t.Boolean({
                  description: 'Only show the default email when sending email invites.',
                }),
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
                          id: t.Optional(
                            t.String({ description: 'Unique identifier of the file.' }),
                          ),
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
              workplace_by_facebook: t.Optional(
                t.Boolean({ description: 'Workplace by facebook.' }),
              ),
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
                t.Boolean({
                  description: 'Enable meetings to be scheduled using Google Calendar.',
                }),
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
                            description:
                              'Include in-meeting and/or in-webinar audio in the archive.',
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
                            description:
                              'Include in-meeting and/or in-webinar video in the archive.',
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
                t.Boolean({
                  description: 'Allow hosts to record and save the meeting in the cloud.',
                }),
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
                  description:
                    'Allow hosts and participants to record the meeting using a local file.',
                }),
              ),
              prevent_host_access_recording: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, meeting hosts cannot view their meeting cloud recordings. Only the admins who have recording management privilege can access them.\n',
                }),
              ),
              record_audio_file: t.Optional(
                t.Boolean({ description: 'Record an audio only file.' }),
              ),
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
                t.Boolean({
                  description: 'Require a passcode to access existing cloud recordings.',
                }),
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
                  description:
                    'Only signed in users with a specified domain can join the meeting. ',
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
                  description:
                    'Require a password for meetings which have already been scheduled\n',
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
                t.Boolean({
                  description: 'Use Personal Meeting ID (PMI) when scheduling a meeting\n',
                }),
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
                  description:
                    "Only account administrators can change a user's username and picture.",
                }),
              ),
              hide_billing_info: t.Optional(
                t.Boolean({ description: 'Hide billing information.' }),
              ),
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
                t.Boolean({
                  description: 'Show international numbers link on the invitation email',
                }),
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
              upcoming_meeting_alert: t.Optional(
                t.Boolean({ description: 'Upcoming meeting alert.' }),
              ),
              weekly_system_restart: t.Optional(
                t.Boolean({ description: 'Weekly system restart.' }),
              ),
              zr_post_meeting_feedback: t.Optional(
                t.Boolean({ description: 'Zoom Room post meeting feedback.' }),
              ),
            },
            { description: 'Account Settings: Zoom Rooms.' },
          ),
        ),
      },
      { title: 'Update account settings' },
    ),
    t.Union(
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
    ),
    t.Object(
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
    ),
  ]),
  uploadVBParams: t.Object({ accountId: t.String() }),
  uploadVBBody: t.Form({
    file: t.Optional(t.String({ description: "Provide the file's path here." })),
  }),
  uploadVBResponse201: t.Object({
    id: t.Optional(t.String({ description: 'Unique identifier of the file.' })),
    is_default: t.Optional(
      t.Boolean({
        description: 'Indicates whether or not this file is the default virtual background file.',
      }),
    ),
    name: t.Optional(t.String({ description: 'File name.' })),
    size: t.Optional(t.String({ description: 'File size.' })),
    type: t.Optional(t.String({ description: 'File type.' })),
  }),
  delVBParams: t.Object({ accountId: t.String() }),
  delVBQuery: t.Object({ file_ids: t.Optional(t.String()) }),
  listInternalCalloutCountriesParams: t.Object({ accountId: t.String() }),
  listInternalCalloutCountriesResponse200: t.Object({
    callout_countries: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String({ description: 'Country code.' })),
          id: t.Optional(t.String({ description: 'Two letter country Id.' })),
          name: t.Optional(t.String({ description: 'Name of the country.' })),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records returned.',
      }),
    ),
  }),
  addCalloutCountriesParams: t.Object({ accountId: t.String() }),
  addCalloutCountriesBody: t.Object({
    callout_countries: t.Array(
      t.Object({
        id: t.String({ description: 'Two letter country code of the  call-out country.' }),
      }),
      { minItems: 1, maxItems: 30, description: 'List of callout countries.' },
    ),
  }),
  addCalloutCountriesResponse201: t.Object({
    callout_countries: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String({ description: 'Country code for Phone number.' })),
          id: t.Optional(t.String({ description: 'Country ID.' })),
          name: t.Optional(t.String({ description: 'Name of the country.' })),
        }),
        { description: 'List of Call-out countries.' },
      ),
    ),
  }),
  deleteInternalCallOutCountryParams: t.Object({ accountId: t.String(), countryId: t.String() }),
  deleteInternalCallOutCountryResponse204: t.Unknown(),
  listInternalNumbersParams: t.Object({ accountId: t.String() }),
  listInternalNumbersQuery: t.Object({
    page_size: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    next_page_token: t.Optional(t.String()),
  }),
  listInternalNumbersResponse200: t.Object({
    internal_numbers: t.Optional(
      t.Array(
        t.Object({
          allow_for_external_meetings: t.Optional(
            t.Boolean({
              description: 'Control whether the number can be used to attend 3rd party meetings.',
            }),
          ),
          allow_join: t.Optional(
            t.Boolean({
              description:
                'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
            }),
          ),
          country: t.String({ description: 'Two letter country code of the country.' }),
          display_number: t.String({
            description:
              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
          }),
          labels: t.String({ description: 'A short description for the phone number.' }),
          languages: t.UnionEnum(['en-GB', 'en-US', 'de-DE'], {
            description:
              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
            default: undefined,
          }),
          number: t.String({ description: 'Phone number in E164 format.' }),
          type: t.UnionEnum([0, 1], {
            description:
              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
            default: undefined,
          }),
          visible: t.Optional(
            t.Boolean({
              description:
                'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
            }),
          ),
        }),
      ),
    ),
    next_page_token: t.Optional(
      t.String({
        description:
          'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of records that you specified to get in the response per page.',
        default: 30,
      }),
    ),
    total_records: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of records returned.',
      }),
    ),
  }),
  addInternalNumbersParams: t.Object({ accountId: t.String() }),
  addInternalNumbersBody: t.Object({
    internal_numbers: t.Optional(
      t.Array(
        t.Object({
          allow_for_external_meetings: t.Optional(
            t.Boolean({
              description: 'Control whether the number can be used to attend 3rd party meetings.',
            }),
          ),
          allow_join: t.Optional(
            t.Boolean({
              description:
                'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
            }),
          ),
          country: t.String({ description: 'Two letter country code of the country.' }),
          display_number: t.String({
            description:
              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
          }),
          labels: t.String({ description: 'A short description for the phone number.' }),
          languages: t.UnionEnum(['en-GB', 'en-US', 'de-DE'], {
            description:
              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
            default: undefined,
          }),
          number: t.String({ description: 'Phone number in E164 format.' }),
          type: t.UnionEnum([0, 1], {
            description:
              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
            default: undefined,
          }),
          visible: t.Optional(
            t.Boolean({
              description:
                'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
            }),
          ),
        }),
        { minItems: 1, maxItems: 30 },
      ),
    ),
  }),
  addInternalNumbersResponse201: t.Object({
    internal_numbers: t.Optional(
      t.Array(
        t.Object({
          allow_for_external_meetings: t.Optional(
            t.Boolean({
              description: 'Control whether the number can be used to attend 3rd party meetings.',
            }),
          ),
          allow_join: t.Optional(
            t.Boolean({
              description:
                'Specify whether this number can be used by users to join a meeting or not. <br>\n* `true` : This number can be used to join a meeting. <br>\n*  `false`: This number can not be used to join a meeting. \n\nNote that if the value of `visible` field is set to `true`, the value of this field will always be `true`.',
            }),
          ),
          country: t.String({ description: 'Two letter country code of the country.' }),
          display_number: t.String({
            description:
              'Phone number with display format. For instance, if the value in the number field is `+1888888000`, the value of this field could be `+1 888 888 000`. ',
          }),
          id: t.Optional(t.String({ description: 'Unique identifier of the internal number.' })),
          labels: t.String({ description: 'A short description for the phone number.' }),
          languages: t.UnionEnum(['en-GB', 'en-US', 'de-DE'], {
            description:
              'Specify the language in which this phone number should be displayed. Currently, the only supported languages are `en-GB`, `en-US`, `de-DE`.',
            default: undefined,
          }),
          number: t.String({ description: 'Phone number in E164 format.' }),
          type: t.UnionEnum([0, 1], {
            description:
              'Type of phone number. <br>\nThe value can be one of the following:<br>\n* `0` : toll <br>\n* `1` : tollfree ',
            default: undefined,
          }),
          visible: t.Optional(
            t.Boolean({
              description:
                'Specify whether you want this number to be visible (in Zoom Client and Zoom Portal) to the account users or not. The value could be one of the following:<br>\n* `true`: Make the number visible. <br>\n* `false`: Hide the number.',
            }),
          ),
        }),
      ),
    ),
  }),
  deleteInternalNumberParams: t.Object({ accountId: t.String(), numberId: t.String() }),
  deleteInternalNumberResponse204: t.Unknown(),
  assignSipTrunkNumbersParams: t.Object({ accountId: t.String() }),
  assignSipTrunkNumbersBody: t.Object({
    phone_numbers: t.Optional(
      t.Array(t.String(), { description: 'Phone number(s) to be assigned to the sub account.' }),
    ),
  }),
  assignSipTrunkNumbersResponse201: t.Unknown(),
  deleteAllSipNumbersParams: t.Object({ accountId: t.String() }),
  deleteAllSipNumbersResponse204: t.Unknown(),
  assignSIPConfigParams: t.Object({ accountId: t.String() }),
  assignSIPConfigBody: t.Object({
    enable: t.Optional(
      t.Boolean({
        description:
          'Enable or delete the configuration.<br> The values can be one of the following:<br> `true`: Enable configuration.<br> `false`: Delete configuration',
      }),
    ),
    show_callout_internal_number: t.Optional(
      t.Boolean({
        description:
          "If the value of this option is set to `true`, the call-out numbers provided by the Zoom carrier partners will be displayed in the account's list of available call-out numbers in the Zoom Web Portal and Zoom Client.",
      }),
    ),
    show_zoom_provided_callout_countries: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "If the value of this option is set to `0`, the call-out countries list provided by Zoom will be [displayed](https://support.zoom.us/hc/en-us/articles/200942859-Using-telephone-call-out) in the account's list of available call-out countries. \n\nIf the value of this option is set to `1`, the Zoom provided call-out countries will be hidden from the user's account.<br> \n\nIf the value of this option is set to `2`, all Zoom provided countries will be deleted and only internal countries (provided by carrier partners) will be used.",
      }),
    ),
    show_zoom_provided_numbers: t.Optional(
      t.UnionEnum([0, 1, 2], {
        description:
          "If the value of this option is set to `0`, the numbers provided by Zoom will be displayed in the account's list of available call-out and call-in numbers in the Zoom Web Portal and Zoom Client. \n\nIf the value of this option is set to `1`, the Zoom provided numbers will be shown in the Zoom Web Portal but will not be used unless specified by the user.<br> \n\nIf the value of this option is set to `2`, all Zoom provided numbers will be deleted and only internal numbers (provided by carrier partners) will be used.",
        default: undefined,
      }),
    ),
  }),
  assignSIPConfigResponse204: t.Unknown(),
  listSIPTrunksParams: t.Object({ accountId: t.String() }),
  listSIPTrunksResponse200: t.Object({
    sip_trunks: t.Optional(
      t.Array(
        t.Object({
          dnis: t.Optional(t.String({ description: 'DNIS of the SIP trunk.' })),
          id: t.Optional(t.String({ description: 'Unique identifier of the sip trunk.' })),
          name: t.Optional(t.String({ description: 'Name assigned to the SIP trunk.' })),
          number_prefix: t.Optional(
            t.String({ description: 'Prefix of the SIP Connected Audio phone number.' }),
          ),
          outbound_caller_id: t.Optional(
            t.String({ description: 'Outbound caller Id assigned to the trunk.' }),
          ),
          sip_server_address: t.Optional(
            t.String({ description: 'IP address or domain of the SIP trunk.' }),
          ),
        }),
      ),
    ),
    total_records: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total number of records returned. ' }),
    ),
  }),
  assignSIPTrunksParams: t.Object({ accountId: t.String() }),
  assignSIPTrunksBody: t.Object({
    sip_trunks: t.Optional(
      t.Array(
        t.Object({
          dnis: t.Optional(
            t.String({
              minLength: 5,
              maxLength: 8,
              description:
                'DNIS of the sub account. The prefix of the DNIS (i.e. the first five digits of the DNIS value) must match the DNIS prefix of the master account. To retrieve the DNIS prefix of a master account\'s SIP Trunk, use the List SIP Trunks API and refer to the first five digits in the `dnis` value. \n\nFor example, if the DNIS of the master account is 1888812345, the DNIS of the sub account must comprise of "18888" + "random_number". The maximum allowed length of the DNIS is 8.',
            }),
          ),
          id: t.Optional(
            t.String({
              description:
                'Unique identifier of the SIP trunk that will be assigned to the sub account. The value of this field can be retrieved by listing the SIP Trunks of a master account using List SIP Trunks API.',
            }),
          ),
          outbound_caller_id: t.Optional(
            t.String({ maxLength: 32, description: 'Assign an outbound caller Id to the trunk.' }),
          ),
        }),
        { minItems: 1, maxItems: 30, description: 'Array of one or more SIP Trunk objects. ' },
      ),
    ),
  }),
  assignSIPTrunksResponse201: t.Object({
    sip_trunks: t.Optional(
      t.Array(
        t.Object({
          dnis: t.Optional(
            t.String({ description: 'DNIS - identifier for the SIP trunk enabled account.' }),
          ),
          id: t.Optional(t.String({ description: 'Unique identifier of the SIP trunk.' })),
          name: t.Optional(t.String({ description: 'Name of the SIP trunk.' })),
          number_prefix: t.Optional(
            t.String({
              description:
                'If the value of this field is `"0"`, it means that all the calls will be routed through this special line. All other values indicate the prefix of the phone number.',
            }),
          ),
          sip_server_address: t.Optional(
            t.String({ description: 'IP Address or domain of the SIP trunk.' }),
          ),
        }),
      ),
    ),
  }),
  deleteSIPTrunkParams: t.Object({ accountId: t.String(), trunkId: t.String() }),
  deleteSIPTrunkResponse204: t.Object({}),
  accountTrustedDomainParams: t.Object({ accountId: t.String() }),
  accountTrustedDomainResponse200: t.Object({
    trusted_domains: t.Optional(t.Array(t.String(), { description: 'List of trusted domains' })),
  }),
  switchUserAccountParams: t.Object({ userId: t.String(), accountId: t.String() }),
  switchUserAccountBody: t.Object({
    account_id: t.String({
      description: 'The Account ID of the account to which you would like move the user to.',
    }),
  }),
  switchUserAccountResponse204: t.Unknown(),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
