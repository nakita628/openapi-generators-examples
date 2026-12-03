import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const InvoiceLineItemEntitySchema = z.object({
  amount: z
    .number()
    .meta({ description: 'Invoice line item amount', examples: [1] })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Invoice line item created at date/time',
      examples: ['2000-01-01T01:00:00Z'],
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Invoice line item description',
      examples: ['Service from 2019-01-01 through 2019-12-31'],
    })
    .exactOptional(),
  plan: z
    .string()
    .meta({ description: 'Plan name', examples: ['Premier'] })
    .exactOptional(),
  service_end_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Invoice line item service end date/time',
      examples: ['2000-01-01T01:00:00Z'],
    })
    .exactOptional(),
  service_start_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Invoice line item service start date/time',
      examples: ['2000-01-01T01:00:00Z'],
    })
    .exactOptional(),
  site: z
    .string()
    .meta({ description: 'Site name', examples: ['My site'] })
    .exactOptional(),
  type: z
    .enum([
      'invoice',
      'invoice_adjustment',
      'usage_overage',
      'user_overage',
      'addon_subscription',
      'misc_fee',
      'usage_overage_adjustment',
      'user_overage_adjustment',
      'addon_subscription_adjustment',
      'misc_fee_adjustment',
      'credit_expiration',
    ])
    .meta({ description: 'Invoice line item type', examples: ['invoice'] })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Invoice line item updated date/time',
      examples: ['2000-01-01T01:00:00Z'],
    })
    .exactOptional(),
})

export type InvoiceLineItemEntity = z.infer<typeof InvoiceLineItemEntitySchema>

export const PaymentLineItemEntitySchema = z.object({
  amount: z
    .number()
    .meta({ description: 'Payment line item amount', examples: [1] })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Payment line item created at date/time',
      examples: ['2000-01-01T01:00:00Z'],
    })
    .exactOptional(),
  invoice_id: z
    .int32()
    .meta({ description: 'Invoice ID', examples: [1] })
    .exactOptional(),
  payment_id: z
    .int32()
    .meta({ description: 'Payment ID', examples: [1] })
    .exactOptional(),
})

export type PaymentLineItemEntity = z.infer<typeof PaymentLineItemEntitySchema>

export const AccountLineItemEntitySchema = z
  .object({
    amount: z
      .number()
      .meta({ description: 'Line item amount', examples: [1] })
      .exactOptional(),
    balance: z
      .number()
      .meta({ description: 'Line item balance', examples: [1] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Line item created at', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Line item currency', examples: ['USD'] })
      .exactOptional(),
    download_uri: z
      .string()
      .meta({ description: 'Line item download uri', examples: ['https://url...'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Line item Id', examples: [1] })
      .exactOptional(),
    invoice_line_items: z
      .array(InvoiceLineItemEntitySchema)
      .meta({ description: 'Associated invoice line items', examples: [[null]] })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'Line item payment method', examples: ['paypal'] })
      .exactOptional(),
    payment_line_items: z
      .array(PaymentLineItemEntitySchema)
      .meta({ description: 'Associated payment line items', examples: [[null]] })
      .exactOptional(),
    payment_reversed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date/time payment was reversed if applicable',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    payment_type: z
      .string()
      .meta({ description: 'Type of payment if applicable', examples: ['example'] })
      .exactOptional(),
    site_name: z
      .string()
      .meta({ description: 'Site name this line item is for', examples: ['My Site'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type of line item, either payment or invoice', examples: ['invoice'] })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Line item updated at', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
  })
  .meta({ description: 'List Payments' })

export type AccountLineItemEntity = z.infer<typeof AccountLineItemEntitySchema>

export const ActionEntitySchema = z
  .object({
    action: z
      .enum([
        'create',
        'read',
        'update',
        'destroy',
        'move',
        'login',
        'failedlogin',
        'copy',
        'user_create',
        'user_update',
        'user_destroy',
        'group_create',
        'group_update',
        'group_destroy',
        'permission_create',
        'permission_destroy',
        'api_key_create',
        'api_key_update',
        'api_key_destroy',
      ])
      .meta({ description: 'Type of action', examples: ['create'] })
      .exactOptional(),
    destination: z
      .string()
      .meta({
        description: 'The destination path for this action, if applicable',
        examples: ['/to_path'],
      })
      .exactOptional(),
    display: z
      .string()
      .meta({
        description: 'Friendly displayed output',
        examples: ['Actual text of the action here.'],
      })
      .exactOptional(),
    failure_type: z
      .enum([
        'expired_trial',
        'account_overdue',
        'locked_out',
        'ip_mismatch',
        'password_mismatch',
        'site_mismatch',
        'username_not_found',
        'none',
        'no_ftp_permission',
        'no_web_permission',
        'no_directory',
        'errno_enoent',
        'no_sftp_permission',
        'no_dav_permission',
        'no_restapi_permission',
        'key_mismatch',
        'region_mismatch',
        'expired_access',
        'desktop_ip_mismatch',
        'desktop_api_key_not_used_quickly_enough',
        'disabled',
        'country_mismatch',
      ])
      .meta({
        description:
          'Failure type.  If action was a user login or session failure, why did it fail?',
        examples: ['none'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Action ID', examples: [1] })
      .exactOptional(),
    interface: z
      .enum([
        'web',
        'ftp',
        'robot',
        'jsapi',
        'webdesktopapi',
        'sftp',
        'dav',
        'desktop',
        'restapi',
        'scim',
        'office',
        'mobile',
        'as2',
        'inbound_email',
        'remote',
      ])
      .meta({ description: 'Interface on which this action occurred.', examples: ['web'] })
      .exactOptional(),
    ip: z
      .string()
      .meta({ description: 'IP Address that performed this action', examples: ['192.283.128.182'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path', examples: ['path'] })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description: 'The source path for this action, if applicable',
        examples: ['/from_path'],
      })
      .exactOptional(),
    targets: z
      .array(z.object({}).meta({ examples: [[]] }))
      .meta({ description: 'Targets', examples: [[]] })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'User ID', examples: [1] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Username', examples: ['user'] })
      .exactOptional(),
    when: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Action occurrence date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
  })
  .meta({ description: 'List site full action history.' })

export type ActionEntity = z.infer<typeof ActionEntitySchema>

export const ActionNotificationExportEntitySchema = z
  .object({
    end_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'End date/time of export range.', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    export_version: z
      .string()
      .meta({
        description: 'Version of the underlying records for the export.',
        examples: ['example'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'History Export ID', examples: [1] })
      .exactOptional(),
    query_folder: z
      .string()
      .meta({
        description: 'Return notifications that were triggered by actions in this folder.',
        examples: ['MyFolder'],
      })
      .exactOptional(),
    query_message: z
      .string()
      .meta({
        description: 'Error message associated with the request, if any.',
        examples: ['Connection Refused'],
      })
      .exactOptional(),
    query_path: z
      .string()
      .meta({
        description: 'Return notifications that were triggered by actions on this specific path.',
        examples: ['MyFile.txt'],
      })
      .exactOptional(),
    query_request_method: z
      .string()
      .meta({ description: 'The HTTP request method used by the webhook.', examples: ['GET'] })
      .exactOptional(),
    query_request_url: z
      .string()
      .meta({ description: 'The target webhook URL.', examples: ['http://example.com/webhook'] })
      .exactOptional(),
    query_status: z
      .string()
      .meta({
        description: 'The HTTP status returned from the server in response to the webhook request.',
        examples: ['200'],
      })
      .exactOptional(),
    query_success: z
      .boolean()
      .meta({
        description:
          'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
        examples: [true],
      })
      .exactOptional(),
    results_url: z
      .string()
      .meta({
        description:
          'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
        examples: ['https://files.com/action_notification_results.csv'],
      })
      .exactOptional(),
    start_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start date/time of export range.', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Status of export.  Valid values: `building`, `ready`, or `failed`',
        examples: ['ready'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Show Action Notification Export' })

export type ActionNotificationExportEntity = z.infer<typeof ActionNotificationExportEntitySchema>

export const ActionNotificationExportResultEntitySchema = z
  .object({
    created_at: z
      .int32()
      .meta({ description: 'When the notification was sent.', examples: [1] })
      .exactOptional(),
    folder: z
      .string()
      .meta({
        description: 'The folder associated with the triggering action for this notification.',
        examples: ['MyFolder'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Notification ID', examples: [1] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A message indicating the overall status of the webhook notification.',
        examples: ['Success'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'The path to the actual file that triggered this notification.',
        examples: ['MyFolder/MyFile.txt'],
      })
      .exactOptional(),
    request_headers: z
      .string()
      .meta({
        description: 'A JSON-encoded string with headers that were sent with the webhook.',
        examples: ['{"User-Agent":"Files.com Webhook"}'],
      })
      .exactOptional(),
    request_method: z
      .string()
      .meta({ description: 'The HTTP verb used to perform the webhook.', examples: ['GET'] })
      .exactOptional(),
    request_url: z
      .string()
      .meta({
        description: 'The webhook request URL.',
        examples: ['www.example.com/webhook_receiver'],
      })
      .exactOptional(),
    status: z
      .int32()
      .meta({ description: 'HTTP status code returned in the webhook response.', examples: [200] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({
        description: '`true` if the webhook succeeded by receiving a 200 or 204 response.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Action Notification Export Results' })

export type ActionNotificationExportResultEntity = z.infer<
  typeof ActionNotificationExportResultEntitySchema
>

export const ApiKeyEntitySchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time which API Key was created', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'User-supplied description of API key.', examples: ['example'] })
      .exactOptional(),
    descriptive_label: z
      .string()
      .meta({
        description:
          'Unique label that describes this API key.  Useful for external systems where you may have API keys from multiple accounts and want a human-readable label for each key.',
        examples: ['Site-wide API key for https://site.files.com/ (key ID #1)'],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'API Key ID', examples: [1] })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'API Key actual key string', examples: ['[key]'] })
      .exactOptional(),
    last_use_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "API Key last used - note this value is only updated once per 3 hour period, so the 'actual' time of last use may be up to 3 hours later than this timestamp.",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Internal name for the API Key.  For your use.',
        examples: ['My Main API Key'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path restriction for this api key.', examples: ['shared/docs'] })
      .exactOptional(),
    permission_set: z
      .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
      .meta({
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        examples: ['full'],
      })
      .exactOptional(),
    platform: z
      .string()
      .meta({
        description: 'If this API key represents a Desktop app, what platform was it created on?',
        examples: ['win32'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL for API host.', examples: ['example'] })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({
        description: 'User ID for the owner of this API Key.  May be blank for Site-wide API Keys.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Api Keys' })

export type ApiKeyEntity = z.infer<typeof ApiKeyEntitySchema>

export const AppEntitySchema = z
  .object({
    app_type: z
      .enum(['sdk', 'sso', 'remote_server', 'folder_behavior', 'client_app', 'app_integration'])
      .meta({ description: 'The type of the App', examples: ['example'] })
      .exactOptional(),
    documentation_links: z
      .object({})
      .meta({
        description: 'Collection of named links to documentation',
        examples: [{ 'Important Info': 'http://files.test/learn-more' }],
      })
      .exactOptional(),
    extended_description: z
      .string()
      .meta({ description: 'Long form description of the App', examples: ['example'] })
      .exactOptional(),
    external_homepage_url: z
      .string()
      .meta({ description: 'Link to external homepage', examples: ['example'] })
      .exactOptional(),
    featured: z
      .boolean()
      .meta({ description: 'Is featured on the App listing?', examples: [true] })
      .exactOptional(),
    folder_behavior_type: z
      .enum([
        'webhook',
        'file_expiration',
        'auto_encrypt',
        'lock_subfolders',
        'storage_region',
        'serve_publicly',
        'create_user_folders',
        'remote_server_sync',
        'inbox',
        'append_timestamp',
        'limit_file_extensions',
        'limit_file_regex',
        'amazon_sns',
        'watermark',
        'remote_server_mount',
        'slack_webhook',
        'auto_decrypt',
        'override_upload_filename',
      ])
      .meta({ description: 'Associated Folder Behavior type, if any', examples: ['example'] })
      .exactOptional(),
    icon_url: z
      .string()
      .meta({ description: 'App icon', examples: ['example'] })
      .exactOptional(),
    logo_thumbnail_url: z
      .string()
      .meta({ description: 'Logo thumbnail for the App', examples: ['example'] })
      .exactOptional(),
    logo_url: z
      .string()
      .meta({ description: 'Full size logo for the App', examples: ['example'] })
      .exactOptional(),
    marketing_youtube_url: z
      .string()
      .meta({ description: 'Marketing video page', examples: ['example'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the App', examples: ['example'] })
      .exactOptional(),
    remote_server_type: z
      .enum([
        'ftp',
        'sftp',
        's3',
        'google_cloud_storage',
        'webdav',
        'wasabi',
        'backblaze_b2',
        'one_drive',
        'rackspace',
        'box',
        'dropbox',
        'google_drive',
        'azure',
        'sharepoint',
        's3_compatible',
        'azure_files',
        'files_agent',
        'filebase',
      ])
      .meta({ description: 'Associated Remote Server type, if any', examples: ['example'] })
      .exactOptional(),
    screenshot_list_urls: z
      .array(z.string().meta({ examples: [['example']] }))
      .meta({ description: 'Screenshots of the App', examples: [['example']] })
      .exactOptional(),
    short_description: z
      .string()
      .meta({ description: 'Short description of the App', examples: ['example'] })
      .exactOptional(),
    sso_strategy_type: z
      .enum([
        'google',
        'auth0',
        'okta',
        'atlassian',
        'azure',
        'box',
        'dropbox',
        'slack',
        '_unused_ubuntu',
        'onelogin',
        'saml',
        'idaptive',
        'ldap',
        'scim',
      ])
      .meta({ description: 'Associated SSO Strategy type, if any', examples: ['example'] })
      .exactOptional(),
    tutorial_youtube_url: z
      .string()
      .meta({ description: 'Tutorial video page', examples: ['example'] })
      .exactOptional(),
  })
  .meta({ description: 'List Apps' })

export type AppEntity = z.infer<typeof AppEntitySchema>

export const As2IncomingMessageEntitySchema = z
  .object({
    activity_log: z
      .string()
      .meta({ description: 'JSON Structure of the activity log.', examples: ['example'] })
      .exactOptional(),
    as2_from: z
      .string()
      .meta({ description: 'AS2 FROM header of message', examples: ['example'] })
      .exactOptional(),
    as2_partner_id: z
      .int32()
      .meta({ description: 'Id of the AS2 Partner associated with this message.', examples: [1] })
      .exactOptional(),
    as2_station_id: z
      .int32()
      .meta({ description: 'Id of the AS2 Station associated with this message.', examples: [1] })
      .exactOptional(),
    as2_to: z
      .string()
      .meta({ description: 'AS2 TO header of message', examples: ['example'] })
      .exactOptional(),
    attachment_filename: z
      .string()
      .meta({ description: 'Filename of the file being received.', examples: ['example'] })
      .exactOptional(),
    body_size: z
      .string()
      .meta({ description: 'Encrypted Payload Body Size', examples: ['example'] })
      .exactOptional(),
    content_type: z
      .string()
      .meta({ description: 'Content Type header of the incoming message.', examples: ['example'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Message creation date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    date: z
      .string()
      .meta({ description: 'Date Header', examples: ['example'] })
      .exactOptional(),
    encrypted_uri: z
      .string()
      .meta({
        description: 'URL to download the encrypted signed smime that is to sent as AS2 body',
        examples: ['example'],
      })
      .exactOptional(),
    hex_recipient_serial: z
      .string()
      .meta({
        description:
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial in hex format.",
        examples: ['A5:EB:C1:95:DC:D8:2B:E7'],
      })
      .exactOptional(),
    http_headers: z
      .object({})
      .meta({
        description: 'HTTP Headers sent with this message.',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    http_response_code: z
      .string()
      .meta({ description: 'HTTP Response Code sent for this message', examples: ['example'] })
      .exactOptional(),
    http_response_headers: z
      .object({})
      .meta({
        description: 'HTTP Headers sent for this message.',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Id of the AS2 Partner.', examples: [1] })
      .exactOptional(),
    ip: z
      .string()
      .meta({ description: 'IP Address of the Sender', examples: ['example'] })
      .exactOptional(),
    mdn_response_uri: z
      .string()
      .meta({ description: 'URL to download the http response body', examples: ['example'] })
      .exactOptional(),
    message_decrypted: z
      .boolean()
      .meta({ description: 'Message decrypted successfully?', examples: [true] })
      .exactOptional(),
    message_id: z
      .string()
      .meta({ description: 'AS2 Message Id', examples: ['example'] })
      .exactOptional(),
    message_mdn_returned: z
      .boolean()
      .meta({ description: 'MDN returned?', examples: [true] })
      .exactOptional(),
    message_processing_success: z
      .boolean()
      .meta({ description: 'Message processed successfully?', examples: [true] })
      .exactOptional(),
    message_received: z
      .boolean()
      .meta({ description: 'Message body received?', examples: [true] })
      .exactOptional(),
    message_signature_verified: z
      .boolean()
      .meta({ description: 'Message signature verified?', examples: [true] })
      .exactOptional(),
    mic: z
      .string()
      .meta({ description: 'AS2 Message Integrity Check', examples: ['example'] })
      .exactOptional(),
    mic_algo: z
      .string()
      .meta({ description: 'AS2 Message Integrity Check Algorithm Used', examples: ['example'] })
      .exactOptional(),
    processing_result: z
      .enum([
        'not_started',
        'unable_to_find_station',
        'unable_to_find_partner',
        'unable_to_validate_signature',
        'decrypt_fail',
        'file_save_fail',
        'success',
      ])
      .meta({ description: 'Result of processing.', examples: ['example'] })
      .exactOptional(),
    processing_result_description: z
      .string()
      .meta({ description: 'Result of processing description.', examples: ['example'] })
      .exactOptional(),
    raw_uri: z
      .string()
      .meta({ description: 'URL to download the original file contents', examples: ['example'] })
      .exactOptional(),
    recipient_issuer: z
      .string()
      .meta({
        description:
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s issuer",
        examples: ['example'],
      })
      .exactOptional(),
    recipient_serial: z
      .string()
      .meta({
        description:
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial",
        examples: ['example'],
      })
      .exactOptional(),
    smime_signed_uri: z
      .string()
      .meta({
        description: 'URL to download the file contents as smime with signature',
        examples: ['example'],
      })
      .exactOptional(),
    smime_uri: z
      .string()
      .meta({
        description: 'URL to download the file contents encoded as smime',
        examples: ['example'],
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'AS2 Subject Header', examples: ['example'] })
      .exactOptional(),
    uuid: z
      .string()
      .meta({ description: 'UUID assigned to this message.', examples: ['example'] })
      .exactOptional(),
  })
  .meta({ description: 'List As2 Incoming Messages' })

export type As2IncomingMessageEntity = z.infer<typeof As2IncomingMessageEntitySchema>

export const As2OutgoingMessageEntitySchema = z
  .object({
    activity_log: z
      .string()
      .meta({ description: 'JSON Structure of the activity log.', examples: ['example'] })
      .exactOptional(),
    as2_from: z
      .string()
      .meta({ description: 'AS2 FROM', examples: ['example'] })
      .exactOptional(),
    as2_partner_id: z
      .int32()
      .meta({ description: 'Id of the AS2 Partner associated with this message.', examples: [1] })
      .exactOptional(),
    as2_station_id: z
      .int32()
      .meta({ description: 'Id of the AS2 Station associated with this message.', examples: [1] })
      .exactOptional(),
    as2_to: z
      .string()
      .meta({ description: 'AS2 TO', examples: ['example'] })
      .exactOptional(),
    attachment_filename: z
      .string()
      .meta({ description: 'Filename of the file being sent.', examples: ['example'] })
      .exactOptional(),
    body_size: z
      .string()
      .meta({ description: 'Encrypted Payload Body Size', examples: ['example'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Message creation date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    date: z
      .string()
      .meta({ description: 'Date Header', examples: ['example'] })
      .exactOptional(),
    encrypted_uri: z
      .string()
      .meta({
        description: 'URL to download the encrypted signed smime that is to sent as AS2 body',
        examples: ['example'],
      })
      .exactOptional(),
    http_headers: z
      .object({})
      .meta({
        description: 'HTTP Headers sent with this message.',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    http_response_code: z
      .string()
      .meta({ description: 'HTTP Response Code received for this message', examples: ['example'] })
      .exactOptional(),
    http_response_headers: z
      .object({})
      .meta({
        description: 'HTTP Headers received for this message.',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    http_transmission_duration: z
      .number()
      .meta({ description: 'HTTP transmission duration in seceonds', examples: [1] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Id of the AS2 Partner.', examples: [1] })
      .exactOptional(),
    mdn_message_id_matched: z
      .boolean()
      .meta({ description: 'MDN message id matched?', examples: [true] })
      .exactOptional(),
    mdn_mic_matched: z
      .boolean()
      .meta({ description: 'MDN MIC matched?', examples: [true] })
      .exactOptional(),
    mdn_processing_success: z
      .boolean()
      .meta({ description: 'MDN disposition indicate a successful processing?', examples: [true] })
      .exactOptional(),
    mdn_received: z
      .boolean()
      .meta({ description: 'Did the partner give a response body?', examples: [true] })
      .exactOptional(),
    mdn_response_uri: z
      .string()
      .meta({ description: 'URL to download the http response body', examples: ['example'] })
      .exactOptional(),
    mdn_signature_verified: z
      .boolean()
      .meta({ description: 'MDN signature verified?', examples: [true] })
      .exactOptional(),
    mdn_valid: z
      .boolean()
      .meta({ description: 'Is the response in MDN format?', examples: [true] })
      .exactOptional(),
    message_id: z
      .string()
      .meta({ description: 'AS2 Message Id', examples: ['example'] })
      .exactOptional(),
    mic: z
      .string()
      .meta({ description: 'AS2 Message Integrity Check SHA1', examples: ['example'] })
      .exactOptional(),
    mic_sha_256: z
      .string()
      .meta({ description: 'AS2 Message Integrity Check SHA256', examples: ['example'] })
      .exactOptional(),
    processing_result: z
      .enum([
        'not_started',
        'send_failed',
        'send_success',
        'send_success_mdn_invalid',
        'send_success_mic_mismatch',
        'send_success_message_id_mismatch',
        'send_success_signature_mismatch',
        'send_success_processing_failure',
        'send_failed_unknown_host',
        'send_failed_bad_http_response_code',
        'send_failed_ssl_error',
        'send_failed_connection_refused',
      ])
      .meta({ description: 'Result of processing.', examples: ['example'] })
      .exactOptional(),
    processing_result_description: z
      .string()
      .meta({ description: 'Result of processing description.', examples: ['example'] })
      .exactOptional(),
    raw_uri: z
      .string()
      .meta({ description: 'URL to download the original file contents', examples: ['example'] })
      .exactOptional(),
    smime_signed_uri: z
      .string()
      .meta({
        description: 'URL to download the file contents as smime with signature',
        examples: ['example'],
      })
      .exactOptional(),
    smime_uri: z
      .string()
      .meta({
        description: 'URL to download the file contents encoded as smime',
        examples: ['example'],
      })
      .exactOptional(),
    uuid: z
      .string()
      .meta({ description: 'UUID assigned to this message.', examples: ['example'] })
      .exactOptional(),
  })
  .meta({ description: 'List As2 Outgoing Messages' })

export type As2OutgoingMessageEntity = z.infer<typeof As2OutgoingMessageEntitySchema>

export const As2PartnerEntitySchema = z
  .object({
    as2_station_id: z
      .int32()
      .meta({ description: 'Id of the AS2 Station associated with this partner.', examples: [1] })
      .exactOptional(),
    hex_public_certificate_serial: z
      .string()
      .meta({
        description: 'Serial of public certificate used for message security in hex format.',
        examples: ['A5:EB:C1:95:DC:D8:2B:E7'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Id of the AS2 Partner.', examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The partner's formal AS2 name.", examples: ['AS2 Partner Name'] })
      .exactOptional(),
    public_certificate_issuer: z
      .string()
      .meta({
        description: 'Issuer of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_md5: z
      .string()
      .meta({
        description: 'MD5 hash of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_not_after: z
      .string()
      .meta({
        description: 'Not after value of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_not_before: z
      .string()
      .meta({
        description: 'Not before value of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_serial: z
      .string()
      .meta({
        description: 'Serial of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_subject: z
      .string()
      .meta({
        description: 'Subject of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    server_certificate: z
      .enum(['require_match', 'allow_any'])
      .meta({
        description: 'Remote server certificate security setting',
        examples: ['require_match'],
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'Public URI for sending AS2 message to.', examples: ['example'] })
      .exactOptional(),
  })
  .meta({ description: 'Create As2 Partner' })

export type As2PartnerEntity = z.infer<typeof As2PartnerEntitySchema>

export const As2StationEntitySchema = z
  .object({
    domain: z
      .string()
      .meta({ description: "The station's AS2 domain name.", examples: ['domain.test'] })
      .exactOptional(),
    hex_public_certificate_serial: z
      .string()
      .meta({
        description: 'Serial of public certificate used for message security in hex format.',
        examples: ['A5:EB:C1:95:DC:D8:2B:E7'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Id of the AS2 Station.', examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The station's formal AS2 name.", examples: ['AS2 Station Name'] })
      .exactOptional(),
    private_key_md5: z
      .string()
      .meta({
        description: 'MD5 hash of private key used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    private_key_password_md5: z
      .string()
      .meta({
        description: 'MD5 hash of private key password used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_issuer: z
      .string()
      .meta({
        description: 'Issuer of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_md5: z
      .string()
      .meta({
        description: 'MD5 hash of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_not_after: z
      .string()
      .meta({
        description: 'Not after value of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_not_before: z
      .string()
      .meta({
        description: 'Not before value of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_serial: z
      .string()
      .meta({
        description: 'Serial of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    public_certificate_subject: z
      .string()
      .meta({
        description: 'Subject of public certificate used for message security.',
        examples: ['example'],
      })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'Public URI for sending AS2 message to.', examples: ['example'] })
      .exactOptional(),
  })
  .meta({ description: 'Create As2 Station' })

export type As2StationEntity = z.infer<typeof As2StationEntitySchema>

export const AutoEntitySchema = z.object({ dynamic: z.object({}).exactOptional() })

export type AutoEntity = z.infer<typeof AutoEntitySchema>

export const AutomationEntitySchema = z
  .object({
    automation: z
      .enum([
        'create_folder',
        'request_file',
        'request_move',
        'copy_newest_file',
        'delete_file',
        'copy_file',
        'move_file',
        'as2_send',
        'run_sync',
      ])
      .meta({ description: 'Automation type', examples: ['create_folder'] })
      .exactOptional(),
    deleted: z
      .boolean()
      .meta({ description: 'Indicates if the automation has been deleted.', examples: [true] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description for the this Automation.', examples: ['example'] })
      .exactOptional(),
    destination_replace_from: z
      .string()
      .meta({
        description:
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
        examples: ['example'],
      })
      .exactOptional(),
    destination_replace_to: z
      .string()
      .meta({
        description:
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
        examples: ['example'],
      })
      .exactOptional(),
    destinations: z
      .array(z.string().meta({ examples: [['destination']] }))
      .meta({ description: 'Destination Path', examples: [['destination']] })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: 'If true, this automation will not run.', examples: [true] })
      .exactOptional(),
    group_ids: z
      .array(z.int32().meta({ examples: [[1, 2]] }))
      .meta({
        description: 'IDs of Groups for the Automation (i.e. who to Request File from)',
        examples: [[1, 2]],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Automation ID', examples: [1] })
      .exactOptional(),
    interval: z
      .string()
      .meta({
        description:
          'If trigger is `daily`, this specifies how often to run this automation.  One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
        examples: ['week'],
      })
      .exactOptional(),
    last_modified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Time when automation was last modified. Does not change for name or description updates.',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name for this automation.', examples: ['example'] })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'Path on which this Automation runs.  Supports globs.',
        examples: ['example'],
      })
      .exactOptional(),
    schedule: z
      .object({})
      .meta({
        description:
          'If trigger is `custom_schedule`, Custom schedule description for when the automation should be run.',
        examples: ['example'],
      })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'Source Path', examples: ['example'] })
      .exactOptional(),
    sync_ids: z
      .array(z.int32().meta({ examples: [[1, 2]] }))
      .meta({
        description: 'IDs of remote sync folder behaviors to run by this Automation',
        examples: [[1, 2]],
      })
      .exactOptional(),
    trigger: z
      .enum(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action'])
      .meta({
        description:
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        examples: ['realtime'],
      })
      .exactOptional(),
    trigger_actions: z
      .array(z.string().meta({ examples: [['create']] }))
      .meta({
        description:
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
        examples: [['create']],
      })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: "User ID of the Automation's creator.", examples: [1] })
      .exactOptional(),
    user_ids: z
      .array(z.int32().meta({ examples: [[1, 2]] }))
      .meta({
        description: 'IDs of Users for the Automation (i.e. who to Request File from)',
        examples: [[1, 2]],
      })
      .exactOptional(),
    value: z
      .object({})
      .meta({
        description: 'A Hash of attributes specific to the automation type.',
        examples: [{ limit: '1' }],
      })
      .exactOptional(),
    webhook_url: z
      .string()
      .meta({
        description:
          'If trigger is `webhook`, this is the URL of the webhook to trigger the Automation.',
        examples: ['https://app.files.com/api/webhooks/abc123'],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Automations' })

export type AutomationEntity = z.infer<typeof AutomationEntitySchema>

export const AutomationRunEntitySchema = z
  .object({
    automation_id: z
      .int32()
      .meta({ description: 'ID of the associated Automation.', examples: [1] })
      .exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Automation run completion/failure date/time.',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Automation run start date/time.', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'ID.', examples: [1] })
      .exactOptional(),
    status: z
      .enum(['running', 'success', 'partial_failure', 'failure', 'skipped'])
      .meta({
        description:
          'The success status of the AutomationRun. One of `running`, `success`, `partial_failure`, or `failure`.',
        examples: ['success'],
      })
      .exactOptional(),
    status_messages_url: z
      .string()
      .meta({
        description: 'Link to status messages log file.',
        examples: ['https://www.example.com/log_file.txt'],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Automation Runs' })

export type AutomationRunEntity = z.infer<typeof AutomationRunEntitySchema>

export const BandwidthSnapshotEntitySchema = z
  .object({
    bytes_received: z
      .number()
      .meta({ description: 'Site bandwidth report bytes received', examples: [1] })
      .exactOptional(),
    bytes_sent: z
      .number()
      .meta({ description: 'Site bandwidth report bytes sent', examples: [1] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Site bandwidth ID', examples: [1] })
      .exactOptional(),
    logged_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Time the site bandwidth report was logged',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    requests_get: z
      .number()
      .meta({ description: 'Site bandwidth report get requests', examples: [1] })
      .exactOptional(),
    requests_other: z
      .number()
      .meta({ description: 'Site bandwidth report other requests', examples: [1] })
      .exactOptional(),
    requests_put: z
      .number()
      .meta({ description: 'Site bandwidth report put requests', examples: [1] })
      .exactOptional(),
    sync_bytes_received: z
      .number()
      .meta({ description: 'Site sync bandwidth report bytes received', examples: [1] })
      .exactOptional(),
    sync_bytes_sent: z
      .number()
      .meta({ description: 'Site sync bandwidth report bytes sent', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'List Bandwidth Snapshots' })

export type BandwidthSnapshotEntity = z.infer<typeof BandwidthSnapshotEntitySchema>

export const BehaviorEntitySchema = z
  .object({
    attachment_url: z
      .string()
      .meta({ description: 'URL for attached file', examples: ['example'] })
      .exactOptional(),
    behavior: z
      .string()
      .meta({ description: 'Behavior type.', examples: ['webhook'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description for this behavior.', examples: ['example'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Folder behavior ID', examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name for this behavior.', examples: ['example'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path', examples: ['example'] })
      .exactOptional(),
    value: z
      .object({})
      .meta({
        description:
          'Settings for this behavior.  See the section above for an example value to provide here.  Formatting is different for each Behavior type.  May be sent as nested JSON or a single JSON-encoded string.  If using XML encoding for the API call, this data must be sent as a JSON-encoded string.',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Behaviors' })

export type BehaviorEntity = z.infer<typeof BehaviorEntitySchema>

export const BundleRegistrationEntitySchema = z
  .object({
    bundle_code: z
      .string()
      .meta({ description: 'Bundle URL code', examples: ['example'] })
      .exactOptional(),
    bundle_id: z
      .int32()
      .meta({ description: 'Id of associated bundle', examples: [1] })
      .exactOptional(),
    bundle_recipient_id: z
      .int32()
      .meta({ description: 'Id of associated bundle recipient', examples: [1] })
      .exactOptional(),
    clickwrap_body: z
      .string()
      .meta({
        description: 'Clickwrap text that was shown to the registrant',
        examples: ['example'],
      })
      .exactOptional(),
    code: z
      .string()
      .meta({ description: 'Registration cookie code', examples: ['abc123'] })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: 'Registrant company name', examples: ['Action Verb'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Registration creation date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Registrant email address', examples: ['john.doe@files.com'] })
      .exactOptional(),
    form_field_data: z
      .object({})
      .meta({
        description: 'Data for form field set with form field ids as keys and user data as values',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    form_field_set_id: z
      .int32()
      .meta({ description: 'Id of associated form field set', examples: [1] })
      .exactOptional(),
    inbox_code: z
      .string()
      .meta({
        description: 'InboxRegistration cookie code, if there is an associated InboxRegistration',
        examples: ['abc123'],
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({ description: 'Registrant IP Address', examples: ['10.1.1.1'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Registrant name', examples: ['account'] })
      .exactOptional(),
  })
  .meta({ description: 'List Bundle Registrations' })

export type BundleRegistrationEntity = z.infer<typeof BundleRegistrationEntitySchema>

export const BundleDownloadEntitySchema = z
  .object({
    bundle_registration: BundleRegistrationEntitySchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Download date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    download_method: z
      .enum(['file', 'full_zip'])
      .meta({ description: 'Download method (file or full_zip)', examples: ['file'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Download path', examples: ['a/b/test.txt'] })
      .exactOptional(),
  })
  .meta({ description: 'List Bundle Downloads' })

export type BundleDownloadEntity = z.infer<typeof BundleDownloadEntitySchema>

export const FormFieldEntitySchema = z.object({
  default_option: z
    .string()
    .meta({ description: 'Default option for radio and dropdown', examples: ['red'] })
    .exactOptional(),
  field_type: z
    .enum(['text', 'text_area', 'dropdown', 'radio'])
    .meta({ description: 'Type of Field', examples: ['text'] })
    .exactOptional(),
  form_field_set_id: z
    .int32()
    .meta({ description: 'Form field set id', examples: [1] })
    .exactOptional(),
  help_text: z
    .string()
    .meta({ description: 'Help text to be displayed', examples: ['Help Text'] })
    .exactOptional(),
  id: z
    .int32()
    .meta({ description: 'Form field id', examples: [1] })
    .exactOptional(),
  label: z
    .string()
    .meta({ description: 'Label to be displayed', examples: ['Sample Label'] })
    .exactOptional(),
  options_for_select: z
    .array(z.string().meta({ examples: [['red', 'green', 'blue']] }))
    .meta({
      description: 'Options to display for radio and dropdown',
      examples: [['red', 'green', 'blue']],
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({ description: 'Is this a required field?', examples: [true] })
    .exactOptional(),
})

export type FormFieldEntity = z.infer<typeof FormFieldEntitySchema>

export const FormFieldSetEntitySchema = z
  .object({
    form_fields: z
      .array(FormFieldEntitySchema)
      .meta({ description: 'Associated form fields', examples: [[null]] })
      .exactOptional(),
    form_layout: z
      .array(z.int32().meta({ examples: [[1, 2, 3, 4]] }))
      .meta({ description: 'Layout of the form', examples: [[1, 2, 3, 4]] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Form field set id', examples: [1] })
      .exactOptional(),
    skip_company: z
      .boolean()
      .meta({
        description:
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing company',
        examples: [true],
      })
      .exactOptional(),
    skip_email: z
      .boolean()
      .meta({
        description:
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing email',
        examples: [true],
      })
      .exactOptional(),
    skip_name: z
      .boolean()
      .meta({
        description:
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing name',
        examples: [true],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Title to be displayed', examples: ['Sample Form Title'] })
      .exactOptional(),
  })
  .meta({ description: 'List Form Field Sets' })

export type FormFieldSetEntity = z.infer<typeof FormFieldSetEntitySchema>

export const ImageEntitySchema = z.object({
  name: z
    .string()
    .meta({ description: 'Image name', examples: ['My logo'] })
    .exactOptional(),
  uri: z
    .string()
    .meta({ description: 'Image URI', examples: ['https://mysite.files.com/.../my_image.png'] })
    .exactOptional(),
})

export type ImageEntity = z.infer<typeof ImageEntitySchema>

export const BundleEntitySchema = z
  .object({
    clickwrap_body: z
      .string()
      .meta({
        description: 'Legal text that must be agreed to prior to accessing Bundle.',
        examples: ['[Legal text]'],
      })
      .exactOptional(),
    clickwrap_id: z
      .int32()
      .meta({ description: 'ID of the clickwrap to use with this bundle.', examples: [1] })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description: 'Bundle code.  This code forms the end part of the Public URL.',
        examples: ['abc123'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Bundle created at date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Public description',
        examples: ['The public description of the bundle.'],
      })
      .exactOptional(),
    dont_separate_submissions_by_folder: z
      .boolean()
      .meta({
        description:
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
        examples: [true],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Bundle expiration date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    form_field_set: FormFieldSetEntitySchema.exactOptional(),
    has_inbox: z
      .boolean()
      .meta({ description: 'Does this bundle have an associated inbox?', examples: [true] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Bundle ID', examples: [1] })
      .exactOptional(),
    inbox_id: z
      .int32()
      .meta({ description: 'ID of the associated inbox, if available.', examples: [1] })
      .exactOptional(),
    max_uses: z
      .int32()
      .meta({ description: 'Maximum number of times bundle can be accessed', examples: [1] })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'Bundle internal note', examples: ['The internal note on the bundle.'] })
      .exactOptional(),
    password_protected: z
      .boolean()
      .meta({ description: 'Is this bundle password protected?' })
      .exactOptional(),
    path_template: z
      .string()
      .meta({
        description:
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
        examples: ['{{name}}_{{ip}}'],
      })
      .exactOptional(),
    paths: z
      .array(z.string().meta({ examples: [['file.txt']] }))
      .meta({ description: 'A list of paths in this bundle', examples: [['file.txt']] })
      .exactOptional(),
    permissions: z
      .enum(['read', 'write', 'read_write', 'full', 'none', 'preview_only'])
      .meta({
        description: 'Permissions that apply to Folders in this Share Link.',
        examples: ['read'],
      })
      .exactOptional(),
    preview_only: z
      .boolean()
      .meta({ description: 'Restrict users to previewing files only?' })
      .exactOptional(),
    require_registration: z
      .boolean()
      .meta({
        description:
          "Show a registration page that captures the downloader's name and email address?",
      })
      .exactOptional(),
    require_share_recipient: z
      .boolean()
      .meta({
        description:
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
      })
      .exactOptional(),
    send_email_receipt_to_uploader: z
      .boolean()
      .meta({
        description: 'Send delivery receipt to the uploader. Note: For writable share only',
        examples: [true],
      })
      .exactOptional(),
    skip_company: z
      .boolean()
      .meta({
        description: 'BundleRegistrations can be saved without providing company?',
        examples: [true],
      })
      .exactOptional(),
    skip_email: z
      .boolean()
      .meta({
        description: 'BundleRegistrations can be saved without providing email?',
        examples: [true],
      })
      .exactOptional(),
    skip_name: z
      .boolean()
      .meta({
        description: 'BundleRegistrations can be saved without providing name?',
        examples: [true],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'Public URL of Share Link',
        examples: ['https://subdomain.files.com/f/12345678'],
      })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'Bundle creator user ID', examples: [1] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Bundle creator username', examples: ['user'] })
      .exactOptional(),
    watermark_attachment: ImageEntitySchema.exactOptional(),
    watermark_value: z
      .object({})
      .meta({
        description:
          'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Create Bundle' })

export type BundleEntity = z.infer<typeof BundleEntitySchema>

export const BundleNotificationEntitySchema = z
  .object({
    bundle_id: z
      .int32()
      .meta({ description: 'Bundle ID to notify on', examples: [1] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Bundle Notification ID', examples: [1] })
      .exactOptional(),
    notify_on_registration: z
      .boolean()
      .meta({
        description: 'Triggers bundle notification when a registration action occurs for it.',
        examples: [true],
      })
      .exactOptional(),
    notify_on_upload: z
      .boolean()
      .meta({
        description: 'Triggers bundle notification when a upload action occurs for it.',
        examples: [true],
      })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'The id of the user to notify.', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'List Bundle Notifications' })

export type BundleNotificationEntity = z.infer<typeof BundleNotificationEntitySchema>

export const BundleRecipientEntitySchema = z
  .object({
    company: z
      .string()
      .meta({ description: "The recipient's company.", examples: ['Acme Inc.'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The recipient's name.", examples: ['John Doe'] })
      .exactOptional(),
    note: z
      .string()
      .meta({
        description: 'A note sent to the recipient with the bundle.',
        examples: ['Some note.'],
      })
      .exactOptional(),
    recipient: z
      .string()
      .meta({ description: "The recipient's email address.", examples: ['john.doe@example.com'] })
      .exactOptional(),
    sent_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the Bundle was shared with this recipient.',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Bundle Recipients' })

export type BundleRecipientEntity = z.infer<typeof BundleRecipientEntitySchema>

export const ClickwrapEntitySchema = z
  .object({
    body: z
      .string()
      .meta({
        description: 'Body text of Clickwrap (supports Markdown formatting).',
        examples: ['[Legal body text]'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Clickwrap ID', examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        examples: ['Example Site NDA for Files.com Use'],
      })
      .exactOptional(),
    use_with_bundles: z
      .enum(['none', 'available', 'require'])
      .meta({ description: 'Use this Clickwrap for Bundles?', examples: ['example'] })
      .exactOptional(),
    use_with_inboxes: z
      .enum(['none', 'available', 'require'])
      .meta({ description: 'Use this Clickwrap for Inboxes?', examples: ['example'] })
      .exactOptional(),
    use_with_users: z
      .enum(['none', 'require'])
      .meta({
        description:
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        examples: ['example'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Create Clickwrap' })

export type ClickwrapEntity = z.infer<typeof ClickwrapEntitySchema>

export const DnsRecordEntitySchema = z
  .object({
    domain: z
      .string()
      .meta({ description: 'DNS record domain name', examples: ['my-custom-domain.com'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique label for DNS record; used by Zapier and other integrations.',
        examples: ['example'],
      })
      .exactOptional(),
    rrtype: z
      .string()
      .meta({ description: 'DNS record type', examples: ['CNAME'] })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'DNS record value', examples: ['mysite.files.com'] })
      .exactOptional(),
  })
  .meta({ description: 'Show site DNS configuration.' })

export type DnsRecordEntity = z.infer<typeof DnsRecordEntitySchema>

export const ErrorsEntitySchema = z.object({
  fields: z
    .array(z.string().meta({ examples: [[]] }))
    .meta({ description: 'A list of fields where errors occur', examples: [[]] })
    .exactOptional(),
  messages: z
    .array(z.string().meta({ examples: [[]] }))
    .meta({ description: 'A list of error messages', examples: [[]] })
    .exactOptional(),
})

export type ErrorsEntity = z.infer<typeof ErrorsEntitySchema>

export const ExternalEventEntitySchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'Event body', examples: ['example'] })
      .exactOptional(),
    body_url: z
      .string()
      .meta({ description: 'Link to log file.', examples: ['example'] })
      .exactOptional(),
    bytes_synced: z
      .int32()
      .meta({ description: 'For sync events, the total number of bytes synced.', examples: [1] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'External event create date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    errored_files: z
      .int32()
      .meta({
        description: 'For sync events, the number of files that encountered errors.',
        examples: [1],
      })
      .exactOptional(),
    event_type: z
      .enum([
        'ldap_sync',
        'remote_server_sync',
        'lockout',
        'ldap_login',
        'saml_login',
        'client_log',
        'pending_work',
      ])
      .meta({ description: 'Type of event being recorded.', examples: ['example'] })
      .exactOptional(),
    folder_behavior_id: z
      .int32()
      .meta({ description: 'Folder Behavior ID', examples: [1] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Event ID', examples: [1] })
      .exactOptional(),
    remote_server_type: z
      .string()
      .meta({ description: 'Associated Remote Server type, if any', examples: ['example'] })
      .exactOptional(),
    status: z
      .enum(['success', 'failure', 'partial_failure', 'in_progress', 'skipped'])
      .meta({ description: 'Status of event.', examples: ['example'] })
      .exactOptional(),
    successful_files: z
      .int32()
      .meta({
        description: 'For sync events, the number of files handled successfully.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'List External Events' })

export type ExternalEventEntity = z.infer<typeof ExternalEventEntitySchema>

export const FileActionEntitySchema = z
  .object({
    file_migration_id: z
      .int32()
      .meta({
        description:
          'If status is pending, this is the id of the FileMigration to check for status updates.',
        examples: [1],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Status of file operation.', examples: ['pending'] })
      .exactOptional(),
  })
  .meta({ description: 'Move file/folder' })

export type FileActionEntity = z.infer<typeof FileActionEntitySchema>

export const FileCommentReactionEntitySchema = z
  .object({
    emoji: z
      .string()
      .meta({ description: 'Emoji used in the reaction.', examples: ['👍'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Reaction ID', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'Create File Comment Reaction' })

export type FileCommentReactionEntity = z.infer<typeof FileCommentReactionEntitySchema>

export const FileCommentEntitySchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'Comment body.', examples: ['What a great file!'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'File Comment ID', examples: [1] })
      .exactOptional(),
    reactions: z
      .array(FileCommentReactionEntitySchema)
      .meta({ description: 'Reactions to this comment.', examples: [[null]] })
      .exactOptional(),
  })
  .meta({ description: 'List File Comments by path' })

export type FileCommentEntity = z.infer<typeof FileCommentEntitySchema>

export const PreviewEntitySchema = z.object({
  download_uri: z
    .string()
    .meta({ description: 'Link to download preview', examples: ['https://mysite.files.com/...'] })
    .exactOptional(),
  id: z
    .int32()
    .meta({ description: 'Preview ID', examples: [1] })
    .exactOptional(),
  size: z
    .string()
    .meta({ description: 'Preview size', examples: ['large'] })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        'Preview status.  Can be invalid, not_generated, generating, complete, or file_too_large',
      examples: ['complete'],
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description: 'Preview type. Can be image, pdf, pdf_native, video, or audio',
      examples: ['image'],
    })
    .exactOptional(),
})

export type PreviewEntity = z.infer<typeof PreviewEntitySchema>

export const FileEntitySchema = z
  .object({
    crc32: z
      .string()
      .meta({
        description:
          'File CRC32 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
        examples: ['70976923'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'File created date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: 'File/Folder display name', examples: ['file.txt'] })
      .exactOptional(),
    download_uri: z
      .string()
      .meta({
        description: 'Link to download file. Provided only in response to a download request.',
        examples: ['https://mysite.files.com/...'],
      })
      .exactOptional(),
    is_locked: z
      .boolean()
      .meta({ description: 'Is this folder locked and unable to be modified?', examples: [true] })
      .exactOptional(),
    md5: z
      .string()
      .meta({
        description:
          'File MD5 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
        examples: ['17c54824e9931a4688ca032d03f6663c'],
      })
      .exactOptional(),
    mime_type: z
      .string()
      .meta({
        description:
          'MIME Type.  This is determined by the filename extension and is not stored separately internally.',
        examples: ['application/octet-stream'],
      })
      .exactOptional(),
    mtime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'File last modified date/time, according to the server.  This is the timestamp of the last Files.com operation of the file, regardless of what modified timestamp was sent.',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'File/Folder path', examples: ['path/file.txt'] })
      .exactOptional(),
    permissions: z
      .string()
      .meta({
        description:
          "A short string representing the current user's permissions.  Can be `r`,`w`,`d`, `l` or any combination",
        examples: ['rwd'],
      })
      .exactOptional(),
    preview: PreviewEntitySchema.exactOptional(),
    preview_id: z
      .int32()
      .meta({ description: 'File preview ID', examples: [1] })
      .exactOptional(),
    priority_color: z
      .string()
      .meta({ description: 'Bookmark/priority color of file/folder', examples: ['red'] })
      .exactOptional(),
    provided_mtime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'File last modified date/time, according to the client who set it.  Files.com allows desktop, FTP, SFTP, and WebDAV clients to set modified at times.  This allows Desktop<->Cloud syncing to preserve modified at times.',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'Region location', examples: ['us-east-1'] })
      .exactOptional(),
    size: z
      .int32()
      .meta({ description: 'File/Folder size', examples: [1024] })
      .exactOptional(),
    'subfolders_locked?': z
      .boolean()
      .meta({ description: 'Are subfolders locked and unable to be modified?', examples: [true] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Type: `directory` or `file`.', examples: ['file'] })
      .exactOptional(),
  })
  .meta({ description: 'List Folders by path' })

export type FileEntity = z.infer<typeof FileEntitySchema>

export const FileMigrationEntitySchema = z
  .object({
    dest_path: z
      .string()
      .meta({ description: 'Destination path', examples: ['MyFolder'] })
      .exactOptional(),
    files_moved: z
      .int32()
      .meta({ description: 'Number of files processed', examples: [1] })
      .exactOptional(),
    files_total: z
      .int32()
      .meta({
        description:
          'Deprecated: used to return a count of the applicable files.  Currently returns 0 always.  On remote servers, it is not possible to reliably determine the number of affected files for every migration operation.',
        examples: [1],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'File migration ID', examples: [1] })
      .exactOptional(),
    log_url: z
      .string()
      .meta({
        description: 'Link to download the log file for this migration.',
        examples: ['https://www.example.com/log_file'],
      })
      .exactOptional(),
    operation: z
      .enum(['delete', 'move', 'copy', 'regional_migration'])
      .meta({ description: 'The type of operation', examples: ['move'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Source path', examples: ['MyFolder'] })
      .exactOptional(),
    region: z
      .string()
      .meta({ description: 'Region', examples: ['USA'] })
      .exactOptional(),
    status: z
      .enum([
        'pending',
        'counting',
        'processing',
        'completed',
        'processing_subfolders',
        'finishing',
        'creating_dest_folder',
        'waiting_for_other_jobs',
        'waiting_for_all_files',
        'waiting_for_pending_subfolders',
        'waiting_for_all_subfolders',
        'failed',
        'waiting_for_enqueued_operations',
        'unused',
        'processing_recursively',
        'removing_deferred_folders',
      ])
      .meta({ description: 'Status', examples: ['complete'] })
      .exactOptional(),
  })
  .meta({ description: 'Show File Migration' })

export type FileMigrationEntity = z.infer<typeof FileMigrationEntitySchema>

export const FileUploadPartEntitySchema = z
  .object({
    action: z
      .string()
      .meta({ description: 'Type of upload', examples: ['multipart'] })
      .exactOptional(),
    ask_about_overwrites: z
      .boolean()
      .meta({
        description:
          'If `true`, this file exists and you may wish to ask the user for overwrite confirmation',
        examples: [true],
      })
      .exactOptional(),
    available_parts: z
      .int32()
      .meta({ description: 'Number of parts in the upload', examples: [1] })
      .exactOptional(),
    expires: z
      .string()
      .meta({
        description:
          'Date/time of when this Upload part expires and the URL cannot be used any more',
        examples: ['example'],
      })
      .exactOptional(),
    headers: z
      .object({})
      .meta({
        description: 'Additional upload headers to provide as part of the upload',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    http_method: z
      .string()
      .meta({
        description: 'HTTP Method to use for uploading the part, usually `PUT`',
        examples: ['PUT'],
      })
      .exactOptional(),
    next_partsize: z
      .int32()
      .meta({ description: 'Size in bytes for this part', examples: [1] })
      .exactOptional(),
    parallel_parts: z
      .boolean()
      .meta({
        description:
          'If `true`, multiple parts may be uploaded in parallel.  If `false`, be sure to only upload one part at a time, in order.',
        examples: [true],
      })
      .exactOptional(),
    parameters: z
      .object({})
      .meta({
        description: 'Additional HTTP parameters to send with the upload',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    part_number: z
      .int32()
      .meta({ description: 'Number of this upload part', examples: [1] })
      .exactOptional(),
    partsize: z
      .int32()
      .meta({ description: 'Size in bytes for the next upload part', examples: [1] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'New file path', examples: ['path'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({ description: 'Reference name for this upload part', examples: ['upload-1'] })
      .exactOptional(),
    send: z
      .object({})
      .meta({ description: 'Content-Type and File to send', examples: [{ key: 'example value' }] })
      .exactOptional(),
    upload_uri: z
      .string()
      .meta({ description: 'URI to upload this part to', examples: ['example'] })
      .exactOptional(),
  })
  .meta({ description: 'Begin file upload' })

export type FileUploadPartEntity = z.infer<typeof FileUploadPartEntitySchema>

export const GroupEntitySchema = z
  .object({
    admin_ids: z
      .string()
      .meta({
        description:
          'Comma-delimited list of user IDs who are group administrators (separated by commas)',
        examples: ['1'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Group ID', examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Group name', examples: ['owners'] })
      .exactOptional(),
    notes: z
      .string()
      .meta({ description: 'Notes about this group', examples: ['example'] })
      .exactOptional(),
    user_ids: z
      .string()
      .meta({
        description:
          'Comma-delimited list of user IDs who belong to this group (separated by commas)',
        examples: ['1'],
      })
      .exactOptional(),
    usernames: z
      .string()
      .meta({
        description:
          'Comma-delimited list of usernames who belong to this group (separated by commas)',
        examples: ['example'],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Groups' })

export type GroupEntity = z.infer<typeof GroupEntitySchema>

export const GroupUserEntitySchema = z
  .object({
    admin: z
      .boolean()
      .meta({ description: 'Is this user an administrator of this group?', examples: [true] })
      .exactOptional(),
    group_id: z
      .int32()
      .meta({ description: 'Group ID', examples: [1] })
      .exactOptional(),
    group_name: z
      .string()
      .meta({ description: 'Group name', examples: ['example'] })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'User ID', examples: [1] })
      .exactOptional(),
    usernames: z
      .array(z.string().meta({ examples: [['user']] }))
      .meta({ description: 'A list of usernames for users in this group', examples: [['user']] })
      .exactOptional(),
  })
  .meta({ description: 'Create Group User' })

export type GroupUserEntity = z.infer<typeof GroupUserEntitySchema>

export const HistoryExportEntitySchema = z
  .object({
    end_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'End date/time of export range.', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    history_version: z
      .string()
      .meta({ description: 'Version of the history for the export.', examples: ['example'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'History Export ID', examples: [1] })
      .exactOptional(),
    query_action: z
      .string()
      .meta({
        description:
          'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
        examples: ['read'],
      })
      .exactOptional(),
    query_destination: z
      .string()
      .meta({
        description: 'Return results that are file moves with this path as destination.',
        examples: ['DestFolder'],
      })
      .exactOptional(),
    query_failure_type: z
      .string()
      .meta({
        description:
          'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
        examples: ['bad_password'],
      })
      .exactOptional(),
    query_file_id: z
      .string()
      .meta({
        description:
          'Return results that are file actions related to the file indicated by this File ID',
        examples: ['1'],
      })
      .exactOptional(),
    query_folder: z
      .string()
      .meta({
        description:
          'Return results that are file actions related to files or folders inside this folder path.',
        examples: ['Folder'],
      })
      .exactOptional(),
    query_interface: z
      .string()
      .meta({
        description:
          'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
        examples: ['ftp'],
      })
      .exactOptional(),
    query_ip: z
      .string()
      .meta({ description: 'Filter results by this IP address.', examples: ['127.0.0.1'] })
      .exactOptional(),
    query_parent_id: z
      .string()
      .meta({
        description:
          'Return results that are file actions inside the parent folder specified by this folder ID',
        examples: ['1'],
      })
      .exactOptional(),
    query_path: z
      .string()
      .meta({
        description: 'Return results that are file actions related to this path.',
        examples: ['MyFile.txt'],
      })
      .exactOptional(),
    query_src: z
      .string()
      .meta({
        description: 'Return results that are file moves originating from this path.',
        examples: ['SrcFolder'],
      })
      .exactOptional(),
    query_target_id: z
      .string()
      .meta({
        description:
          'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
        examples: ['1'],
      })
      .exactOptional(),
    query_target_name: z
      .string()
      .meta({
        description:
          'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
        examples: ['full'],
      })
      .exactOptional(),
    query_target_permission: z
      .string()
      .meta({
        description:
          'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
        examples: ['full'],
      })
      .exactOptional(),
    query_target_permission_set: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
        examples: ['desktop_app'],
      })
      .exactOptional(),
    query_target_platform: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
        examples: ['windows'],
      })
      .exactOptional(),
    query_target_user_id: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
        examples: ['1'],
      })
      .exactOptional(),
    query_target_username: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
        examples: ['jerry'],
      })
      .exactOptional(),
    query_user_id: z
      .string()
      .meta({
        description:
          'Return results that are actions performed by the user indiciated by this User ID',
        examples: ['1'],
      })
      .exactOptional(),
    query_username: z
      .string()
      .meta({ description: 'Filter results by this username.', examples: ['jerry'] })
      .exactOptional(),
    results_url: z
      .string()
      .meta({
        description:
          'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
        examples: ['https://files.com/history_results.csv'],
      })
      .exactOptional(),
    start_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start date/time of export range.', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Status of export.  Will be: `building`, `ready`, or `failed`',
        examples: ['ready'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Show History Export' })

export type HistoryExportEntity = z.infer<typeof HistoryExportEntitySchema>

export const HistoryExportResultEntitySchema = z
  .object({
    action: z
      .string()
      .meta({
        description:
          'What action was taken. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
        examples: ['read'],
      })
      .exactOptional(),
    created_at: z
      .int32()
      .meta({ description: 'When the action happened', examples: [1] })
      .exactOptional(),
    created_at_iso8601: z
      .int32()
      .meta({ description: 'When the action happened, in ISO8601 format.', examples: [1] })
      .exactOptional(),
    destination: z
      .string()
      .meta({ description: 'File moved to this destination folder', examples: ['DestFolder'] })
      .exactOptional(),
    failure_type: z
      .string()
      .meta({
        description:
          'The type of login failure, if applicable.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
        examples: ['bad_password'],
      })
      .exactOptional(),
    file_id: z
      .int32()
      .meta({ description: 'File ID related to the action', examples: [1] })
      .exactOptional(),
    folder: z
      .string()
      .meta({ description: 'Folder in which the action occurred', examples: ['Folder'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Action ID', examples: [1] })
      .exactOptional(),
    interface: z
      .string()
      .meta({
        description:
          'Inteface through which the action was taken. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
        examples: ['ftp'],
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({ description: 'Client IP that performed the action', examples: ['127.0.0.1'] })
      .exactOptional(),
    parent_id: z
      .int32()
      .meta({ description: 'ID of the parent folder', examples: [1] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path of the related action', examples: ['MyFile.txt'] })
      .exactOptional(),
    src: z
      .string()
      .meta({ description: 'File move originated from this path', examples: ['SrcFolder'] })
      .exactOptional(),
    target_expires_at: z
      .int32()
      .meta({
        description:
          'If searching for Histories about API keys, this is when the API key will expire',
        examples: [1],
      })
      .exactOptional(),
    target_id: z
      .int32()
      .meta({
        description: 'ID of the object (such as Users, or API Keys) on which the action was taken',
        examples: [1],
      })
      .exactOptional(),
    target_name: z
      .string()
      .meta({
        description: 'Name of the User, Group or other object with a name related to this action',
        examples: ['full'],
      })
      .exactOptional(),
    target_permission: z
      .string()
      .meta({ description: 'Permission level of the action', examples: ['full'] })
      .exactOptional(),
    target_permission_set: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this represents the permission set of the associated  API key',
        examples: ['desktop_app'],
      })
      .exactOptional(),
    target_platform: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this is the platform on which the action was taken',
        examples: ['windows'],
      })
      .exactOptional(),
    target_recursive: z
      .boolean()
      .meta({ description: 'Whether or not the action was recursive', examples: [true] })
      .exactOptional(),
    target_user_id: z
      .int32()
      .meta({
        description:
          'If searching for Histories about API keys, this is the User ID on which the action was taken',
        examples: [1],
      })
      .exactOptional(),
    target_username: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this is the username on which the action was taken',
        examples: ['jerry'],
      })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'User ID', examples: [1] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Username of the user that performed the action', examples: ['jerry'] })
      .exactOptional(),
  })
  .meta({ description: 'List History Export Results' })

export type HistoryExportResultEntity = z.infer<typeof HistoryExportResultEntitySchema>

export const InboxRecipientEntitySchema = z
  .object({
    company: z
      .string()
      .meta({ description: "The recipient's company.", examples: ['Acme Inc.'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The recipient's name.", examples: ['John Doe'] })
      .exactOptional(),
    note: z
      .string()
      .meta({
        description: 'A note sent to the recipient with the inbox.',
        examples: ['Some note.'],
      })
      .exactOptional(),
    recipient: z
      .string()
      .meta({ description: "The recipient's email address.", examples: ['john.doe@example.com'] })
      .exactOptional(),
    sent_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the Inbox was shared with this recipient.',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Inbox Recipients' })

export type InboxRecipientEntity = z.infer<typeof InboxRecipientEntitySchema>

export const InboxRegistrationEntitySchema = z
  .object({
    clickwrap_body: z
      .string()
      .meta({
        description: 'Clickwrap text that was shown to the registrant',
        examples: ['example'],
      })
      .exactOptional(),
    code: z
      .string()
      .meta({ description: 'Registration cookie code', examples: ['abc123'] })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: 'Registrant company name', examples: ['Action Verb'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Registration creation date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Registrant email address', examples: ['john.doe@files.com'] })
      .exactOptional(),
    form_field_data: z
      .object({})
      .meta({
        description: 'Data for form field set with form field ids as keys and user data as values',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    form_field_set_id: z
      .int32()
      .meta({ description: 'Id of associated form field set', examples: [1] })
      .exactOptional(),
    inbox_id: z
      .int32()
      .meta({ description: 'Id of associated inbox', examples: [1] })
      .exactOptional(),
    inbox_recipient_id: z
      .int32()
      .meta({ description: 'Id of associated inbox recipient', examples: [1] })
      .exactOptional(),
    inbox_title: z
      .string()
      .meta({ description: 'Title of associated inbox', examples: ['example'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Registrant name', examples: ['account'] })
      .exactOptional(),
  })
  .meta({ description: 'List Inbox Registrations' })

export type InboxRegistrationEntity = z.infer<typeof InboxRegistrationEntitySchema>

export const InboxUploadEntitySchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Upload date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    inbox_registration: InboxRegistrationEntitySchema.exactOptional(),
    path: z
      .string()
      .meta({ description: 'Upload path', examples: ['a/b/test.txt'] })
      .exactOptional(),
  })
  .meta({ description: 'List Inbox Uploads' })

export type InboxUploadEntity = z.infer<typeof InboxUploadEntitySchema>

export const IpAddressEntitySchema = z
  .object({
    associated_with: z
      .string()
      .meta({
        description: 'The object that this public IP address list is associated with.',
        examples: ['Site'],
      })
      .exactOptional(),
    group_id: z
      .int32()
      .meta({ description: 'Group ID', examples: [1] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique label for list; used by Zapier and other integrations.',
        examples: ['Site'],
      })
      .exactOptional(),
    ip_addresses: z
      .array(z.string().meta({ examples: [['127.0.0.1']] }))
      .meta({ description: 'A list of IP addresses.', examples: [['127.0.0.1']] })
      .exactOptional(),
  })
  .meta({ description: 'List IP Addresses associated with the current site' })

export type IpAddressEntity = z.infer<typeof IpAddressEntitySchema>

export const LockEntitySchema = z
  .object({
    allow_access_by_any_user: z
      .boolean()
      .meta({ description: 'Can lock be modified by users other than its creator?' })
      .exactOptional(),
    depth: z
      .string()
      .meta({ description: 'DEPRECATED: Lock depth', examples: ['infinity'] })
      .exactOptional(),
    exclusive: z.boolean().meta({ description: 'Is lock exclusive?' }).exactOptional(),
    owner: z
      .string()
      .meta({
        description: 'Owner of the lock.  This can be any arbitrary string.',
        examples: ['user'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path', examples: ['locked_file'] })
      .exactOptional(),
    recursive: z
      .boolean()
      .meta({ description: 'Does lock apply to subfolders?', examples: [true] })
      .exactOptional(),
    scope: z
      .string()
      .meta({ description: 'DEPRECATED: Lock scope', examples: ['shared'] })
      .exactOptional(),
    timeout: z
      .int32()
      .meta({ description: 'Lock timeout in seconds', examples: [1] })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description: 'Lock token.  Use to release lock.',
        examples: ['17c54824e9931a4688ca032d03f6663c'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'DEPRECATED: Lock type', examples: ['write'] })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'Lock creator user ID', examples: [1] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Lock creator username', examples: ['username'] })
      .exactOptional(),
  })
  .meta({ description: 'List Locks by path' })

export type LockEntity = z.infer<typeof LockEntitySchema>

export const MessageCommentReactionEntitySchema = z
  .object({
    emoji: z
      .string()
      .meta({ description: 'Emoji used in the reaction.', examples: ['👍'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Reaction ID', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'List Message Comment Reactions' })

export type MessageCommentReactionEntity = z.infer<typeof MessageCommentReactionEntitySchema>

export const MessageCommentEntitySchema = z
  .object({
    body: z
      .string()
      .meta({ description: 'Comment body.', examples: ['What a great idea, thank you!'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Message Comment ID', examples: [1] })
      .exactOptional(),
    reactions: z
      .array(MessageCommentReactionEntitySchema)
      .meta({ description: 'Reactions to this comment.', examples: [[null]] })
      .exactOptional(),
  })
  .meta({ description: 'List Message Comments' })

export type MessageCommentEntity = z.infer<typeof MessageCommentEntitySchema>

export const MessageEntitySchema = z
  .object({
    body: z
      .string()
      .meta({
        description: 'Message body.',
        examples: ['We should upgrade our Files.com account!'],
      })
      .exactOptional(),
    comments: z
      .array(MessageCommentEntitySchema)
      .meta({ description: 'Comments.', examples: [[null]] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Message ID', examples: [1] })
      .exactOptional(),
    subject: z
      .string()
      .meta({ description: 'Message subject.', examples: ['Files.com Account Upgrade'] })
      .exactOptional(),
  })
  .meta({ description: 'List Messages' })

export type MessageEntity = z.infer<typeof MessageEntitySchema>

export const MessageReactionEntitySchema = z
  .object({
    emoji: z
      .string()
      .meta({ description: 'Emoji used in the reaction.', examples: ['👍'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Reaction ID', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'List Message Reactions' })

export type MessageReactionEntity = z.infer<typeof MessageReactionEntitySchema>

export const NotificationEntitySchema = z
  .object({
    group_id: z
      .int32()
      .meta({ description: 'Notification group id', examples: [0] })
      .exactOptional(),
    group_name: z
      .string()
      .meta({ description: 'Group name if applicable', examples: ['example'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Notification ID', examples: [1] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Custom message to include in notification emails.',
        examples: ['custom notification email message'],
      })
      .exactOptional(),
    notify_on_copy: z
      .boolean()
      .meta({
        description: 'Triggers notification when copying files to this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_delete: z
      .boolean()
      .meta({
        description: 'Triggers notification when deleting files from this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_download: z
      .boolean()
      .meta({
        description: 'Triggers notification when downloading files from this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_move: z
      .boolean()
      .meta({
        description: 'Triggers notification when moving files to this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_upload: z
      .boolean()
      .meta({
        description: 'Triggers notification when uploading new files to this path',
        examples: [true],
      })
      .exactOptional(),
    notify_user_actions: z
      .boolean()
      .meta({ description: 'Trigger notification on notification user actions?', examples: [true] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path to notify on', examples: ['path'] })
      .exactOptional(),
    recursive: z
      .boolean()
      .meta({
        description: 'Enable notifications for each subfolder in this path',
        examples: [true],
      })
      .exactOptional(),
    send_interval: z
      .enum(['five_minutes', 'fifteen_minutes', 'hourly', 'daily'])
      .meta({
        description: 'The time interval that notifications are aggregated to',
        examples: ['fifteen_minutes'],
      })
      .exactOptional(),
    suppressed_email: z
      .boolean()
      .meta({
        description:
          'If true, it means that the recipient at this user\'s email address has manually unsubscribed from all emails, or had their email "hard bounce", which means that we are unable to send mail to this user\'s current email address. Notifications will resume if the user changes their email address.',
        examples: [true],
      })
      .exactOptional(),
    trigger_by_share_recipients: z
      .boolean()
      .meta({
        description: 'Notify when actions are performed by a share recipient?',
        examples: [true],
      })
      .exactOptional(),
    triggering_filenames: z
      .array(z.string().meta({ examples: [['*.jpg', 'notify_file.txt']] }))
      .meta({
        description: 'Array of filenames (possibly with wildcards) to match for action path',
        examples: [['*.jpg', 'notify_file.txt']],
      })
      .exactOptional(),
    triggering_group_ids: z
      .array(z.int32().meta({ examples: [[1]] }))
      .meta({
        description: 'Only notify on actions made by a member of one of the specified groups',
        examples: [[1]],
      })
      .exactOptional(),
    triggering_user_ids: z
      .array(z.int32().meta({ examples: [[1]] }))
      .meta({
        description: 'Only notify on actions made one of the specified users',
        examples: [[1]],
      })
      .exactOptional(),
    unsubscribed: z
      .boolean()
      .meta({ description: 'Is the user unsubscribed from this notification?', examples: [true] })
      .exactOptional(),
    unsubscribed_reason: z
      .enum(['none', 'unsubscribe_link_clicked', 'mail_bounced', 'mail_marked_as_spam'])
      .meta({ description: 'The reason that the user unsubscribed', examples: ['example'] })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'Notification user ID', examples: [1] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Notification username', examples: ['User'] })
      .exactOptional(),
  })
  .meta({ description: 'List Notifications' })

export type NotificationEntity = z.infer<typeof NotificationEntitySchema>

export const PermissionEntitySchema = z
  .object({
    group_id: z
      .int32()
      .meta({ description: 'Group ID', examples: [0] })
      .exactOptional(),
    group_name: z
      .string()
      .meta({ description: 'Group name if applicable', examples: ['example'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Permission ID', examples: [1] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path', examples: ['example'] })
      .exactOptional(),
    permission: z
      .enum(['full', 'readonly', 'writeonly', 'list', 'history', 'admin', 'bundle'])
      .meta({ description: 'Permission type', examples: ['full'] })
      .exactOptional(),
    recursive: z
      .boolean()
      .meta({ description: 'Does this permission apply to subfolders?', examples: [true] })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'User ID', examples: [1] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: "User's username", examples: ['Sser'] })
      .exactOptional(),
  })
  .meta({ description: 'List Permissions' })

export type PermissionEntity = z.infer<typeof PermissionEntitySchema>

export const PriorityEntitySchema = z
  .object({
    color: z
      .string()
      .meta({ description: 'The priority color', examples: ['pink'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'The path corresponding to the priority color', examples: ['foo/bar'] })
      .exactOptional(),
  })
  .meta({ description: 'List Priorities' })

export type PriorityEntity = z.infer<typeof PriorityEntitySchema>

export const ProjectEntitySchema = z
  .object({
    global_access: z
      .enum(['none', 'anyone_with_read', 'anyone_with_full'])
      .meta({ description: 'Global access settings', examples: ['none'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Project ID', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'List Projects' })

export type ProjectEntity = z.infer<typeof ProjectEntitySchema>

export const PublicIpAddressEntitySchema = z
  .object({
    ftp_enabled: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    ip_address: z
      .string()
      .meta({ description: 'The public IP address.', examples: ['1.1.1.1'] })
      .exactOptional(),
    server_name: z
      .string()
      .meta({ description: 'The name of the frontend server.', examples: ['server-1'] })
      .exactOptional(),
    sftp_enabled: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'List all possible public IP addresses' })

export type PublicIpAddressEntity = z.infer<typeof PublicIpAddressEntitySchema>

export const PublicKeyEntitySchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Public key created at date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description: 'Public key fingerprint',
        examples: ['43:51:43:a1:b5:fc:8b:b7:0a:3a:a9:b1:0f:66:73:a8'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Public key ID', examples: [1] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'Public key title', examples: ['My public key'] })
      .exactOptional(),
  })
  .meta({ description: 'List Public Keys' })

export type PublicKeyEntity = z.infer<typeof PublicKeyEntitySchema>

export const RemoteBandwidthSnapshotEntitySchema = z
  .object({
    id: z
      .int32()
      .meta({ description: 'Site bandwidth ID', examples: [1] })
      .exactOptional(),
    logged_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Time the site bandwidth report was logged',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    remote_server_id: z
      .int32()
      .meta({ description: 'ID of related Remote Server', examples: [1] })
      .exactOptional(),
    sync_bytes_received: z
      .number()
      .meta({ description: 'Site sync bandwidth report bytes received', examples: [1] })
      .exactOptional(),
    sync_bytes_sent: z
      .number()
      .meta({ description: 'Site sync bandwidth report bytes sent', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'List Remote Bandwidth Snapshots' })

export type RemoteBandwidthSnapshotEntity = z.infer<typeof RemoteBandwidthSnapshotEntitySchema>

export const RemoteServerConfigurationFileEntitySchema = z
  .object({
    api_token: z
      .string()
      .meta({ description: 'Files Agent API Token', examples: ['example'] })
      .exactOptional(),
    config_version: z
      .string()
      .meta({ description: 'agent config version', examples: ['example'] })
      .exactOptional(),
    hostname: z
      .string()
      .meta({ examples: ['example'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Agent ID', examples: [1] })
      .exactOptional(),
    permission_set: z
      .string()
      .meta({ description: '', examples: ['full'] })
      .exactOptional(),
    port: z
      .int32()
      .meta({ description: 'Incoming port for files agent connections', examples: [1] })
      .exactOptional(),
    private_key: z
      .string()
      .meta({ description: 'private key', examples: ['example'] })
      .exactOptional(),
    public_key: z
      .string()
      .meta({ description: 'public key', examples: ['example'] })
      .exactOptional(),
    root: z
      .string()
      .meta({ description: 'Agent local root path', examples: ['example'] })
      .exactOptional(),
    server_host_key: z
      .string()
      .meta({ examples: ['example'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'either running or shutdown', examples: ['example'] })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({ examples: ['example'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
  })

export type RemoteServerConfigurationFileEntity = z.infer<
  typeof RemoteServerConfigurationFileEntitySchema
>

export const RemoteServerEntitySchema = z
  .object({
    auth_account_name: z
      .string()
      .meta({ description: 'Describes the authorized account', examples: ['me@example.com'] })
      .exactOptional(),
    auth_setup_link: z
      .string()
      .meta({
        description: 'Returns link to login with an Oauth provider',
        examples: ['auth/:provider'],
      })
      .exactOptional(),
    auth_status: z
      .enum(['not_applicable', 'in_setup', 'complete', 'reauthenticate'])
      .meta({ description: 'Either `in_setup` or `complete`', examples: ['in_setup'] })
      .exactOptional(),
    authentication_method: z
      .string()
      .meta({ description: 'Type of authentication method', examples: ['password'] })
      .exactOptional(),
    aws_access_key: z
      .string()
      .meta({ description: 'AWS Access Key.', examples: ['example'] })
      .exactOptional(),
    azure_blob_storage_account: z
      .string()
      .meta({ description: 'Azure Blob Storage Account name', examples: ['storage-account-name'] })
      .exactOptional(),
    azure_blob_storage_container: z
      .string()
      .meta({ description: 'Azure Blob Storage Container name', examples: ['container-name'] })
      .exactOptional(),
    azure_blob_storage_sas_token: z
      .string()
      .meta({ description: 'Shared Access Signature (SAS) token', examples: ['storage-sas-token'] })
      .exactOptional(),
    azure_files_storage_account: z
      .string()
      .meta({ description: 'Azure File Storage Account name', examples: ['storage-account-name'] })
      .exactOptional(),
    azure_files_storage_sas_token: z
      .string()
      .meta({ description: 'Shared Access Signature (SAS) token', examples: ['storage-sas-token'] })
      .exactOptional(),
    azure_files_storage_share_name: z
      .string()
      .meta({ description: 'Azure File Storage Share name', examples: ['share-name'] })
      .exactOptional(),
    backblaze_b2_bucket: z
      .string()
      .meta({ description: 'Backblaze B2 Cloud Storage Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    backblaze_b2_s3_endpoint: z
      .string()
      .meta({
        description: 'Backblaze B2 Cloud Storage S3 Endpoint',
        examples: ['s3.us-west-001.backblazeb2.com'],
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description:
          'If true, this server has been disabled due to failures.  Make any change or set disabled to false to clear this flag.',
        examples: [true],
      })
      .exactOptional(),
    enable_dedicated_ips: z
      .boolean()
      .meta({
        description: '`true` if remote server only accepts connections from dedicated IPs',
        examples: [true],
      })
      .exactOptional(),
    filebase_access_key: z
      .string()
      .meta({ description: 'Filebase Access Key.', examples: ['example'] })
      .exactOptional(),
    filebase_bucket: z
      .string()
      .meta({ description: 'Filebase Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    files_agent_api_token: z
      .string()
      .meta({ description: 'Files Agent API Token', examples: ['example'] })
      .exactOptional(),
    files_agent_permission_set: z
      .enum(['read_write', 'read_only', 'write_only'])
      .meta({
        description: 'Local permissions for files agent. read_only, write_only, or read_write',
        examples: ['read_write'],
      })
      .exactOptional(),
    files_agent_root: z
      .string()
      .meta({ description: 'Agent local root path', examples: ['example'] })
      .exactOptional(),
    google_cloud_storage_bucket: z
      .string()
      .meta({ description: 'Google Cloud Storage bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    google_cloud_storage_project_id: z
      .string()
      .meta({ description: 'Google Cloud Project ID', examples: ['my-project'] })
      .exactOptional(),
    hostname: z
      .string()
      .meta({ description: 'Hostname or IP address', examples: ['remote-server.com'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Remote server ID', examples: [1] })
      .exactOptional(),
    max_connections: z
      .int32()
      .meta({
        description:
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        examples: [1],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Internal name for your reference', examples: ['My Remote server'] })
      .exactOptional(),
    one_drive_account_type: z
      .enum(['personal', 'business_other'])
      .meta({
        description: 'Either personal or business_other account types',
        examples: ['personal'],
      })
      .exactOptional(),
    pin_to_site_region: z
      .boolean()
      .meta({
        description:
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        examples: [true],
      })
      .exactOptional(),
    pinned_region: z
      .string()
      .meta({
        description:
          'If set, all communciations with this remote server are made through the provided region.',
        examples: ['us-east-1'],
      })
      .exactOptional(),
    port: z
      .int32()
      .meta({ description: 'Port for remote server.  Not needed for S3.', examples: [1] })
      .exactOptional(),
    rackspace_container: z
      .string()
      .meta({
        description: 'The name of the container (top level directory) where files will sync.',
        examples: ['my-container'],
      })
      .exactOptional(),
    rackspace_region: z
      .string()
      .meta({
        description:
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        examples: ['dfw'],
      })
      .exactOptional(),
    rackspace_username: z
      .string()
      .meta({
        description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
        examples: ['rackspaceuser'],
      })
      .exactOptional(),
    remote_home_path: z
      .string()
      .meta({ description: 'Initial home folder on remote server', examples: ['/home/user1'] })
      .exactOptional(),
    s3_bucket: z
      .string()
      .meta({ description: 'S3 bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    s3_compatible_access_key: z
      .string()
      .meta({ description: 'S3-compatible Access Key.', examples: ['example'] })
      .exactOptional(),
    s3_compatible_bucket: z
      .string()
      .meta({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    s3_compatible_endpoint: z
      .string()
      .meta({ description: 'S3-compatible endpoint', examples: ['mys3platform.com'] })
      .exactOptional(),
    s3_compatible_region: z
      .string()
      .meta({ description: 'S3-compatible endpoint', examples: ['us-east-1'] })
      .exactOptional(),
    s3_region: z
      .string()
      .meta({ description: 'S3 region', examples: ['us-east-1'] })
      .exactOptional(),
    server_certificate: z
      .enum(['require_match', 'allow_any'])
      .meta({ description: 'Remote server certificate', examples: ['require_match'] })
      .exactOptional(),
    server_host_key: z
      .string()
      .meta({
        description:
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        examples: ['[public key]'],
      })
      .exactOptional(),
    server_type: z
      .enum([
        'ftp',
        'sftp',
        's3',
        'google_cloud_storage',
        'webdav',
        'wasabi',
        'backblaze_b2',
        'one_drive',
        'rackspace',
        'box',
        'dropbox',
        'google_drive',
        'azure',
        'sharepoint',
        's3_compatible',
        'azure_files',
        'files_agent',
        'filebase',
      ])
      .meta({ description: 'Remote server type.', examples: ['s3'] })
      .exactOptional(),
    ssl: z
      .enum(['if_available', 'require', 'require_implicit', 'never'])
      .meta({ description: 'Should we require SSL?', examples: ['if_available'] })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description: 'Remote server username.  Not needed for S3 buckets.',
        examples: ['user'],
      })
      .exactOptional(),
    wasabi_access_key: z
      .string()
      .meta({ description: 'Wasabi access key.', examples: ['example'] })
      .exactOptional(),
    wasabi_bucket: z
      .string()
      .meta({ description: 'Wasabi Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    wasabi_region: z
      .string()
      .meta({ description: 'Wasabi region', examples: ['us-west-1'] })
      .exactOptional(),
  })
  .meta({ description: 'Create Remote Server' })

export type RemoteServerEntity = z.infer<typeof RemoteServerEntitySchema>

export const RequestEntitySchema = z
  .object({
    automation_id: z
      .string()
      .meta({ description: 'ID of automation that created request', examples: ['example'] })
      .exactOptional(),
    destination: z
      .string()
      .meta({ description: 'Destination filename', examples: ['example'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Request ID', examples: [1] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path', examples: ['example'] })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'Source filename, if applicable', examples: ['example'] })
      .exactOptional(),
    user_display_name: z
      .string()
      .meta({ description: 'User making the request (if applicable)', examples: ['example'] })
      .exactOptional(),
  })
  .meta({ description: 'List Requests' })

export type RequestEntity = z.infer<typeof RequestEntitySchema>

export const SessionEntitySchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Session ID', examples: ['60525f92e859c4c3d74cb02fd176b1525901b525'] })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'Session language', examples: ['en'] })
      .exactOptional(),
    read_only: z
      .boolean()
      .meta({ description: 'Is this session read only?', examples: [true] })
      .exactOptional(),
    sftp_insecure_ciphers: z
      .boolean()
      .meta({
        description:
          'Are insecure SFTP ciphers allowed for this user? (If this is set to true, the site administrator has signaled that it is ok to use less secure SSH ciphers for this user.)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Create user session (log in)' })

export type SessionEntity = z.infer<typeof SessionEntitySchema>

export const SettingsChangeEntitySchema = z
  .object({
    changes: z
      .array(z.string().meta({ examples: [['example']] }))
      .meta({ description: 'Markdown-formatted change messages.', examples: [['example']] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time this change was made', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'The user id responsible for this change', examples: [1] })
      .exactOptional(),
    user_is_files_support: z
      .boolean()
      .meta({ description: 'true if this change was performed by Files.com support.' })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description: 'The username of the user responsible for this change',
        examples: ['some_user'],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Settings Changes' })

export type SettingsChangeEntity = z.infer<typeof SettingsChangeEntitySchema>

export const SftpHostKeyEntitySchema = z
  .object({
    fingerprint_md5: z
      .string()
      .meta({ description: 'MD5 Fingerpint of the public key', examples: ['example'] })
      .exactOptional(),
    fingerprint_sha256: z
      .string()
      .meta({ description: 'SHA256 Fingerpint of the public key', examples: ['example'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Sftp Host Key ID', examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The friendly name of this SFTP Host Key.', examples: ['example'] })
      .exactOptional(),
  })
  .meta({ description: 'Create Sftp Host Key' })

export type SftpHostKeyEntity = z.infer<typeof SftpHostKeyEntitySchema>

export const UserEntitySchema = z
  .object({
    active_2fa: z
      .boolean()
      .meta({ description: 'Is 2fa active for the user?', examples: [true] })
      .exactOptional(),
    admin_group_ids: z
      .array(z.int32().meta({ examples: [[1]] }))
      .meta({
        description: 'List of group IDs of which this user is an administrator',
        examples: [[1]],
      })
      .exactOptional(),
    allowed_ips: z
      .string()
      .meta({
        description: 'A list of allowed IPs if applicable.  Newline delimited',
        examples: ['127.0.0.1'],
      })
      .exactOptional(),
    api_keys_count: z
      .int32()
      .meta({ description: 'Number of api keys associated with this user', examples: [1] })
      .exactOptional(),
    attachments_permission: z
      .boolean()
      .meta({
        description:
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        examples: [true],
      })
      .exactOptional(),
    authenticate_until: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Scheduled Date/Time at which user will be deactivated',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    authentication_method: z
      .enum([
        'password',
        'unused_former_ldap',
        'sso',
        'none',
        'email_signup',
        'password_with_imported_hash',
      ])
      .meta({ description: 'How is this user authenticated?', examples: ['password'] })
      .exactOptional(),
    avatar_url: z
      .string()
      .meta({ description: "URL holding the user's avatar", examples: ['example'] })
      .exactOptional(),
    billing_permission: z
      .boolean()
      .meta({
        description:
          'Allow this user to perform operations on the account, payments, and invoices?',
      })
      .exactOptional(),
    bypass_inactive_disable: z
      .boolean()
      .meta({ description: 'Exempt this user from being disabled based on inactivity?' })
      .exactOptional(),
    bypass_site_allowed_ips: z
      .boolean()
      .meta({ description: 'Allow this user to skip site-wide IP blacklists?' })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: "User's company", examples: ['ACME Corp.'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When this user was created', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    dav_permission: z
      .boolean()
      .meta({ description: 'Can the user connect with WebDAV?', examples: [true] })
      .exactOptional(),
    days_remaining_until_password_expire: z
      .int32()
      .meta({ description: 'Number of days remaining until password expires', examples: [1] })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description:
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        examples: [true],
      })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'User email address', examples: ['example'] })
      .exactOptional(),
    externally_managed: z
      .boolean()
      .meta({ description: 'Is this user managed by a SsoStrategy?', examples: [true] })
      .exactOptional(),
    first_login_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "User's first login time", examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    ftp_permission: z
      .boolean()
      .meta({ description: 'Can the user access with FTP/FTPS?', examples: [true] })
      .exactOptional(),
    group_ids: z
      .string()
      .meta({
        description: 'Comma-separated list of group IDs of which this user is a member',
        examples: ['example'],
      })
      .exactOptional(),
    header_text: z
      .string()
      .meta({
        description: 'Text to display to the user in the header of the UI',
        examples: ['User-specific message.'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'User ID', examples: [1] })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'Preferred language', examples: ['en'] })
      .exactOptional(),
    last_active_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "User's most recent activity time, which is the latest of most recent login, most recent API use, enablement, or creation",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    last_api_use_at: z.iso
      .datetime({ offset: true })
      .meta({ description: "User's most recent API use time", examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    last_dav_login_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: "User's most recent login time via WebDAV",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    last_desktop_login_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: "User's most recent login time via Desktop app",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    last_ftp_login_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: "User's most recent login time via FTP",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    last_login_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: "User's most recent login time via any protocol",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    last_protocol_cipher: z
      .string()
      .meta({ description: 'The most recent protocol and cipher used', examples: ['example'] })
      .exactOptional(),
    last_restapi_login_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: "User's most recent login time via Rest API",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    last_sftp_login_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: "User's most recent login time via SFTP",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    last_web_login_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: "User's most recent login time via web",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    lockout_expires: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Time in the future that the user will no longer be locked out if applicable',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "User's full name", examples: ['John Doe'] })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description: 'Any internal notes on the user',
        examples: ['Internal notes on this user.'],
      })
      .exactOptional(),
    notification_daily_send_time: z
      .int32()
      .meta({
        description:
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        examples: [18],
      })
      .exactOptional(),
    office_integration_enabled: z
      .boolean()
      .meta({ description: 'Enable integration with Office for the web?', examples: [true] })
      .exactOptional(),
    password_expire_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Password expiration datetime', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    password_expired: z
      .boolean()
      .meta({ description: "Is user's password expired?", examples: [true] })
      .exactOptional(),
    password_set_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: "Last time the user's password was set",
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    password_validity_days: z
      .int32()
      .meta({ description: 'Number of days to allow user to use the same password', examples: [1] })
      .exactOptional(),
    public_keys_count: z
      .int32()
      .meta({ description: 'Number of public keys associated with this user', examples: [1] })
      .exactOptional(),
    receive_admin_alerts: z
      .boolean()
      .meta({
        description:
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        examples: [true],
      })
      .exactOptional(),
    require_2fa: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: '2FA required setting', examples: ['always_require'] })
      .exactOptional(),
    require_password_change: z
      .boolean()
      .meta({
        description: 'Is a password change required upon next user login?',
        examples: [true],
      })
      .exactOptional(),
    restapi_permission: z
      .boolean()
      .meta({ description: 'Can this user access the REST API?', examples: [true] })
      .exactOptional(),
    self_managed: z
      .boolean()
      .meta({
        description: "Does this user manage it's own credentials or is it a shared/bot user?",
        examples: [true],
      })
      .exactOptional(),
    sftp_permission: z
      .boolean()
      .meta({ description: 'Can the user access with SFTP?', examples: [true] })
      .exactOptional(),
    site_admin: z
      .boolean()
      .meta({ description: 'Is the user an administrator for this site?', examples: [true] })
      .exactOptional(),
    skip_welcome_screen: z
      .boolean()
      .meta({ description: 'Skip Welcome page in the UI?', examples: [true] })
      .exactOptional(),
    ssl_required: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: 'SSL required setting', examples: ['always_require'] })
      .exactOptional(),
    sso_strategy_id: z
      .int32()
      .meta({
        description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
        examples: [1],
      })
      .exactOptional(),
    subscribe_to_newsletter: z
      .boolean()
      .meta({ description: 'Is the user subscribed to the newsletter?', examples: [true] })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({ description: 'User time zone', examples: ['Pacific Time (US & Canada)'] })
      .exactOptional(),
    type_of_2fa: z
      .string()
      .meta({
        description:
          'Type(s) of 2FA methods in use.  Will be either `sms`, `totp`, `u2f`, `yubi`, or multiple values sorted alphabetically and joined by an underscore.',
        examples: ['yubi'],
      })
      .exactOptional(),
    user_root: z
      .string()
      .meta({
        description:
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        examples: ['example'],
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: "User's username", examples: ['user'] })
      .exactOptional(),
  })
  .meta({ description: 'Create User' })

export type UserEntity = z.infer<typeof UserEntitySchema>

export const SiteEntitySchema = z
  .object({
    active_sftp_host_key_id: z
      .int32()
      .meta({ description: 'Id of the currently selected custom SFTP Host Key', examples: [1] })
      .exactOptional(),
    admin_user_id: z
      .int32()
      .meta({ description: 'User ID for the main site administrator', examples: [1] })
      .exactOptional(),
    allow_bundle_names: z
      .boolean()
      .meta({ description: 'Are manual Bundle names allowed?', examples: [true] })
      .exactOptional(),
    allowed_2fa_method_bypass_for_ftp_sftp_dav: z
      .boolean()
      .meta({
        description:
          'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
        examples: [true],
      })
      .exactOptional(),
    allowed_2fa_method_sms: z
      .boolean()
      .meta({ description: 'Is SMS two factor authentication allowed?', examples: [true] })
      .exactOptional(),
    allowed_2fa_method_totp: z
      .boolean()
      .meta({ description: 'Is TOTP two factor authentication allowed?', examples: [true] })
      .exactOptional(),
    allowed_2fa_method_u2f: z
      .boolean()
      .meta({ description: 'Is U2F two factor authentication allowed?', examples: [true] })
      .exactOptional(),
    allowed_2fa_method_webauthn: z
      .boolean()
      .meta({ description: 'Is WebAuthn two factor authentication allowed?', examples: [true] })
      .exactOptional(),
    allowed_2fa_method_yubi: z
      .boolean()
      .meta({ description: 'Is yubikey two factor authentication allowed?', examples: [true] })
      .exactOptional(),
    allowed_countries: z
      .string()
      .meta({ description: 'Comma seperated list of allowed Country codes', examples: ['US,DE'] })
      .exactOptional(),
    allowed_ips: z
      .string()
      .meta({ description: 'List of allowed IP addresses', examples: ['example'] })
      .exactOptional(),
    ask_about_overwrites: z
      .boolean()
      .meta({
        description:
          'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
        examples: [true],
      })
      .exactOptional(),
    bundle_activity_notifications: z
      .enum(['never', 'always', 'per_bundle_setting'])
      .meta({
        description: 'Do Bundle owners receive activity notifications?',
        examples: ['never'],
      })
      .exactOptional(),
    bundle_expiration: z
      .int32()
      .meta({ description: 'Site-wide Bundle expiration in days', examples: [1] })
      .exactOptional(),
    bundle_password_required: z
      .boolean()
      .meta({ description: 'Do Bundles require password protection?', examples: [true] })
      .exactOptional(),
    bundle_registration_notifications: z
      .enum(['never', 'always', 'per_bundle_setting'])
      .meta({
        description: 'Do Bundle owners receive registration notification?',
        examples: ['never'],
      })
      .exactOptional(),
    bundle_require_share_recipient: z
      .boolean()
      .meta({ description: 'Do Bundles require recipients for sharing?', examples: [true] })
      .exactOptional(),
    bundle_upload_receipt_notifications: z
      .enum(['never', 'always', 'per_bundle_setting'])
      .meta({
        description: 'Do Bundle uploaders receive upload confirmation notifications?',
        examples: ['never'],
      })
      .exactOptional(),
    bundle_watermark_attachment: ImageEntitySchema.exactOptional(),
    bundle_watermark_value: z
      .object({})
      .meta({
        description:
          'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    color2_left: z
      .string()
      .meta({ description: 'Page link and button color', examples: ['#0066a7'] })
      .exactOptional(),
    color2_link: z
      .string()
      .meta({ description: 'Top bar link color', examples: ['#d34f5d'] })
      .exactOptional(),
    color2_text: z
      .string()
      .meta({ description: 'Page link and button color', examples: ['#0066a7'] })
      .exactOptional(),
    color2_top: z
      .string()
      .meta({ description: 'Top bar background color', examples: ['#000000'] })
      .exactOptional(),
    color2_top_text: z
      .string()
      .meta({ description: 'Top bar text color', examples: ['#ffffff'] })
      .exactOptional(),
    contact_name: z
      .string()
      .meta({ description: 'Site main contact name', examples: ['John Doe'] })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time this site was created', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Preferred currency', examples: ['USD'] })
      .exactOptional(),
    custom_namespace: z
      .boolean()
      .meta({ description: 'Is this site using a custom namespace for users?', examples: [true] })
      .exactOptional(),
    days_to_retain_backups: z
      .int32()
      .meta({ description: 'Number of days to keep deleted files', examples: [30] })
      .exactOptional(),
    default_time_zone: z
      .string()
      .meta({ description: 'Site default time zone', examples: ['Pacific Time (US & Canada)'] })
      .exactOptional(),
    desktop_app: z
      .boolean()
      .meta({ description: 'Is the desktop app enabled?', examples: [true] })
      .exactOptional(),
    desktop_app_session_ip_pinning: z
      .boolean()
      .meta({ description: 'Is desktop app session IP pinning enabled?', examples: [true] })
      .exactOptional(),
    desktop_app_session_lifetime: z
      .int32()
      .meta({ description: 'Desktop app session lifetime (in hours)', examples: [1] })
      .exactOptional(),
    disable_files_certificate_generation: z
      .boolean()
      .meta({
        description:
          'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
        examples: [true],
      })
      .exactOptional(),
    disable_notifications: z
      .boolean()
      .meta({ description: 'Are notifications disabled?', examples: [true] })
      .exactOptional(),
    disable_password_reset: z
      .boolean()
      .meta({ description: 'Is password reset disabled?', examples: [true] })
      .exactOptional(),
    disable_users_from_inactivity_period_days: z
      .int32()
      .meta({
        description:
          'If greater than zero, users will unable to login if they do not show activity within this number of days.',
        examples: [1],
      })
      .exactOptional(),
    disallowed_countries: z
      .string()
      .meta({
        description: 'Comma seperated list of disallowed Country codes',
        examples: ['US,DE'],
      })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'Custom domain', examples: ['my-custom-domain.com'] })
      .exactOptional(),
    domain_hsts_header: z
      .boolean()
      .meta({
        description:
          'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
        examples: [true],
      })
      .exactOptional(),
    domain_letsencrypt_chain: z
      .enum(['default', 'isrg_root_x1', 'dst_root_ca_x3'])
      .meta({
        description: 'Letsencrypt chain to use when registering SSL Certificate for domain.',
        examples: ['example'],
      })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'Main email for this site', examples: ['example'] })
      .exactOptional(),
    folder_permissions_groups_only: z
      .boolean()
      .meta({
        description:
          'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
        examples: [true],
      })
      .exactOptional(),
    ftp_enabled: z
      .boolean()
      .meta({ description: 'Is FTP enabled?', examples: [true] })
      .exactOptional(),
    hipaa: z
      .boolean()
      .meta({
        description: 'Is there a signed HIPAA BAA between Files.com and this site?',
        examples: [true],
      })
      .exactOptional(),
    icon128: ImageEntitySchema.exactOptional(),
    icon16: ImageEntitySchema.exactOptional(),
    icon32: ImageEntitySchema.exactOptional(),
    icon48: ImageEntitySchema.exactOptional(),
    immutable_files_set_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Can files be modified?', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    include_password_in_welcome_email: z
      .boolean()
      .meta({ description: 'Include password in emails to new users?', examples: [true] })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'Site default language', examples: ['en'] })
      .exactOptional(),
    ldap_base_dn: z
      .string()
      .meta({ description: 'Base DN for looking up users in LDAP server', examples: ['example'] })
      .exactOptional(),
    ldap_domain: z
      .string()
      .meta({
        description: 'Domain name that will be appended to usernames',
        examples: ['mysite.com'],
      })
      .exactOptional(),
    ldap_enabled: z
      .boolean()
      .meta({ description: 'Main LDAP setting: is LDAP enabled?', examples: [true] })
      .exactOptional(),
    ldap_group_action: z
      .string()
      .meta({ description: 'Should we sync groups from LDAP server?', examples: ['disabled'] })
      .exactOptional(),
    ldap_group_exclusion: z
      .string()
      .meta({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
        examples: ['example'],
      })
      .exactOptional(),
    ldap_group_inclusion: z
      .string()
      .meta({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
        examples: ['example'],
      })
      .exactOptional(),
    ldap_host: z
      .string()
      .meta({ description: 'LDAP host', examples: ['ldap.site.com'] })
      .exactOptional(),
    ldap_host_2: z
      .string()
      .meta({ description: 'LDAP backup host', examples: ['ldap2.site.com'] })
      .exactOptional(),
    ldap_host_3: z
      .string()
      .meta({ description: 'LDAP backup host', examples: ['ldap3.site.com'] })
      .exactOptional(),
    ldap_port: z
      .int32()
      .meta({ description: 'LDAP port', examples: [1] })
      .exactOptional(),
    ldap_secure: z
      .boolean()
      .meta({ description: 'Use secure LDAP?', examples: [true] })
      .exactOptional(),
    ldap_type: z
      .string()
      .meta({ description: 'LDAP type', examples: ['open_ldap'] })
      .exactOptional(),
    ldap_user_action: z
      .string()
      .meta({ description: 'Should we sync users from LDAP server?', examples: ['disabled'] })
      .exactOptional(),
    ldap_user_include_groups: z
      .string()
      .meta({
        description:
          'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
        examples: ['example'],
      })
      .exactOptional(),
    ldap_username: z
      .string()
      .meta({
        description: 'Username for signing in to LDAP server.',
        examples: ['[ldap username]'],
      })
      .exactOptional(),
    ldap_username_field: z
      .string()
      .meta({ description: 'LDAP username field', examples: ['sAMAccountName'] })
      .exactOptional(),
    login_help_text: z
      .string()
      .meta({ description: 'Login help text', examples: ['Login page help text.'] })
      .exactOptional(),
    logo: ImageEntitySchema.exactOptional(),
    max_prior_passwords: z
      .int32()
      .meta({ description: 'Number of prior passwords to disallow', examples: [1] })
      .exactOptional(),
    mobile_app: z
      .boolean()
      .meta({ description: 'Is the mobile app enabled?', examples: [true] })
      .exactOptional(),
    mobile_app_session_ip_pinning: z
      .boolean()
      .meta({ description: 'Is mobile app session IP pinning enabled?', examples: [true] })
      .exactOptional(),
    mobile_app_session_lifetime: z
      .int32()
      .meta({ description: 'Mobile app session lifetime (in hours)', examples: [1] })
      .exactOptional(),
    motd_text: z
      .string()
      .meta({
        description: 'A message to show users when they connect via FTP or SFTP.',
        examples: ['example'],
      })
      .exactOptional(),
    motd_use_for_ftp: z
      .boolean()
      .meta({ description: 'Show message to users connecting via FTP', examples: [true] })
      .exactOptional(),
    motd_use_for_sftp: z
      .boolean()
      .meta({ description: 'Show message to users connecting via SFTP', examples: [true] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Site name', examples: ['My Site'] })
      .exactOptional(),
    next_billing_amount: z
      .number()
      .meta({ description: 'Next billing amount', examples: [1] })
      .exactOptional(),
    next_billing_date: z
      .string()
      .meta({ description: 'Next billing date', examples: ['Apr 20'] })
      .exactOptional(),
    non_sso_groups_allowed: z
      .boolean()
      .meta({
        description:
          'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
        examples: [true],
      })
      .exactOptional(),
    non_sso_users_allowed: z
      .boolean()
      .meta({
        description:
          'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
        examples: [true],
      })
      .exactOptional(),
    office_integration_available: z
      .boolean()
      .meta({ description: 'Allow users to use Office for the web?', examples: [true] })
      .exactOptional(),
    office_integration_type: z
      .enum(['only_office', 'office_365', 'disabled'])
      .meta({
        description: 'Office integration application used to edit and view the MS Office documents',
        examples: ['example'],
      })
      .exactOptional(),
    oncehub_link: z
      .string()
      .meta({
        description: 'Link to scheduling a meeting with our Sales team',
        examples: ['https://go.oncehub.com/files'],
      })
      .exactOptional(),
    opt_out_global: z
      .boolean()
      .meta({ description: 'Use servers in the USA only?', examples: [true] })
      .exactOptional(),
    overage_notified_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Last time the site was notified about an overage',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    overage_notify: z
      .boolean()
      .meta({ description: 'Notify site email of overages?', examples: [true] })
      .exactOptional(),
    overdue: z
      .boolean()
      .meta({ description: "Is this site's billing overdue?", examples: [true] })
      .exactOptional(),
    password_min_length: z
      .int32()
      .meta({ description: 'Shortest password length for users', examples: [1] })
      .exactOptional(),
    password_require_letter: z
      .boolean()
      .meta({ description: 'Require a letter in passwords?', examples: [true] })
      .exactOptional(),
    password_require_mixed: z
      .boolean()
      .meta({ description: 'Require lower and upper case letters in passwords?', examples: [true] })
      .exactOptional(),
    password_require_number: z
      .boolean()
      .meta({ description: 'Require a number in passwords?', examples: [true] })
      .exactOptional(),
    password_require_special: z
      .boolean()
      .meta({ description: 'Require special characters in password?', examples: [true] })
      .exactOptional(),
    password_require_unbreached: z
      .boolean()
      .meta({
        description:
          'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
        examples: [true],
      })
      .exactOptional(),
    password_requirements_apply_to_bundles: z
      .boolean()
      .meta({
        description:
          "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
        examples: [true],
      })
      .exactOptional(),
    password_validity_days: z
      .int32()
      .meta({ description: 'Number of days password is valid', examples: [1] })
      .exactOptional(),
    phone: z
      .string()
      .meta({ description: 'Site phone number', examples: ['555-555-5555'] })
      .exactOptional(),
    pin_all_remote_servers_to_site_region: z
      .boolean()
      .meta({
        description:
          'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
        examples: [true],
      })
      .exactOptional(),
    reply_to_email: z
      .email()
      .meta({ description: 'Reply-to email for this site', examples: ['example'] })
      .exactOptional(),
    require_2fa: z
      .boolean()
      .meta({ description: 'Require two-factor authentication for all users?', examples: [true] })
      .exactOptional(),
    require_2fa_stop_time: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'If set, requirement for two-factor authentication has been scheduled to end on this date-time.',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    require_2fa_user_type: z
      .enum(['all', 'folder_and_site_admins', 'site_admins'])
      .meta({
        description:
          'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
        examples: ['`site_admins`'],
      })
      .exactOptional(),
    session: SessionEntitySchema.exactOptional(),
    session_expiry: z
      .number()
      .meta({ description: 'Session expiry in hours', examples: [6] })
      .exactOptional(),
    session_expiry_minutes: z
      .int32()
      .meta({ description: 'Session expiry in minutes', examples: [360] })
      .exactOptional(),
    session_pinned_by_ip: z
      .boolean()
      .meta({
        description:
          'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
        examples: [true],
      })
      .exactOptional(),
    sftp_enabled: z
      .boolean()
      .meta({ description: 'Is SFTP enabled?', examples: [true] })
      .exactOptional(),
    sftp_host_key_type: z
      .enum(['default', 'exavault', 'custom'])
      .meta({ description: 'Sftp Host Key Type', examples: ['default'] })
      .exactOptional(),
    sftp_insecure_ciphers: z
      .boolean()
      .meta({
        description:
          'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
      })
      .exactOptional(),
    sftp_user_root_enabled: z
      .boolean()
      .meta({ description: 'Use user FTP roots also for SFTP?' })
      .exactOptional(),
    sharing_enabled: z
      .boolean()
      .meta({ description: 'Allow bundle creation', examples: [true] })
      .exactOptional(),
    show_request_access_link: z
      .boolean()
      .meta({
        description: 'Show request access link for users without access?  Currently unused.',
        examples: [true],
      })
      .exactOptional(),
    site_footer: z
      .string()
      .meta({ description: 'Custom site footer text', examples: ['example'] })
      .exactOptional(),
    site_header: z
      .string()
      .meta({ description: 'Custom site header text', examples: ['example'] })
      .exactOptional(),
    smtp_address: z
      .string()
      .meta({ description: 'SMTP server hostname or IP', examples: ['smtp.my-mail-server.com'] })
      .exactOptional(),
    smtp_authentication: z
      .string()
      .meta({ description: 'SMTP server authentication type', examples: ['plain'] })
      .exactOptional(),
    smtp_from: z
      .string()
      .meta({
        description: 'From address to use when mailing through custom SMTP',
        examples: ['me@my-mail-server.com'],
      })
      .exactOptional(),
    smtp_port: z
      .int32()
      .meta({ description: 'SMTP server port', examples: [25] })
      .exactOptional(),
    smtp_username: z
      .string()
      .meta({ description: 'SMTP server username', examples: ['mail'] })
      .exactOptional(),
    ssl_required: z
      .boolean()
      .meta({ description: 'Is SSL required?  Disabling this is insecure.', examples: [true] })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({ description: 'Site subdomain', examples: ['mysite'] })
      .exactOptional(),
    switch_to_plan_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'If switching plans, when does the new plan take effect?',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    tls_disabled: z
      .boolean()
      .meta({
        description: 'Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.',
      })
      .exactOptional(),
    trial_days_left: z
      .int32()
      .meta({ description: 'Number of days left in trial', examples: [1] })
      .exactOptional(),
    trial_until: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When does this Site trial expire?',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last time this Site was updated', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    uploads_via_email_authentication: z
      .boolean()
      .meta({
        description: 'Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?',
        examples: [true],
      })
      .exactOptional(),
    use_provided_modified_at: z
      .boolean()
      .meta({
        description: 'Allow uploaders to set `provided_modified_at` for uploaded files?',
        examples: [true],
      })
      .exactOptional(),
    user: UserEntitySchema.exactOptional(),
    user_lockout: z
      .boolean()
      .meta({
        description: 'Will users be locked out after incorrect login attempts?',
        examples: [true],
      })
      .exactOptional(),
    user_lockout_lock_period: z
      .int32()
      .meta({ description: 'How many hours to lock user out for failed password?', examples: [1] })
      .exactOptional(),
    user_lockout_tries: z
      .int32()
      .meta({
        description:
          'Number of login tries within `user_lockout_within` hours before users are locked out',
        examples: [1],
      })
      .exactOptional(),
    user_lockout_within: z
      .int32()
      .meta({ description: 'Number of hours for user lockout window', examples: [6] })
      .exactOptional(),
    user_requests_enabled: z
      .boolean()
      .meta({ description: 'Enable User Requests feature', examples: [true] })
      .exactOptional(),
    user_requests_notify_admins: z
      .boolean()
      .meta({
        description: 'Send email to site admins when a user request is received?',
        examples: [true],
      })
      .exactOptional(),
    welcome_custom_text: z
      .string()
      .meta({
        description: 'Custom text send in user welcome email',
        examples: ['Welcome to my site!'],
      })
      .exactOptional(),
    welcome_email_cc: z
      .email()
      .meta({
        description: 'Include this email in welcome emails if enabled',
        examples: ['example'],
      })
      .exactOptional(),
    welcome_email_enabled: z
      .boolean()
      .meta({ description: 'Will the welcome email be sent to new users?', examples: [true] })
      .exactOptional(),
    welcome_email_subject: z
      .string()
      .meta({
        description: 'Include this email subject in welcome emails if enabled',
        examples: ['example'],
      })
      .exactOptional(),
    welcome_screen: z
      .enum(['enabled', 'hidden', 'disabled'])
      .meta({ description: 'Does the welcome screen appear?', examples: ['user_controlled'] })
      .exactOptional(),
    windows_mode_ftp: z
      .boolean()
      .meta({ description: 'Does FTP user Windows emulation mode?', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'Show site settings' })

export type SiteEntity = z.infer<typeof SiteEntitySchema>

export const SsoStrategyEntitySchema = z
  .object({
    deprovision_behavior: z
      .enum(['disable', 'delete'])
      .meta({ description: 'Method used for deprovisioning users.', examples: ['disable'] })
      .exactOptional(),
    deprovision_groups: z
      .boolean()
      .meta({
        description:
          'Auto-deprovision group membership based on group memberships on the SSO side?',
      })
      .exactOptional(),
    deprovision_users: z.boolean().meta({ description: 'Auto-deprovision users?' }).exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'Is strategy enabled?  This may become automatically set to `false` after a high number and duration of failures.',
        examples: [true],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'ID', examples: [1] })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'Custom label for the SSO provider on the login page.',
        examples: ['My Corporate SSO Provider'],
      })
      .exactOptional(),
    ldap_base_dn: z
      .string()
      .meta({ description: 'Base DN for looking up users in LDAP server', examples: ['example'] })
      .exactOptional(),
    ldap_domain: z
      .string()
      .meta({
        description: 'Domain name that will be appended to LDAP usernames',
        examples: ['mysite.com'],
      })
      .exactOptional(),
    ldap_host: z
      .string()
      .meta({ description: 'LDAP host', examples: ['ldap.site.com'] })
      .exactOptional(),
    ldap_host_2: z
      .string()
      .meta({ description: 'LDAP backup host', examples: ['ldap2.site.com'] })
      .exactOptional(),
    ldap_host_3: z
      .string()
      .meta({ description: 'LDAP backup host', examples: ['ldap3.site.com'] })
      .exactOptional(),
    ldap_port: z
      .int32()
      .meta({ description: 'LDAP port', examples: [1] })
      .exactOptional(),
    ldap_secure: z
      .boolean()
      .meta({ description: 'Use secure LDAP?', examples: [true] })
      .exactOptional(),
    ldap_username: z
      .string()
      .meta({
        description: 'Username for signing in to LDAP server.',
        examples: ['[ldap username]'],
      })
      .exactOptional(),
    ldap_username_field: z
      .enum(['sAMAccountName', 'userPrincipalName'])
      .meta({ description: 'LDAP username field', examples: ['sAMAccountName'] })
      .exactOptional(),
    logo_url: z
      .string()
      .meta({
        description: 'URL holding a custom logo for the SSO provider on the login page.',
        examples: ['https://mysite.files.com/.../logo.png'],
      })
      .exactOptional(),
    protocol: z
      .enum(['oauth2', '_unused_openid2', 'saml', 'active_directory', 'open_ldap', 'scim'])
      .meta({ description: 'SSO Protocol', examples: ['oauth2'] })
      .exactOptional(),
    provider: z
      .enum([
        'google',
        'auth0',
        'okta',
        'atlassian',
        'azure',
        'box',
        'dropbox',
        'slack',
        '_unused_ubuntu',
        'onelogin',
        'saml',
        'idaptive',
        'ldap',
        'scim',
      ])
      .meta({ description: 'Provider name', examples: ['okta'] })
      .exactOptional(),
    provision_attachments_permission: z
      .boolean()
      .meta({
        description:
          'DEPRECATED: Auto-provisioned users get Sharing permission. Use a Group with the Bundle permission instead.',
        examples: [true],
      })
      .exactOptional(),
    provision_company: z
      .string()
      .meta({
        description: 'Default company for auto provisioned users.',
        examples: ['ACME Corp.'],
      })
      .exactOptional(),
    provision_dav_permission: z
      .boolean()
      .meta({ description: 'Auto-provisioned users get WebDAV permission?', examples: [true] })
      .exactOptional(),
    provision_email_signup_groups: z
      .string()
      .meta({
        description:
          'Comma-separated list of group names whose members will be created with email_signup authentication.',
        examples: ['Employees'],
      })
      .exactOptional(),
    provision_ftp_permission: z
      .boolean()
      .meta({ description: 'Auto-provisioned users get FTP permission?', examples: [true] })
      .exactOptional(),
    provision_group_default: z
      .string()
      .meta({
        description:
          'Comma-separated list of group names for groups to automatically add all auto-provisioned users to.',
        examples: ['Employees'],
      })
      .exactOptional(),
    provision_group_exclusion: z
      .string()
      .meta({
        description:
          'Comma-separated list of group names for groups (with optional wildcards) that will be excluded from auto-provisioning.',
        examples: ['Employees'],
      })
      .exactOptional(),
    provision_group_inclusion: z
      .string()
      .meta({
        description:
          'Comma-separated list of group names for groups (with optional wildcards) that will be auto-provisioned.',
        examples: ['Employees'],
      })
      .exactOptional(),
    provision_group_required: z
      .string()
      .meta({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to require membership for user provisioning.',
        examples: ['example'],
      })
      .exactOptional(),
    provision_groups: z
      .boolean()
      .meta({
        description: 'Auto-provision group membership based on group memberships on the SSO side?',
      })
      .exactOptional(),
    provision_sftp_permission: z
      .boolean()
      .meta({ description: 'Auto-provisioned users get SFTP permission?', examples: [true] })
      .exactOptional(),
    provision_site_admin_groups: z
      .string()
      .meta({
        description:
          'Comma-separated list of group names whose members will be created as Site Admins.',
        examples: ['Employees'],
      })
      .exactOptional(),
    provision_time_zone: z
      .string()
      .meta({
        description: 'Default time zone for auto provisioned users.',
        examples: ['Eastern Time (US & Canada)'],
      })
      .exactOptional(),
    provision_users: z.boolean().meta({ description: 'Auto-provision users?' }).exactOptional(),
    saml_provider_cert_fingerprint: z
      .string()
      .meta({
        description:
          'Identity provider sha256 cert fingerprint if saml_provider_metadata_url is not available.',
        examples: ['example'],
      })
      .exactOptional(),
    saml_provider_issuer_url: z
      .string()
      .meta({ description: 'Identity provider issuer url', examples: ['example'] })
      .exactOptional(),
    saml_provider_metadata_content: z
      .string()
      .meta({ description: 'Custom identity provider metadata', examples: ['example'] })
      .exactOptional(),
    saml_provider_metadata_url: z
      .string()
      .meta({ description: 'Metadata URL for the SAML identity provider', examples: ['example'] })
      .exactOptional(),
    saml_provider_slo_target_url: z
      .string()
      .meta({ description: 'Identity provider SLO endpoint', examples: ['example'] })
      .exactOptional(),
    saml_provider_sso_target_url: z
      .string()
      .meta({
        description:
          'Identity provider SSO endpoint if saml_provider_metadata_url is not available.',
        examples: ['example'],
      })
      .exactOptional(),
    scim_authentication_method: z
      .enum(['none', 'basic', 'token'])
      .meta({ description: 'SCIM authentication type.', examples: ['example'] })
      .exactOptional(),
    scim_oauth_access_token: z
      .string()
      .meta({ description: 'SCIM OAuth Access Token.', examples: ['example'] })
      .exactOptional(),
    scim_oauth_access_token_expires_at: z
      .string()
      .meta({ description: 'SCIM OAuth Access Token Expiration Time.', examples: ['example'] })
      .exactOptional(),
    scim_username: z
      .string()
      .meta({ description: 'SCIM username.', examples: ['example'] })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({ description: 'Subdomain', examples: ['my-site'] })
      .exactOptional(),
  })
  .meta({ description: 'List Sso Strategies' })

export type SsoStrategyEntity = z.infer<typeof SsoStrategyEntitySchema>

export const StatusEntitySchema = z
  .object({
    clickwrap_body: z
      .string()
      .meta({ description: 'Required Clickwrap body', examples: ['example'] })
      .exactOptional(),
    clickwrap_id: z
      .int32()
      .meta({ description: 'Required Clickwrap id', examples: [1] })
      .exactOptional(),
    code: z
      .int32()
      .meta({ description: 'Status HTTP code', examples: [200] })
      .exactOptional(),
    data: AutoEntitySchema.exactOptional(),
    errors: z
      .array(ErrorsEntitySchema)
      .meta({ description: 'A list of api errors', examples: [[null]] })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error message', examples: ['example'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Status message', examples: [''] })
      .exactOptional(),
  })
  .meta({ description: 'Test webhook.' })

export type StatusEntity = z.infer<typeof StatusEntitySchema>

export const StyleEntitySchema = z
  .object({
    id: z
      .int32()
      .meta({ description: 'Style ID', examples: [1] })
      .exactOptional(),
    logo: ImageEntitySchema.exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path', examples: ['example'] })
      .exactOptional(),
    thumbnail: ImageEntitySchema.exactOptional(),
  })
  .meta({ description: 'Show Style' })

export type StyleEntity = z.infer<typeof StyleEntitySchema>

export const UsageDailySnapshotEntitySchema = z
  .object({
    api_usage_available: z
      .boolean()
      .meta({
        description:
          'True if the API usage fields `read_api_usage` and `write_api_usage` can be relied upon.  If this is false, we suggest hiding that value from any UI.',
        examples: [true],
      })
      .exactOptional(),
    current_storage: z
      .int32()
      .meta({ description: 'GB of Files Native Storage used on this day.', examples: [1] })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({ description: 'The date of this usage record', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    deleted_files_counted_in_minimum: z
      .int32()
      .meta({
        description:
          'GB of Files Native Storage used on this day for files that have been permanently deleted but were uploaded less than 30 days ago, and are still billable.',
        examples: [1],
      })
      .exactOptional(),
    deleted_files_storage: z
      .int32()
      .meta({
        description:
          'GB of Files Native Storage used on this day for files that have been deleted and are stored as backups.',
        examples: [1],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'ID of the usage record', examples: [1] })
      .exactOptional(),
    read_api_usage: z
      .int32()
      .meta({
        description:
          'Read API Calls used on this day. Note: only updated for days before the current day.',
        examples: [1],
      })
      .exactOptional(),
    root_storage: z
      .int32()
      .meta({
        description:
          'GB of Files Native Storage used for the root folder.  Included here because this value will not be part of `usage_by_top_level_dir`',
        examples: [1],
      })
      .exactOptional(),
    usage_by_top_level_dir: z
      .object({})
      .meta({
        description: 'Usage broken down by each top-level folder',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
    user_count: z
      .int32()
      .meta({ description: 'Number of billable users as of this day.', examples: [1] })
      .exactOptional(),
    write_api_usage: z
      .int32()
      .meta({
        description:
          'Write API Calls used on this day. Note: only updated for days before the current day.',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Usage Daily Snapshots' })

export type UsageDailySnapshotEntity = z.infer<typeof UsageDailySnapshotEntitySchema>

export const UsageSnapshotEntitySchema = z
  .object({
    bytes_sent: z
      .number()
      .meta({
        description: 'Transfer Usage for period - Outbound GB from Files Native Storage',
        examples: [1],
      })
      .exactOptional(),
    current_storage: z
      .number()
      .meta({
        description:
          'Current total Storage Usage GB as of end date (not necessarily high water mark, which is used for billing)',
        examples: [1],
      })
      .exactOptional(),
    deleted_files_counted_in_minimum: z
      .number()
      .meta({
        description:
          'Storage Usage for files that are deleted but uploaded within last 30 days as of end date (not necessarily high water mark, which is used for billing)',
        examples: [1],
      })
      .exactOptional(),
    deleted_files_storage: z
      .number()
      .meta({
        description:
          'Storage Usage for files that are deleted but retained as backups as of end date (not necessarily high water mark, which is used for billing)',
        examples: [1],
      })
      .exactOptional(),
    end_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Usage snapshot end date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    high_water_storage: z
      .number()
      .meta({
        description: 'Highest Storage Usage GB recorded in time period (used for billing)',
        examples: [1],
      })
      .exactOptional(),
    high_water_user_count: z
      .number()
      .meta({ description: 'Highest user count number in time period', examples: [1] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'Usage snapshot ID', examples: [1] })
      .exactOptional(),
    root_storage: z
      .number()
      .meta({
        description:
          'Storage Usage for root folder as of end date (not necessarily high water mark, which is used for billing)',
        examples: [1],
      })
      .exactOptional(),
    start_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Usage snapshot start date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    sync_bytes_received: z
      .number()
      .meta({
        description: 'Transfer Usage for period - Inbound GB to Remote Servers (Sync/Mount)',
        examples: [1],
      })
      .exactOptional(),
    sync_bytes_sent: z
      .number()
      .meta({
        description: 'Transfer Usage for period - Outbound GB from Remote Servers (Sync/Mount)',
        examples: [1],
      })
      .exactOptional(),
    total_billable_transfer_usage: z
      .number()
      .meta({ description: 'Transfer usage for period - Total Billable amount', examples: [1] })
      .exactOptional(),
    total_billable_usage: z
      .number()
      .meta({ description: 'Storage + Transfer Usage - Total Billable amount', examples: [1] })
      .exactOptional(),
    usage_by_top_level_dir: z
      .object({})
      .meta({
        description:
          'Storage Usage - map of root folders to their usage as of end date (not necessarily high water mark, which is used for billing)',
        examples: [{ key: 'example value' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'List Usage Snapshots' })

export type UsageSnapshotEntity = z.infer<typeof UsageSnapshotEntitySchema>

export const UserCipherUseEntitySchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The earliest recorded use of this combination of interface and protocol and cipher (for this user)',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'UserCipherUse ID', examples: [1] })
      .exactOptional(),
    interface: z
      .enum(['web', 'ftp', 'sftp', 'dav', 'desktop', 'restapi', 'robot', 'jsapi'])
      .meta({ description: 'The interface accessed', examples: ['restapi'] })
      .exactOptional(),
    protocol_cipher: z
      .string()
      .meta({
        description: 'The protocol and cipher employed',
        examples: ['TLSv1.2; ECDHE-RSA-AES256-GCM-SHA384'],
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The most recent use of this combination of interface and protocol and cipher (for this user)',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    user_id: z
      .int32()
      .meta({ description: 'ID of the user who performed this access', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'List User Cipher Uses' })

export type UserCipherUseEntity = z.infer<typeof UserCipherUseEntitySchema>

export const UserRequestEntitySchema = z
  .object({
    details: z
      .string()
      .meta({ description: "Details of the user's request", examples: ['Changed Departments'] })
      .exactOptional(),
    email: z
      .email()
      .meta({ description: 'User email address', examples: ['example'] })
      .exactOptional(),
    id: z
      .int32()
      .meta({ description: 'ID', examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "User's full name", examples: ['John Doe'] })
      .exactOptional(),
  })
  .meta({ description: 'Create User Request' })

export type UserRequestEntity = z.infer<typeof UserRequestEntitySchema>

export const WebhookTestEntitySchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'Status HTTP code', examples: [200] })
      .exactOptional(),
    data: AutoEntitySchema.exactOptional(),
    message: z
      .string()
      .meta({ description: 'Error message', examples: [''] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Status message', examples: [''] })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'The success status of the webhook test', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'Create Webhook Test' })

export type WebhookTestEntity = z.infer<typeof WebhookTestEntitySchema>

export const PatchFormFieldSetsSchema = z
  .object({
    form_fields: z
      .array(
        z.object({
          default_option: z
            .string()
            .meta({ description: 'Default option to be preselected in the dropdown or radio.' })
            .exactOptional(),
          field_type: z
            .string()
            .meta({ description: 'Type of field: text, text_area, dropdown, or radio' })
            .exactOptional(),
          help_text: z.string().meta({ description: 'Help text of field' }).exactOptional(),
          id: z.int32().meta({ description: 'Id of existing Form Field' }).exactOptional(),
          label: z.string().meta({ description: 'Label of Field' }).exactOptional(),
          options_for_select: z
            .string()
            .meta({ description: 'List of options for dropdown or radio' })
            .exactOptional(),
          required: z
            .boolean()
            .meta({ description: 'Is this a required field? (default true)' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    skip_company: z.boolean().meta({ description: 'Skip validating company' }).exactOptional(),
    skip_email: z.boolean().meta({ description: 'Skip validating form email' }).exactOptional(),
    skip_name: z.boolean().meta({ description: 'Skip validating form name' }).exactOptional(),
    title: z.string().meta({ description: 'Title to be displayed' }).exactOptional(),
  })
  .meta({ description: 'Update Form Field Set' })

export type PatchFormFieldSets = z.infer<typeof PatchFormFieldSetsSchema>

export const PostFormFieldSetsSchema = z
  .object({
    form_fields: z
      .array(
        z.object({
          default_option: z
            .string()
            .meta({ description: 'Default option to be preselected in the dropdown or radio.' })
            .exactOptional(),
          field_type: z
            .string()
            .meta({ description: 'Type of field: text, text_area, dropdown, or radio' })
            .exactOptional(),
          help_text: z.string().meta({ description: 'Help text of field' }).exactOptional(),
          id: z.int32().meta({ description: 'Id of existing Form Field' }).exactOptional(),
          label: z.string().meta({ description: 'Label of Field' }).exactOptional(),
          options_for_select: z
            .string()
            .meta({ description: 'List of options for dropdown or radio' })
            .exactOptional(),
          required: z
            .boolean()
            .meta({ description: 'Is this a required field? (default true)' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    skip_company: z.boolean().meta({ description: 'Skip validating company' }).exactOptional(),
    skip_email: z.boolean().meta({ description: 'Skip validating form email' }).exactOptional(),
    skip_name: z.boolean().meta({ description: 'Skip validating form name' }).exactOptional(),
    title: z.string().meta({ description: 'Title to be displayed' }).exactOptional(),
    user_id: z
      .int32()
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Create Form Field Set' })

export type PostFormFieldSets = z.infer<typeof PostFormFieldSetsSchema>

export const ApiKeySecurityScheme = {
  description: 'API Key - supports user-based or site-wide API keys',
  in: 'header',
  name: 'X-FilesAPI-Key',
  type: 'apiKey',
}

export const PatchFileCommentsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({ body: z.string().meta({ description: 'Comment body.' }) }),
    },
  },
  required: true,
}
export const PatchGroupUsersIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        admin: z
          .boolean()
          .meta({ description: 'Is the user a group administrator?' })
          .exactOptional(),
        group_id: z.int32().meta({ description: 'Group ID to add user to.' }),
        user_id: z.int32().meta({ description: 'User ID to add to group.' }),
      }),
    },
  },
  required: true,
}
export const PatchGroupsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        admin_ids: z
          .string()
          .meta({
            description:
              'A list of group admin user ids. If sent as a string, should be comma-delimited.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Group name.' }).exactOptional(),
        notes: z.string().meta({ description: 'Group notes.' }).exactOptional(),
        user_ids: z
          .string()
          .meta({
            description: 'A list of user ids. If sent as a string, should be comma-delimited.',
          })
          .exactOptional(),
      }),
    },
  },
}
export const PatchProjectsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        global_access: z
          .string()
          .meta({
            description:
              'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
          }),
      }),
    },
  },
  required: true,
}
export const PatchUserRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        allowed_ips: z
          .string()
          .meta({
            description: 'A list of allowed IPs if applicable.  Newline delimited',
            examples: ['127.0.0.1'],
          })
          .exactOptional(),
        announcements_read: z
          .boolean()
          .meta({
            description: 'Signifies that the user has read all the announcements in the UI.',
          })
          .exactOptional(),
        attachments_permission: z
          .boolean()
          .meta({
            description:
              'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
            examples: [true],
          })
          .exactOptional(),
        authenticate_until: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Scheduled Date/Time at which user will be deactivated',
            examples: ['2000-01-01T01:00:00Z'],
          })
          .exactOptional(),
        authentication_method: z
          .enum([
            'password',
            'unused_former_ldap',
            'sso',
            'none',
            'email_signup',
            'password_with_imported_hash',
          ])
          .meta({ description: 'How is this user authenticated?', examples: ['password'] })
          .exactOptional(),
        avatar_delete: z
          .boolean()
          .meta({ description: 'If true, the avatar will be deleted.' })
          .exactOptional(),
        avatar_file: z
          .file()
          .meta({ description: 'An image file for your user avatar.' })
          .exactOptional(),
        billing_permission: z
          .boolean()
          .meta({
            description:
              'Allow this user to perform operations on the account, payments, and invoices?',
          })
          .exactOptional(),
        bypass_inactive_disable: z
          .boolean()
          .meta({ description: 'Exempt this user from being disabled based on inactivity?' })
          .exactOptional(),
        bypass_site_allowed_ips: z
          .boolean()
          .meta({ description: 'Allow this user to skip site-wide IP blacklists?' })
          .exactOptional(),
        change_password: z
          .string()
          .meta({ description: 'Used for changing a password on an existing user.' })
          .exactOptional(),
        change_password_confirmation: z
          .string()
          .meta({
            description:
              'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
          })
          .exactOptional(),
        company: z
          .string()
          .meta({ description: "User's company", examples: ['ACME Corp.'] })
          .exactOptional(),
        dav_permission: z
          .boolean()
          .meta({ description: 'Can the user connect with WebDAV?', examples: [true] })
          .exactOptional(),
        disabled: z
          .boolean()
          .meta({
            description:
              'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
            examples: [true],
          })
          .exactOptional(),
        email: z.string().meta({ description: "User's email." }).exactOptional(),
        ftp_permission: z
          .boolean()
          .meta({ description: 'Can the user access with FTP/FTPS?', examples: [true] })
          .exactOptional(),
        grant_permission: z
          .string()
          .meta({
            description:
              'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
          })
          .exactOptional(),
        group_id: z
          .int32()
          .meta({ description: 'Group ID to associate this user with.' })
          .exactOptional(),
        group_ids: z
          .string()
          .meta({
            description: 'A list of group ids to associate this user with.  Comma delimited.',
          })
          .exactOptional(),
        header_text: z
          .string()
          .meta({
            description: 'Text to display to the user in the header of the UI',
            examples: ['User-specific message.'],
          })
          .exactOptional(),
        imported_password_hash: z
          .string()
          .meta({
            description:
              "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
          })
          .exactOptional(),
        language: z
          .string()
          .meta({ description: 'Preferred language', examples: ['en'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: "User's full name", examples: ['John Doe'] })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description: 'Any internal notes on the user',
            examples: ['Internal notes on this user.'],
          })
          .exactOptional(),
        notification_daily_send_time: z
          .int32()
          .meta({
            description:
              'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
            examples: [18],
          })
          .exactOptional(),
        office_integration_enabled: z
          .boolean()
          .meta({ description: 'Enable integration with Office for the web?', examples: [true] })
          .exactOptional(),
        password: z.string().meta({ description: 'User password.' }).exactOptional(),
        password_confirmation: z
          .string()
          .meta({
            description:
              'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
          })
          .exactOptional(),
        password_validity_days: z
          .int32()
          .meta({
            description: 'Number of days to allow user to use the same password',
            examples: [1],
          })
          .exactOptional(),
        receive_admin_alerts: z
          .boolean()
          .meta({
            description:
              'Should the user receive admin alerts such a certificate expiration notifications and overages?',
            examples: [true],
          })
          .exactOptional(),
        require_2fa: z
          .enum(['use_system_setting', 'always_require', 'never_require'])
          .meta({ description: '2FA required setting', examples: ['always_require'] })
          .exactOptional(),
        require_password_change: z
          .boolean()
          .meta({
            description: 'Is a password change required upon next user login?',
            examples: [true],
          })
          .exactOptional(),
        restapi_permission: z
          .boolean()
          .meta({ description: 'Can this user access the REST API?', examples: [true] })
          .exactOptional(),
        self_managed: z
          .boolean()
          .meta({
            description: "Does this user manage it's own credentials or is it a shared/bot user?",
            examples: [true],
          })
          .exactOptional(),
        sftp_permission: z
          .boolean()
          .meta({ description: 'Can the user access with SFTP?', examples: [true] })
          .exactOptional(),
        site_admin: z
          .boolean()
          .meta({ description: 'Is the user an administrator for this site?', examples: [true] })
          .exactOptional(),
        skip_welcome_screen: z
          .boolean()
          .meta({ description: 'Skip Welcome page in the UI?', examples: [true] })
          .exactOptional(),
        ssl_required: z
          .enum(['use_system_setting', 'always_require', 'never_require'])
          .meta({ description: 'SSL required setting', examples: ['always_require'] })
          .exactOptional(),
        sso_strategy_id: z
          .int32()
          .meta({
            description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
            examples: [1],
          })
          .exactOptional(),
        subscribe_to_newsletter: z
          .boolean()
          .meta({ description: 'Is the user subscribed to the newsletter?', examples: [true] })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'User time zone', examples: ['Pacific Time (US & Canada)'] })
          .exactOptional(),
        user_root: z
          .string()
          .meta({
            description:
              'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
            examples: ['example'],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: "User's username", examples: ['user'] })
          .exactOptional(),
      }),
    },
  },
}
export const PostApiKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        description: z
          .string()
          .meta({ description: 'User-supplied description of API key.', examples: ['example'] })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Internal name for the API Key.  For your use.',
            examples: ['My Main API Key'],
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description: 'Folder path restriction for this api key.',
            examples: ['shared/docs'],
          })
          .exactOptional(),
        permission_set: z
          .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
          .default('full')
          .meta({
            description:
              'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
            examples: ['full'],
          })
          .exactOptional(),
        user_id: z
          .int32()
          .meta({
            description: "User ID.  Provide a value of `0` to operate the current session's user.",
          })
          .exactOptional(),
      }),
    },
  },
}
export const PostClickwrapsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        body: z
          .string()
          .meta({
            description: 'Body text of Clickwrap (supports Markdown formatting).',
            examples: ['[Legal body text]'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            examples: ['Example Site NDA for Files.com Use'],
          })
          .exactOptional(),
        use_with_bundles: z
          .enum(['none', 'available', 'require'])
          .meta({ description: 'Use this Clickwrap for Bundles?', examples: ['example'] })
          .exactOptional(),
        use_with_inboxes: z
          .enum(['none', 'available', 'require'])
          .meta({ description: 'Use this Clickwrap for Inboxes?', examples: ['example'] })
          .exactOptional(),
        use_with_users: z
          .enum(['none', 'require'])
          .meta({
            description:
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            examples: ['example'],
          })
          .exactOptional(),
      }),
    },
  },
}
export const PostMessageCommentReactionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        emoji: z.string().meta({ description: 'Emoji to react with.' }),
        user_id: z
          .int32()
          .meta({
            description: "User ID.  Provide a value of `0` to operate the current session's user.",
          })
          .exactOptional(),
      }),
    },
  },
}
export const PostRemoteServersRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        aws_access_key: z
          .string()
          .meta({ description: 'AWS Access Key.', examples: ['example'] })
          .exactOptional(),
        aws_secret_key: z.string().meta({ description: 'AWS secret key.' }).exactOptional(),
        azure_blob_storage_access_key: z
          .string()
          .meta({ description: 'Azure Blob Storage secret key.' })
          .exactOptional(),
        azure_blob_storage_account: z
          .string()
          .meta({
            description: 'Azure Blob Storage Account name',
            examples: ['storage-account-name'],
          })
          .exactOptional(),
        azure_blob_storage_container: z
          .string()
          .meta({ description: 'Azure Blob Storage Container name', examples: ['container-name'] })
          .exactOptional(),
        azure_blob_storage_sas_token: z
          .string()
          .meta({
            description: 'Shared Access Signature (SAS) token',
            examples: ['storage-sas-token'],
          })
          .exactOptional(),
        azure_files_storage_access_key: z
          .string()
          .meta({ description: 'Azure File Storage access key.' })
          .exactOptional(),
        azure_files_storage_account: z
          .string()
          .meta({
            description: 'Azure File Storage Account name',
            examples: ['storage-account-name'],
          })
          .exactOptional(),
        azure_files_storage_sas_token: z
          .string()
          .meta({
            description: 'Shared Access Signature (SAS) token',
            examples: ['storage-sas-token'],
          })
          .exactOptional(),
        azure_files_storage_share_name: z
          .string()
          .meta({ description: 'Azure File Storage Share name', examples: ['share-name'] })
          .exactOptional(),
        backblaze_b2_application_key: z
          .string()
          .meta({ description: 'Backblaze B2 Cloud Storage applicationKey.' })
          .exactOptional(),
        backblaze_b2_bucket: z
          .string()
          .meta({ description: 'Backblaze B2 Cloud Storage Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        backblaze_b2_key_id: z
          .string()
          .meta({ description: 'Backblaze B2 Cloud Storage keyID.' })
          .exactOptional(),
        backblaze_b2_s3_endpoint: z
          .string()
          .meta({
            description: 'Backblaze B2 Cloud Storage S3 Endpoint',
            examples: ['s3.us-west-001.backblazeb2.com'],
          })
          .exactOptional(),
        enable_dedicated_ips: z
          .boolean()
          .meta({
            description: '`true` if remote server only accepts connections from dedicated IPs',
            examples: [true],
          })
          .exactOptional(),
        filebase_access_key: z
          .string()
          .meta({ description: 'Filebase Access Key.', examples: ['example'] })
          .exactOptional(),
        filebase_bucket: z
          .string()
          .meta({ description: 'Filebase Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        filebase_secret_key: z
          .string()
          .meta({ description: 'Filebase secret key' })
          .exactOptional(),
        files_agent_permission_set: z
          .enum(['read_write', 'read_only', 'write_only'])
          .meta({
            description: 'Local permissions for files agent. read_only, write_only, or read_write',
            examples: ['read_write'],
          })
          .exactOptional(),
        files_agent_root: z
          .string()
          .meta({ description: 'Agent local root path', examples: ['example'] })
          .exactOptional(),
        google_cloud_storage_bucket: z
          .string()
          .meta({ description: 'Google Cloud Storage bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        google_cloud_storage_credentials_json: z
          .string()
          .meta({
            description:
              'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
          })
          .exactOptional(),
        google_cloud_storage_project_id: z
          .string()
          .meta({ description: 'Google Cloud Project ID', examples: ['my-project'] })
          .exactOptional(),
        hostname: z
          .string()
          .meta({ description: 'Hostname or IP address', examples: ['remote-server.com'] })
          .exactOptional(),
        max_connections: z
          .int32()
          .meta({
            description:
              'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
            examples: [1],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Internal name for your reference', examples: ['My Remote server'] })
          .exactOptional(),
        one_drive_account_type: z
          .enum(['personal', 'business_other'])
          .meta({
            description: 'Either personal or business_other account types',
            examples: ['personal'],
          })
          .exactOptional(),
        password: z.string().meta({ description: 'Password if needed.' }).exactOptional(),
        pin_to_site_region: z
          .boolean()
          .meta({
            description:
              'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
            examples: [true],
          })
          .exactOptional(),
        port: z
          .int32()
          .meta({ description: 'Port for remote server.  Not needed for S3.', examples: [1] })
          .exactOptional(),
        private_key: z.string().meta({ description: 'Private key if needed.' }).exactOptional(),
        private_key_passphrase: z
          .string()
          .meta({ description: 'Passphrase for private key if needed.' })
          .exactOptional(),
        rackspace_api_key: z
          .string()
          .meta({ description: 'Rackspace API key from the Rackspace Cloud Control Panel.' })
          .exactOptional(),
        rackspace_container: z
          .string()
          .meta({
            description: 'The name of the container (top level directory) where files will sync.',
            examples: ['my-container'],
          })
          .exactOptional(),
        rackspace_region: z
          .string()
          .meta({
            description:
              'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
            examples: ['dfw'],
          })
          .exactOptional(),
        rackspace_username: z
          .string()
          .meta({
            description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
            examples: ['rackspaceuser'],
          })
          .exactOptional(),
        reset_authentication: z
          .boolean()
          .meta({ description: 'Reset authenticated account' })
          .exactOptional(),
        s3_bucket: z
          .string()
          .meta({ description: 'S3 bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        s3_compatible_access_key: z
          .string()
          .meta({ description: 'S3-compatible Access Key.', examples: ['example'] })
          .exactOptional(),
        s3_compatible_bucket: z
          .string()
          .meta({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        s3_compatible_endpoint: z
          .string()
          .meta({ description: 'S3-compatible endpoint', examples: ['mys3platform.com'] })
          .exactOptional(),
        s3_compatible_region: z
          .string()
          .meta({ description: 'S3-compatible endpoint', examples: ['us-east-1'] })
          .exactOptional(),
        s3_compatible_secret_key: z
          .string()
          .meta({ description: 'S3-compatible secret key' })
          .exactOptional(),
        s3_region: z
          .string()
          .meta({ description: 'S3 region', examples: ['us-east-1'] })
          .exactOptional(),
        server_certificate: z
          .enum(['require_match', 'allow_any'])
          .meta({ description: 'Remote server certificate', examples: ['require_match'] })
          .exactOptional(),
        server_host_key: z
          .string()
          .meta({
            description:
              'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
            examples: ['[public key]'],
          })
          .exactOptional(),
        server_type: z
          .enum([
            'ftp',
            'sftp',
            's3',
            'google_cloud_storage',
            'webdav',
            'wasabi',
            'backblaze_b2',
            'one_drive',
            'rackspace',
            'box',
            'dropbox',
            'google_drive',
            'azure',
            'sharepoint',
            's3_compatible',
            'azure_files',
            'files_agent',
            'filebase',
          ])
          .meta({ description: 'Remote server type.', examples: ['s3'] })
          .exactOptional(),
        ssl: z
          .enum(['if_available', 'require', 'require_implicit', 'never'])
          .meta({ description: 'Should we require SSL?', examples: ['if_available'] })
          .exactOptional(),
        ssl_certificate: z
          .string()
          .meta({ description: 'SSL client certificate.' })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description: 'Remote server username.  Not needed for S3 buckets.',
            examples: ['user'],
          })
          .exactOptional(),
        wasabi_access_key: z
          .string()
          .meta({ description: 'Wasabi access key.', examples: ['example'] })
          .exactOptional(),
        wasabi_bucket: z
          .string()
          .meta({ description: 'Wasabi Bucket name', examples: ['my-bucket'] })
          .exactOptional(),
        wasabi_region: z
          .string()
          .meta({ description: 'Wasabi region', examples: ['us-west-1'] })
          .exactOptional(),
        wasabi_secret_key: z.string().meta({ description: 'Wasabi secret key.' }).exactOptional(),
      }),
    },
  },
}
export const PostSftpHostKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        name: z
          .string()
          .meta({ description: 'The friendly name of this SFTP Host Key.' })
          .exactOptional(),
        private_key: z.string().meta({ description: 'The private key data.' }).exactOptional(),
      }),
    },
  },
}
export const PostSiteTestWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        action: z
          .string()
          .meta({ description: 'action for test body', examples: ['test'] })
          .exactOptional(),
        body: z
          .object({})
          .meta({
            description: 'Additional body parameters.',
            examples: [{ 'test-param': 'testvalue' }],
          })
          .exactOptional(),
        encoding: z
          .string()
          .meta({
            description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
            examples: ['RAW'],
          })
          .exactOptional(),
        headers: z
          .object({})
          .meta({
            description: 'Additional request headers.',
            examples: [{ 'x-test-header': 'testvalue' }],
          })
          .exactOptional(),
        method: z
          .string()
          .meta({ description: 'HTTP method(GET or POST).', examples: ['GET'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL for testing the webhook.',
            examples: ['https://www.site.com/...'],
          }),
      }),
    },
  },
  required: true,
}
export const PostUserPublicKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        public_key: z.string().meta({ description: 'Actual contents of SSH key.' }),
        title: z
          .string()
          .meta({ description: 'Internal reference for key.', examples: ['My Main Key'] }),
        user_id: z
          .int32()
          .meta({
            description: "User ID.  Provide a value of `0` to operate the current session's user.",
          })
          .exactOptional(),
      }),
    },
  },
}

export const getActionNotificationExportResultsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    action_notification_export_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(ActionNotificationExportResultEntitySchema),
})

export const postActionNotificationExportsHandler = defineHandler({
  form: z.object({
    end_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'End date/time of export range.', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    query_folder: z
      .string()
      .meta({
        description: 'Return notifications that were triggered by actions in this folder.',
        examples: ['MyFolder'],
      })
      .exactOptional(),
    query_message: z
      .string()
      .meta({
        description: 'Error message associated with the request, if any.',
        examples: ['Connection Refused'],
      })
      .exactOptional(),
    query_path: z
      .string()
      .meta({
        description: 'Return notifications that were triggered by actions on this specific path.',
        examples: ['MyFile.txt'],
      })
      .exactOptional(),
    query_request_method: z
      .string()
      .meta({ description: 'The HTTP request method used by the webhook.', examples: ['GET'] })
      .exactOptional(),
    query_request_url: z
      .string()
      .meta({ description: 'The target webhook URL.', examples: ['http://example.com/webhook'] })
      .exactOptional(),
    query_status: z
      .string()
      .meta({
        description: 'The HTTP status returned from the server in response to the webhook request.',
        examples: ['200'],
      })
      .exactOptional(),
    query_success: z
      .stringbool()
      .meta({
        description:
          'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
        examples: [true],
      })
      .exactOptional(),
    start_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start date/time of export range.', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: ActionNotificationExportEntitySchema,
})

export const getActionNotificationExportsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ActionNotificationExportEntitySchema,
})

export const postActionWebhookFailuresIdRetryHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getApiKeyHandler = defineHandler({ response: ApiKeyEntitySchema })

export const deleteApiKeyHandler = defineHandler({})

export const patchApiKeyHandler = defineHandler({
  form: z.object({
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Internal name for the API Key.  For your use.',
        examples: ['My Main API Key'],
      })
      .exactOptional(),
    permission_set: z
      .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
      .meta({
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        examples: ['full'],
      })
      .exactOptional(),
  }),
  response: ApiKeyEntitySchema,
})

export const getApiKeysHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(ApiKeyEntitySchema),
})

export const postApiKeysHandler = defineHandler({
  form: z.object({
    description: z
      .string()
      .meta({ description: 'User-supplied description of API key.', examples: ['example'] })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Internal name for the API Key.  For your use.',
        examples: ['My Main API Key'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path restriction for this api key.', examples: ['shared/docs'] })
      .exactOptional(),
    permission_set: z
      .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
      .default('full')
      .meta({
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        examples: ['full'],
      })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: ApiKeyEntitySchema,
})

export const getApiKeysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ApiKeyEntitySchema,
})

export const deleteApiKeysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchApiKeysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    description: z
      .string()
      .meta({ description: 'User-supplied description of API key.', examples: ['example'] })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Internal name for the API Key.  For your use.',
        examples: ['My Main API Key'],
      })
      .exactOptional(),
    permission_set: z
      .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
      .meta({
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        examples: ['full'],
      })
      .exactOptional(),
  }),
  response: ApiKeyEntitySchema,
})

export const getAppsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(AppEntitySchema),
})

export const getAs2IncomingMessagesHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    as2_partner_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(As2IncomingMessageEntitySchema),
})

export const getAs2OutgoingMessagesHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    as2_partner_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(As2OutgoingMessageEntitySchema),
})

export const getAs2PartnersHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(As2PartnerEntitySchema),
})

export const postAs2PartnersHandler = defineHandler({
  form: z.object({
    as2_station_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of As2Station for this partner' }),
    name: z.string().meta({ description: 'AS2 Name' }),
    public_certificate: z.string(),
    server_certificate: z
      .string()
      .meta({ description: 'Remote server certificate security setting' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URL base for AS2 responses' }),
  }),
  response: As2PartnerEntitySchema,
})

export const getAs2PartnersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: As2PartnerEntitySchema,
})

export const deleteAs2PartnersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchAs2PartnersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    name: z.string().meta({ description: 'AS2 Name' }).exactOptional(),
    public_certificate: z.string().exactOptional(),
    server_certificate: z
      .string()
      .meta({ description: 'Remote server certificate security setting' })
      .exactOptional(),
    uri: z.string().meta({ description: 'URL base for AS2 responses' }).exactOptional(),
  }),
  response: As2PartnerEntitySchema,
})

export const getAs2StationsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(As2StationEntitySchema),
})

export const postAs2StationsHandler = defineHandler({
  form: z.object({
    name: z.string().meta({ description: 'AS2 Name' }),
    private_key: z.string(),
    private_key_password: z.string().exactOptional(),
    public_certificate: z.string(),
  }),
  response: As2StationEntitySchema,
})

export const getAs2StationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: As2StationEntitySchema,
})

export const deleteAs2StationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchAs2StationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    name: z.string().meta({ description: 'AS2 Name' }).exactOptional(),
    private_key: z.string().exactOptional(),
    private_key_password: z.string().exactOptional(),
    public_certificate: z.string().exactOptional(),
  }),
  response: As2StationEntitySchema,
})

export const getAutomationRunsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    automation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(AutomationRunEntitySchema),
})

export const getAutomationRunsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AutomationRunEntitySchema,
})

export const getAutomationsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    with_deleted: z.stringbool().exactOptional(),
    automation: z.string().exactOptional(),
  }),
  response: z.array(AutomationEntitySchema),
})

export const postAutomationsHandler = defineHandler({
  form: z.object({
    automation: z
      .enum([
        'create_folder',
        'request_file',
        'request_move',
        'copy_newest_file',
        'delete_file',
        'copy_file',
        'move_file',
        'as2_send',
        'run_sync',
      ])
      .meta({ description: 'Automation type', examples: ['create_folder'] }),
    description: z
      .string()
      .meta({ description: 'Description for the this Automation.', examples: ['example'] })
      .exactOptional(),
    destination: z
      .string()
      .meta({ description: 'DEPRECATED: Destination Path. Use `destinations` instead.' })
      .exactOptional(),
    destination_replace_from: z
      .string()
      .meta({
        description:
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
      })
      .exactOptional(),
    destination_replace_to: z
      .string()
      .meta({
        description:
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
      })
      .exactOptional(),
    destinations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'A list of String destination paths or Hash of folder_path and optional file_path.',
        examples: [
          [
            'folder_a/file_a.txt',
            { file_path: 'file_b.txt', folder_path: 'folder_b' },
            { folder_path: 'folder_c' },
          ],
        ],
      })
      .exactOptional(),
    disabled: z
      .stringbool()
      .meta({ description: 'If true, this automation will not run.', examples: [true] })
      .exactOptional(),
    group_ids: z
      .string()
      .meta({
        description:
          'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      })
      .exactOptional(),
    interval: z
      .string()
      .meta({
        description:
          'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
        examples: ['year'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name for this automation.', examples: ['example'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path on which this Automation runs.  Supports globs.' })
      .exactOptional(),
    schedule: z
      .object({})
      .meta({
        description: 'Custom schedule for running this automation.',
        examples: [
          {
            days_of_week: [0, 1, 3],
            time_zone: 'Eastern Time (US & Canada)',
            times_of_day: ['7:30', '11:30'],
          },
        ],
      })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'Source Path', examples: ['source'] })
      .exactOptional(),
    sync_ids: z
      .string()
      .meta({
        description:
          'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      })
      .exactOptional(),
    trigger: z
      .enum(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action'])
      .meta({
        description:
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        examples: ['realtime'],
      })
      .exactOptional(),
    trigger_actions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
        examples: [['create']],
      })
      .exactOptional(),
    user_ids: z
      .string()
      .meta({
        description:
          'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      })
      .exactOptional(),
    value: z
      .object({})
      .meta({
        description: 'A Hash of attributes specific to the automation type.',
        examples: [{ limit: '1' }],
      })
      .exactOptional(),
  }),
  response: AutomationEntitySchema,
})

export const getAutomationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AutomationEntitySchema,
})

export const deleteAutomationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchAutomationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    automation: z
      .enum([
        'create_folder',
        'request_file',
        'request_move',
        'copy_newest_file',
        'delete_file',
        'copy_file',
        'move_file',
        'as2_send',
        'run_sync',
      ])
      .meta({ description: 'Automation type', examples: ['create_folder'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description for the this Automation.', examples: ['example'] })
      .exactOptional(),
    destination: z
      .string()
      .meta({ description: 'DEPRECATED: Destination Path. Use `destinations` instead.' })
      .exactOptional(),
    destination_replace_from: z
      .string()
      .meta({
        description:
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
      })
      .exactOptional(),
    destination_replace_to: z
      .string()
      .meta({
        description:
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
      })
      .exactOptional(),
    destinations: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'A list of String destination paths or Hash of folder_path and optional file_path.',
        examples: [
          [
            'folder_a/file_a.txt',
            { file_path: 'file_b.txt', folder_path: 'folder_b' },
            { folder_path: 'folder_c' },
          ],
        ],
      })
      .exactOptional(),
    disabled: z
      .stringbool()
      .meta({ description: 'If true, this automation will not run.', examples: [true] })
      .exactOptional(),
    group_ids: z
      .string()
      .meta({
        description:
          'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      })
      .exactOptional(),
    interval: z
      .string()
      .meta({
        description:
          'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
        examples: ['year'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name for this automation.', examples: ['example'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Path on which this Automation runs.  Supports globs.' })
      .exactOptional(),
    schedule: z
      .object({})
      .meta({
        description: 'Custom schedule for running this automation.',
        examples: [
          {
            days_of_week: [0, 1, 3],
            time_zone: 'Eastern Time (US & Canada)',
            times_of_day: ['7:30', '11:30'],
          },
        ],
      })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'Source Path', examples: ['source'] })
      .exactOptional(),
    sync_ids: z
      .string()
      .meta({
        description:
          'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      })
      .exactOptional(),
    trigger: z
      .enum(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action'])
      .meta({
        description:
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        examples: ['realtime'],
      })
      .exactOptional(),
    trigger_actions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
        examples: [['create']],
      })
      .exactOptional(),
    user_ids: z
      .string()
      .meta({
        description:
          'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      })
      .exactOptional(),
    value: z
      .object({})
      .meta({
        description: 'A Hash of attributes specific to the automation type.',
        examples: [{ limit: '1' }],
      })
      .exactOptional(),
  }),
  response: AutomationEntitySchema,
})

export const getBandwidthSnapshotsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(BandwidthSnapshotEntitySchema),
})

export const getBehaviorsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    behavior: z.string().exactOptional(),
  }),
  response: z.array(BehaviorEntitySchema),
})

export const postBehaviorsHandler = defineHandler({
  form: z.object({
    attachment_file: z
      .file()
      .meta({
        description:
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
      })
      .exactOptional(),
    behavior: z.string().meta({ description: 'Behavior type.', examples: ['webhook'] }),
    description: z
      .string()
      .meta({ description: 'Description for this behavior.', examples: ['example'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name for this behavior.', examples: ['example'] })
      .exactOptional(),
    path: z.string().meta({ description: 'Folder behaviors path.' }),
    value: z
      .string()
      .meta({
        description:
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
        examples: ['{"method": "GET"}'],
      })
      .exactOptional(),
  }),
  response: BehaviorEntitySchema,
})

export const getBehaviorsFoldersPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    recursive: z.string().exactOptional(),
    behavior: z.string().exactOptional(),
  }),
  response: z.array(BehaviorEntitySchema),
})

export const postBehaviorsWebhookTestHandler = defineHandler({
  form: z.object({
    action: z
      .string()
      .meta({ description: 'action for test body', examples: ['test'] })
      .exactOptional(),
    body: z
      .object({})
      .meta({
        description: 'Additional body parameters.',
        examples: [{ 'test-param': 'testvalue' }],
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({
        description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
        examples: ['RAW'],
      })
      .exactOptional(),
    headers: z
      .object({})
      .meta({
        description: 'Additional request headers.',
        examples: [{ 'x-test-header': 'testvalue' }],
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'HTTP method(GET or POST).', examples: ['GET'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'URL for testing the webhook.',
        examples: ['https://www.site.com/...'],
      }),
  }),
  response: StatusEntitySchema,
})

export const getBehaviorsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BehaviorEntitySchema,
})

export const deleteBehaviorsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchBehaviorsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    attachment_delete: z
      .stringbool()
      .meta({ description: 'If true, will delete the file stored in attachment' })
      .exactOptional(),
    attachment_file: z
      .file()
      .meta({
        description:
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
      })
      .exactOptional(),
    behavior: z
      .string()
      .meta({ description: 'Behavior type.', examples: ['webhook'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Description for this behavior.', examples: ['example'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name for this behavior.', examples: ['example'] })
      .exactOptional(),
    path: z.string().meta({ description: 'Folder behaviors path.' }).exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
        examples: ['{"method": "GET"}'],
      })
      .exactOptional(),
  }),
  response: BehaviorEntitySchema,
})

export const getBundleDownloadsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    bundle_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    bundle_registration_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(BundleDownloadEntitySchema),
})

export const getBundleNotificationsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    bundle_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(BundleNotificationEntitySchema),
})

export const postBundleNotificationsHandler = defineHandler({
  form: z.object({
    bundle_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Bundle ID to notify on', examples: [1] }),
    notify_on_registration: z
      .stringbool()
      .meta({
        description: 'Triggers bundle notification when a registration action occurs for it.',
        examples: [true],
      })
      .exactOptional(),
    notify_on_upload: z
      .stringbool()
      .meta({
        description: 'Triggers bundle notification when a upload action occurs for it.',
        examples: [true],
      })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The id of the user to notify.', examples: [1] })
      .exactOptional(),
  }),
  response: BundleNotificationEntitySchema,
})

export const getBundleNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BundleNotificationEntitySchema,
})

export const deleteBundleNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchBundleNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    notify_on_registration: z
      .stringbool()
      .meta({
        description: 'Triggers bundle notification when a registration action occurs for it.',
        examples: [true],
      })
      .exactOptional(),
    notify_on_upload: z
      .stringbool()
      .meta({
        description: 'Triggers bundle notification when a upload action occurs for it.',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: BundleNotificationEntitySchema,
})

export const getBundleRecipientsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    bundle_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(BundleRecipientEntitySchema),
})

export const postBundleRecipientsHandler = defineHandler({
  form: z.object({
    bundle_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Bundle to share.' }),
    company: z
      .string()
      .meta({ description: 'Company of recipient.', examples: ['Acme Ltd'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of recipient.', examples: ['John Smith'] })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'Note to include in email.', examples: ['Just a note.'] })
      .exactOptional(),
    recipient: z
      .string()
      .meta({
        description: 'Email addresses to share this bundle with.',
        examples: ['johndoe@gmail.com'],
      }),
    share_after_create: z
      .stringbool()
      .meta({ description: 'Set to true to share the link with the recipient upon creation.' })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: BundleRecipientEntitySchema,
})

export const getBundleRegistrationsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    bundle_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(BundleRegistrationEntitySchema),
})

export const getBundlesHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(BundleEntitySchema),
})

export const postBundlesHandler = defineHandler({
  form: z.object({
    clickwrap_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'ID of the clickwrap to use with this bundle.', examples: [1] })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description: 'Bundle code.  This code forms the end part of the Public URL.',
        examples: ['abc123'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Public description',
        examples: ['The public description of the bundle.'],
      })
      .exactOptional(),
    dont_separate_submissions_by_folder: z
      .stringbool()
      .meta({
        description:
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
        examples: [true],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Bundle expiration date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    form_field_set_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of Form Field Set to use with this bundle' })
      .exactOptional(),
    inbox_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'ID of the associated inbox, if available.', examples: [1] })
      .exactOptional(),
    max_uses: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximum number of times bundle can be accessed', examples: [1] })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'Bundle internal note', examples: ['The internal note on the bundle.'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Password for this bundle.', examples: ['Password'] })
      .exactOptional(),
    path_template: z
      .string()
      .meta({
        description:
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
        examples: ['{{name}}_{{ip}}'],
      })
      .exactOptional(),
    paths: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description: 'A list of paths to include in this bundle.',
        examples: [['file.txt']],
      }),
    permissions: z
      .enum(['read', 'write', 'read_write', 'full', 'none', 'preview_only'])
      .meta({
        description: 'Permissions that apply to Folders in this Share Link.',
        examples: ['read'],
      })
      .exactOptional(),
    preview_only: z
      .stringbool()
      .meta({ description: 'Restrict users to previewing files only?' })
      .exactOptional(),
    require_registration: z
      .stringbool()
      .meta({
        description:
          "Show a registration page that captures the downloader's name and email address?",
      })
      .exactOptional(),
    require_share_recipient: z
      .stringbool()
      .meta({
        description:
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
      })
      .exactOptional(),
    send_email_receipt_to_uploader: z
      .stringbool()
      .meta({
        description: 'Send delivery receipt to the uploader. Note: For writable share only',
        examples: [true],
      })
      .exactOptional(),
    skip_company: z
      .stringbool()
      .meta({
        description: 'BundleRegistrations can be saved without providing company?',
        examples: [true],
      })
      .exactOptional(),
    skip_email: z
      .stringbool()
      .meta({
        description: 'BundleRegistrations can be saved without providing email?',
        examples: [true],
      })
      .exactOptional(),
    skip_name: z
      .stringbool()
      .meta({
        description: 'BundleRegistrations can be saved without providing name?',
        examples: [true],
      })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
    watermark_attachment_file: z
      .file()
      .meta({ description: 'Preview watermark image applied to all bundle items.' })
      .exactOptional(),
  }),
  response: BundleEntitySchema,
})

export const getBundlesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: BundleEntitySchema,
})

export const deleteBundlesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchBundlesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    clickwrap_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'ID of the clickwrap to use with this bundle.', examples: [1] })
      .exactOptional(),
    code: z
      .string()
      .meta({
        description: 'Bundle code.  This code forms the end part of the Public URL.',
        examples: ['abc123'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Public description',
        examples: ['The public description of the bundle.'],
      })
      .exactOptional(),
    dont_separate_submissions_by_folder: z
      .stringbool()
      .meta({
        description:
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
        examples: [true],
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Bundle expiration date/time', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    form_field_set_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of Form Field Set to use with this bundle' })
      .exactOptional(),
    inbox_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'ID of the associated inbox, if available.', examples: [1] })
      .exactOptional(),
    max_uses: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximum number of times bundle can be accessed', examples: [1] })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'Bundle internal note', examples: ['The internal note on the bundle.'] })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Password for this bundle.', examples: ['Password'] })
      .exactOptional(),
    path_template: z
      .string()
      .meta({
        description:
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
        examples: ['{{name}}_{{ip}}'],
      })
      .exactOptional(),
    paths: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'A list of paths to include in this bundle.', examples: [['file.txt']] })
      .exactOptional(),
    permissions: z
      .enum(['read', 'write', 'read_write', 'full', 'none', 'preview_only'])
      .meta({
        description: 'Permissions that apply to Folders in this Share Link.',
        examples: ['read'],
      })
      .exactOptional(),
    preview_only: z
      .stringbool()
      .meta({ description: 'Restrict users to previewing files only?' })
      .exactOptional(),
    require_registration: z
      .stringbool()
      .meta({
        description:
          "Show a registration page that captures the downloader's name and email address?",
      })
      .exactOptional(),
    require_share_recipient: z
      .stringbool()
      .meta({
        description:
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
      })
      .exactOptional(),
    send_email_receipt_to_uploader: z
      .stringbool()
      .meta({
        description: 'Send delivery receipt to the uploader. Note: For writable share only',
        examples: [true],
      })
      .exactOptional(),
    skip_company: z
      .stringbool()
      .meta({
        description: 'BundleRegistrations can be saved without providing company?',
        examples: [true],
      })
      .exactOptional(),
    skip_email: z
      .stringbool()
      .meta({
        description: 'BundleRegistrations can be saved without providing email?',
        examples: [true],
      })
      .exactOptional(),
    skip_name: z
      .stringbool()
      .meta({
        description: 'BundleRegistrations can be saved without providing name?',
        examples: [true],
      })
      .exactOptional(),
    watermark_attachment_delete: z
      .stringbool()
      .meta({ description: 'If true, will delete the file stored in watermark_attachment' })
      .exactOptional(),
    watermark_attachment_file: z
      .file()
      .meta({ description: 'Preview watermark image applied to all bundle items.' })
      .exactOptional(),
  }),
  response: BundleEntitySchema,
})

export const postBundlesIdShareHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    note: z
      .string()
      .meta({ description: 'Note to include in email.', examples: ['Just a note.'] })
      .exactOptional(),
    recipients: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.object({})),
      )
      .meta({
        description:
          'A list of recipients to share this bundle with. Required unless `to` is used.',
        examples: [[{ company: 'Acme Ltd', name: 'John Doe', recipient: 'johndoe@gmail.com' }]],
      })
      .exactOptional(),
    to: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'A list of email addresses to share this bundle with. Required unless `recipients` is used.',
        examples: [['johndoe@gmail.com']],
      })
      .exactOptional(),
  }),
})

export const getClickwrapsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(ClickwrapEntitySchema),
})

export const postClickwrapsHandler = defineHandler({
  form: z.object({
    body: z
      .string()
      .meta({
        description: 'Body text of Clickwrap (supports Markdown formatting).',
        examples: ['[Legal body text]'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        examples: ['Example Site NDA for Files.com Use'],
      })
      .exactOptional(),
    use_with_bundles: z
      .enum(['none', 'available', 'require'])
      .meta({ description: 'Use this Clickwrap for Bundles?', examples: ['example'] })
      .exactOptional(),
    use_with_inboxes: z
      .enum(['none', 'available', 'require'])
      .meta({ description: 'Use this Clickwrap for Inboxes?', examples: ['example'] })
      .exactOptional(),
    use_with_users: z
      .enum(['none', 'require'])
      .meta({
        description:
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        examples: ['example'],
      })
      .exactOptional(),
  }),
  response: ClickwrapEntitySchema,
})

export const getClickwrapsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ClickwrapEntitySchema,
})

export const deleteClickwrapsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchClickwrapsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    body: z
      .string()
      .meta({
        description: 'Body text of Clickwrap (supports Markdown formatting).',
        examples: ['[Legal body text]'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        examples: ['Example Site NDA for Files.com Use'],
      })
      .exactOptional(),
    use_with_bundles: z
      .enum(['none', 'available', 'require'])
      .meta({ description: 'Use this Clickwrap for Bundles?', examples: ['example'] })
      .exactOptional(),
    use_with_inboxes: z
      .enum(['none', 'available', 'require'])
      .meta({ description: 'Use this Clickwrap for Inboxes?', examples: ['example'] })
      .exactOptional(),
    use_with_users: z
      .enum(['none', 'require'])
      .meta({
        description:
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        examples: ['example'],
      })
      .exactOptional(),
  }),
  response: ClickwrapEntitySchema,
})

export const getDnsRecordsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(DnsRecordEntitySchema),
})

export const getExternalEventsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(ExternalEventEntitySchema),
})

export const postExternalEventsHandler = defineHandler({
  form: z.object({
    body: z.string().meta({ description: 'Event body', examples: ['example'] }),
    status: z
      .enum(['success', 'failure', 'partial_failure', 'in_progress', 'skipped'])
      .meta({ description: 'Status of event.', examples: ['example'] }),
  }),
  response: ExternalEventEntitySchema,
})

export const getExternalEventsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ExternalEventEntitySchema,
})

export const postFileActionsBeginUploadPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  form: z.object({
    mkdir_parents: z
      .stringbool()
      .meta({ description: 'Create parent directories if they do not exist?' })
      .exactOptional(),
    part: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Part if uploading a part.' })
      .exactOptional(),
    parts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'How many parts to fetch?' })
      .exactOptional(),
    ref: z.string().exactOptional(),
    restart: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'File byte offset to restart from.' })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'Total bytes of file being uploaded (include bytes being retained if appending/restarting).',
      })
      .exactOptional(),
    with_rename: z
      .stringbool()
      .meta({ description: 'Allow file rename instead of overwrite?' })
      .exactOptional(),
  }),
  response: z.array(FileUploadPartEntitySchema),
})

export const postFileActionsCopyPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  form: z.object({
    destination: z.string().meta({ description: 'Copy destination path.' }),
    structure: z.stringbool().meta({ description: 'Copy structure only?' }).exactOptional(),
  }),
  response: FileActionEntitySchema,
})

export const getFileActionsMetadataPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    preview_size: z.string().exactOptional(),
    with_previews: z.stringbool().exactOptional(),
    with_priority_color: z.stringbool().exactOptional(),
  }),
  response: FileEntitySchema,
})

export const postFileActionsMovePathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  form: z.object({ destination: z.string().meta({ description: 'Move destination path.' }) }),
  response: FileActionEntitySchema,
})

export const postFileCommentReactionsHandler = defineHandler({
  form: z.object({
    emoji: z.string().meta({ description: 'Emoji to react with.' }),
    file_comment_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'ID of file comment to attach reaction to.' }),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: FileCommentReactionEntitySchema,
})

export const deleteFileCommentReactionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const postFileCommentsHandler = defineHandler({
  form: z.object({
    body: z.string().meta({ description: 'Comment body.' }),
    path: z.string().meta({ description: 'File path.' }),
  }),
  response: FileCommentEntitySchema,
})

export const getFileCommentsFilesPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(FileCommentEntitySchema),
})

export const deleteFileCommentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchFileCommentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({ body: z.string().meta({ description: 'Comment body.' }) }),
  response: FileCommentEntitySchema,
})

export const getFileMigrationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: FileMigrationEntitySchema,
})

export const getFilesPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    action: z.string().exactOptional(),
    preview_size: z.string().exactOptional(),
    with_previews: z.stringbool().exactOptional(),
    with_priority_color: z.stringbool().exactOptional(),
  }),
  response: FileEntitySchema,
})

export const postFilesPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  form: z.object({
    action: z
      .string()
      .meta({
        description:
          'The action to perform.  Can be `append`, `attachment`, `end`, `upload`, `put`, or may not exist',
      })
      .exactOptional(),
    'etags[etag]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({ description: 'etag identifier.' }),
    'etags[part]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .meta({ description: 'Part number.' }),
    length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Length of file.' })
      .exactOptional(),
    mkdir_parents: z
      .stringbool()
      .meta({ description: 'Create parent directories if they do not exist?' })
      .exactOptional(),
    part: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Part if uploading a part.' })
      .exactOptional(),
    parts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'How many parts to fetch?' })
      .exactOptional(),
    provided_mtime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided modification time.' })
      .exactOptional(),
    ref: z.string().exactOptional(),
    restart: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'File byte offset to restart from.' })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Size of file.' })
      .exactOptional(),
    structure: z
      .string()
      .meta({ description: 'If copying folder, copy just the structure?' })
      .exactOptional(),
    with_rename: z
      .stringbool()
      .meta({ description: 'Allow file rename instead of overwrite?' })
      .exactOptional(),
  }),
  response: FileEntitySchema,
})

export const deleteFilesPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({ recursive: z.stringbool().exactOptional() }),
})

export const patchFilesPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  form: z.object({
    priority_color: z
      .string()
      .meta({ description: 'Priority/Bookmark color of file.', examples: ['red'] })
      .exactOptional(),
    provided_mtime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Modified time of file.' })
      .exactOptional(),
  }),
  response: FileEntitySchema,
})

export const getFoldersPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    filter: z.string().exactOptional(),
    preview_size: z.string().exactOptional(),
    search: z.string().exactOptional(),
    search_all: z.stringbool().exactOptional(),
    with_previews: z.stringbool().exactOptional(),
    with_priority_color: z.stringbool().exactOptional(),
  }),
  response: z.array(FileEntitySchema),
})

export const postFoldersPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  form: z.object({
    mkdir_parents: z
      .stringbool()
      .meta({ description: 'Create parent directories if they do not exist?' })
      .exactOptional(),
    provided_mtime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'User provided modification time.' })
      .exactOptional(),
  }),
  response: FileEntitySchema,
})

export const getFormFieldSetsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(FormFieldSetEntitySchema),
})

export const postFormFieldSetsHandler = defineHandler({
  form: z
    .object({
      form_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              default_option: z
                .string()
                .meta({ description: 'Default option to be preselected in the dropdown or radio.' })
                .exactOptional(),
              field_type: z
                .string()
                .meta({ description: 'Type of field: text, text_area, dropdown, or radio' })
                .exactOptional(),
              help_text: z.string().meta({ description: 'Help text of field' }).exactOptional(),
              id: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'Id of existing Form Field' })
                .exactOptional(),
              label: z.string().meta({ description: 'Label of Field' }).exactOptional(),
              options_for_select: z
                .string()
                .meta({ description: 'List of options for dropdown or radio' })
                .exactOptional(),
              required: z
                .stringbool()
                .meta({ description: 'Is this a required field? (default true)' })
                .exactOptional(),
            }),
          ),
        )
        .exactOptional(),
      skip_company: z.stringbool().meta({ description: 'Skip validating company' }).exactOptional(),
      skip_email: z
        .stringbool()
        .meta({ description: 'Skip validating form email' })
        .exactOptional(),
      skip_name: z.stringbool().meta({ description: 'Skip validating form name' }).exactOptional(),
      title: z.string().meta({ description: 'Title to be displayed' }).exactOptional(),
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description: "User ID.  Provide a value of `0` to operate the current session's user.",
        })
        .exactOptional(),
    })
    .meta({ description: 'Create Form Field Set' }),
  json: PostFormFieldSetsSchema,
  response: FormFieldSetEntitySchema,
})

export const getFormFieldSetsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: FormFieldSetEntitySchema,
})

export const deleteFormFieldSetsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchFormFieldSetsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z
    .object({
      form_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              default_option: z
                .string()
                .meta({ description: 'Default option to be preselected in the dropdown or radio.' })
                .exactOptional(),
              field_type: z
                .string()
                .meta({ description: 'Type of field: text, text_area, dropdown, or radio' })
                .exactOptional(),
              help_text: z.string().meta({ description: 'Help text of field' }).exactOptional(),
              id: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({ description: 'Id of existing Form Field' })
                .exactOptional(),
              label: z.string().meta({ description: 'Label of Field' }).exactOptional(),
              options_for_select: z
                .string()
                .meta({ description: 'List of options for dropdown or radio' })
                .exactOptional(),
              required: z
                .stringbool()
                .meta({ description: 'Is this a required field? (default true)' })
                .exactOptional(),
            }),
          ),
        )
        .exactOptional(),
      skip_company: z.stringbool().meta({ description: 'Skip validating company' }).exactOptional(),
      skip_email: z
        .stringbool()
        .meta({ description: 'Skip validating form email' })
        .exactOptional(),
      skip_name: z.stringbool().meta({ description: 'Skip validating form name' }).exactOptional(),
      title: z.string().meta({ description: 'Title to be displayed' }).exactOptional(),
    })
    .meta({ description: 'Update Form Field Set' }),
  json: PatchFormFieldSetsSchema,
  response: FormFieldSetEntitySchema,
})

export const getGroupUsersHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(GroupUserEntitySchema),
})

export const postGroupUsersHandler = defineHandler({
  form: z.object({
    admin: z
      .stringbool()
      .meta({ description: 'Is the user a group administrator?' })
      .exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Group ID to add user to.' }),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'User ID to add to group.' }),
  }),
  response: GroupUserEntitySchema,
})

export const deleteGroupUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    group_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchGroupUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    admin: z
      .stringbool()
      .meta({ description: 'Is the user a group administrator?' })
      .exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Group ID to add user to.' }),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'User ID to add to group.' }),
  }),
  response: GroupUserEntitySchema,
})

export const getGroupsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    ids: z.string().exactOptional(),
  }),
  response: z.array(GroupEntitySchema),
})

export const postGroupsHandler = defineHandler({
  form: z.object({
    admin_ids: z
      .string()
      .meta({
        description:
          'A list of group admin user ids. If sent as a string, should be comma-delimited.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Group name.' }).exactOptional(),
    notes: z.string().meta({ description: 'Group notes.' }).exactOptional(),
    user_ids: z
      .string()
      .meta({ description: 'A list of user ids. If sent as a string, should be comma-delimited.' })
      .exactOptional(),
  }),
  response: GroupEntitySchema,
})

export const deleteGroupsGroupIdMembershipsUserIdHandler = defineHandler({
  param: z.object({
    group_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchGroupsGroupIdMembershipsUserIdHandler = defineHandler({
  param: z.object({
    group_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    admin: z
      .stringbool()
      .meta({ description: 'Is the user a group administrator?' })
      .exactOptional(),
  }),
  response: GroupUserEntitySchema,
})

export const getGroupsGroupIdPermissionsHandler = defineHandler({
  param: z.object({ group_id: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    path: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    include_groups: z.stringbool().exactOptional(),
  }),
  response: z.array(PermissionEntitySchema),
})

export const getGroupsGroupIdUsersHandler = defineHandler({
  param: z.object({
    group_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(GroupUserEntitySchema),
})

export const postGroupsGroupIdUsersHandler = defineHandler({
  param: z.object({
    group_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    allowed_ips: z
      .string()
      .meta({
        description: 'A list of allowed IPs if applicable.  Newline delimited',
        examples: ['127.0.0.1'],
      })
      .exactOptional(),
    announcements_read: z
      .stringbool()
      .meta({ description: 'Signifies that the user has read all the announcements in the UI.' })
      .exactOptional(),
    attachments_permission: z
      .stringbool()
      .meta({
        description:
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        examples: [true],
      })
      .exactOptional(),
    authenticate_until: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Scheduled Date/Time at which user will be deactivated',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    authentication_method: z
      .enum([
        'password',
        'unused_former_ldap',
        'sso',
        'none',
        'email_signup',
        'password_with_imported_hash',
      ])
      .meta({ description: 'How is this user authenticated?', examples: ['password'] })
      .exactOptional(),
    avatar_delete: z
      .stringbool()
      .meta({ description: 'If true, the avatar will be deleted.' })
      .exactOptional(),
    avatar_file: z
      .file()
      .meta({ description: 'An image file for your user avatar.' })
      .exactOptional(),
    billing_permission: z
      .stringbool()
      .meta({
        description:
          'Allow this user to perform operations on the account, payments, and invoices?',
      })
      .exactOptional(),
    bypass_inactive_disable: z
      .stringbool()
      .meta({ description: 'Exempt this user from being disabled based on inactivity?' })
      .exactOptional(),
    bypass_site_allowed_ips: z
      .stringbool()
      .meta({ description: 'Allow this user to skip site-wide IP blacklists?' })
      .exactOptional(),
    change_password: z
      .string()
      .meta({ description: 'Used for changing a password on an existing user.' })
      .exactOptional(),
    change_password_confirmation: z
      .string()
      .meta({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: "User's company", examples: ['ACME Corp.'] })
      .exactOptional(),
    dav_permission: z
      .stringbool()
      .meta({ description: 'Can the user connect with WebDAV?', examples: [true] })
      .exactOptional(),
    disabled: z
      .stringbool()
      .meta({
        description:
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        examples: [true],
      })
      .exactOptional(),
    email: z.string().meta({ description: "User's email." }).exactOptional(),
    ftp_permission: z
      .stringbool()
      .meta({ description: 'Can the user access with FTP/FTPS?', examples: [true] })
      .exactOptional(),
    grant_permission: z
      .string()
      .meta({
        description:
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      })
      .exactOptional(),
    group_ids: z
      .string()
      .meta({ description: 'A list of group ids to associate this user with.  Comma delimited.' })
      .exactOptional(),
    header_text: z
      .string()
      .meta({
        description: 'Text to display to the user in the header of the UI',
        examples: ['User-specific message.'],
      })
      .exactOptional(),
    imported_password_hash: z
      .string()
      .meta({
        description:
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'Preferred language', examples: ['en'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "User's full name", examples: ['John Doe'] })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description: 'Any internal notes on the user',
        examples: ['Internal notes on this user.'],
      })
      .exactOptional(),
    notification_daily_send_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        examples: [18],
      })
      .exactOptional(),
    office_integration_enabled: z
      .stringbool()
      .meta({ description: 'Enable integration with Office for the web?', examples: [true] })
      .exactOptional(),
    password: z.string().meta({ description: 'User password.' }).exactOptional(),
    password_confirmation: z
      .string()
      .meta({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      })
      .exactOptional(),
    password_validity_days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Number of days to allow user to use the same password', examples: [1] })
      .exactOptional(),
    receive_admin_alerts: z
      .stringbool()
      .meta({
        description:
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        examples: [true],
      })
      .exactOptional(),
    require_2fa: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: '2FA required setting', examples: ['always_require'] })
      .exactOptional(),
    require_password_change: z
      .stringbool()
      .meta({
        description: 'Is a password change required upon next user login?',
        examples: [true],
      })
      .exactOptional(),
    restapi_permission: z
      .stringbool()
      .meta({ description: 'Can this user access the REST API?', examples: [true] })
      .exactOptional(),
    self_managed: z
      .stringbool()
      .meta({
        description: "Does this user manage it's own credentials or is it a shared/bot user?",
        examples: [true],
      })
      .exactOptional(),
    sftp_permission: z
      .stringbool()
      .meta({ description: 'Can the user access with SFTP?', examples: [true] })
      .exactOptional(),
    site_admin: z
      .stringbool()
      .meta({ description: 'Is the user an administrator for this site?', examples: [true] })
      .exactOptional(),
    skip_welcome_screen: z
      .stringbool()
      .meta({ description: 'Skip Welcome page in the UI?', examples: [true] })
      .exactOptional(),
    ssl_required: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: 'SSL required setting', examples: ['always_require'] })
      .exactOptional(),
    sso_strategy_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
        examples: [1],
      })
      .exactOptional(),
    subscribe_to_newsletter: z
      .stringbool()
      .meta({ description: 'Is the user subscribed to the newsletter?', examples: [true] })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({ description: 'User time zone', examples: ['Pacific Time (US & Canada)'] })
      .exactOptional(),
    user_root: z
      .string()
      .meta({
        description:
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        examples: ['example'],
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: "User's username", examples: ['user'] })
      .exactOptional(),
  }),
  response: UserEntitySchema,
})

export const getGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: GroupEntitySchema,
})

export const deleteGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchGroupsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    admin_ids: z
      .string()
      .meta({
        description:
          'A list of group admin user ids. If sent as a string, should be comma-delimited.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Group name.' }).exactOptional(),
    notes: z.string().meta({ description: 'Group notes.' }).exactOptional(),
    user_ids: z
      .string()
      .meta({ description: 'A list of user ids. If sent as a string, should be comma-delimited.' })
      .exactOptional(),
  }),
  response: GroupEntitySchema,
})

export const getHistoryHandler = defineHandler({
  query: z.object({
    start_at: z.iso.datetime({ offset: true }).exactOptional(),
    end_at: z.iso.datetime({ offset: true }).exactOptional(),
    display: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(ActionEntitySchema),
})

export const getHistoryFilesPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    start_at: z.iso.datetime({ offset: true }).exactOptional(),
    end_at: z.iso.datetime({ offset: true }).exactOptional(),
    display: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: z.array(ActionEntitySchema),
})

export const getHistoryFoldersPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    start_at: z.iso.datetime({ offset: true }).exactOptional(),
    end_at: z.iso.datetime({ offset: true }).exactOptional(),
    display: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: z.array(ActionEntitySchema),
})

export const getHistoryLoginHandler = defineHandler({
  query: z.object({
    start_at: z.iso.datetime({ offset: true }).exactOptional(),
    end_at: z.iso.datetime({ offset: true }).exactOptional(),
    display: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: z.array(ActionEntitySchema),
})

export const getHistoryUsersUserIdHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    start_at: z.iso.datetime({ offset: true }).exactOptional(),
    end_at: z.iso.datetime({ offset: true }).exactOptional(),
    display: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
  }),
  response: z.array(ActionEntitySchema),
})

export const getHistoryExportResultsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    history_export_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(HistoryExportResultEntitySchema),
})

export const postHistoryExportsHandler = defineHandler({
  form: z.object({
    end_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'End date/time of export range.', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    query_action: z
      .string()
      .meta({
        description:
          'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
        examples: ['read'],
      })
      .exactOptional(),
    query_destination: z
      .string()
      .meta({
        description: 'Return results that are file moves with this path as destination.',
        examples: ['DestFolder'],
      })
      .exactOptional(),
    query_failure_type: z
      .string()
      .meta({
        description:
          'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
        examples: ['bad_password'],
      })
      .exactOptional(),
    query_file_id: z
      .string()
      .meta({
        description:
          'Return results that are file actions related to the file indicated by this File ID',
        examples: ['1'],
      })
      .exactOptional(),
    query_folder: z
      .string()
      .meta({
        description:
          'Return results that are file actions related to files or folders inside this folder path.',
        examples: ['Folder'],
      })
      .exactOptional(),
    query_interface: z
      .string()
      .meta({
        description:
          'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
        examples: ['ftp'],
      })
      .exactOptional(),
    query_ip: z
      .string()
      .meta({ description: 'Filter results by this IP address.', examples: ['127.0.0.1'] })
      .exactOptional(),
    query_parent_id: z
      .string()
      .meta({
        description:
          'Return results that are file actions inside the parent folder specified by this folder ID',
        examples: ['1'],
      })
      .exactOptional(),
    query_path: z
      .string()
      .meta({
        description: 'Return results that are file actions related to this path.',
        examples: ['MyFile.txt'],
      })
      .exactOptional(),
    query_src: z
      .string()
      .meta({
        description: 'Return results that are file moves originating from this path.',
        examples: ['SrcFolder'],
      })
      .exactOptional(),
    query_target_id: z
      .string()
      .meta({
        description:
          'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
        examples: ['1'],
      })
      .exactOptional(),
    query_target_name: z
      .string()
      .meta({
        description:
          'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
        examples: ['full'],
      })
      .exactOptional(),
    query_target_permission: z
      .string()
      .meta({
        description:
          'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
        examples: ['full'],
      })
      .exactOptional(),
    query_target_permission_set: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
        examples: ['desktop_app'],
      })
      .exactOptional(),
    query_target_platform: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
        examples: ['windows'],
      })
      .exactOptional(),
    query_target_user_id: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
        examples: ['1'],
      })
      .exactOptional(),
    query_target_username: z
      .string()
      .meta({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
        examples: ['jerry'],
      })
      .exactOptional(),
    query_user_id: z
      .string()
      .meta({
        description:
          'Return results that are actions performed by the user indiciated by this User ID',
        examples: ['1'],
      })
      .exactOptional(),
    query_username: z
      .string()
      .meta({ description: 'Filter results by this username.', examples: ['jerry'] })
      .exactOptional(),
    start_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Start date/time of export range.', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: HistoryExportEntitySchema,
})

export const getHistoryExportsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: HistoryExportEntitySchema,
})

export const getInboxRecipientsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    inbox_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(InboxRecipientEntitySchema),
})

export const postInboxRecipientsHandler = defineHandler({
  form: z.object({
    company: z
      .string()
      .meta({ description: 'Company of recipient.', examples: ['Acme Ltd'] })
      .exactOptional(),
    inbox_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Inbox to share.' }),
    name: z
      .string()
      .meta({ description: 'Name of recipient.', examples: ['John Smith'] })
      .exactOptional(),
    note: z
      .string()
      .meta({ description: 'Note to include in email.', examples: ['Just a note.'] })
      .exactOptional(),
    recipient: z
      .string()
      .meta({
        description: 'Email address to share this inbox with.',
        examples: ['johndoe@gmail.com'],
      }),
    share_after_create: z
      .stringbool()
      .meta({ description: 'Set to true to share the link with the recipient upon creation.' })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: InboxRecipientEntitySchema,
})

export const getInboxRegistrationsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    folder_behavior_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(InboxRegistrationEntitySchema),
})

export const getInboxUploadsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    inbox_registration_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    inbox_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(InboxUploadEntitySchema),
})

export const getInvoicesHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(AccountLineItemEntitySchema),
})

export const getInvoicesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AccountLineItemEntitySchema,
})

export const getIpAddressesHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(IpAddressEntitySchema),
})

export const getIpAddressesExavaultReservedHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(PublicIpAddressEntitySchema),
})

export const getIpAddressesReservedHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(PublicIpAddressEntitySchema),
})

export const getLocksPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    include_children: z.stringbool().exactOptional(),
  }),
  response: z.array(LockEntitySchema),
})

export const postLocksPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  form: z.object({
    allow_access_by_any_user: z
      .stringbool()
      .meta({ description: 'Allow lock to be updated by any user?' })
      .exactOptional(),
    exclusive: z.stringbool().meta({ description: 'Is lock exclusive?' }).exactOptional(),
    recursive: z.string().meta({ description: 'Does lock apply to subfolders?' }).exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Lock timeout length' })
      .exactOptional(),
  }),
  response: LockEntitySchema,
})

export const deleteLocksPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({ token: z.string() }),
})

export const getMessageCommentReactionsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    message_comment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(MessageCommentReactionEntitySchema),
})

export const postMessageCommentReactionsHandler = defineHandler({
  form: z.object({
    emoji: z.string().meta({ description: 'Emoji to react with.' }),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: MessageCommentReactionEntitySchema,
})

export const getMessageCommentReactionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: MessageCommentReactionEntitySchema,
})

export const deleteMessageCommentReactionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getMessageCommentsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    message_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(MessageCommentEntitySchema),
})

export const postMessageCommentsHandler = defineHandler({
  form: z.object({
    body: z.string().meta({ description: 'Comment body.' }),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: MessageCommentEntitySchema,
})

export const getMessageCommentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: MessageCommentEntitySchema,
})

export const deleteMessageCommentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchMessageCommentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({ body: z.string().meta({ description: 'Comment body.' }) }),
  response: MessageCommentEntitySchema,
})

export const getMessageReactionsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    message_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(MessageReactionEntitySchema),
})

export const postMessageReactionsHandler = defineHandler({
  form: z.object({
    emoji: z.string().meta({ description: 'Emoji to react with.' }),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: MessageReactionEntitySchema,
})

export const getMessageReactionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: MessageReactionEntitySchema,
})

export const deleteMessageReactionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getMessagesHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    project_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: z.array(MessageEntitySchema),
})

export const postMessagesHandler = defineHandler({
  form: z.object({
    body: z
      .string()
      .meta({
        description: 'Message body.',
        examples: ['We should upgrade our Files.com account!'],
      }),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Project to which the message should be attached.' }),
    subject: z
      .string()
      .meta({ description: 'Message subject.', examples: ['Files.com Account Upgrade'] }),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: MessageEntitySchema,
})

export const getMessagesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: MessageEntitySchema,
})

export const deleteMessagesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchMessagesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    body: z
      .string()
      .meta({
        description: 'Message body.',
        examples: ['We should upgrade our Files.com account!'],
      }),
    project_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Project to which the message should be attached.' }),
    subject: z
      .string()
      .meta({ description: 'Message subject.', examples: ['Files.com Account Upgrade'] }),
  }),
  response: MessageEntitySchema,
})

export const getNotificationsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    include_ancestors: z.stringbool().exactOptional(),
  }),
  response: z.array(NotificationEntitySchema),
})

export const postNotificationsHandler = defineHandler({
  form: z.object({
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: 'The ID of the group to notify.  Provide `user_id`, `username` or `group_id`.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'Custom message to include in notification emails.',
        examples: ['custom notification email message'],
      })
      .exactOptional(),
    notify_on_copy: z
      .stringbool()
      .meta({
        description:
          'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
      })
      .exactOptional(),
    notify_on_delete: z
      .stringbool()
      .meta({
        description: 'Triggers notification when deleting files from this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_download: z
      .stringbool()
      .meta({
        description: 'Triggers notification when downloading files from this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_move: z
      .stringbool()
      .meta({
        description: 'Triggers notification when moving files to this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_upload: z
      .stringbool()
      .meta({
        description: 'Triggers notification when uploading new files to this path',
        examples: [true],
      })
      .exactOptional(),
    notify_user_actions: z
      .stringbool()
      .meta({
        description: 'If `true` actions initiated by the user will still result in a notification',
      })
      .exactOptional(),
    path: z.string().meta({ description: 'Path' }).exactOptional(),
    recursive: z
      .stringbool()
      .meta({ description: 'If `true`, enable notifications for each subfolder in this path' })
      .exactOptional(),
    send_interval: z
      .string()
      .meta({
        description:
          'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
        examples: ['daily'],
      })
      .exactOptional(),
    trigger_by_share_recipients: z
      .stringbool()
      .meta({
        description: 'Notify when actions are performed by a share recipient?',
        examples: [true],
      })
      .exactOptional(),
    triggering_filenames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description: 'Array of filenames (possibly with wildcards) to match for action path',
        examples: [['*.jpg', 'notify_file.txt']],
      })
      .exactOptional(),
    triggering_group_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .meta({
        description: 'Only notify on actions made by a member of one of the specified groups',
        examples: [[1]],
      })
      .exactOptional(),
    triggering_user_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .meta({
        description: 'Only notify on actions made one of the specified users',
        examples: [[1]],
      })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: 'The id of the user to notify. Provide `user_id`, `username` or `group_id`.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          'The username of the user to notify.  Provide `user_id`, `username` or `group_id`.',
      })
      .exactOptional(),
  }),
  response: NotificationEntitySchema,
})

export const getNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: NotificationEntitySchema,
})

export const deleteNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchNotificationsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    message: z
      .string()
      .meta({
        description: 'Custom message to include in notification emails.',
        examples: ['custom notification email message'],
      })
      .exactOptional(),
    notify_on_copy: z
      .stringbool()
      .meta({
        description:
          'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
      })
      .exactOptional(),
    notify_on_delete: z
      .stringbool()
      .meta({
        description: 'Triggers notification when deleting files from this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_download: z
      .stringbool()
      .meta({
        description: 'Triggers notification when downloading files from this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_move: z
      .stringbool()
      .meta({
        description: 'Triggers notification when moving files to this path',
        examples: [true],
      })
      .exactOptional(),
    notify_on_upload: z
      .stringbool()
      .meta({
        description: 'Triggers notification when uploading new files to this path',
        examples: [true],
      })
      .exactOptional(),
    notify_user_actions: z
      .stringbool()
      .meta({
        description: 'If `true` actions initiated by the user will still result in a notification',
      })
      .exactOptional(),
    recursive: z
      .stringbool()
      .meta({ description: 'If `true`, enable notifications for each subfolder in this path' })
      .exactOptional(),
    send_interval: z
      .string()
      .meta({
        description:
          'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
        examples: ['daily'],
      })
      .exactOptional(),
    trigger_by_share_recipients: z
      .stringbool()
      .meta({
        description: 'Notify when actions are performed by a share recipient?',
        examples: [true],
      })
      .exactOptional(),
    triggering_filenames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description: 'Array of filenames (possibly with wildcards) to match for action path',
        examples: [['*.jpg', 'notify_file.txt']],
      })
      .exactOptional(),
    triggering_group_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .meta({
        description: 'Only notify on actions made by a member of one of the specified groups',
        examples: [[1]],
      })
      .exactOptional(),
    triggering_user_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .meta({
        description: 'Only notify on actions made one of the specified users',
        examples: [[1]],
      })
      .exactOptional(),
  }),
  response: NotificationEntitySchema,
})

export const getPaymentsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(AccountLineItemEntitySchema),
})

export const getPaymentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: AccountLineItemEntitySchema,
})

export const getPermissionsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    path: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    user_id: z.string().exactOptional(),
    include_groups: z.stringbool().exactOptional(),
  }),
  response: z.array(PermissionEntitySchema),
})

export const postPermissionsHandler = defineHandler({
  form: z.object({
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Group ID' })
      .exactOptional(),
    path: z.string().meta({ description: 'Folder path' }).exactOptional(),
    permission: z
      .string()
      .meta({
        description:
          ' Permission type.  Can be `admin`, `full`, `readonly`, `writeonly`, `list`, or `history`',
      })
      .exactOptional(),
    recursive: z
      .stringbool()
      .meta({ description: 'Apply to subfolders recursively?' })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'User ID.  Provide `username` or `user_id`' })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'User username.  Provide `username` or `user_id`' })
      .exactOptional(),
  }),
  response: PermissionEntitySchema,
})

export const deletePermissionsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getPrioritiesHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    path: z.string(),
  }),
  response: z.array(PriorityEntitySchema),
})

export const getProjectsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(ProjectEntitySchema),
})

export const postProjectsHandler = defineHandler({
  form: z.object({
    global_access: z
      .string()
      .meta({
        description: 'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
      }),
  }),
  response: ProjectEntitySchema,
})

export const getProjectsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: ProjectEntitySchema,
})

export const deleteProjectsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchProjectsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    global_access: z
      .string()
      .meta({
        description: 'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
      }),
  }),
  response: ProjectEntitySchema,
})

export const getPublicKeysHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(PublicKeyEntitySchema),
})

export const postPublicKeysHandler = defineHandler({
  form: z.object({
    public_key: z.string().meta({ description: 'Actual contents of SSH key.' }),
    title: z
      .string()
      .meta({ description: 'Internal reference for key.', examples: ['My Main Key'] }),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: PublicKeyEntitySchema,
})

export const getPublicKeysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: PublicKeyEntitySchema,
})

export const deletePublicKeysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchPublicKeysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    title: z
      .string()
      .meta({ description: 'Internal reference for key.', examples: ['My Main Key'] }),
  }),
  response: PublicKeyEntitySchema,
})

export const getRemoteBandwidthSnapshotsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(RemoteBandwidthSnapshotEntitySchema),
})

export const getRemoteServersHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(RemoteServerEntitySchema),
})

export const postRemoteServersHandler = defineHandler({
  form: z.object({
    aws_access_key: z
      .string()
      .meta({ description: 'AWS Access Key.', examples: ['example'] })
      .exactOptional(),
    aws_secret_key: z.string().meta({ description: 'AWS secret key.' }).exactOptional(),
    azure_blob_storage_access_key: z
      .string()
      .meta({ description: 'Azure Blob Storage secret key.' })
      .exactOptional(),
    azure_blob_storage_account: z
      .string()
      .meta({ description: 'Azure Blob Storage Account name', examples: ['storage-account-name'] })
      .exactOptional(),
    azure_blob_storage_container: z
      .string()
      .meta({ description: 'Azure Blob Storage Container name', examples: ['container-name'] })
      .exactOptional(),
    azure_blob_storage_sas_token: z
      .string()
      .meta({ description: 'Shared Access Signature (SAS) token', examples: ['storage-sas-token'] })
      .exactOptional(),
    azure_files_storage_access_key: z
      .string()
      .meta({ description: 'Azure File Storage access key.' })
      .exactOptional(),
    azure_files_storage_account: z
      .string()
      .meta({ description: 'Azure File Storage Account name', examples: ['storage-account-name'] })
      .exactOptional(),
    azure_files_storage_sas_token: z
      .string()
      .meta({ description: 'Shared Access Signature (SAS) token', examples: ['storage-sas-token'] })
      .exactOptional(),
    azure_files_storage_share_name: z
      .string()
      .meta({ description: 'Azure File Storage Share name', examples: ['share-name'] })
      .exactOptional(),
    backblaze_b2_application_key: z
      .string()
      .meta({ description: 'Backblaze B2 Cloud Storage applicationKey.' })
      .exactOptional(),
    backblaze_b2_bucket: z
      .string()
      .meta({ description: 'Backblaze B2 Cloud Storage Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    backblaze_b2_key_id: z
      .string()
      .meta({ description: 'Backblaze B2 Cloud Storage keyID.' })
      .exactOptional(),
    backblaze_b2_s3_endpoint: z
      .string()
      .meta({
        description: 'Backblaze B2 Cloud Storage S3 Endpoint',
        examples: ['s3.us-west-001.backblazeb2.com'],
      })
      .exactOptional(),
    enable_dedicated_ips: z
      .stringbool()
      .meta({
        description: '`true` if remote server only accepts connections from dedicated IPs',
        examples: [true],
      })
      .exactOptional(),
    filebase_access_key: z
      .string()
      .meta({ description: 'Filebase Access Key.', examples: ['example'] })
      .exactOptional(),
    filebase_bucket: z
      .string()
      .meta({ description: 'Filebase Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    filebase_secret_key: z.string().meta({ description: 'Filebase secret key' }).exactOptional(),
    files_agent_permission_set: z
      .enum(['read_write', 'read_only', 'write_only'])
      .meta({
        description: 'Local permissions for files agent. read_only, write_only, or read_write',
        examples: ['read_write'],
      })
      .exactOptional(),
    files_agent_root: z
      .string()
      .meta({ description: 'Agent local root path', examples: ['example'] })
      .exactOptional(),
    google_cloud_storage_bucket: z
      .string()
      .meta({ description: 'Google Cloud Storage bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    google_cloud_storage_credentials_json: z
      .string()
      .meta({
        description:
          'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
      })
      .exactOptional(),
    google_cloud_storage_project_id: z
      .string()
      .meta({ description: 'Google Cloud Project ID', examples: ['my-project'] })
      .exactOptional(),
    hostname: z
      .string()
      .meta({ description: 'Hostname or IP address', examples: ['remote-server.com'] })
      .exactOptional(),
    max_connections: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        examples: [1],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Internal name for your reference', examples: ['My Remote server'] })
      .exactOptional(),
    one_drive_account_type: z
      .enum(['personal', 'business_other'])
      .meta({
        description: 'Either personal or business_other account types',
        examples: ['personal'],
      })
      .exactOptional(),
    password: z.string().meta({ description: 'Password if needed.' }).exactOptional(),
    pin_to_site_region: z
      .stringbool()
      .meta({
        description:
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        examples: [true],
      })
      .exactOptional(),
    port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Port for remote server.  Not needed for S3.', examples: [1] })
      .exactOptional(),
    private_key: z.string().meta({ description: 'Private key if needed.' }).exactOptional(),
    private_key_passphrase: z
      .string()
      .meta({ description: 'Passphrase for private key if needed.' })
      .exactOptional(),
    rackspace_api_key: z
      .string()
      .meta({ description: 'Rackspace API key from the Rackspace Cloud Control Panel.' })
      .exactOptional(),
    rackspace_container: z
      .string()
      .meta({
        description: 'The name of the container (top level directory) where files will sync.',
        examples: ['my-container'],
      })
      .exactOptional(),
    rackspace_region: z
      .string()
      .meta({
        description:
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        examples: ['dfw'],
      })
      .exactOptional(),
    rackspace_username: z
      .string()
      .meta({
        description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
        examples: ['rackspaceuser'],
      })
      .exactOptional(),
    reset_authentication: z
      .stringbool()
      .meta({ description: 'Reset authenticated account' })
      .exactOptional(),
    s3_bucket: z
      .string()
      .meta({ description: 'S3 bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    s3_compatible_access_key: z
      .string()
      .meta({ description: 'S3-compatible Access Key.', examples: ['example'] })
      .exactOptional(),
    s3_compatible_bucket: z
      .string()
      .meta({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    s3_compatible_endpoint: z
      .string()
      .meta({ description: 'S3-compatible endpoint', examples: ['mys3platform.com'] })
      .exactOptional(),
    s3_compatible_region: z
      .string()
      .meta({ description: 'S3-compatible endpoint', examples: ['us-east-1'] })
      .exactOptional(),
    s3_compatible_secret_key: z
      .string()
      .meta({ description: 'S3-compatible secret key' })
      .exactOptional(),
    s3_region: z
      .string()
      .meta({ description: 'S3 region', examples: ['us-east-1'] })
      .exactOptional(),
    server_certificate: z
      .enum(['require_match', 'allow_any'])
      .meta({ description: 'Remote server certificate', examples: ['require_match'] })
      .exactOptional(),
    server_host_key: z
      .string()
      .meta({
        description:
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        examples: ['[public key]'],
      })
      .exactOptional(),
    server_type: z
      .enum([
        'ftp',
        'sftp',
        's3',
        'google_cloud_storage',
        'webdav',
        'wasabi',
        'backblaze_b2',
        'one_drive',
        'rackspace',
        'box',
        'dropbox',
        'google_drive',
        'azure',
        'sharepoint',
        's3_compatible',
        'azure_files',
        'files_agent',
        'filebase',
      ])
      .meta({ description: 'Remote server type.', examples: ['s3'] })
      .exactOptional(),
    ssl: z
      .enum(['if_available', 'require', 'require_implicit', 'never'])
      .meta({ description: 'Should we require SSL?', examples: ['if_available'] })
      .exactOptional(),
    ssl_certificate: z.string().meta({ description: 'SSL client certificate.' }).exactOptional(),
    username: z
      .string()
      .meta({
        description: 'Remote server username.  Not needed for S3 buckets.',
        examples: ['user'],
      })
      .exactOptional(),
    wasabi_access_key: z
      .string()
      .meta({ description: 'Wasabi access key.', examples: ['example'] })
      .exactOptional(),
    wasabi_bucket: z
      .string()
      .meta({ description: 'Wasabi Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    wasabi_region: z
      .string()
      .meta({ description: 'Wasabi region', examples: ['us-west-1'] })
      .exactOptional(),
    wasabi_secret_key: z.string().meta({ description: 'Wasabi secret key.' }).exactOptional(),
  }),
  response: RemoteServerEntitySchema,
})

export const getRemoteServersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: RemoteServerEntitySchema,
})

export const deleteRemoteServersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchRemoteServersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    aws_access_key: z
      .string()
      .meta({ description: 'AWS Access Key.', examples: ['example'] })
      .exactOptional(),
    aws_secret_key: z.string().meta({ description: 'AWS secret key.' }).exactOptional(),
    azure_blob_storage_access_key: z
      .string()
      .meta({ description: 'Azure Blob Storage secret key.' })
      .exactOptional(),
    azure_blob_storage_account: z
      .string()
      .meta({ description: 'Azure Blob Storage Account name', examples: ['storage-account-name'] })
      .exactOptional(),
    azure_blob_storage_container: z
      .string()
      .meta({ description: 'Azure Blob Storage Container name', examples: ['container-name'] })
      .exactOptional(),
    azure_blob_storage_sas_token: z
      .string()
      .meta({ description: 'Shared Access Signature (SAS) token', examples: ['storage-sas-token'] })
      .exactOptional(),
    azure_files_storage_access_key: z
      .string()
      .meta({ description: 'Azure File Storage access key.' })
      .exactOptional(),
    azure_files_storage_account: z
      .string()
      .meta({ description: 'Azure File Storage Account name', examples: ['storage-account-name'] })
      .exactOptional(),
    azure_files_storage_sas_token: z
      .string()
      .meta({ description: 'Shared Access Signature (SAS) token', examples: ['storage-sas-token'] })
      .exactOptional(),
    azure_files_storage_share_name: z
      .string()
      .meta({ description: 'Azure File Storage Share name', examples: ['share-name'] })
      .exactOptional(),
    backblaze_b2_application_key: z
      .string()
      .meta({ description: 'Backblaze B2 Cloud Storage applicationKey.' })
      .exactOptional(),
    backblaze_b2_bucket: z
      .string()
      .meta({ description: 'Backblaze B2 Cloud Storage Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    backblaze_b2_key_id: z
      .string()
      .meta({ description: 'Backblaze B2 Cloud Storage keyID.' })
      .exactOptional(),
    backblaze_b2_s3_endpoint: z
      .string()
      .meta({
        description: 'Backblaze B2 Cloud Storage S3 Endpoint',
        examples: ['s3.us-west-001.backblazeb2.com'],
      })
      .exactOptional(),
    enable_dedicated_ips: z
      .stringbool()
      .meta({
        description: '`true` if remote server only accepts connections from dedicated IPs',
        examples: [true],
      })
      .exactOptional(),
    filebase_access_key: z
      .string()
      .meta({ description: 'Filebase Access Key.', examples: ['example'] })
      .exactOptional(),
    filebase_bucket: z
      .string()
      .meta({ description: 'Filebase Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    filebase_secret_key: z.string().meta({ description: 'Filebase secret key' }).exactOptional(),
    files_agent_permission_set: z
      .enum(['read_write', 'read_only', 'write_only'])
      .meta({
        description: 'Local permissions for files agent. read_only, write_only, or read_write',
        examples: ['read_write'],
      })
      .exactOptional(),
    files_agent_root: z
      .string()
      .meta({ description: 'Agent local root path', examples: ['example'] })
      .exactOptional(),
    google_cloud_storage_bucket: z
      .string()
      .meta({ description: 'Google Cloud Storage bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    google_cloud_storage_credentials_json: z
      .string()
      .meta({
        description:
          'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
      })
      .exactOptional(),
    google_cloud_storage_project_id: z
      .string()
      .meta({ description: 'Google Cloud Project ID', examples: ['my-project'] })
      .exactOptional(),
    hostname: z
      .string()
      .meta({ description: 'Hostname or IP address', examples: ['remote-server.com'] })
      .exactOptional(),
    max_connections: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        examples: [1],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Internal name for your reference', examples: ['My Remote server'] })
      .exactOptional(),
    one_drive_account_type: z
      .enum(['personal', 'business_other'])
      .meta({
        description: 'Either personal or business_other account types',
        examples: ['personal'],
      })
      .exactOptional(),
    password: z.string().meta({ description: 'Password if needed.' }).exactOptional(),
    pin_to_site_region: z
      .stringbool()
      .meta({
        description:
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        examples: [true],
      })
      .exactOptional(),
    port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Port for remote server.  Not needed for S3.', examples: [1] })
      .exactOptional(),
    private_key: z.string().meta({ description: 'Private key if needed.' }).exactOptional(),
    private_key_passphrase: z
      .string()
      .meta({ description: 'Passphrase for private key if needed.' })
      .exactOptional(),
    rackspace_api_key: z
      .string()
      .meta({ description: 'Rackspace API key from the Rackspace Cloud Control Panel.' })
      .exactOptional(),
    rackspace_container: z
      .string()
      .meta({
        description: 'The name of the container (top level directory) where files will sync.',
        examples: ['my-container'],
      })
      .exactOptional(),
    rackspace_region: z
      .string()
      .meta({
        description:
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        examples: ['dfw'],
      })
      .exactOptional(),
    rackspace_username: z
      .string()
      .meta({
        description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
        examples: ['rackspaceuser'],
      })
      .exactOptional(),
    reset_authentication: z
      .stringbool()
      .meta({ description: 'Reset authenticated account' })
      .exactOptional(),
    s3_bucket: z
      .string()
      .meta({ description: 'S3 bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    s3_compatible_access_key: z
      .string()
      .meta({ description: 'S3-compatible Access Key.', examples: ['example'] })
      .exactOptional(),
    s3_compatible_bucket: z
      .string()
      .meta({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    s3_compatible_endpoint: z
      .string()
      .meta({ description: 'S3-compatible endpoint', examples: ['mys3platform.com'] })
      .exactOptional(),
    s3_compatible_region: z
      .string()
      .meta({ description: 'S3-compatible endpoint', examples: ['us-east-1'] })
      .exactOptional(),
    s3_compatible_secret_key: z
      .string()
      .meta({ description: 'S3-compatible secret key' })
      .exactOptional(),
    s3_region: z
      .string()
      .meta({ description: 'S3 region', examples: ['us-east-1'] })
      .exactOptional(),
    server_certificate: z
      .enum(['require_match', 'allow_any'])
      .meta({ description: 'Remote server certificate', examples: ['require_match'] })
      .exactOptional(),
    server_host_key: z
      .string()
      .meta({
        description:
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        examples: ['[public key]'],
      })
      .exactOptional(),
    server_type: z
      .enum([
        'ftp',
        'sftp',
        's3',
        'google_cloud_storage',
        'webdav',
        'wasabi',
        'backblaze_b2',
        'one_drive',
        'rackspace',
        'box',
        'dropbox',
        'google_drive',
        'azure',
        'sharepoint',
        's3_compatible',
        'azure_files',
        'files_agent',
        'filebase',
      ])
      .meta({ description: 'Remote server type.', examples: ['s3'] })
      .exactOptional(),
    ssl: z
      .enum(['if_available', 'require', 'require_implicit', 'never'])
      .meta({ description: 'Should we require SSL?', examples: ['if_available'] })
      .exactOptional(),
    ssl_certificate: z.string().meta({ description: 'SSL client certificate.' }).exactOptional(),
    username: z
      .string()
      .meta({
        description: 'Remote server username.  Not needed for S3 buckets.',
        examples: ['user'],
      })
      .exactOptional(),
    wasabi_access_key: z
      .string()
      .meta({ description: 'Wasabi access key.', examples: ['example'] })
      .exactOptional(),
    wasabi_bucket: z
      .string()
      .meta({ description: 'Wasabi Bucket name', examples: ['my-bucket'] })
      .exactOptional(),
    wasabi_region: z
      .string()
      .meta({ description: 'Wasabi region', examples: ['us-west-1'] })
      .exactOptional(),
    wasabi_secret_key: z.string().meta({ description: 'Wasabi secret key.' }).exactOptional(),
  }),
  response: RemoteServerEntitySchema,
})

export const getRemoteServersIdConfigurationFileHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: RemoteServerConfigurationFileEntitySchema,
})

export const postRemoteServersIdConfigurationFileHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    api_token: z
      .string()
      .meta({ description: 'Files Agent API Token', examples: ['example'] })
      .exactOptional(),
    config_version: z
      .string()
      .meta({ description: 'agent config version', examples: ['example'] })
      .exactOptional(),
    hostname: z
      .string()
      .meta({ examples: ['example'] })
      .exactOptional(),
    permission_set: z
      .string()
      .meta({ examples: ['full'] })
      .exactOptional(),
    port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Incoming port for files agent connections', examples: [1] })
      .exactOptional(),
    private_key: z
      .string()
      .meta({ description: 'private key', examples: ['example'] })
      .exactOptional(),
    public_key: z
      .string()
      .meta({ description: 'public key', examples: ['example'] })
      .exactOptional(),
    root: z
      .string()
      .meta({ description: 'Agent local root path', examples: ['example'] })
      .exactOptional(),
    server_host_key: z
      .string()
      .meta({ examples: ['example'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'either running or shutdown', examples: ['example'] })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({ examples: ['example'] })
      .exactOptional(),
  }),
  response: RemoteServerConfigurationFileEntitySchema,
})

export const getRequestsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    mine: z.stringbool().exactOptional(),
    path: z.string().exactOptional(),
  }),
  response: z.array(RequestEntitySchema),
})

export const postRequestsHandler = defineHandler({
  form: z.object({
    destination: z
      .string()
      .meta({ description: 'Destination filename (without extension) to request.' }),
    group_ids: z
      .string()
      .meta({
        description:
          'A list of group IDs to request the file from. If sent as a string, it should be comma-delimited.',
      })
      .exactOptional(),
    path: z.string().meta({ description: 'Folder path on which to request the file.' }),
    user_ids: z
      .string()
      .meta({
        description:
          'A list of user IDs to request the file from. If sent as a string, it should be comma-delimited.',
      })
      .exactOptional(),
  }),
  response: RequestEntitySchema,
})

export const getRequestsFoldersPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    mine: z.stringbool().exactOptional(),
  }),
  response: z.array(RequestEntitySchema),
})

export const deleteRequestsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const postSessionsHandler = defineHandler({
  form: z.object({
    otp: z
      .string()
      .meta({
        description: 'If this user has a 2FA device, provide its OTP or code here.',
        examples: ['123456'],
      })
      .exactOptional(),
    partial_session_id: z
      .string()
      .meta({ description: 'Identifier for a partially-completed login' })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Password for sign in', examples: ['password'] })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Username to sign in as', examples: ['username'] })
      .exactOptional(),
  }),
  response: SessionEntitySchema,
})

export const deleteSessionsHandler = defineHandler({})

export const getSettingsChangesHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(SettingsChangeEntitySchema),
})

export const getSftpHostKeysHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(SftpHostKeyEntitySchema),
})

export const postSftpHostKeysHandler = defineHandler({
  form: z.object({
    name: z
      .string()
      .meta({ description: 'The friendly name of this SFTP Host Key.' })
      .exactOptional(),
    private_key: z.string().meta({ description: 'The private key data.' }).exactOptional(),
  }),
  response: SftpHostKeyEntitySchema,
})

export const getSftpHostKeysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SftpHostKeyEntitySchema,
})

export const deleteSftpHostKeysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchSftpHostKeysIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    name: z
      .string()
      .meta({ description: 'The friendly name of this SFTP Host Key.' })
      .exactOptional(),
    private_key: z.string().meta({ description: 'The private key data.' }).exactOptional(),
  }),
  response: SftpHostKeyEntitySchema,
})

export const getSiteHandler = defineHandler({ response: SiteEntitySchema })

export const patchSiteHandler = defineHandler({
  form: z.object({
    active_sftp_host_key_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the currently selected custom SFTP Host Key' })
      .exactOptional(),
    allow_bundle_names: z
      .stringbool()
      .meta({ description: 'Are manual Bundle names allowed?' })
      .exactOptional(),
    allowed_2fa_method_bypass_for_ftp_sftp_dav: z
      .stringbool()
      .meta({
        description:
          'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
      })
      .exactOptional(),
    allowed_2fa_method_sms: z
      .stringbool()
      .meta({ description: 'Is SMS two factor authentication allowed?' })
      .exactOptional(),
    allowed_2fa_method_totp: z
      .stringbool()
      .meta({ description: 'Is TOTP two factor authentication allowed?' })
      .exactOptional(),
    allowed_2fa_method_u2f: z
      .stringbool()
      .meta({ description: 'Is U2F two factor authentication allowed?' })
      .exactOptional(),
    allowed_2fa_method_webauthn: z
      .stringbool()
      .meta({ description: 'Is WebAuthn two factor authentication allowed?' })
      .exactOptional(),
    allowed_2fa_method_yubi: z
      .stringbool()
      .meta({ description: 'Is yubikey two factor authentication allowed?' })
      .exactOptional(),
    allowed_countries: z
      .string()
      .meta({ description: 'Comma seperated list of allowed Country codes' })
      .exactOptional(),
    allowed_ips: z.string().meta({ description: 'List of allowed IP addresses' }).exactOptional(),
    ask_about_overwrites: z
      .stringbool()
      .meta({
        description:
          'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
      })
      .exactOptional(),
    bundle_activity_notifications: z
      .string()
      .meta({ description: 'Do Bundle owners receive activity notifications?' })
      .exactOptional(),
    bundle_expiration: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Site-wide Bundle expiration in days' })
      .exactOptional(),
    bundle_password_required: z
      .stringbool()
      .meta({ description: 'Do Bundles require password protection?' })
      .exactOptional(),
    bundle_registration_notifications: z
      .string()
      .meta({ description: 'Do Bundle owners receive registration notification?' })
      .exactOptional(),
    bundle_require_share_recipient: z
      .stringbool()
      .meta({ description: 'Do Bundles require recipients for sharing?' })
      .exactOptional(),
    bundle_upload_receipt_notifications: z
      .string()
      .meta({ description: 'Do Bundle uploaders receive upload confirmation notifications?' })
      .exactOptional(),
    bundle_watermark_attachment_delete: z
      .stringbool()
      .meta({ description: 'If true, will delete the file stored in bundle_watermark_attachment' })
      .exactOptional(),
    bundle_watermark_attachment_file: z.file().exactOptional(),
    bundle_watermark_value: z
      .object({})
      .meta({
        description:
          'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
      })
      .exactOptional(),
    color2_left: z.string().meta({ description: 'Page link and button color' }).exactOptional(),
    color2_link: z.string().meta({ description: 'Top bar link color' }).exactOptional(),
    color2_text: z.string().meta({ description: 'Page link and button color' }).exactOptional(),
    color2_top: z.string().meta({ description: 'Top bar background color' }).exactOptional(),
    color2_top_text: z.string().meta({ description: 'Top bar text color' }).exactOptional(),
    custom_namespace: z
      .stringbool()
      .meta({ description: 'Is this site using a custom namespace for users?' })
      .exactOptional(),
    days_to_retain_backups: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Number of days to keep deleted files' })
      .exactOptional(),
    default_time_zone: z.string().meta({ description: 'Site default time zone' }).exactOptional(),
    desktop_app: z
      .stringbool()
      .meta({ description: 'Is the desktop app enabled?' })
      .exactOptional(),
    desktop_app_session_ip_pinning: z
      .stringbool()
      .meta({ description: 'Is desktop app session IP pinning enabled?' })
      .exactOptional(),
    desktop_app_session_lifetime: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Desktop app session lifetime (in hours)' })
      .exactOptional(),
    disable_2fa_with_delay: z
      .stringbool()
      .meta({
        description: 'If set to true, we will begin the process of disabling 2FA on this site.',
      })
      .exactOptional(),
    disable_files_certificate_generation: z
      .stringbool()
      .meta({
        description:
          'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
      })
      .exactOptional(),
    disable_password_reset: z
      .stringbool()
      .meta({ description: 'Is password reset disabled?' })
      .exactOptional(),
    disable_users_from_inactivity_period_days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'If greater than zero, users will unable to login if they do not show activity within this number of days.',
      })
      .exactOptional(),
    disallowed_countries: z
      .string()
      .meta({ description: 'Comma seperated list of disallowed Country codes' })
      .exactOptional(),
    domain: z.string().meta({ description: 'Custom domain' }).exactOptional(),
    domain_hsts_header: z
      .stringbool()
      .meta({
        description:
          'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
      })
      .exactOptional(),
    domain_letsencrypt_chain: z
      .string()
      .meta({
        description: 'Letsencrypt chain to use when registering SSL Certificate for domain.',
      })
      .exactOptional(),
    email: z.string().meta({ description: 'Main email for this site' }).exactOptional(),
    folder_permissions_groups_only: z
      .stringbool()
      .meta({
        description:
          'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
      })
      .exactOptional(),
    ftp_enabled: z.stringbool().meta({ description: 'Is FTP enabled?' }).exactOptional(),
    icon128_delete: z
      .stringbool()
      .meta({ description: 'If true, will delete the file stored in icon128' })
      .exactOptional(),
    icon128_file: z.file().exactOptional(),
    icon16_delete: z
      .stringbool()
      .meta({ description: 'If true, will delete the file stored in icon16' })
      .exactOptional(),
    icon16_file: z.file().exactOptional(),
    icon32_delete: z
      .stringbool()
      .meta({ description: 'If true, will delete the file stored in icon32' })
      .exactOptional(),
    icon32_file: z.file().exactOptional(),
    icon48_delete: z
      .stringbool()
      .meta({ description: 'If true, will delete the file stored in icon48' })
      .exactOptional(),
    icon48_file: z.file().exactOptional(),
    immutable_files: z
      .stringbool()
      .meta({ description: 'Are files protected from modification?' })
      .exactOptional(),
    include_password_in_welcome_email: z
      .stringbool()
      .meta({ description: 'Include password in emails to new users?' })
      .exactOptional(),
    language: z.string().meta({ description: 'Site default language' }).exactOptional(),
    ldap_base_dn: z
      .string()
      .meta({ description: 'Base DN for looking up users in LDAP server' })
      .exactOptional(),
    ldap_domain: z
      .string()
      .meta({ description: 'Domain name that will be appended to usernames' })
      .exactOptional(),
    ldap_enabled: z
      .stringbool()
      .meta({ description: 'Main LDAP setting: is LDAP enabled?' })
      .exactOptional(),
    ldap_group_action: z
      .string()
      .meta({ description: 'Should we sync groups from LDAP server?' })
      .exactOptional(),
    ldap_group_exclusion: z
      .string()
      .meta({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
      })
      .exactOptional(),
    ldap_group_inclusion: z
      .string()
      .meta({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
      })
      .exactOptional(),
    ldap_host: z.string().meta({ description: 'LDAP host' }).exactOptional(),
    ldap_host_2: z.string().meta({ description: 'LDAP backup host' }).exactOptional(),
    ldap_host_3: z.string().meta({ description: 'LDAP backup host' }).exactOptional(),
    ldap_password_change: z.string().meta({ description: 'New LDAP password.' }).exactOptional(),
    ldap_password_change_confirmation: z
      .string()
      .meta({ description: 'Confirm new LDAP password.' })
      .exactOptional(),
    ldap_port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'LDAP port' })
      .exactOptional(),
    ldap_secure: z.stringbool().meta({ description: 'Use secure LDAP?' }).exactOptional(),
    ldap_type: z.string().meta({ description: 'LDAP type' }).exactOptional(),
    ldap_user_action: z
      .string()
      .meta({ description: 'Should we sync users from LDAP server?' })
      .exactOptional(),
    ldap_user_include_groups: z
      .string()
      .meta({
        description:
          'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
      })
      .exactOptional(),
    ldap_username: z
      .string()
      .meta({ description: 'Username for signing in to LDAP server.' })
      .exactOptional(),
    ldap_username_field: z.string().meta({ description: 'LDAP username field' }).exactOptional(),
    login_help_text: z.string().meta({ description: 'Login help text' }).exactOptional(),
    logo_delete: z
      .stringbool()
      .meta({ description: 'If true, will delete the file stored in logo' })
      .exactOptional(),
    logo_file: z.file().exactOptional(),
    max_prior_passwords: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Number of prior passwords to disallow' })
      .exactOptional(),
    mobile_app: z.stringbool().meta({ description: 'Is the mobile app enabled?' }).exactOptional(),
    mobile_app_session_ip_pinning: z
      .stringbool()
      .meta({ description: 'Is mobile app session IP pinning enabled?' })
      .exactOptional(),
    mobile_app_session_lifetime: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Mobile app session lifetime (in hours)' })
      .exactOptional(),
    motd_text: z
      .string()
      .meta({ description: 'A message to show users when they connect via FTP or SFTP.' })
      .exactOptional(),
    motd_use_for_ftp: z
      .stringbool()
      .meta({ description: 'Show message to users connecting via FTP' })
      .exactOptional(),
    motd_use_for_sftp: z
      .stringbool()
      .meta({ description: 'Show message to users connecting via SFTP' })
      .exactOptional(),
    name: z.string().meta({ description: 'Site name' }).exactOptional(),
    non_sso_groups_allowed: z
      .stringbool()
      .meta({
        description:
          'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
      })
      .exactOptional(),
    non_sso_users_allowed: z
      .stringbool()
      .meta({
        description:
          'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
      })
      .exactOptional(),
    office_integration_available: z
      .stringbool()
      .meta({ description: 'Allow users to use Office for the web?' })
      .exactOptional(),
    office_integration_type: z
      .string()
      .meta({
        description: 'Office integration application used to edit and view the MS Office documents',
      })
      .exactOptional(),
    opt_out_global: z
      .stringbool()
      .meta({ description: 'Use servers in the USA only?' })
      .exactOptional(),
    overage_notify: z
      .stringbool()
      .meta({ description: 'Notify site email of overages?' })
      .exactOptional(),
    password_min_length: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Shortest password length for users' })
      .exactOptional(),
    password_require_letter: z
      .stringbool()
      .meta({ description: 'Require a letter in passwords?' })
      .exactOptional(),
    password_require_mixed: z
      .stringbool()
      .meta({ description: 'Require lower and upper case letters in passwords?' })
      .exactOptional(),
    password_require_number: z
      .stringbool()
      .meta({ description: 'Require a number in passwords?' })
      .exactOptional(),
    password_require_special: z
      .stringbool()
      .meta({ description: 'Require special characters in password?' })
      .exactOptional(),
    password_require_unbreached: z
      .stringbool()
      .meta({
        description:
          'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
      })
      .exactOptional(),
    password_requirements_apply_to_bundles: z
      .stringbool()
      .meta({
        description:
          "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
      })
      .exactOptional(),
    password_validity_days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Number of days password is valid' })
      .exactOptional(),
    pin_all_remote_servers_to_site_region: z
      .stringbool()
      .meta({
        description:
          'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
      })
      .exactOptional(),
    reply_to_email: z
      .string()
      .meta({ description: 'Reply-to email for this site' })
      .exactOptional(),
    require_2fa: z
      .stringbool()
      .meta({ description: 'Require two-factor authentication for all users?' })
      .exactOptional(),
    require_2fa_user_type: z
      .string()
      .meta({
        description:
          'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
      })
      .exactOptional(),
    session_expiry: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Session expiry in hours' })
      .exactOptional(),
    session_expiry_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Session expiry in minutes' })
      .exactOptional(),
    session_pinned_by_ip: z
      .stringbool()
      .meta({
        description:
          'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
      })
      .exactOptional(),
    sftp_enabled: z.stringbool().meta({ description: 'Is SFTP enabled?' }).exactOptional(),
    sftp_host_key_type: z.string().meta({ description: 'Sftp Host Key Type' }).exactOptional(),
    sftp_insecure_ciphers: z
      .stringbool()
      .meta({
        description:
          'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
      })
      .exactOptional(),
    sftp_user_root_enabled: z
      .stringbool()
      .meta({ description: 'Use user FTP roots also for SFTP?' })
      .exactOptional(),
    sharing_enabled: z.stringbool().meta({ description: 'Allow bundle creation' }).exactOptional(),
    show_request_access_link: z
      .stringbool()
      .meta({
        description: 'Show request access link for users without access?  Currently unused.',
      })
      .exactOptional(),
    site_footer: z.string().meta({ description: 'Custom site footer text' }).exactOptional(),
    site_header: z.string().meta({ description: 'Custom site header text' }).exactOptional(),
    smtp_address: z.string().meta({ description: 'SMTP server hostname or IP' }).exactOptional(),
    smtp_authentication: z
      .string()
      .meta({ description: 'SMTP server authentication type' })
      .exactOptional(),
    smtp_from: z
      .string()
      .meta({ description: 'From address to use when mailing through custom SMTP' })
      .exactOptional(),
    smtp_password: z.string().meta({ description: 'Password for SMTP server.' }).exactOptional(),
    smtp_port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'SMTP server port' })
      .exactOptional(),
    smtp_username: z.string().meta({ description: 'SMTP server username' }).exactOptional(),
    ssl_required: z
      .stringbool()
      .meta({ description: 'Is SSL required?  Disabling this is insecure.' })
      .exactOptional(),
    subdomain: z.string().meta({ description: 'Site subdomain' }).exactOptional(),
    tls_disabled: z
      .stringbool()
      .meta({
        description: 'Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.',
      })
      .exactOptional(),
    uploads_via_email_authentication: z
      .stringbool()
      .meta({
        description: 'Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?',
      })
      .exactOptional(),
    use_provided_modified_at: z
      .stringbool()
      .meta({ description: 'Allow uploaders to set `provided_modified_at` for uploaded files?' })
      .exactOptional(),
    user_lockout: z
      .stringbool()
      .meta({ description: 'Will users be locked out after incorrect login attempts?' })
      .exactOptional(),
    user_lockout_lock_period: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'How many hours to lock user out for failed password?' })
      .exactOptional(),
    user_lockout_tries: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'Number of login tries within `user_lockout_within` hours before users are locked out',
      })
      .exactOptional(),
    user_lockout_within: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Number of hours for user lockout window' })
      .exactOptional(),
    user_requests_enabled: z
      .stringbool()
      .meta({ description: 'Enable User Requests feature' })
      .exactOptional(),
    user_requests_notify_admins: z
      .stringbool()
      .meta({ description: 'Send email to site admins when a user request is received?' })
      .exactOptional(),
    welcome_custom_text: z
      .string()
      .meta({ description: 'Custom text send in user welcome email' })
      .exactOptional(),
    welcome_email_cc: z
      .string()
      .meta({ description: 'Include this email in welcome emails if enabled' })
      .exactOptional(),
    welcome_email_enabled: z
      .stringbool()
      .meta({ description: 'Will the welcome email be sent to new users?' })
      .exactOptional(),
    welcome_email_subject: z
      .string()
      .meta({ description: 'Include this email subject in welcome emails if enabled' })
      .exactOptional(),
    welcome_screen: z
      .string()
      .meta({ description: 'Does the welcome screen appear?' })
      .exactOptional(),
    windows_mode_ftp: z
      .stringbool()
      .meta({ description: 'Does FTP user Windows emulation mode?' })
      .exactOptional(),
  }),
  response: SiteEntitySchema,
})

export const getSiteApiKeysHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(ApiKeyEntitySchema),
})

export const postSiteApiKeysHandler = defineHandler({
  form: z.object({
    description: z
      .string()
      .meta({ description: 'User-supplied description of API key.', examples: ['example'] })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Internal name for the API Key.  For your use.',
        examples: ['My Main API Key'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path restriction for this api key.', examples: ['shared/docs'] })
      .exactOptional(),
    permission_set: z
      .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
      .default('full')
      .meta({
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        examples: ['full'],
      })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: ApiKeyEntitySchema,
})

export const getSiteDnsRecordsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(DnsRecordEntitySchema),
})

export const getSiteIpAddressesHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(IpAddressEntitySchema),
})

export const postSiteTestWebhookHandler = defineHandler({
  form: z.object({
    action: z
      .string()
      .meta({ description: 'action for test body', examples: ['test'] })
      .exactOptional(),
    body: z
      .object({})
      .meta({
        description: 'Additional body parameters.',
        examples: [{ 'test-param': 'testvalue' }],
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({
        description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
        examples: ['RAW'],
      })
      .exactOptional(),
    headers: z
      .object({})
      .meta({
        description: 'Additional request headers.',
        examples: [{ 'x-test-header': 'testvalue' }],
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'HTTP method(GET or POST).', examples: ['GET'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'URL for testing the webhook.',
        examples: ['https://www.site.com/...'],
      }),
  }),
  response: StatusEntitySchema,
})

export const getSiteUsageHandler = defineHandler({ response: UsageSnapshotEntitySchema })

export const getSsoStrategiesHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(SsoStrategyEntitySchema),
})

export const getSsoStrategiesIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: SsoStrategyEntitySchema,
})

export const postSsoStrategiesIdSyncHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getStylesPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  response: StyleEntitySchema,
})

export const deleteStylesPathHandler = defineHandler({ param: z.object({ path: z.string() }) })

export const patchStylesPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  form: z.object({ file: z.file().meta({ description: 'Logo for custom branding.' }) }),
  response: StyleEntitySchema,
})

export const getUsageDailySnapshotsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(UsageDailySnapshotEntitySchema),
})

export const getUsageSnapshotsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(UsageSnapshotEntitySchema),
})

export const patchUserHandler = defineHandler({
  form: z.object({
    allowed_ips: z
      .string()
      .meta({
        description: 'A list of allowed IPs if applicable.  Newline delimited',
        examples: ['127.0.0.1'],
      })
      .exactOptional(),
    announcements_read: z
      .stringbool()
      .meta({ description: 'Signifies that the user has read all the announcements in the UI.' })
      .exactOptional(),
    attachments_permission: z
      .stringbool()
      .meta({
        description:
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        examples: [true],
      })
      .exactOptional(),
    authenticate_until: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Scheduled Date/Time at which user will be deactivated',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    authentication_method: z
      .enum([
        'password',
        'unused_former_ldap',
        'sso',
        'none',
        'email_signup',
        'password_with_imported_hash',
      ])
      .meta({ description: 'How is this user authenticated?', examples: ['password'] })
      .exactOptional(),
    avatar_delete: z
      .stringbool()
      .meta({ description: 'If true, the avatar will be deleted.' })
      .exactOptional(),
    avatar_file: z
      .file()
      .meta({ description: 'An image file for your user avatar.' })
      .exactOptional(),
    billing_permission: z
      .stringbool()
      .meta({
        description:
          'Allow this user to perform operations on the account, payments, and invoices?',
      })
      .exactOptional(),
    bypass_inactive_disable: z
      .stringbool()
      .meta({ description: 'Exempt this user from being disabled based on inactivity?' })
      .exactOptional(),
    bypass_site_allowed_ips: z
      .stringbool()
      .meta({ description: 'Allow this user to skip site-wide IP blacklists?' })
      .exactOptional(),
    change_password: z
      .string()
      .meta({ description: 'Used for changing a password on an existing user.' })
      .exactOptional(),
    change_password_confirmation: z
      .string()
      .meta({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: "User's company", examples: ['ACME Corp.'] })
      .exactOptional(),
    dav_permission: z
      .stringbool()
      .meta({ description: 'Can the user connect with WebDAV?', examples: [true] })
      .exactOptional(),
    disabled: z
      .stringbool()
      .meta({
        description:
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        examples: [true],
      })
      .exactOptional(),
    email: z.string().meta({ description: "User's email." }).exactOptional(),
    ftp_permission: z
      .stringbool()
      .meta({ description: 'Can the user access with FTP/FTPS?', examples: [true] })
      .exactOptional(),
    grant_permission: z
      .string()
      .meta({
        description:
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      })
      .exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Group ID to associate this user with.' })
      .exactOptional(),
    group_ids: z
      .string()
      .meta({ description: 'A list of group ids to associate this user with.  Comma delimited.' })
      .exactOptional(),
    header_text: z
      .string()
      .meta({
        description: 'Text to display to the user in the header of the UI',
        examples: ['User-specific message.'],
      })
      .exactOptional(),
    imported_password_hash: z
      .string()
      .meta({
        description:
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'Preferred language', examples: ['en'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "User's full name", examples: ['John Doe'] })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description: 'Any internal notes on the user',
        examples: ['Internal notes on this user.'],
      })
      .exactOptional(),
    notification_daily_send_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        examples: [18],
      })
      .exactOptional(),
    office_integration_enabled: z
      .stringbool()
      .meta({ description: 'Enable integration with Office for the web?', examples: [true] })
      .exactOptional(),
    password: z.string().meta({ description: 'User password.' }).exactOptional(),
    password_confirmation: z
      .string()
      .meta({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      })
      .exactOptional(),
    password_validity_days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Number of days to allow user to use the same password', examples: [1] })
      .exactOptional(),
    receive_admin_alerts: z
      .stringbool()
      .meta({
        description:
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        examples: [true],
      })
      .exactOptional(),
    require_2fa: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: '2FA required setting', examples: ['always_require'] })
      .exactOptional(),
    require_password_change: z
      .stringbool()
      .meta({
        description: 'Is a password change required upon next user login?',
        examples: [true],
      })
      .exactOptional(),
    restapi_permission: z
      .stringbool()
      .meta({ description: 'Can this user access the REST API?', examples: [true] })
      .exactOptional(),
    self_managed: z
      .stringbool()
      .meta({
        description: "Does this user manage it's own credentials or is it a shared/bot user?",
        examples: [true],
      })
      .exactOptional(),
    sftp_permission: z
      .stringbool()
      .meta({ description: 'Can the user access with SFTP?', examples: [true] })
      .exactOptional(),
    site_admin: z
      .stringbool()
      .meta({ description: 'Is the user an administrator for this site?', examples: [true] })
      .exactOptional(),
    skip_welcome_screen: z
      .stringbool()
      .meta({ description: 'Skip Welcome page in the UI?', examples: [true] })
      .exactOptional(),
    ssl_required: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: 'SSL required setting', examples: ['always_require'] })
      .exactOptional(),
    sso_strategy_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
        examples: [1],
      })
      .exactOptional(),
    subscribe_to_newsletter: z
      .stringbool()
      .meta({ description: 'Is the user subscribed to the newsletter?', examples: [true] })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({ description: 'User time zone', examples: ['Pacific Time (US & Canada)'] })
      .exactOptional(),
    user_root: z
      .string()
      .meta({
        description:
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        examples: ['example'],
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: "User's username", examples: ['user'] })
      .exactOptional(),
  }),
  response: UserEntitySchema,
})

export const getUserApiKeysHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(ApiKeyEntitySchema),
})

export const postUserApiKeysHandler = defineHandler({
  form: z.object({
    description: z
      .string()
      .meta({ description: 'User-supplied description of API key.', examples: ['example'] })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Internal name for the API Key.  For your use.',
        examples: ['My Main API Key'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path restriction for this api key.', examples: ['shared/docs'] })
      .exactOptional(),
    permission_set: z
      .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
      .default('full')
      .meta({
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        examples: ['full'],
      })
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: ApiKeyEntitySchema,
})

export const getUserGroupsHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(GroupUserEntitySchema),
})

export const getUserPublicKeysHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(PublicKeyEntitySchema),
})

export const postUserPublicKeysHandler = defineHandler({
  form: z.object({
    public_key: z.string().meta({ description: 'Actual contents of SSH key.' }),
    title: z
      .string()
      .meta({ description: 'Internal reference for key.', examples: ['My Main Key'] }),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      })
      .exactOptional(),
  }),
  response: PublicKeyEntitySchema,
})

export const getUserCipherUsesHandler = defineHandler({
  query: z.object({
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(UserCipherUseEntitySchema),
})

export const getUserRequestsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(UserRequestEntitySchema),
})

export const postUserRequestsHandler = defineHandler({
  form: z.object({
    details: z.string().meta({ description: 'Details of the user request' }),
    email: z.string().meta({ description: 'Email of user requested' }),
    name: z.string().meta({ description: 'Name of user requested' }),
  }),
  response: UserRequestEntitySchema,
})

export const getUserRequestsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: UserRequestEntitySchema,
})

export const deleteUserRequestsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getUsersHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    ids: z.string().exactOptional(),
    'q[username]': z.string().exactOptional(),
    'q[email]': z.string().exactOptional(),
    'q[notes]': z.string().exactOptional(),
    'q[admin]': z.string().exactOptional(),
    'q[allowed_ips]': z.string().exactOptional(),
    'q[password_validity_days]': z.string().exactOptional(),
    'q[ssl_required]': z.string().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: z.array(UserEntitySchema),
})

export const postUsersHandler = defineHandler({
  form: z.object({
    allowed_ips: z
      .string()
      .meta({
        description: 'A list of allowed IPs if applicable.  Newline delimited',
        examples: ['127.0.0.1'],
      })
      .exactOptional(),
    announcements_read: z
      .stringbool()
      .meta({ description: 'Signifies that the user has read all the announcements in the UI.' })
      .exactOptional(),
    attachments_permission: z
      .stringbool()
      .meta({
        description:
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        examples: [true],
      })
      .exactOptional(),
    authenticate_until: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Scheduled Date/Time at which user will be deactivated',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    authentication_method: z
      .enum([
        'password',
        'unused_former_ldap',
        'sso',
        'none',
        'email_signup',
        'password_with_imported_hash',
      ])
      .meta({ description: 'How is this user authenticated?', examples: ['password'] })
      .exactOptional(),
    avatar_delete: z
      .stringbool()
      .meta({ description: 'If true, the avatar will be deleted.' })
      .exactOptional(),
    avatar_file: z
      .file()
      .meta({ description: 'An image file for your user avatar.' })
      .exactOptional(),
    billing_permission: z
      .stringbool()
      .meta({
        description:
          'Allow this user to perform operations on the account, payments, and invoices?',
      })
      .exactOptional(),
    bypass_inactive_disable: z
      .stringbool()
      .meta({ description: 'Exempt this user from being disabled based on inactivity?' })
      .exactOptional(),
    bypass_site_allowed_ips: z
      .stringbool()
      .meta({ description: 'Allow this user to skip site-wide IP blacklists?' })
      .exactOptional(),
    change_password: z
      .string()
      .meta({ description: 'Used for changing a password on an existing user.' })
      .exactOptional(),
    change_password_confirmation: z
      .string()
      .meta({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: "User's company", examples: ['ACME Corp.'] })
      .exactOptional(),
    dav_permission: z
      .stringbool()
      .meta({ description: 'Can the user connect with WebDAV?', examples: [true] })
      .exactOptional(),
    disabled: z
      .stringbool()
      .meta({
        description:
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        examples: [true],
      })
      .exactOptional(),
    email: z.string().meta({ description: "User's email." }).exactOptional(),
    ftp_permission: z
      .stringbool()
      .meta({ description: 'Can the user access with FTP/FTPS?', examples: [true] })
      .exactOptional(),
    grant_permission: z
      .string()
      .meta({
        description:
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      })
      .exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Group ID to associate this user with.' })
      .exactOptional(),
    group_ids: z
      .string()
      .meta({ description: 'A list of group ids to associate this user with.  Comma delimited.' })
      .exactOptional(),
    header_text: z
      .string()
      .meta({
        description: 'Text to display to the user in the header of the UI',
        examples: ['User-specific message.'],
      })
      .exactOptional(),
    imported_password_hash: z
      .string()
      .meta({
        description:
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'Preferred language', examples: ['en'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "User's full name", examples: ['John Doe'] })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description: 'Any internal notes on the user',
        examples: ['Internal notes on this user.'],
      })
      .exactOptional(),
    notification_daily_send_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        examples: [18],
      })
      .exactOptional(),
    office_integration_enabled: z
      .stringbool()
      .meta({ description: 'Enable integration with Office for the web?', examples: [true] })
      .exactOptional(),
    password: z.string().meta({ description: 'User password.' }).exactOptional(),
    password_confirmation: z
      .string()
      .meta({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      })
      .exactOptional(),
    password_validity_days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Number of days to allow user to use the same password', examples: [1] })
      .exactOptional(),
    receive_admin_alerts: z
      .stringbool()
      .meta({
        description:
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        examples: [true],
      })
      .exactOptional(),
    require_2fa: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: '2FA required setting', examples: ['always_require'] })
      .exactOptional(),
    require_password_change: z
      .stringbool()
      .meta({
        description: 'Is a password change required upon next user login?',
        examples: [true],
      })
      .exactOptional(),
    restapi_permission: z
      .stringbool()
      .meta({ description: 'Can this user access the REST API?', examples: [true] })
      .exactOptional(),
    self_managed: z
      .stringbool()
      .meta({
        description: "Does this user manage it's own credentials or is it a shared/bot user?",
        examples: [true],
      })
      .exactOptional(),
    sftp_permission: z
      .stringbool()
      .meta({ description: 'Can the user access with SFTP?', examples: [true] })
      .exactOptional(),
    site_admin: z
      .stringbool()
      .meta({ description: 'Is the user an administrator for this site?', examples: [true] })
      .exactOptional(),
    skip_welcome_screen: z
      .stringbool()
      .meta({ description: 'Skip Welcome page in the UI?', examples: [true] })
      .exactOptional(),
    ssl_required: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: 'SSL required setting', examples: ['always_require'] })
      .exactOptional(),
    sso_strategy_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
        examples: [1],
      })
      .exactOptional(),
    subscribe_to_newsletter: z
      .stringbool()
      .meta({ description: 'Is the user subscribed to the newsletter?', examples: [true] })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({ description: 'User time zone', examples: ['Pacific Time (US & Canada)'] })
      .exactOptional(),
    user_root: z
      .string()
      .meta({
        description:
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        examples: ['example'],
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: "User's username", examples: ['user'] })
      .exactOptional(),
  }),
  response: UserEntitySchema,
})

export const getUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: UserEntitySchema,
})

export const deleteUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const patchUsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    allowed_ips: z
      .string()
      .meta({
        description: 'A list of allowed IPs if applicable.  Newline delimited',
        examples: ['127.0.0.1'],
      })
      .exactOptional(),
    announcements_read: z
      .stringbool()
      .meta({ description: 'Signifies that the user has read all the announcements in the UI.' })
      .exactOptional(),
    attachments_permission: z
      .stringbool()
      .meta({
        description:
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        examples: [true],
      })
      .exactOptional(),
    authenticate_until: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Scheduled Date/Time at which user will be deactivated',
        examples: ['2000-01-01T01:00:00Z'],
      })
      .exactOptional(),
    authentication_method: z
      .enum([
        'password',
        'unused_former_ldap',
        'sso',
        'none',
        'email_signup',
        'password_with_imported_hash',
      ])
      .meta({ description: 'How is this user authenticated?', examples: ['password'] })
      .exactOptional(),
    avatar_delete: z
      .stringbool()
      .meta({ description: 'If true, the avatar will be deleted.' })
      .exactOptional(),
    avatar_file: z
      .file()
      .meta({ description: 'An image file for your user avatar.' })
      .exactOptional(),
    billing_permission: z
      .stringbool()
      .meta({
        description:
          'Allow this user to perform operations on the account, payments, and invoices?',
      })
      .exactOptional(),
    bypass_inactive_disable: z
      .stringbool()
      .meta({ description: 'Exempt this user from being disabled based on inactivity?' })
      .exactOptional(),
    bypass_site_allowed_ips: z
      .stringbool()
      .meta({ description: 'Allow this user to skip site-wide IP blacklists?' })
      .exactOptional(),
    change_password: z
      .string()
      .meta({ description: 'Used for changing a password on an existing user.' })
      .exactOptional(),
    change_password_confirmation: z
      .string()
      .meta({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      })
      .exactOptional(),
    company: z
      .string()
      .meta({ description: "User's company", examples: ['ACME Corp.'] })
      .exactOptional(),
    dav_permission: z
      .stringbool()
      .meta({ description: 'Can the user connect with WebDAV?', examples: [true] })
      .exactOptional(),
    disabled: z
      .stringbool()
      .meta({
        description:
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        examples: [true],
      })
      .exactOptional(),
    email: z.string().meta({ description: "User's email." }).exactOptional(),
    ftp_permission: z
      .stringbool()
      .meta({ description: 'Can the user access with FTP/FTPS?', examples: [true] })
      .exactOptional(),
    grant_permission: z
      .string()
      .meta({
        description:
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      })
      .exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Group ID to associate this user with.' })
      .exactOptional(),
    group_ids: z
      .string()
      .meta({ description: 'A list of group ids to associate this user with.  Comma delimited.' })
      .exactOptional(),
    header_text: z
      .string()
      .meta({
        description: 'Text to display to the user in the header of the UI',
        examples: ['User-specific message.'],
      })
      .exactOptional(),
    imported_password_hash: z
      .string()
      .meta({
        description:
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      })
      .exactOptional(),
    language: z
      .string()
      .meta({ description: 'Preferred language', examples: ['en'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "User's full name", examples: ['John Doe'] })
      .exactOptional(),
    notes: z
      .string()
      .meta({
        description: 'Any internal notes on the user',
        examples: ['Internal notes on this user.'],
      })
      .exactOptional(),
    notification_daily_send_time: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description:
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        examples: [18],
      })
      .exactOptional(),
    office_integration_enabled: z
      .stringbool()
      .meta({ description: 'Enable integration with Office for the web?', examples: [true] })
      .exactOptional(),
    password: z.string().meta({ description: 'User password.' }).exactOptional(),
    password_confirmation: z
      .string()
      .meta({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      })
      .exactOptional(),
    password_validity_days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Number of days to allow user to use the same password', examples: [1] })
      .exactOptional(),
    receive_admin_alerts: z
      .stringbool()
      .meta({
        description:
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        examples: [true],
      })
      .exactOptional(),
    require_2fa: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: '2FA required setting', examples: ['always_require'] })
      .exactOptional(),
    require_password_change: z
      .stringbool()
      .meta({
        description: 'Is a password change required upon next user login?',
        examples: [true],
      })
      .exactOptional(),
    restapi_permission: z
      .stringbool()
      .meta({ description: 'Can this user access the REST API?', examples: [true] })
      .exactOptional(),
    self_managed: z
      .stringbool()
      .meta({
        description: "Does this user manage it's own credentials or is it a shared/bot user?",
        examples: [true],
      })
      .exactOptional(),
    sftp_permission: z
      .stringbool()
      .meta({ description: 'Can the user access with SFTP?', examples: [true] })
      .exactOptional(),
    site_admin: z
      .stringbool()
      .meta({ description: 'Is the user an administrator for this site?', examples: [true] })
      .exactOptional(),
    skip_welcome_screen: z
      .stringbool()
      .meta({ description: 'Skip Welcome page in the UI?', examples: [true] })
      .exactOptional(),
    ssl_required: z
      .enum(['use_system_setting', 'always_require', 'never_require'])
      .meta({ description: 'SSL required setting', examples: ['always_require'] })
      .exactOptional(),
    sso_strategy_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
        examples: [1],
      })
      .exactOptional(),
    subscribe_to_newsletter: z
      .stringbool()
      .meta({ description: 'Is the user subscribed to the newsletter?', examples: [true] })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({ description: 'User time zone', examples: ['Pacific Time (US & Canada)'] })
      .exactOptional(),
    user_root: z
      .string()
      .meta({
        description:
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        examples: ['example'],
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: "User's username", examples: ['user'] })
      .exactOptional(),
  }),
  response: UserEntitySchema,
})

export const postUsersId2faResetHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const postUsersIdResendWelcomeEmailHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const postUsersIdUnlockHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
})

export const getUsersUserIdApiKeysHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
  }),
  response: z.array(ApiKeyEntitySchema),
})

export const postUsersUserIdApiKeysHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    description: z
      .string()
      .meta({ description: 'User-supplied description of API key.', examples: ['example'] })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Internal name for the API Key.  For your use.',
        examples: ['My Main API Key'],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Folder path restriction for this api key.', examples: ['shared/docs'] })
      .exactOptional(),
    permission_set: z
      .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
      .default('full')
      .meta({
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        examples: ['full'],
      })
      .exactOptional(),
  }),
  response: ApiKeyEntitySchema,
})

export const getUsersUserIdCipherUsesHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(UserCipherUseEntitySchema),
})

export const getUsersUserIdGroupsHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(GroupUserEntitySchema),
})

export const getUsersUserIdPermissionsHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort_by: z.object({}).exactOptional(),
    filter: z.object({}).exactOptional(),
    filter_gt: z.object({}).exactOptional(),
    filter_gteq: z.object({}).exactOptional(),
    filter_like: z.object({}).exactOptional(),
    filter_lt: z.object({}).exactOptional(),
    filter_lteq: z.object({}).exactOptional(),
    path: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    include_groups: z.stringbool().exactOptional(),
  }),
  response: z.array(PermissionEntitySchema),
})

export const getUsersUserIdPublicKeysHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  query: z.object({
    cursor: z.string().exactOptional(),
    per_page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.array(PublicKeyEntitySchema),
})

export const postUsersUserIdPublicKeysHandler = defineHandler({
  param: z.object({
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  form: z.object({
    public_key: z.string().meta({ description: 'Actual contents of SSH key.' }),
    title: z
      .string()
      .meta({ description: 'Internal reference for key.', examples: ['My Main Key'] }),
  }),
  response: PublicKeyEntitySchema,
})

export const postWebhookTestsHandler = defineHandler({
  form: z.object({
    action: z
      .string()
      .meta({ description: 'action for test body', examples: ['test'] })
      .exactOptional(),
    body: z
      .object({})
      .meta({
        description: 'Additional body parameters.',
        examples: [{ 'test-param': 'testvalue' }],
      })
      .exactOptional(),
    encoding: z
      .string()
      .meta({
        description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
        examples: ['RAW'],
      })
      .exactOptional(),
    file_as_body: z
      .stringbool()
      .meta({ description: 'Send the file data as the request body?' })
      .exactOptional(),
    file_form_field: z
      .string()
      .meta({
        description: 'Send the file data as a named parameter in the request POST body',
        examples: ['upload_file_data'],
      })
      .exactOptional(),
    headers: z
      .object({})
      .meta({
        description: 'Additional request headers.',
        examples: [{ 'x-test-header': 'testvalue' }],
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'HTTP method(GET or POST).', examples: ['GET'] })
      .exactOptional(),
    raw_body: z
      .string()
      .meta({ description: 'raw body text', examples: ['test body'] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'URL for testing the webhook.',
        examples: ['https://www.site.com/...'],
      }),
  }),
  response: WebhookTestEntitySchema,
})
