import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const InvoiceLineItemEntitySchema = type({
  'amount?': type('number').describe('Invoice line item amount'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Invoice line item created at date/time'),
  'description?': type('string').describe('Invoice line item description'),
  'plan?': type('string').describe('Plan name'),
  'service_end_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Invoice line item service end date/time'),
  'service_start_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Invoice line item service start date/time'),
  'site?': type('string').describe('Site name'),
  'type?': type(
    "'invoice' | 'invoice_adjustment' | 'usage_overage' | 'user_overage' | 'addon_subscription' | 'misc_fee' | 'usage_overage_adjustment' | 'user_overage_adjustment' | 'addon_subscription_adjustment' | 'misc_fee_adjustment' | 'credit_expiration'",
  ).describe('Invoice line item type'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Invoice line item updated date/time'),
})

export type InvoiceLineItemEntity = typeof InvoiceLineItemEntitySchema.infer

export const PaymentLineItemEntitySchema = type({
  'amount?': type('number').describe('Payment line item amount'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Payment line item created at date/time'),
  'invoice_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Invoice ID',
  ),
  'payment_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Payment ID',
  ),
})

export type PaymentLineItemEntity = typeof PaymentLineItemEntitySchema.infer

export const AccountLineItemEntitySchema = type({
  'amount?': type('number').describe('Line item amount'),
  'balance?': type('number').describe('Line item balance'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Line item created at'),
  'currency?': type('string').describe('Line item currency'),
  'download_uri?': type('string').describe('Line item download uri'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Line item Id',
  ),
  'invoice_line_items?': type(InvoiceLineItemEntitySchema)
    .array()
    .describe('Associated invoice line items'),
  'method?': type('string').describe('Line item payment method'),
  'payment_line_items?': type(PaymentLineItemEntitySchema)
    .array()
    .describe('Associated payment line items'),
  'payment_reversed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date/time payment was reversed if applicable'),
  'payment_type?': type('string').describe('Type of payment if applicable'),
  'site_name?': type('string').describe('Site name this line item is for'),
  'type?': type('string').describe('Type of line item, either payment or invoice'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Line item updated at'),
}).describe('List Payments')

export type AccountLineItemEntity = typeof AccountLineItemEntitySchema.infer

export const ActionEntitySchema = type({
  'action?': type
    .enumerated(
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
    )
    .describe('Type of action'),
  'destination?': type('string').describe('The destination path for this action, if applicable'),
  'display?': type('string').describe('Friendly displayed output'),
  'failure_type?': type
    .enumerated(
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
    )
    .describe('Failure type.  If action was a user login or session failure, why did it fail?'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Action ID'),
  'interface?': type(
    "'web' | 'ftp' | 'robot' | 'jsapi' | 'webdesktopapi' | 'sftp' | 'dav' | 'desktop' | 'restapi' | 'scim' | 'office' | 'mobile' | 'as2' | 'inbound_email' | 'remote'",
  ).describe('Interface on which this action occurred.'),
  'ip?': type('string').describe('IP Address that performed this action'),
  'path?': type('string').describe('Path'),
  'source?': type('string').describe('The source path for this action, if applicable'),
  'targets?': type(type({})).array().describe('Targets'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User ID',
  ),
  'username?': type('string').describe('Username'),
  'when?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Action occurrence date/time'),
}).describe('List site full action history.')

export type ActionEntity = typeof ActionEntitySchema.infer

export const ActionNotificationExportEntitySchema = type({
  'end_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End date/time of export range.'),
  'export_version?': type('string').describe('Version of the underlying records for the export.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'History Export ID',
  ),
  'query_folder?': type('string').describe(
    'Return notifications that were triggered by actions in this folder.',
  ),
  'query_message?': type('string').describe('Error message associated with the request, if any.'),
  'query_path?': type('string').describe(
    'Return notifications that were triggered by actions on this specific path.',
  ),
  'query_request_method?': type('string').describe('The HTTP request method used by the webhook.'),
  'query_request_url?': type('string').describe('The target webhook URL.'),
  'query_status?': type('string').describe(
    'The HTTP status returned from the server in response to the webhook request.',
  ),
  'query_success?': type('boolean').describe(
    'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
  ),
  'results_url?': type('string').describe(
    'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
  ),
  'start_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date/time of export range.'),
  'status?': type('string').describe(
    'Status of export.  Valid values: `building`, `ready`, or `failed`',
  ),
}).describe('Show Action Notification Export')

export type ActionNotificationExportEntity = typeof ActionNotificationExportEntitySchema.infer

export const ActionNotificationExportResultEntitySchema = type({
  'created_at?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'When the notification was sent.',
  ),
  'folder?': type('string').describe(
    'The folder associated with the triggering action for this notification.',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Notification ID',
  ),
  'message?': type('string').describe(
    'A message indicating the overall status of the webhook notification.',
  ),
  'path?': type('string').describe('The path to the actual file that triggered this notification.'),
  'request_headers?': type('string').describe(
    'A JSON-encoded string with headers that were sent with the webhook.',
  ),
  'request_method?': type('string').describe('The HTTP verb used to perform the webhook.'),
  'request_url?': type('string').describe('The webhook request URL.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'HTTP status code returned in the webhook response.',
  ),
  'success?': type('boolean').describe(
    '`true` if the webhook succeeded by receiving a 200 or 204 response.',
  ),
}).describe('List Action Notification Export Results')

export type ActionNotificationExportResultEntity =
  typeof ActionNotificationExportResultEntitySchema.infer

export const ApiKeyEntitySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time which API Key was created'),
  'description?': type('string').describe('User-supplied description of API key.'),
  'descriptive_label?': type('string').describe(
    'Unique label that describes this API key.  Useful for external systems where you may have API keys from multiple accounts and want a human-readable label for each key.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('API Key expiration date'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'API Key ID',
  ),
  'key?': type('string').describe('API Key actual key string'),
  'last_use_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "API Key last used - note this value is only updated once per 3 hour period, so the 'actual' time of last use may be up to 3 hours later than this timestamp.",
  ),
  'name?': type('string').describe('Internal name for the API Key.  For your use.'),
  'path?': type('string').describe('Folder path restriction for this api key.'),
  'permission_set?': type(
    "'none' | 'full' | 'desktop_app' | 'sync_app' | 'office_integration' | 'mobile_app'",
  ).describe(
    'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
  ),
  'platform?': type('string').describe(
    'If this API key represents a Desktop app, what platform was it created on?',
  ),
  'url?': type('string').describe('URL for API host.'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User ID for the owner of this API Key.  May be blank for Site-wide API Keys.',
  ),
}).describe('List Api Keys')

export type ApiKeyEntity = typeof ApiKeyEntitySchema.infer

export const AppEntitySchema = type({
  'app_type?': type(
    "'sdk' | 'sso' | 'remote_server' | 'folder_behavior' | 'client_app' | 'app_integration'",
  ).describe('The type of the App'),
  'documentation_links?': type({}).describe('Collection of named links to documentation'),
  'extended_description?': type('string').describe('Long form description of the App'),
  'external_homepage_url?': type('string').describe('Link to external homepage'),
  'featured?': type('boolean').describe('Is featured on the App listing?'),
  'folder_behavior_type?': type
    .enumerated(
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
    )
    .describe('Associated Folder Behavior type, if any'),
  'icon_url?': type('string').describe('App icon'),
  'logo_thumbnail_url?': type('string').describe('Logo thumbnail for the App'),
  'logo_url?': type('string').describe('Full size logo for the App'),
  'marketing_youtube_url?': type('string').describe('Marketing video page'),
  'name?': type('string').describe('Name of the App'),
  'remote_server_type?': type
    .enumerated(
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
    )
    .describe('Associated Remote Server type, if any'),
  'screenshot_list_urls?': type('string[]').describe('Screenshots of the App'),
  'short_description?': type('string').describe('Short description of the App'),
  'sso_strategy_type?': type(
    "'google' | 'auth0' | 'okta' | 'atlassian' | 'azure' | 'box' | 'dropbox' | 'slack' | '_unused_ubuntu' | 'onelogin' | 'saml' | 'idaptive' | 'ldap' | 'scim'",
  ).describe('Associated SSO Strategy type, if any'),
  'tutorial_youtube_url?': type('string').describe('Tutorial video page'),
}).describe('List Apps')

export type AppEntity = typeof AppEntitySchema.infer

export const As2IncomingMessageEntitySchema = type({
  'activity_log?': type('string').describe('JSON Structure of the activity log.'),
  'as2_from?': type('string').describe('AS2 FROM header of message'),
  'as2_partner_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the AS2 Partner associated with this message.',
  ),
  'as2_station_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the AS2 Station associated with this message.',
  ),
  'as2_to?': type('string').describe('AS2 TO header of message'),
  'attachment_filename?': type('string').describe('Filename of the file being received.'),
  'body_size?': type('string').describe('Encrypted Payload Body Size'),
  'content_type?': type('string').describe('Content Type header of the incoming message.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Message creation date/time'),
  'date?': type('string').describe('Date Header'),
  'encrypted_uri?': type('string').describe(
    'URL to download the encrypted signed smime that is to sent as AS2 body',
  ),
  'hex_recipient_serial?': type('string').describe(
    "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial in hex format.",
  ),
  'http_headers?': type({}).describe('HTTP Headers sent with this message.'),
  'http_response_code?': type('string').describe('HTTP Response Code sent for this message'),
  'http_response_headers?': type({}).describe('HTTP Headers sent for this message.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the AS2 Partner.',
  ),
  'ip?': type('string').describe('IP Address of the Sender'),
  'mdn_response_uri?': type('string').describe('URL to download the http response body'),
  'message_decrypted?': type('boolean').describe('Message decrypted successfully?'),
  'message_id?': type('string').describe('AS2 Message Id'),
  'message_mdn_returned?': type('boolean').describe('MDN returned?'),
  'message_processing_success?': type('boolean').describe('Message processed successfully?'),
  'message_received?': type('boolean').describe('Message body received?'),
  'message_signature_verified?': type('boolean').describe('Message signature verified?'),
  'mic?': type('string').describe('AS2 Message Integrity Check'),
  'mic_algo?': type('string').describe('AS2 Message Integrity Check Algorithm Used'),
  'processing_result?': type(
    "'not_started' | 'unable_to_find_station' | 'unable_to_find_partner' | 'unable_to_validate_signature' | 'decrypt_fail' | 'file_save_fail' | 'success'",
  ).describe('Result of processing.'),
  'processing_result_description?': type('string').describe('Result of processing description.'),
  'raw_uri?': type('string').describe('URL to download the original file contents'),
  'recipient_issuer?': type('string').describe(
    "Incoming Message Recipient(the Client Cert used to encrypt this message)'s issuer",
  ),
  'recipient_serial?': type('string').describe(
    "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial",
  ),
  'smime_signed_uri?': type('string').describe(
    'URL to download the file contents as smime with signature',
  ),
  'smime_uri?': type('string').describe('URL to download the file contents encoded as smime'),
  'subject?': type('string').describe('AS2 Subject Header'),
  'uuid?': type('string').describe('UUID assigned to this message.'),
}).describe('List As2 Incoming Messages')

export type As2IncomingMessageEntity = typeof As2IncomingMessageEntitySchema.infer

export const As2OutgoingMessageEntitySchema = type({
  'activity_log?': type('string').describe('JSON Structure of the activity log.'),
  'as2_from?': type('string').describe('AS2 FROM'),
  'as2_partner_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the AS2 Partner associated with this message.',
  ),
  'as2_station_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the AS2 Station associated with this message.',
  ),
  'as2_to?': type('string').describe('AS2 TO'),
  'attachment_filename?': type('string').describe('Filename of the file being sent.'),
  'body_size?': type('string').describe('Encrypted Payload Body Size'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Message creation date/time'),
  'date?': type('string').describe('Date Header'),
  'encrypted_uri?': type('string').describe(
    'URL to download the encrypted signed smime that is to sent as AS2 body',
  ),
  'http_headers?': type({}).describe('HTTP Headers sent with this message.'),
  'http_response_code?': type('string').describe('HTTP Response Code received for this message'),
  'http_response_headers?': type({}).describe('HTTP Headers received for this message.'),
  'http_transmission_duration?': type('number').describe('HTTP transmission duration in seceonds'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the AS2 Partner.',
  ),
  'mdn_message_id_matched?': type('boolean').describe('MDN message id matched?'),
  'mdn_mic_matched?': type('boolean').describe('MDN MIC matched?'),
  'mdn_processing_success?': type('boolean').describe(
    'MDN disposition indicate a successful processing?',
  ),
  'mdn_received?': type('boolean').describe('Did the partner give a response body?'),
  'mdn_response_uri?': type('string').describe('URL to download the http response body'),
  'mdn_signature_verified?': type('boolean').describe('MDN signature verified?'),
  'mdn_valid?': type('boolean').describe('Is the response in MDN format?'),
  'message_id?': type('string').describe('AS2 Message Id'),
  'mic?': type('string').describe('AS2 Message Integrity Check SHA1'),
  'mic_sha_256?': type('string').describe('AS2 Message Integrity Check SHA256'),
  'processing_result?': type(
    "'not_started' | 'send_failed' | 'send_success' | 'send_success_mdn_invalid' | 'send_success_mic_mismatch' | 'send_success_message_id_mismatch' | 'send_success_signature_mismatch' | 'send_success_processing_failure' | 'send_failed_unknown_host' | 'send_failed_bad_http_response_code' | 'send_failed_ssl_error' | 'send_failed_connection_refused'",
  ).describe('Result of processing.'),
  'processing_result_description?': type('string').describe('Result of processing description.'),
  'raw_uri?': type('string').describe('URL to download the original file contents'),
  'smime_signed_uri?': type('string').describe(
    'URL to download the file contents as smime with signature',
  ),
  'smime_uri?': type('string').describe('URL to download the file contents encoded as smime'),
  'uuid?': type('string').describe('UUID assigned to this message.'),
}).describe('List As2 Outgoing Messages')

export type As2OutgoingMessageEntity = typeof As2OutgoingMessageEntitySchema.infer

export const As2PartnerEntitySchema = type({
  'as2_station_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the AS2 Station associated with this partner.',
  ),
  'hex_public_certificate_serial?': type('string').describe(
    'Serial of public certificate used for message security in hex format.',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the AS2 Partner.',
  ),
  'name?': type('string').describe("The partner's formal AS2 name."),
  'public_certificate_issuer?': type('string').describe(
    'Issuer of public certificate used for message security.',
  ),
  'public_certificate_md5?': type('string').describe(
    'MD5 hash of public certificate used for message security.',
  ),
  'public_certificate_not_after?': type('string').describe(
    'Not after value of public certificate used for message security.',
  ),
  'public_certificate_not_before?': type('string').describe(
    'Not before value of public certificate used for message security.',
  ),
  'public_certificate_serial?': type('string').describe(
    'Serial of public certificate used for message security.',
  ),
  'public_certificate_subject?': type('string').describe(
    'Subject of public certificate used for message security.',
  ),
  'server_certificate?': type("'require_match' | 'allow_any'").describe(
    'Remote server certificate security setting',
  ),
  'uri?': type('string').describe('Public URI for sending AS2 message to.'),
}).describe('Create As2 Partner')

export type As2PartnerEntity = typeof As2PartnerEntitySchema.infer

export const As2StationEntitySchema = type({
  'domain?': type('string').describe("The station's AS2 domain name."),
  'hex_public_certificate_serial?': type('string').describe(
    'Serial of public certificate used for message security in hex format.',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the AS2 Station.',
  ),
  'name?': type('string').describe("The station's formal AS2 name."),
  'private_key_md5?': type('string').describe('MD5 hash of private key used for message security.'),
  'private_key_password_md5?': type('string').describe(
    'MD5 hash of private key password used for message security.',
  ),
  'public_certificate_issuer?': type('string').describe(
    'Issuer of public certificate used for message security.',
  ),
  'public_certificate_md5?': type('string').describe(
    'MD5 hash of public certificate used for message security.',
  ),
  'public_certificate_not_after?': type('string').describe(
    'Not after value of public certificate used for message security.',
  ),
  'public_certificate_not_before?': type('string').describe(
    'Not before value of public certificate used for message security.',
  ),
  'public_certificate_serial?': type('string').describe(
    'Serial of public certificate used for message security.',
  ),
  'public_certificate_subject?': type('string').describe(
    'Subject of public certificate used for message security.',
  ),
  'uri?': type('string').describe('Public URI for sending AS2 message to.'),
}).describe('Create As2 Station')

export type As2StationEntity = typeof As2StationEntitySchema.infer

export const AutoEntitySchema = type({ 'dynamic?': type({}) })

export type AutoEntity = typeof AutoEntitySchema.infer

export const AutomationEntitySchema = type({
  'automation?': type(
    "'create_folder' | 'request_file' | 'request_move' | 'copy_newest_file' | 'delete_file' | 'copy_file' | 'move_file' | 'as2_send' | 'run_sync'",
  ).describe('Automation type'),
  'deleted?': type('boolean').describe('Indicates if the automation has been deleted.'),
  'description?': type('string').describe('Description for the this Automation.'),
  'destination_replace_from?': type('string').describe(
    'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
  ),
  'destination_replace_to?': type('string').describe(
    'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
  ),
  'destinations?': type('string[]').describe('Destination Path'),
  'disabled?': type('boolean').describe('If true, this automation will not run.'),
  'group_ids?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('IDs of Groups for the Automation (i.e. who to Request File from)'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Automation ID',
  ),
  'interval?': type('string').describe(
    'If trigger is `daily`, this specifies how often to run this automation.  One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
  ),
  'last_modified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Time when automation was last modified. Does not change for name or description updates.',
  ),
  'name?': type('string').describe('Name for this automation.'),
  'path?': type('string').describe('Path on which this Automation runs.  Supports globs.'),
  'schedule?': type({}).describe(
    'If trigger is `custom_schedule`, Custom schedule description for when the automation should be run.',
  ),
  'source?': type('string').describe('Source Path'),
  'sync_ids?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('IDs of remote sync folder behaviors to run by this Automation'),
  'trigger?': type(
    "'realtime' | 'daily' | 'custom_schedule' | 'webhook' | 'email' | 'action'",
  ).describe(
    'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
  ),
  'trigger_actions?': type('string[]').describe(
    'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
  ),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "User ID of the Automation's creator.",
  ),
  'user_ids?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('IDs of Users for the Automation (i.e. who to Request File from)'),
  'value?': type({}).describe('A Hash of attributes specific to the automation type.'),
  'webhook_url?': type('string').describe(
    'If trigger is `webhook`, this is the URL of the webhook to trigger the Automation.',
  ),
}).describe('List Automations')

export type AutomationEntity = typeof AutomationEntitySchema.infer

export const AutomationRunEntitySchema = type({
  'automation_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the associated Automation.',
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Automation run completion/failure date/time.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Automation run start date/time.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('ID.'),
  'status?': type("'running' | 'success' | 'partial_failure' | 'failure' | 'skipped'").describe(
    'The success status of the AutomationRun. One of `running`, `success`, `partial_failure`, or `failure`.',
  ),
  'status_messages_url?': type('string').describe('Link to status messages log file.'),
}).describe('List Automation Runs')

export type AutomationRunEntity = typeof AutomationRunEntitySchema.infer

export const BandwidthSnapshotEntitySchema = type({
  'bytes_received?': type('number').describe('Site bandwidth report bytes received'),
  'bytes_sent?': type('number').describe('Site bandwidth report bytes sent'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Site bandwidth ID',
  ),
  'logged_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the site bandwidth report was logged'),
  'requests_get?': type('number').describe('Site bandwidth report get requests'),
  'requests_other?': type('number').describe('Site bandwidth report other requests'),
  'requests_put?': type('number').describe('Site bandwidth report put requests'),
  'sync_bytes_received?': type('number').describe('Site sync bandwidth report bytes received'),
  'sync_bytes_sent?': type('number').describe('Site sync bandwidth report bytes sent'),
}).describe('List Bandwidth Snapshots')

export type BandwidthSnapshotEntity = typeof BandwidthSnapshotEntitySchema.infer

export const BehaviorEntitySchema = type({
  'attachment_url?': type('string').describe('URL for attached file'),
  'behavior?': type('string').describe('Behavior type.'),
  'description?': type('string').describe('Description for this behavior.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Folder behavior ID',
  ),
  'name?': type('string').describe('Name for this behavior.'),
  'path?': type('string').describe('Folder path'),
  'value?': type({}).describe(
    'Settings for this behavior.  See the section above for an example value to provide here.  Formatting is different for each Behavior type.  May be sent as nested JSON or a single JSON-encoded string.  If using XML encoding for the API call, this data must be sent as a JSON-encoded string.',
  ),
}).describe('List Behaviors')

export type BehaviorEntity = typeof BehaviorEntitySchema.infer

export const BundleRegistrationEntitySchema = type({
  'bundle_code?': type('string').describe('Bundle URL code'),
  'bundle_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of associated bundle',
  ),
  'bundle_recipient_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Id of associated bundle recipient'),
  'clickwrap_body?': type('string').describe('Clickwrap text that was shown to the registrant'),
  'code?': type('string').describe('Registration cookie code'),
  'company?': type('string').describe('Registrant company name'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Registration creation date/time'),
  'email?': type('string').describe('Registrant email address'),
  'form_field_data?': type({}).describe(
    'Data for form field set with form field ids as keys and user data as values',
  ),
  'form_field_set_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Id of associated form field set'),
  'inbox_code?': type('string').describe(
    'InboxRegistration cookie code, if there is an associated InboxRegistration',
  ),
  'ip?': type('string').describe('Registrant IP Address'),
  'name?': type('string').describe('Registrant name'),
}).describe('List Bundle Registrations')

export type BundleRegistrationEntity = typeof BundleRegistrationEntitySchema.infer

export const BundleDownloadEntitySchema = type({
  'bundle_registration?': BundleRegistrationEntitySchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Download date/time'),
  'download_method?': type("'file' | 'full_zip'").describe('Download method (file or full_zip)'),
  'path?': type('string').describe('Download path'),
}).describe('List Bundle Downloads')

export type BundleDownloadEntity = typeof BundleDownloadEntitySchema.infer

export const FormFieldEntitySchema = type({
  'default_option?': type('string').describe('Default option for radio and dropdown'),
  'field_type?': type("'text' | 'text_area' | 'dropdown' | 'radio'").describe('Type of Field'),
  'form_field_set_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Form field set id'),
  'help_text?': type('string').describe('Help text to be displayed'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Form field id',
  ),
  'label?': type('string').describe('Label to be displayed'),
  'options_for_select?': type('string[]').describe('Options to display for radio and dropdown'),
  'required?': type('boolean').describe('Is this a required field?'),
})

export type FormFieldEntity = typeof FormFieldEntitySchema.infer

export const FormFieldSetEntitySchema = type({
  'form_fields?': type(FormFieldEntitySchema).array().describe('Associated form fields'),
  'form_layout?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Layout of the form'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Form field set id',
  ),
  'skip_company?': type('boolean').describe(
    'Any associated InboxRegistrations or BundleRegistrations can be saved without providing company',
  ),
  'skip_email?': type('boolean').describe(
    'Any associated InboxRegistrations or BundleRegistrations can be saved without providing email',
  ),
  'skip_name?': type('boolean').describe(
    'Any associated InboxRegistrations or BundleRegistrations can be saved without providing name',
  ),
  'title?': type('string').describe('Title to be displayed'),
}).describe('List Form Field Sets')

export type FormFieldSetEntity = typeof FormFieldSetEntitySchema.infer

export const ImageEntitySchema = type({
  'name?': type('string').describe('Image name'),
  'uri?': type('string').describe('Image URI'),
})

export type ImageEntity = typeof ImageEntitySchema.infer

export const BundleEntitySchema = type({
  'clickwrap_body?': type('string').describe(
    'Legal text that must be agreed to prior to accessing Bundle.',
  ),
  'clickwrap_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the clickwrap to use with this bundle.',
  ),
  'code?': type('string').describe('Bundle code.  This code forms the end part of the Public URL.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Bundle created at date/time'),
  'description?': type('string').describe('Public description'),
  'dont_separate_submissions_by_folder?': type('boolean').describe(
    'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Bundle expiration date/time'),
  'form_field_set?': FormFieldSetEntitySchema,
  'has_inbox?': type('boolean').describe('Does this bundle have an associated inbox?'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Bundle ID'),
  'inbox_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the associated inbox, if available.',
  ),
  'max_uses?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of times bundle can be accessed',
  ),
  'note?': type('string').describe('Bundle internal note'),
  'password_protected?': type('boolean').describe('Is this bundle password protected?'),
  'path_template?': type('string').describe(
    "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
  ),
  'paths?': type('string[]').describe('A list of paths in this bundle'),
  'permissions?': type(
    "'read' | 'write' | 'read_write' | 'full' | 'none' | 'preview_only'",
  ).describe('Permissions that apply to Folders in this Share Link.'),
  'preview_only?': type('boolean').describe('Restrict users to previewing files only?'),
  'require_registration?': type('boolean').describe(
    "Show a registration page that captures the downloader's name and email address?",
  ),
  'require_share_recipient?': type('boolean').describe(
    'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
  ),
  'send_email_receipt_to_uploader?': type('boolean').describe(
    'Send delivery receipt to the uploader. Note: For writable share only',
  ),
  'skip_company?': type('boolean').describe(
    'BundleRegistrations can be saved without providing company?',
  ),
  'skip_email?': type('boolean').describe(
    'BundleRegistrations can be saved without providing email?',
  ),
  'skip_name?': type('boolean').describe(
    'BundleRegistrations can be saved without providing name?',
  ),
  'url?': type('string').describe('Public URL of Share Link'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Bundle creator user ID',
  ),
  'username?': type('string').describe('Bundle creator username'),
  'watermark_attachment?': ImageEntitySchema,
  'watermark_value?': type({}).describe(
    'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
  ),
}).describe('Create Bundle')

export type BundleEntity = typeof BundleEntitySchema.infer

export const BundleNotificationEntitySchema = type({
  'bundle_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Bundle ID to notify on',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Bundle Notification ID',
  ),
  'notify_on_registration?': type('boolean').describe(
    'Triggers bundle notification when a registration action occurs for it.',
  ),
  'notify_on_upload?': type('boolean').describe(
    'Triggers bundle notification when a upload action occurs for it.',
  ),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the user to notify.',
  ),
}).describe('List Bundle Notifications')

export type BundleNotificationEntity = typeof BundleNotificationEntitySchema.infer

export const BundleRecipientEntitySchema = type({
  'company?': type('string').describe("The recipient's company."),
  'name?': type('string').describe("The recipient's name."),
  'note?': type('string').describe('A note sent to the recipient with the bundle.'),
  'recipient?': type('string').describe("The recipient's email address."),
  'sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the Bundle was shared with this recipient.'),
}).describe('List Bundle Recipients')

export type BundleRecipientEntity = typeof BundleRecipientEntitySchema.infer

export const ClickwrapEntitySchema = type({
  'body?': type('string').describe('Body text of Clickwrap (supports Markdown formatting).'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Clickwrap ID',
  ),
  'name?': type('string').describe(
    'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
  ),
  'use_with_bundles?': type("'none' | 'available' | 'require'").describe(
    'Use this Clickwrap for Bundles?',
  ),
  'use_with_inboxes?': type("'none' | 'available' | 'require'").describe(
    'Use this Clickwrap for Inboxes?',
  ),
  'use_with_users?': type("'none' | 'require'").describe(
    'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
  ),
}).describe('Create Clickwrap')

export type ClickwrapEntity = typeof ClickwrapEntitySchema.infer

export const DnsRecordEntitySchema = type({
  'domain?': type('string').describe('DNS record domain name'),
  'id?': type('string').describe(
    'Unique label for DNS record; used by Zapier and other integrations.',
  ),
  'rrtype?': type('string').describe('DNS record type'),
  'value?': type('string').describe('DNS record value'),
}).describe('Show site DNS configuration.')

export type DnsRecordEntity = typeof DnsRecordEntitySchema.infer

export const ErrorsEntitySchema = type({
  'fields?': type('string[]').describe('A list of fields where errors occur'),
  'messages?': type('string[]').describe('A list of error messages'),
})

export type ErrorsEntity = typeof ErrorsEntitySchema.infer

export const ExternalEventEntitySchema = type({
  'body?': type('string').describe('Event body'),
  'body_url?': type('string').describe('Link to log file.'),
  'bytes_synced?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'For sync events, the total number of bytes synced.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('External event create date/time'),
  'errored_files?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'For sync events, the number of files that encountered errors.',
  ),
  'event_type?': type(
    "'ldap_sync' | 'remote_server_sync' | 'lockout' | 'ldap_login' | 'saml_login' | 'client_log' | 'pending_work'",
  ).describe('Type of event being recorded.'),
  'folder_behavior_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Folder Behavior ID'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Event ID'),
  'remote_server_type?': type('string').describe('Associated Remote Server type, if any'),
  'status?': type("'success' | 'failure' | 'partial_failure' | 'in_progress' | 'skipped'").describe(
    'Status of event.',
  ),
  'successful_files?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('For sync events, the number of files handled successfully.'),
}).describe('List External Events')

export type ExternalEventEntity = typeof ExternalEventEntitySchema.infer

export const FileActionEntitySchema = type({
  'file_migration_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'If status is pending, this is the id of the FileMigration to check for status updates.',
  ),
  'status?': type('string').describe('Status of file operation.'),
}).describe('Move file/folder')

export type FileActionEntity = typeof FileActionEntitySchema.infer

export const FileCommentReactionEntitySchema = type({
  'emoji?': type('string').describe('Emoji used in the reaction.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Reaction ID',
  ),
}).describe('Create File Comment Reaction')

export type FileCommentReactionEntity = typeof FileCommentReactionEntitySchema.infer

export const FileCommentEntitySchema = type({
  'body?': type('string').describe('Comment body.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'File Comment ID',
  ),
  'reactions?': type(FileCommentReactionEntitySchema)
    .array()
    .describe('Reactions to this comment.'),
}).describe('List File Comments by path')

export type FileCommentEntity = typeof FileCommentEntitySchema.infer

export const PreviewEntitySchema = type({
  'download_uri?': type('string').describe('Link to download preview'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Preview ID',
  ),
  'size?': type('string').describe('Preview size'),
  'status?': type('string').describe(
    'Preview status.  Can be invalid, not_generated, generating, complete, or file_too_large',
  ),
  'type?': type('string').describe('Preview type. Can be image, pdf, pdf_native, video, or audio'),
})

export type PreviewEntity = typeof PreviewEntitySchema.infer

export const FileEntitySchema = type({
  'crc32?': type('string').describe(
    'File CRC32 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('File created date/time'),
  'display_name?': type('string').describe('File/Folder display name'),
  'download_uri?': type('string').describe(
    'Link to download file. Provided only in response to a download request.',
  ),
  'is_locked?': type('boolean').describe('Is this folder locked and unable to be modified?'),
  'md5?': type('string').describe(
    'File MD5 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
  ),
  'mime_type?': type('string').describe(
    'MIME Type.  This is determined by the filename extension and is not stored separately internally.',
  ),
  'mtime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'File last modified date/time, according to the server.  This is the timestamp of the last Files.com operation of the file, regardless of what modified timestamp was sent.',
  ),
  'path?': type('string').describe('File/Folder path'),
  'permissions?': type('string').describe(
    "A short string representing the current user's permissions.  Can be `r`,`w`,`d`, `l` or any combination",
  ),
  'preview?': PreviewEntitySchema,
  'preview_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'File preview ID',
  ),
  'priority_color?': type('string').describe('Bookmark/priority color of file/folder'),
  'provided_mtime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'File last modified date/time, according to the client who set it.  Files.com allows desktop, FTP, SFTP, and WebDAV clients to set modified at times.  This allows Desktop<->Cloud syncing to preserve modified at times.',
  ),
  'region?': type('string').describe('Region location'),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'File/Folder size',
  ),
  'subfolders_locked??': type('boolean').describe(
    'Are subfolders locked and unable to be modified?',
  ),
  'type?': type('string').describe('Type: `directory` or `file`.'),
}).describe('List Folders by path')

export type FileEntity = typeof FileEntitySchema.infer

export const FileMigrationEntitySchema = type({
  'dest_path?': type('string').describe('Destination path'),
  'files_moved?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of files processed',
  ),
  'files_total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Deprecated: used to return a count of the applicable files.  Currently returns 0 always.  On remote servers, it is not possible to reliably determine the number of affected files for every migration operation.',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'File migration ID',
  ),
  'log_url?': type('string').describe('Link to download the log file for this migration.'),
  'operation?': type("'delete' | 'move' | 'copy' | 'regional_migration'").describe(
    'The type of operation',
  ),
  'path?': type('string').describe('Source path'),
  'region?': type('string').describe('Region'),
  'status?': type(
    "'pending' | 'counting' | 'processing' | 'completed' | 'processing_subfolders' | 'finishing' | 'creating_dest_folder' | 'waiting_for_other_jobs' | 'waiting_for_all_files' | 'waiting_for_pending_subfolders' | 'waiting_for_all_subfolders' | 'failed' | 'waiting_for_enqueued_operations' | 'unused' | 'processing_recursively' | 'removing_deferred_folders'",
  ).describe('Status'),
}).describe('Show File Migration')

export type FileMigrationEntity = typeof FileMigrationEntitySchema.infer

export const FileUploadPartEntitySchema = type({
  'action?': type('string').describe('Type of upload'),
  'ask_about_overwrites?': type('boolean').describe(
    'If `true`, this file exists and you may wish to ask the user for overwrite confirmation',
  ),
  'available_parts?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of parts in the upload',
  ),
  'expires?': type('string').describe(
    'Date/time of when this Upload part expires and the URL cannot be used any more',
  ),
  'headers?': type({}).describe('Additional upload headers to provide as part of the upload'),
  'http_method?': type('string').describe(
    'HTTP Method to use for uploading the part, usually `PUT`',
  ),
  'next_partsize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size in bytes for this part',
  ),
  'parallel_parts?': type('boolean').describe(
    'If `true`, multiple parts may be uploaded in parallel.  If `false`, be sure to only upload one part at a time, in order.',
  ),
  'parameters?': type({}).describe('Additional HTTP parameters to send with the upload'),
  'part_number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of this upload part',
  ),
  'partsize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Size in bytes for the next upload part',
  ),
  'path?': type('string').describe('New file path'),
  'ref?': type('string').describe('Reference name for this upload part'),
  'send?': type({}).describe('Content-Type and File to send'),
  'upload_uri?': type('string').describe('URI to upload this part to'),
}).describe('Begin file upload')

export type FileUploadPartEntity = typeof FileUploadPartEntitySchema.infer

export const GroupEntitySchema = type({
  'admin_ids?': type('string').describe(
    'Comma-delimited list of user IDs who are group administrators (separated by commas)',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Group ID'),
  'name?': type('string').describe('Group name'),
  'notes?': type('string').describe('Notes about this group'),
  'user_ids?': type('string').describe(
    'Comma-delimited list of user IDs who belong to this group (separated by commas)',
  ),
  'usernames?': type('string').describe(
    'Comma-delimited list of usernames who belong to this group (separated by commas)',
  ),
}).describe('List Groups')

export type GroupEntity = typeof GroupEntitySchema.infer

export const GroupUserEntitySchema = type({
  'admin?': type('boolean').describe('Is this user an administrator of this group?'),
  'group_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Group ID',
  ),
  'group_name?': type('string').describe('Group name'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User ID',
  ),
  'usernames?': type('string[]').describe('A list of usernames for users in this group'),
}).describe('Create Group User')

export type GroupUserEntity = typeof GroupUserEntitySchema.infer

export const HistoryExportEntitySchema = type({
  'end_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End date/time of export range.'),
  'history_version?': type('string').describe('Version of the history for the export.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'History Export ID',
  ),
  'query_action?': type('string').describe(
    'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
  ),
  'query_destination?': type('string').describe(
    'Return results that are file moves with this path as destination.',
  ),
  'query_failure_type?': type('string').describe(
    'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
  ),
  'query_file_id?': type('string').describe(
    'Return results that are file actions related to the file indicated by this File ID',
  ),
  'query_folder?': type('string').describe(
    'Return results that are file actions related to files or folders inside this folder path.',
  ),
  'query_interface?': type('string').describe(
    'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
  ),
  'query_ip?': type('string').describe('Filter results by this IP address.'),
  'query_parent_id?': type('string').describe(
    'Return results that are file actions inside the parent folder specified by this folder ID',
  ),
  'query_path?': type('string').describe(
    'Return results that are file actions related to this path.',
  ),
  'query_src?': type('string').describe(
    'Return results that are file moves originating from this path.',
  ),
  'query_target_id?': type('string').describe(
    'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
  ),
  'query_target_name?': type('string').describe(
    'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
  ),
  'query_target_permission?': type('string').describe(
    'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
  ),
  'query_target_permission_set?': type('string').describe(
    'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
  ),
  'query_target_platform?': type('string').describe(
    'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
  ),
  'query_target_user_id?': type('string').describe(
    'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
  ),
  'query_target_username?': type('string').describe(
    'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
  ),
  'query_user_id?': type('string').describe(
    'Return results that are actions performed by the user indiciated by this User ID',
  ),
  'query_username?': type('string').describe('Filter results by this username.'),
  'results_url?': type('string').describe(
    'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
  ),
  'start_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start date/time of export range.'),
  'status?': type('string').describe(
    'Status of export.  Will be: `building`, `ready`, or `failed`',
  ),
}).describe('Show History Export')

export type HistoryExportEntity = typeof HistoryExportEntitySchema.infer

export const HistoryExportResultEntitySchema = type({
  'action?': type('string').describe(
    'What action was taken. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
  ),
  'created_at?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'When the action happened',
  ),
  'created_at_iso8601?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('When the action happened, in ISO8601 format.'),
  'destination?': type('string').describe('File moved to this destination folder'),
  'failure_type?': type('string').describe(
    'The type of login failure, if applicable.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
  ),
  'file_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'File ID related to the action',
  ),
  'folder?': type('string').describe('Folder in which the action occurred'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Action ID'),
  'interface?': type('string').describe(
    'Inteface through which the action was taken. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
  ),
  'ip?': type('string').describe('Client IP that performed the action'),
  'parent_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the parent folder',
  ),
  'path?': type('string').describe('Path of the related action'),
  'src?': type('string').describe('File move originated from this path'),
  'target_expires_at?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('If searching for Histories about API keys, this is when the API key will expire'),
  'target_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the object (such as Users, or API Keys) on which the action was taken',
  ),
  'target_name?': type('string').describe(
    'Name of the User, Group or other object with a name related to this action',
  ),
  'target_permission?': type('string').describe('Permission level of the action'),
  'target_permission_set?': type('string').describe(
    'If searching for Histories about API keys, this represents the permission set of the associated  API key',
  ),
  'target_platform?': type('string').describe(
    'If searching for Histories about API keys, this is the platform on which the action was taken',
  ),
  'target_recursive?': type('boolean').describe('Whether or not the action was recursive'),
  'target_user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'If searching for Histories about API keys, this is the User ID on which the action was taken',
  ),
  'target_username?': type('string').describe(
    'If searching for Histories about API keys, this is the username on which the action was taken',
  ),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User ID',
  ),
  'username?': type('string').describe('Username of the user that performed the action'),
}).describe('List History Export Results')

export type HistoryExportResultEntity = typeof HistoryExportResultEntitySchema.infer

export const InboxRecipientEntitySchema = type({
  'company?': type('string').describe("The recipient's company."),
  'name?': type('string').describe("The recipient's name."),
  'note?': type('string').describe('A note sent to the recipient with the inbox.'),
  'recipient?': type('string').describe("The recipient's email address."),
  'sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the Inbox was shared with this recipient.'),
}).describe('List Inbox Recipients')

export type InboxRecipientEntity = typeof InboxRecipientEntitySchema.infer

export const InboxRegistrationEntitySchema = type({
  'clickwrap_body?': type('string').describe('Clickwrap text that was shown to the registrant'),
  'code?': type('string').describe('Registration cookie code'),
  'company?': type('string').describe('Registrant company name'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Registration creation date/time'),
  'email?': type('string').describe('Registrant email address'),
  'form_field_data?': type({}).describe(
    'Data for form field set with form field ids as keys and user data as values',
  ),
  'form_field_set_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Id of associated form field set'),
  'inbox_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of associated inbox',
  ),
  'inbox_recipient_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Id of associated inbox recipient'),
  'inbox_title?': type('string').describe('Title of associated inbox'),
  'name?': type('string').describe('Registrant name'),
}).describe('List Inbox Registrations')

export type InboxRegistrationEntity = typeof InboxRegistrationEntitySchema.infer

export const InboxUploadEntitySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Upload date/time'),
  'inbox_registration?': InboxRegistrationEntitySchema,
  'path?': type('string').describe('Upload path'),
}).describe('List Inbox Uploads')

export type InboxUploadEntity = typeof InboxUploadEntitySchema.infer

export const IpAddressEntitySchema = type({
  'associated_with?': type('string').describe(
    'The object that this public IP address list is associated with.',
  ),
  'group_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Group ID',
  ),
  'id?': type('string').describe('Unique label for list; used by Zapier and other integrations.'),
  'ip_addresses?': type('string[]').describe('A list of IP addresses.'),
}).describe('List IP Addresses associated with the current site')

export type IpAddressEntity = typeof IpAddressEntitySchema.infer

export const LockEntitySchema = type({
  'allow_access_by_any_user?': type('boolean').describe(
    'Can lock be modified by users other than its creator?',
  ),
  'depth?': type('string').describe('DEPRECATED: Lock depth'),
  'exclusive?': type('boolean').describe('Is lock exclusive?'),
  'owner?': type('string').describe('Owner of the lock.  This can be any arbitrary string.'),
  'path?': type('string').describe('Path'),
  'recursive?': type('boolean').describe('Does lock apply to subfolders?'),
  'scope?': type('string').describe('DEPRECATED: Lock scope'),
  'timeout?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Lock timeout in seconds',
  ),
  'token?': type('string').describe('Lock token.  Use to release lock.'),
  'type?': type('string').describe('DEPRECATED: Lock type'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Lock creator user ID',
  ),
  'username?': type('string').describe('Lock creator username'),
}).describe('List Locks by path')

export type LockEntity = typeof LockEntitySchema.infer

export const MessageCommentReactionEntitySchema = type({
  'emoji?': type('string').describe('Emoji used in the reaction.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Reaction ID',
  ),
}).describe('List Message Comment Reactions')

export type MessageCommentReactionEntity = typeof MessageCommentReactionEntitySchema.infer

export const MessageCommentEntitySchema = type({
  'body?': type('string').describe('Comment body.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Message Comment ID',
  ),
  'reactions?': type(MessageCommentReactionEntitySchema)
    .array()
    .describe('Reactions to this comment.'),
}).describe('List Message Comments')

export type MessageCommentEntity = typeof MessageCommentEntitySchema.infer

export const MessageEntitySchema = type({
  'body?': type('string').describe('Message body.'),
  'comments?': type(MessageCommentEntitySchema).array().describe('Comments.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Message ID',
  ),
  'subject?': type('string').describe('Message subject.'),
}).describe('List Messages')

export type MessageEntity = typeof MessageEntitySchema.infer

export const MessageReactionEntitySchema = type({
  'emoji?': type('string').describe('Emoji used in the reaction.'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Reaction ID',
  ),
}).describe('List Message Reactions')

export type MessageReactionEntity = typeof MessageReactionEntitySchema.infer

export const NotificationEntitySchema = type({
  'group_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Notification group id',
  ),
  'group_name?': type('string').describe('Group name if applicable'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Notification ID',
  ),
  'message?': type('string').describe('Custom message to include in notification emails.'),
  'notify_on_copy?': type('boolean').describe(
    'Triggers notification when copying files to this path',
  ),
  'notify_on_delete?': type('boolean').describe(
    'Triggers notification when deleting files from this path',
  ),
  'notify_on_download?': type('boolean').describe(
    'Triggers notification when downloading files from this path',
  ),
  'notify_on_move?': type('boolean').describe(
    'Triggers notification when moving files to this path',
  ),
  'notify_on_upload?': type('boolean').describe(
    'Triggers notification when uploading new files to this path',
  ),
  'notify_user_actions?': type('boolean').describe(
    'Trigger notification on notification user actions?',
  ),
  'path?': type('string').describe('Folder path to notify on'),
  'recursive?': type('boolean').describe('Enable notifications for each subfolder in this path'),
  'send_interval?': type("'five_minutes' | 'fifteen_minutes' | 'hourly' | 'daily'").describe(
    'The time interval that notifications are aggregated to',
  ),
  'suppressed_email?': type('boolean').describe(
    'If true, it means that the recipient at this user\'s email address has manually unsubscribed from all emails, or had their email "hard bounce", which means that we are unable to send mail to this user\'s current email address. Notifications will resume if the user changes their email address.',
  ),
  'trigger_by_share_recipients?': type('boolean').describe(
    'Notify when actions are performed by a share recipient?',
  ),
  'triggering_filenames?': type('string[]').describe(
    'Array of filenames (possibly with wildcards) to match for action path',
  ),
  'triggering_group_ids?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Only notify on actions made by a member of one of the specified groups'),
  'triggering_user_ids?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Only notify on actions made one of the specified users'),
  'unsubscribed?': type('boolean').describe('Is the user unsubscribed from this notification?'),
  'unsubscribed_reason?': type(
    "'none' | 'unsubscribe_link_clicked' | 'mail_bounced' | 'mail_marked_as_spam'",
  ).describe('The reason that the user unsubscribed'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Notification user ID',
  ),
  'username?': type('string').describe('Notification username'),
}).describe('List Notifications')

export type NotificationEntity = typeof NotificationEntitySchema.infer

export const PermissionEntitySchema = type({
  'group_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Group ID',
  ),
  'group_name?': type('string').describe('Group name if applicable'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Permission ID',
  ),
  'path?': type('string').describe('Folder path'),
  'permission?': type(
    "'full' | 'readonly' | 'writeonly' | 'list' | 'history' | 'admin' | 'bundle'",
  ).describe('Permission type'),
  'recursive?': type('boolean').describe('Does this permission apply to subfolders?'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User ID',
  ),
  'username?': type('string').describe("User's username"),
}).describe('List Permissions')

export type PermissionEntity = typeof PermissionEntitySchema.infer

export const PriorityEntitySchema = type({
  'color?': type('string').describe('The priority color'),
  'path?': type('string').describe('The path corresponding to the priority color'),
}).describe('List Priorities')

export type PriorityEntity = typeof PriorityEntitySchema.infer

export const ProjectEntitySchema = type({
  'global_access?': type("'none' | 'anyone_with_read' | 'anyone_with_full'").describe(
    'Global access settings',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Project ID',
  ),
}).describe('List Projects')

export type ProjectEntity = typeof ProjectEntitySchema.infer

export const PublicIpAddressEntitySchema = type({
  'ftp_enabled?': 'boolean',
  'ip_address?': type('string').describe('The public IP address.'),
  'server_name?': type('string').describe('The name of the frontend server.'),
  'sftp_enabled?': 'boolean',
}).describe('List all possible public IP addresses')

export type PublicIpAddressEntity = typeof PublicIpAddressEntitySchema.infer

export const PublicKeyEntitySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Public key created at date/time'),
  'fingerprint?': type('string').describe('Public key fingerprint'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Public key ID',
  ),
  'title?': type('string').describe('Public key title'),
}).describe('List Public Keys')

export type PublicKeyEntity = typeof PublicKeyEntitySchema.infer

export const RemoteBandwidthSnapshotEntitySchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Site bandwidth ID',
  ),
  'logged_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time the site bandwidth report was logged'),
  'remote_server_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('ID of related Remote Server'),
  'sync_bytes_received?': type('number').describe('Site sync bandwidth report bytes received'),
  'sync_bytes_sent?': type('number').describe('Site sync bandwidth report bytes sent'),
}).describe('List Remote Bandwidth Snapshots')

export type RemoteBandwidthSnapshotEntity = typeof RemoteBandwidthSnapshotEntitySchema.infer

export const RemoteServerConfigurationFileEntitySchema = type({
  'api_token?': type('string').describe('Files Agent API Token'),
  'config_version?': type('string').describe('agent config version'),
  'hostname?': 'string',
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Agent ID'),
  'permission_set?': type('string').describe(''),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Incoming port for files agent connections',
  ),
  'private_key?': type('string').describe('private key'),
  'public_key?': type('string').describe('public key'),
  'root?': type('string').describe('Agent local root path'),
  'server_host_key?': 'string',
  'status?': type('string').describe('either running or shutdown'),
  'subdomain?': 'string',
}).describe(
  'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
)

export type RemoteServerConfigurationFileEntity =
  typeof RemoteServerConfigurationFileEntitySchema.infer

export const RemoteServerEntitySchema = type({
  'auth_account_name?': type('string').describe('Describes the authorized account'),
  'auth_setup_link?': type('string').describe('Returns link to login with an Oauth provider'),
  'auth_status?': type("'not_applicable' | 'in_setup' | 'complete' | 'reauthenticate'").describe(
    'Either `in_setup` or `complete`',
  ),
  'authentication_method?': type('string').describe('Type of authentication method'),
  'aws_access_key?': type('string').describe('AWS Access Key.'),
  'azure_blob_storage_account?': type('string').describe('Azure Blob Storage Account name'),
  'azure_blob_storage_container?': type('string').describe('Azure Blob Storage Container name'),
  'azure_blob_storage_sas_token?': type('string').describe('Shared Access Signature (SAS) token'),
  'azure_files_storage_account?': type('string').describe('Azure File Storage Account name'),
  'azure_files_storage_sas_token?': type('string').describe('Shared Access Signature (SAS) token'),
  'azure_files_storage_share_name?': type('string').describe('Azure File Storage Share name'),
  'backblaze_b2_bucket?': type('string').describe('Backblaze B2 Cloud Storage Bucket name'),
  'backblaze_b2_s3_endpoint?': type('string').describe('Backblaze B2 Cloud Storage S3 Endpoint'),
  'disabled?': type('boolean').describe(
    'If true, this server has been disabled due to failures.  Make any change or set disabled to false to clear this flag.',
  ),
  'enable_dedicated_ips?': type('boolean').describe(
    '`true` if remote server only accepts connections from dedicated IPs',
  ),
  'filebase_access_key?': type('string').describe('Filebase Access Key.'),
  'filebase_bucket?': type('string').describe('Filebase Bucket name'),
  'files_agent_api_token?': type('string').describe('Files Agent API Token'),
  'files_agent_permission_set?': type("'read_write' | 'read_only' | 'write_only'").describe(
    'Local permissions for files agent. read_only, write_only, or read_write',
  ),
  'files_agent_root?': type('string').describe('Agent local root path'),
  'google_cloud_storage_bucket?': type('string').describe('Google Cloud Storage bucket name'),
  'google_cloud_storage_project_id?': type('string').describe('Google Cloud Project ID'),
  'hostname?': type('string').describe('Hostname or IP address'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Remote server ID',
  ),
  'max_connections?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
  ),
  'name?': type('string').describe('Internal name for your reference'),
  'one_drive_account_type?': type("'personal' | 'business_other'").describe(
    'Either personal or business_other account types',
  ),
  'pin_to_site_region?': type('boolean').describe(
    'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
  ),
  'pinned_region?': type('string').describe(
    'If set, all communciations with this remote server are made through the provided region.',
  ),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port for remote server.  Not needed for S3.',
  ),
  'rackspace_container?': type('string').describe(
    'The name of the container (top level directory) where files will sync.',
  ),
  'rackspace_region?': type('string').describe(
    'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
  ),
  'rackspace_username?': type('string').describe(
    'Rackspace username used to login to the Rackspace Cloud Control Panel.',
  ),
  'remote_home_path?': type('string').describe('Initial home folder on remote server'),
  's3_bucket?': type('string').describe('S3 bucket name'),
  's3_compatible_access_key?': type('string').describe('S3-compatible Access Key.'),
  's3_compatible_bucket?': type('string').describe('S3-compatible Bucket name'),
  's3_compatible_endpoint?': type('string').describe('S3-compatible endpoint'),
  's3_compatible_region?': type('string').describe('S3-compatible endpoint'),
  's3_region?': type('string').describe('S3 region'),
  'server_certificate?': type("'require_match' | 'allow_any'").describe(
    'Remote server certificate',
  ),
  'server_host_key?': type('string').describe(
    'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
  ),
  'server_type?': type
    .enumerated(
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
    )
    .describe('Remote server type.'),
  'ssl?': type("'if_available' | 'require' | 'require_implicit' | 'never'").describe(
    'Should we require SSL?',
  ),
  'username?': type('string').describe('Remote server username.  Not needed for S3 buckets.'),
  'wasabi_access_key?': type('string').describe('Wasabi access key.'),
  'wasabi_bucket?': type('string').describe('Wasabi Bucket name'),
  'wasabi_region?': type('string').describe('Wasabi region'),
}).describe('Create Remote Server')

export type RemoteServerEntity = typeof RemoteServerEntitySchema.infer

export const RequestEntitySchema = type({
  'automation_id?': type('string').describe('ID of automation that created request'),
  'destination?': type('string').describe('Destination filename'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Request ID',
  ),
  'path?': type('string').describe('Folder path'),
  'source?': type('string').describe('Source filename, if applicable'),
  'user_display_name?': type('string').describe('User making the request (if applicable)'),
}).describe('List Requests')

export type RequestEntity = typeof RequestEntitySchema.infer

export const SessionEntitySchema = type({
  'id?': type('string').describe('Session ID'),
  'language?': type('string').describe('Session language'),
  'read_only?': type('boolean').describe('Is this session read only?'),
  'sftp_insecure_ciphers?': type('boolean').describe(
    'Are insecure SFTP ciphers allowed for this user? (If this is set to true, the site administrator has signaled that it is ok to use less secure SSH ciphers for this user.)',
  ),
}).describe('Create user session (log in)')

export type SessionEntity = typeof SessionEntitySchema.infer

export const SettingsChangeEntitySchema = type({
  'changes?': type('string[]').describe('Markdown-formatted change messages.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this change was made'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The user id responsible for this change',
  ),
  'user_is_files_support?': type('boolean').describe(
    'true if this change was performed by Files.com support.',
  ),
  'username?': type('string').describe('The username of the user responsible for this change'),
}).describe('List Settings Changes')

export type SettingsChangeEntity = typeof SettingsChangeEntitySchema.infer

export const SftpHostKeyEntitySchema = type({
  'fingerprint_md5?': type('string').describe('MD5 Fingerpint of the public key'),
  'fingerprint_sha256?': type('string').describe('SHA256 Fingerpint of the public key'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Sftp Host Key ID',
  ),
  'name?': type('string').describe('The friendly name of this SFTP Host Key.'),
}).describe('Create Sftp Host Key')

export type SftpHostKeyEntity = typeof SftpHostKeyEntitySchema.infer

export const UserEntitySchema = type({
  'active_2fa?': type('boolean').describe('Is 2fa active for the user?'),
  'admin_group_ids?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('List of group IDs of which this user is an administrator'),
  'allowed_ips?': type('string').describe(
    'A list of allowed IPs if applicable.  Newline delimited',
  ),
  'api_keys_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of api keys associated with this user',
  ),
  'attachments_permission?': type('boolean').describe(
    'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
  ),
  'authenticate_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Scheduled Date/Time at which user will be deactivated'),
  'authentication_method?': type(
    "'password' | 'unused_former_ldap' | 'sso' | 'none' | 'email_signup' | 'password_with_imported_hash'",
  ).describe('How is this user authenticated?'),
  'avatar_url?': type('string').describe("URL holding the user's avatar"),
  'billing_permission?': type('boolean').describe(
    'Allow this user to perform operations on the account, payments, and invoices?',
  ),
  'bypass_inactive_disable?': type('boolean').describe(
    'Exempt this user from being disabled based on inactivity?',
  ),
  'bypass_site_allowed_ips?': type('boolean').describe(
    'Allow this user to skip site-wide IP blacklists?',
  ),
  'company?': type('string').describe("User's company"),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this user was created'),
  'dav_permission?': type('boolean').describe('Can the user connect with WebDAV?'),
  'days_remaining_until_password_expire?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days remaining until password expires'),
  'disabled?': type('boolean').describe(
    'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
  ),
  'email?': type('string.email').describe('User email address'),
  'externally_managed?': type('boolean').describe('Is this user managed by a SsoStrategy?'),
  'first_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's first login time"),
  'ftp_permission?': type('boolean').describe('Can the user access with FTP/FTPS?'),
  'group_ids?': type('string').describe(
    'Comma-separated list of group IDs of which this user is a member',
  ),
  'header_text?': type('string').describe('Text to display to the user in the header of the UI'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('User ID'),
  'language?': type('string').describe('Preferred language'),
  'last_active_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "User's most recent activity time, which is the latest of most recent login, most recent API use, enablement, or creation",
  ),
  'last_api_use_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's most recent API use time"),
  'last_dav_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's most recent login time via WebDAV"),
  'last_desktop_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's most recent login time via Desktop app"),
  'last_ftp_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's most recent login time via FTP"),
  'last_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's most recent login time via any protocol"),
  'last_protocol_cipher?': type('string').describe('The most recent protocol and cipher used'),
  'last_restapi_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's most recent login time via Rest API"),
  'last_sftp_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's most recent login time via SFTP"),
  'last_web_login_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("User's most recent login time via web"),
  'lockout_expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time in the future that the user will no longer be locked out if applicable'),
  'name?': type('string').describe("User's full name"),
  'notes?': type('string').describe('Any internal notes on the user'),
  'notification_daily_send_time?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
  ),
  'office_integration_enabled?': type('boolean').describe(
    'Enable integration with Office for the web?',
  ),
  'password_expire_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Password expiration datetime'),
  'password_expired?': type('boolean').describe("Is user's password expired?"),
  'password_set_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Last time the user's password was set"),
  'password_validity_days?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days to allow user to use the same password'),
  'public_keys_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of public keys associated with this user'),
  'receive_admin_alerts?': type('boolean').describe(
    'Should the user receive admin alerts such a certificate expiration notifications and overages?',
  ),
  'require_2fa?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
    '2FA required setting',
  ),
  'require_password_change?': type('boolean').describe(
    'Is a password change required upon next user login?',
  ),
  'restapi_permission?': type('boolean').describe('Can this user access the REST API?'),
  'self_managed?': type('boolean').describe(
    "Does this user manage it's own credentials or is it a shared/bot user?",
  ),
  'sftp_permission?': type('boolean').describe('Can the user access with SFTP?'),
  'site_admin?': type('boolean').describe('Is the user an administrator for this site?'),
  'skip_welcome_screen?': type('boolean').describe('Skip Welcome page in the UI?'),
  'ssl_required?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
    'SSL required setting',
  ),
  'sso_strategy_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'SSO (Single Sign On) strategy ID for the user, if applicable.',
  ),
  'subscribe_to_newsletter?': type('boolean').describe('Is the user subscribed to the newsletter?'),
  'time_zone?': type('string').describe('User time zone'),
  'type_of_2fa?': type('string').describe(
    'Type(s) of 2FA methods in use.  Will be either `sms`, `totp`, `u2f`, `yubi`, or multiple values sorted alphabetically and joined by an underscore.',
  ),
  'user_root?': type('string').describe(
    'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
  ),
  'username?': type('string').describe("User's username"),
}).describe('Create User')

export type UserEntity = typeof UserEntitySchema.infer

export const SiteEntitySchema = type({
  'active_sftp_host_key_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Id of the currently selected custom SFTP Host Key'),
  'admin_user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'User ID for the main site administrator',
  ),
  'allow_bundle_names?': type('boolean').describe('Are manual Bundle names allowed?'),
  'allowed_2fa_method_bypass_for_ftp_sftp_dav?': type('boolean').describe(
    'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
  ),
  'allowed_2fa_method_sms?': type('boolean').describe('Is SMS two factor authentication allowed?'),
  'allowed_2fa_method_totp?': type('boolean').describe(
    'Is TOTP two factor authentication allowed?',
  ),
  'allowed_2fa_method_u2f?': type('boolean').describe('Is U2F two factor authentication allowed?'),
  'allowed_2fa_method_webauthn?': type('boolean').describe(
    'Is WebAuthn two factor authentication allowed?',
  ),
  'allowed_2fa_method_yubi?': type('boolean').describe(
    'Is yubikey two factor authentication allowed?',
  ),
  'allowed_countries?': type('string').describe('Comma seperated list of allowed Country codes'),
  'allowed_ips?': type('string').describe('List of allowed IP addresses'),
  'ask_about_overwrites?': type('boolean').describe(
    'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
  ),
  'bundle_activity_notifications?': type("'never' | 'always' | 'per_bundle_setting'").describe(
    'Do Bundle owners receive activity notifications?',
  ),
  'bundle_expiration?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Site-wide Bundle expiration in days'),
  'bundle_password_required?': type('boolean').describe('Do Bundles require password protection?'),
  'bundle_registration_notifications?': type("'never' | 'always' | 'per_bundle_setting'").describe(
    'Do Bundle owners receive registration notification?',
  ),
  'bundle_require_share_recipient?': type('boolean').describe(
    'Do Bundles require recipients for sharing?',
  ),
  'bundle_upload_receipt_notifications?': type(
    "'never' | 'always' | 'per_bundle_setting'",
  ).describe('Do Bundle uploaders receive upload confirmation notifications?'),
  'bundle_watermark_attachment?': ImageEntitySchema,
  'bundle_watermark_value?': type({}).describe(
    'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
  ),
  'color2_left?': type('string').describe('Page link and button color'),
  'color2_link?': type('string').describe('Top bar link color'),
  'color2_text?': type('string').describe('Page link and button color'),
  'color2_top?': type('string').describe('Top bar background color'),
  'color2_top_text?': type('string').describe('Top bar text color'),
  'contact_name?': type('string').describe('Site main contact name'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Time this site was created'),
  'currency?': type('string').describe('Preferred currency'),
  'custom_namespace?': type('boolean').describe('Is this site using a custom namespace for users?'),
  'days_to_retain_backups?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days to keep deleted files'),
  'default_time_zone?': type('string').describe('Site default time zone'),
  'desktop_app?': type('boolean').describe('Is the desktop app enabled?'),
  'desktop_app_session_ip_pinning?': type('boolean').describe(
    'Is desktop app session IP pinning enabled?',
  ),
  'desktop_app_session_lifetime?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Desktop app session lifetime (in hours)'),
  'disable_files_certificate_generation?': type('boolean').describe(
    'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
  ),
  'disable_notifications?': type('boolean').describe('Are notifications disabled?'),
  'disable_password_reset?': type('boolean').describe('Is password reset disabled?'),
  'disable_users_from_inactivity_period_days?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'If greater than zero, users will unable to login if they do not show activity within this number of days.',
  ),
  'disallowed_countries?': type('string').describe(
    'Comma seperated list of disallowed Country codes',
  ),
  'domain?': type('string').describe('Custom domain'),
  'domain_hsts_header?': type('boolean').describe(
    'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
  ),
  'domain_letsencrypt_chain?': type("'default' | 'isrg_root_x1' | 'dst_root_ca_x3'").describe(
    'Letsencrypt chain to use when registering SSL Certificate for domain.',
  ),
  'email?': type('string.email').describe('Main email for this site'),
  'folder_permissions_groups_only?': type('boolean').describe(
    'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
  ),
  'ftp_enabled?': type('boolean').describe('Is FTP enabled?'),
  'hipaa?': type('boolean').describe(
    'Is there a signed HIPAA BAA between Files.com and this site?',
  ),
  'icon128?': ImageEntitySchema,
  'icon16?': ImageEntitySchema,
  'icon32?': ImageEntitySchema,
  'icon48?': ImageEntitySchema,
  'immutable_files_set_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Can files be modified?'),
  'include_password_in_welcome_email?': type('boolean').describe(
    'Include password in emails to new users?',
  ),
  'language?': type('string').describe('Site default language'),
  'ldap_base_dn?': type('string').describe('Base DN for looking up users in LDAP server'),
  'ldap_domain?': type('string').describe('Domain name that will be appended to usernames'),
  'ldap_enabled?': type('boolean').describe('Main LDAP setting: is LDAP enabled?'),
  'ldap_group_action?': type('string').describe('Should we sync groups from LDAP server?'),
  'ldap_group_exclusion?': type('string').describe(
    'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
  ),
  'ldap_group_inclusion?': type('string').describe(
    'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
  ),
  'ldap_host?': type('string').describe('LDAP host'),
  'ldap_host_2?': type('string').describe('LDAP backup host'),
  'ldap_host_3?': type('string').describe('LDAP backup host'),
  'ldap_port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'LDAP port',
  ),
  'ldap_secure?': type('boolean').describe('Use secure LDAP?'),
  'ldap_type?': type('string').describe('LDAP type'),
  'ldap_user_action?': type('string').describe('Should we sync users from LDAP server?'),
  'ldap_user_include_groups?': type('string').describe(
    'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
  ),
  'ldap_username?': type('string').describe('Username for signing in to LDAP server.'),
  'ldap_username_field?': type('string').describe('LDAP username field'),
  'login_help_text?': type('string').describe('Login help text'),
  'logo?': ImageEntitySchema,
  'max_prior_passwords?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of prior passwords to disallow'),
  'mobile_app?': type('boolean').describe('Is the mobile app enabled?'),
  'mobile_app_session_ip_pinning?': type('boolean').describe(
    'Is mobile app session IP pinning enabled?',
  ),
  'mobile_app_session_lifetime?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Mobile app session lifetime (in hours)'),
  'motd_text?': type('string').describe(
    'A message to show users when they connect via FTP or SFTP.',
  ),
  'motd_use_for_ftp?': type('boolean').describe('Show message to users connecting via FTP'),
  'motd_use_for_sftp?': type('boolean').describe('Show message to users connecting via SFTP'),
  'name?': type('string').describe('Site name'),
  'next_billing_amount?': type('number').describe('Next billing amount'),
  'next_billing_date?': type('string').describe('Next billing date'),
  'non_sso_groups_allowed?': type('boolean').describe(
    'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
  ),
  'non_sso_users_allowed?': type('boolean').describe(
    'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
  ),
  'office_integration_available?': type('boolean').describe(
    'Allow users to use Office for the web?',
  ),
  'office_integration_type?': type("'only_office' | 'office_365' | 'disabled'").describe(
    'Office integration application used to edit and view the MS Office documents',
  ),
  'oncehub_link?': type('string').describe('Link to scheduling a meeting with our Sales team'),
  'opt_out_global?': type('boolean').describe('Use servers in the USA only?'),
  'overage_notified_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time the site was notified about an overage'),
  'overage_notify?': type('boolean').describe('Notify site email of overages?'),
  'overdue?': type('boolean').describe("Is this site's billing overdue?"),
  'password_min_length?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Shortest password length for users'),
  'password_require_letter?': type('boolean').describe('Require a letter in passwords?'),
  'password_require_mixed?': type('boolean').describe(
    'Require lower and upper case letters in passwords?',
  ),
  'password_require_number?': type('boolean').describe('Require a number in passwords?'),
  'password_require_special?': type('boolean').describe('Require special characters in password?'),
  'password_require_unbreached?': type('boolean').describe(
    'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
  ),
  'password_requirements_apply_to_bundles?': type('boolean').describe(
    "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
  ),
  'password_validity_days?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of days password is valid'),
  'phone?': type('string').describe('Site phone number'),
  'pin_all_remote_servers_to_site_region?': type('boolean').describe(
    'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
  ),
  'reply_to_email?': type('string.email').describe('Reply-to email for this site'),
  'require_2fa?': type('boolean').describe('Require two-factor authentication for all users?'),
  'require_2fa_stop_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'If set, requirement for two-factor authentication has been scheduled to end on this date-time.',
  ),
  'require_2fa_user_type?': type("'all' | 'folder_and_site_admins' | 'site_admins'").describe(
    'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
  ),
  'session?': SessionEntitySchema,
  'session_expiry?': type('number').describe('Session expiry in hours'),
  'session_expiry_minutes?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Session expiry in minutes'),
  'session_pinned_by_ip?': type('boolean').describe(
    'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
  ),
  'sftp_enabled?': type('boolean').describe('Is SFTP enabled?'),
  'sftp_host_key_type?': type("'default' | 'exavault' | 'custom'").describe('Sftp Host Key Type'),
  'sftp_insecure_ciphers?': type('boolean').describe(
    'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
  ),
  'sftp_user_root_enabled?': type('boolean').describe('Use user FTP roots also for SFTP?'),
  'sharing_enabled?': type('boolean').describe('Allow bundle creation'),
  'show_request_access_link?': type('boolean').describe(
    'Show request access link for users without access?  Currently unused.',
  ),
  'site_footer?': type('string').describe('Custom site footer text'),
  'site_header?': type('string').describe('Custom site header text'),
  'smtp_address?': type('string').describe('SMTP server hostname or IP'),
  'smtp_authentication?': type('string').describe('SMTP server authentication type'),
  'smtp_from?': type('string').describe('From address to use when mailing through custom SMTP'),
  'smtp_port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'SMTP server port',
  ),
  'smtp_username?': type('string').describe('SMTP server username'),
  'ssl_required?': type('boolean').describe('Is SSL required?  Disabling this is insecure.'),
  'subdomain?': type('string').describe('Site subdomain'),
  'switch_to_plan_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If switching plans, when does the new plan take effect?'),
  'tls_disabled?': type('boolean').describe(
    'Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.',
  ),
  'trial_days_left?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of days left in trial',
  ),
  'trial_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When does this Site trial expire?'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last time this Site was updated'),
  'uploads_via_email_authentication?': type('boolean').describe(
    'Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?',
  ),
  'use_provided_modified_at?': type('boolean').describe(
    'Allow uploaders to set `provided_modified_at` for uploaded files?',
  ),
  'user?': UserEntitySchema,
  'user_lockout?': type('boolean').describe(
    'Will users be locked out after incorrect login attempts?',
  ),
  'user_lockout_lock_period?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('How many hours to lock user out for failed password?'),
  'user_lockout_tries?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Number of login tries within `user_lockout_within` hours before users are locked out',
  ),
  'user_lockout_within?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of hours for user lockout window'),
  'user_requests_enabled?': type('boolean').describe('Enable User Requests feature'),
  'user_requests_notify_admins?': type('boolean').describe(
    'Send email to site admins when a user request is received?',
  ),
  'welcome_custom_text?': type('string').describe('Custom text send in user welcome email'),
  'welcome_email_cc?': type('string.email').describe(
    'Include this email in welcome emails if enabled',
  ),
  'welcome_email_enabled?': type('boolean').describe(
    'Will the welcome email be sent to new users?',
  ),
  'welcome_email_subject?': type('string').describe(
    'Include this email subject in welcome emails if enabled',
  ),
  'welcome_screen?': type("'enabled' | 'hidden' | 'disabled'").describe(
    'Does the welcome screen appear?',
  ),
  'windows_mode_ftp?': type('boolean').describe('Does FTP user Windows emulation mode?'),
}).describe('Show site settings')

export type SiteEntity = typeof SiteEntitySchema.infer

export const SsoStrategyEntitySchema = type({
  'deprovision_behavior?': type("'disable' | 'delete'").describe(
    'Method used for deprovisioning users.',
  ),
  'deprovision_groups?': type('boolean').describe(
    'Auto-deprovision group membership based on group memberships on the SSO side?',
  ),
  'deprovision_users?': type('boolean').describe('Auto-deprovision users?'),
  'enabled?': type('boolean').describe(
    'Is strategy enabled?  This may become automatically set to `false` after a high number and duration of failures.',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('ID'),
  'label?': type('string').describe('Custom label for the SSO provider on the login page.'),
  'ldap_base_dn?': type('string').describe('Base DN for looking up users in LDAP server'),
  'ldap_domain?': type('string').describe('Domain name that will be appended to LDAP usernames'),
  'ldap_host?': type('string').describe('LDAP host'),
  'ldap_host_2?': type('string').describe('LDAP backup host'),
  'ldap_host_3?': type('string').describe('LDAP backup host'),
  'ldap_port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'LDAP port',
  ),
  'ldap_secure?': type('boolean').describe('Use secure LDAP?'),
  'ldap_username?': type('string').describe('Username for signing in to LDAP server.'),
  'ldap_username_field?': type("'sAMAccountName' | 'userPrincipalName'").describe(
    'LDAP username field',
  ),
  'logo_url?': type('string').describe(
    'URL holding a custom logo for the SSO provider on the login page.',
  ),
  'protocol?': type(
    "'oauth2' | '_unused_openid2' | 'saml' | 'active_directory' | 'open_ldap' | 'scim'",
  ).describe('SSO Protocol'),
  'provider?': type(
    "'google' | 'auth0' | 'okta' | 'atlassian' | 'azure' | 'box' | 'dropbox' | 'slack' | '_unused_ubuntu' | 'onelogin' | 'saml' | 'idaptive' | 'ldap' | 'scim'",
  ).describe('Provider name'),
  'provision_attachments_permission?': type('boolean').describe(
    'DEPRECATED: Auto-provisioned users get Sharing permission. Use a Group with the Bundle permission instead.',
  ),
  'provision_company?': type('string').describe('Default company for auto provisioned users.'),
  'provision_dav_permission?': type('boolean').describe(
    'Auto-provisioned users get WebDAV permission?',
  ),
  'provision_email_signup_groups?': type('string').describe(
    'Comma-separated list of group names whose members will be created with email_signup authentication.',
  ),
  'provision_ftp_permission?': type('boolean').describe(
    'Auto-provisioned users get FTP permission?',
  ),
  'provision_group_default?': type('string').describe(
    'Comma-separated list of group names for groups to automatically add all auto-provisioned users to.',
  ),
  'provision_group_exclusion?': type('string').describe(
    'Comma-separated list of group names for groups (with optional wildcards) that will be excluded from auto-provisioning.',
  ),
  'provision_group_inclusion?': type('string').describe(
    'Comma-separated list of group names for groups (with optional wildcards) that will be auto-provisioned.',
  ),
  'provision_group_required?': type('string').describe(
    'Comma or newline separated list of group names (with optional wildcards) to require membership for user provisioning.',
  ),
  'provision_groups?': type('boolean').describe(
    'Auto-provision group membership based on group memberships on the SSO side?',
  ),
  'provision_sftp_permission?': type('boolean').describe(
    'Auto-provisioned users get SFTP permission?',
  ),
  'provision_site_admin_groups?': type('string').describe(
    'Comma-separated list of group names whose members will be created as Site Admins.',
  ),
  'provision_time_zone?': type('string').describe('Default time zone for auto provisioned users.'),
  'provision_users?': type('boolean').describe('Auto-provision users?'),
  'saml_provider_cert_fingerprint?': type('string').describe(
    'Identity provider sha256 cert fingerprint if saml_provider_metadata_url is not available.',
  ),
  'saml_provider_issuer_url?': type('string').describe('Identity provider issuer url'),
  'saml_provider_metadata_content?': type('string').describe('Custom identity provider metadata'),
  'saml_provider_metadata_url?': type('string').describe(
    'Metadata URL for the SAML identity provider',
  ),
  'saml_provider_slo_target_url?': type('string').describe('Identity provider SLO endpoint'),
  'saml_provider_sso_target_url?': type('string').describe(
    'Identity provider SSO endpoint if saml_provider_metadata_url is not available.',
  ),
  'scim_authentication_method?': type("'none' | 'basic' | 'token'").describe(
    'SCIM authentication type.',
  ),
  'scim_oauth_access_token?': type('string').describe('SCIM OAuth Access Token.'),
  'scim_oauth_access_token_expires_at?': type('string').describe(
    'SCIM OAuth Access Token Expiration Time.',
  ),
  'scim_username?': type('string').describe('SCIM username.'),
  'subdomain?': type('string').describe('Subdomain'),
}).describe('List Sso Strategies')

export type SsoStrategyEntity = typeof SsoStrategyEntitySchema.infer

export const StatusEntitySchema = type({
  'clickwrap_body?': type('string').describe('Required Clickwrap body'),
  'clickwrap_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Required Clickwrap id',
  ),
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Status HTTP code',
  ),
  'data?': AutoEntitySchema,
  'errors?': type(ErrorsEntitySchema).array().describe('A list of api errors'),
  'message?': type('string').describe('Error message'),
  'status?': type('string').describe('Status message'),
}).describe('Test webhook.')

export type StatusEntity = typeof StatusEntitySchema.infer

export const StyleEntitySchema = type({
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Style ID'),
  'logo?': ImageEntitySchema,
  'path?': type('string').describe('Folder path'),
  'thumbnail?': ImageEntitySchema,
}).describe('Show Style')

export type StyleEntity = typeof StyleEntitySchema.infer

export const UsageDailySnapshotEntitySchema = type({
  'api_usage_available?': type('boolean').describe(
    'True if the API usage fields `read_api_usage` and `write_api_usage` can be relied upon.  If this is false, we suggest hiding that value from any UI.',
  ),
  'current_storage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'GB of Files Native Storage used on this day.',
  ),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date of this usage record'),
  'deleted_files_counted_in_minimum?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'GB of Files Native Storage used on this day for files that have been permanently deleted but were uploaded less than 30 days ago, and are still billable.',
  ),
  'deleted_files_storage?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'GB of Files Native Storage used on this day for files that have been deleted and are stored as backups.',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the usage record',
  ),
  'read_api_usage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Read API Calls used on this day. Note: only updated for days before the current day.',
  ),
  'root_storage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'GB of Files Native Storage used for the root folder.  Included here because this value will not be part of `usage_by_top_level_dir`',
  ),
  'usage_by_top_level_dir?': type({}).describe('Usage broken down by each top-level folder'),
  'user_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of billable users as of this day.',
  ),
  'write_api_usage?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Write API Calls used on this day. Note: only updated for days before the current day.',
  ),
}).describe('List Usage Daily Snapshots')

export type UsageDailySnapshotEntity = typeof UsageDailySnapshotEntitySchema.infer

export const UsageSnapshotEntitySchema = type({
  'bytes_sent?': type('number').describe(
    'Transfer Usage for period - Outbound GB from Files Native Storage',
  ),
  'current_storage?': type('number').describe(
    'Current total Storage Usage GB as of end date (not necessarily high water mark, which is used for billing)',
  ),
  'deleted_files_counted_in_minimum?': type('number').describe(
    'Storage Usage for files that are deleted but uploaded within last 30 days as of end date (not necessarily high water mark, which is used for billing)',
  ),
  'deleted_files_storage?': type('number').describe(
    'Storage Usage for files that are deleted but retained as backups as of end date (not necessarily high water mark, which is used for billing)',
  ),
  'end_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Usage snapshot end date/time'),
  'high_water_storage?': type('number').describe(
    'Highest Storage Usage GB recorded in time period (used for billing)',
  ),
  'high_water_user_count?': type('number').describe('Highest user count number in time period'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Usage snapshot ID',
  ),
  'root_storage?': type('number').describe(
    'Storage Usage for root folder as of end date (not necessarily high water mark, which is used for billing)',
  ),
  'start_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Usage snapshot start date/time'),
  'sync_bytes_received?': type('number').describe(
    'Transfer Usage for period - Inbound GB to Remote Servers (Sync/Mount)',
  ),
  'sync_bytes_sent?': type('number').describe(
    'Transfer Usage for period - Outbound GB from Remote Servers (Sync/Mount)',
  ),
  'total_billable_transfer_usage?': type('number').describe(
    'Transfer usage for period - Total Billable amount',
  ),
  'total_billable_usage?': type('number').describe(
    'Storage + Transfer Usage - Total Billable amount',
  ),
  'usage_by_top_level_dir?': type({}).describe(
    'Storage Usage - map of root folders to their usage as of end date (not necessarily high water mark, which is used for billing)',
  ),
}).describe('List Usage Snapshots')

export type UsageSnapshotEntity = typeof UsageSnapshotEntitySchema.infer

export const UserCipherUseEntitySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The earliest recorded use of this combination of interface and protocol and cipher (for this user)',
  ),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'UserCipherUse ID',
  ),
  'interface?': type(
    "'web' | 'ftp' | 'sftp' | 'dav' | 'desktop' | 'restapi' | 'robot' | 'jsapi'",
  ).describe('The interface accessed'),
  'protocol_cipher?': type('string').describe('The protocol and cipher employed'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The most recent use of this combination of interface and protocol and cipher (for this user)',
  ),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'ID of the user who performed this access',
  ),
}).describe('List User Cipher Uses')

export type UserCipherUseEntity = typeof UserCipherUseEntitySchema.infer

export const UserRequestEntitySchema = type({
  'details?': type('string').describe("Details of the user's request"),
  'email?': type('string.email').describe('User email address'),
  'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('ID'),
  'name?': type('string').describe("User's full name"),
}).describe('Create User Request')

export type UserRequestEntity = typeof UserRequestEntitySchema.infer

export const WebhookTestEntitySchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Status HTTP code',
  ),
  'data?': AutoEntitySchema,
  'message?': type('string').describe('Error message'),
  'status?': type('string').describe('Status message'),
  'success?': type('boolean').describe('The success status of the webhook test'),
}).describe('Create Webhook Test')

export type WebhookTestEntity = typeof WebhookTestEntitySchema.infer

export const PatchFormFieldSetsSchema = type({
  'form_fields?': type(
    type({
      'default_option?': type('string').describe(
        'Default option to be preselected in the dropdown or radio.',
      ),
      'field_type?': type('string').describe('Type of field: text, text_area, dropdown, or radio'),
      'help_text?': type('string').describe('Help text of field'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Id of existing Form Field',
      ),
      'label?': type('string').describe('Label of Field'),
      'options_for_select?': type('string').describe('List of options for dropdown or radio'),
      'required?': type('boolean').describe('Is this a required field? (default true)'),
    }),
  ).array(),
  'skip_company?': type('boolean').describe('Skip validating company'),
  'skip_email?': type('boolean').describe('Skip validating form email'),
  'skip_name?': type('boolean').describe('Skip validating form name'),
  'title?': type('string').describe('Title to be displayed'),
}).describe('Update Form Field Set')

export type PatchFormFieldSets = typeof PatchFormFieldSetsSchema.infer

export const PostFormFieldSetsSchema = type({
  'form_fields?': type(
    type({
      'default_option?': type('string').describe(
        'Default option to be preselected in the dropdown or radio.',
      ),
      'field_type?': type('string').describe('Type of field: text, text_area, dropdown, or radio'),
      'help_text?': type('string').describe('Help text of field'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Id of existing Form Field',
      ),
      'label?': type('string').describe('Label of Field'),
      'options_for_select?': type('string').describe('List of options for dropdown or radio'),
      'required?': type('boolean').describe('Is this a required field? (default true)'),
    }),
  ).array(),
  'skip_company?': type('boolean').describe('Skip validating company'),
  'skip_email?': type('boolean').describe('Skip validating form email'),
  'skip_name?': type('boolean').describe('Skip validating form name'),
  'title?': type('string').describe('Title to be displayed'),
  'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "User ID.  Provide a value of `0` to operate the current session's user.",
  ),
}).describe('Create Form Field Set')

export type PostFormFieldSets = typeof PostFormFieldSetsSchema.infer

export const ApiKeySecurityScheme = {
  description: 'API Key - supports user-based or site-wide API keys',
  in: 'header',
  name: 'X-FilesAPI-Key',
  type: 'apiKey',
}

export const PatchFileCommentsIdRequestBody = {
  content: {
    'multipart/form-data': { schema: type({ body: type('string').describe('Comment body.') }) },
  },
  required: true,
}
export const PatchGroupUsersIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'admin?': type('boolean').describe('Is the user a group administrator?'),
        group_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Group ID to add user to.',
        ),
        user_id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'User ID to add to group.',
        ),
      }),
    },
  },
  required: true,
}
export const PatchGroupsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'admin_ids?': type('string').describe(
          'A list of group admin user ids. If sent as a string, should be comma-delimited.',
        ),
        'name?': type('string').describe('Group name.'),
        'notes?': type('string').describe('Group notes.'),
        'user_ids?': type('string').describe(
          'A list of user ids. If sent as a string, should be comma-delimited.',
        ),
      }),
    },
  },
}
export const PatchProjectsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        global_access: type('string').describe(
          'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
        ),
      }),
    },
  },
  required: true,
}
export const PatchUserRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'allowed_ips?': type('string').describe(
          'A list of allowed IPs if applicable.  Newline delimited',
        ),
        'announcements_read?': type('boolean').describe(
          'Signifies that the user has read all the announcements in the UI.',
        ),
        'attachments_permission?': type('boolean').describe(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
        'authenticate_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Scheduled Date/Time at which user will be deactivated'),
        'authentication_method?': type(
          "'password' | 'unused_former_ldap' | 'sso' | 'none' | 'email_signup' | 'password_with_imported_hash'",
        ).describe('How is this user authenticated?'),
        'avatar_delete?': type('boolean').describe('If true, the avatar will be deleted.'),
        'avatar_file?': type('File').describe('An image file for your user avatar.'),
        'billing_permission?': type('boolean').describe(
          'Allow this user to perform operations on the account, payments, and invoices?',
        ),
        'bypass_inactive_disable?': type('boolean').describe(
          'Exempt this user from being disabled based on inactivity?',
        ),
        'bypass_site_allowed_ips?': type('boolean').describe(
          'Allow this user to skip site-wide IP blacklists?',
        ),
        'change_password?': type('string').describe(
          'Used for changing a password on an existing user.',
        ),
        'change_password_confirmation?': type('string').describe(
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
        ),
        'company?': type('string').describe("User's company"),
        'dav_permission?': type('boolean').describe('Can the user connect with WebDAV?'),
        'disabled?': type('boolean').describe(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
        'email?': type('string').describe("User's email."),
        'ftp_permission?': type('boolean').describe('Can the user access with FTP/FTPS?'),
        'grant_permission?': type('string').describe(
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
        ),
        'group_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Group ID to associate this user with.',
        ),
        'group_ids?': type('string').describe(
          'A list of group ids to associate this user with.  Comma delimited.',
        ),
        'header_text?': type('string').describe(
          'Text to display to the user in the header of the UI',
        ),
        'imported_password_hash?': type('string').describe(
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
        ),
        'language?': type('string').describe('Preferred language'),
        'name?': type('string').describe("User's full name"),
        'notes?': type('string').describe('Any internal notes on the user'),
        'notification_daily_send_time?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
        'office_integration_enabled?': type('boolean').describe(
          'Enable integration with Office for the web?',
        ),
        'password?': type('string').describe('User password.'),
        'password_confirmation?': type('string').describe(
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
        ),
        'password_validity_days?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Number of days to allow user to use the same password'),
        'receive_admin_alerts?': type('boolean').describe(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
        'require_2fa?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
          '2FA required setting',
        ),
        'require_password_change?': type('boolean').describe(
          'Is a password change required upon next user login?',
        ),
        'restapi_permission?': type('boolean').describe('Can this user access the REST API?'),
        'self_managed?': type('boolean').describe(
          "Does this user manage it's own credentials or is it a shared/bot user?",
        ),
        'sftp_permission?': type('boolean').describe('Can the user access with SFTP?'),
        'site_admin?': type('boolean').describe('Is the user an administrator for this site?'),
        'skip_welcome_screen?': type('boolean').describe('Skip Welcome page in the UI?'),
        'ssl_required?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
          'SSL required setting',
        ),
        'sso_strategy_id?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('SSO (Single Sign On) strategy ID for the user, if applicable.'),
        'subscribe_to_newsletter?': type('boolean').describe(
          'Is the user subscribed to the newsletter?',
        ),
        'time_zone?': type('string').describe('User time zone'),
        'user_root?': type('string').describe(
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        ),
        'username?': type('string').describe("User's username"),
      }),
    },
  },
}
export const PostApiKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'description?': type('string').describe('User-supplied description of API key.'),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('API Key expiration date'),
        'name?': type('string').describe('Internal name for the API Key.  For your use.'),
        'path?': type('string').describe('Folder path restriction for this api key.'),
        'permission_set?': type(
          "'none' | 'full' | 'desktop_app' | 'sync_app' | 'office_integration' | 'mobile_app'",
        ).describe(
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        ),
        'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "User ID.  Provide a value of `0` to operate the current session's user.",
        ),
      }),
    },
  },
}
export const PostClickwrapsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'body?': type('string').describe('Body text of Clickwrap (supports Markdown formatting).'),
        'name?': type('string').describe(
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        ),
        'use_with_bundles?': type("'none' | 'available' | 'require'").describe(
          'Use this Clickwrap for Bundles?',
        ),
        'use_with_inboxes?': type("'none' | 'available' | 'require'").describe(
          'Use this Clickwrap for Inboxes?',
        ),
        'use_with_users?': type("'none' | 'require'").describe(
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        ),
      }),
    },
  },
}
export const PostMessageCommentReactionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        emoji: type('string').describe('Emoji to react with.'),
        'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "User ID.  Provide a value of `0` to operate the current session's user.",
        ),
      }),
    },
  },
}
export const PostRemoteServersRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'aws_access_key?': type('string').describe('AWS Access Key.'),
        'aws_secret_key?': type('string').describe('AWS secret key.'),
        'azure_blob_storage_access_key?': type('string').describe('Azure Blob Storage secret key.'),
        'azure_blob_storage_account?': type('string').describe('Azure Blob Storage Account name'),
        'azure_blob_storage_container?': type('string').describe(
          'Azure Blob Storage Container name',
        ),
        'azure_blob_storage_sas_token?': type('string').describe(
          'Shared Access Signature (SAS) token',
        ),
        'azure_files_storage_access_key?': type('string').describe(
          'Azure File Storage access key.',
        ),
        'azure_files_storage_account?': type('string').describe('Azure File Storage Account name'),
        'azure_files_storage_sas_token?': type('string').describe(
          'Shared Access Signature (SAS) token',
        ),
        'azure_files_storage_share_name?': type('string').describe('Azure File Storage Share name'),
        'backblaze_b2_application_key?': type('string').describe(
          'Backblaze B2 Cloud Storage applicationKey.',
        ),
        'backblaze_b2_bucket?': type('string').describe('Backblaze B2 Cloud Storage Bucket name'),
        'backblaze_b2_key_id?': type('string').describe('Backblaze B2 Cloud Storage keyID.'),
        'backblaze_b2_s3_endpoint?': type('string').describe(
          'Backblaze B2 Cloud Storage S3 Endpoint',
        ),
        'enable_dedicated_ips?': type('boolean').describe(
          '`true` if remote server only accepts connections from dedicated IPs',
        ),
        'filebase_access_key?': type('string').describe('Filebase Access Key.'),
        'filebase_bucket?': type('string').describe('Filebase Bucket name'),
        'filebase_secret_key?': type('string').describe('Filebase secret key'),
        'files_agent_permission_set?': type("'read_write' | 'read_only' | 'write_only'").describe(
          'Local permissions for files agent. read_only, write_only, or read_write',
        ),
        'files_agent_root?': type('string').describe('Agent local root path'),
        'google_cloud_storage_bucket?': type('string').describe('Google Cloud Storage bucket name'),
        'google_cloud_storage_credentials_json?': type('string').describe(
          'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
        ),
        'google_cloud_storage_project_id?': type('string').describe('Google Cloud Project ID'),
        'hostname?': type('string').describe('Hostname or IP address'),
        'max_connections?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        ),
        'name?': type('string').describe('Internal name for your reference'),
        'one_drive_account_type?': type("'personal' | 'business_other'").describe(
          'Either personal or business_other account types',
        ),
        'password?': type('string').describe('Password if needed.'),
        'pin_to_site_region?': type('boolean').describe(
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        ),
        'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Port for remote server.  Not needed for S3.',
        ),
        'private_key?': type('string').describe('Private key if needed.'),
        'private_key_passphrase?': type('string').describe('Passphrase for private key if needed.'),
        'rackspace_api_key?': type('string').describe(
          'Rackspace API key from the Rackspace Cloud Control Panel.',
        ),
        'rackspace_container?': type('string').describe(
          'The name of the container (top level directory) where files will sync.',
        ),
        'rackspace_region?': type('string').describe(
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        ),
        'rackspace_username?': type('string').describe(
          'Rackspace username used to login to the Rackspace Cloud Control Panel.',
        ),
        'reset_authentication?': type('boolean').describe('Reset authenticated account'),
        's3_bucket?': type('string').describe('S3 bucket name'),
        's3_compatible_access_key?': type('string').describe('S3-compatible Access Key.'),
        's3_compatible_bucket?': type('string').describe('S3-compatible Bucket name'),
        's3_compatible_endpoint?': type('string').describe('S3-compatible endpoint'),
        's3_compatible_region?': type('string').describe('S3-compatible endpoint'),
        's3_compatible_secret_key?': type('string').describe('S3-compatible secret key'),
        's3_region?': type('string').describe('S3 region'),
        'server_certificate?': type("'require_match' | 'allow_any'").describe(
          'Remote server certificate',
        ),
        'server_host_key?': type('string').describe(
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        ),
        'server_type?': type
          .enumerated(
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
          )
          .describe('Remote server type.'),
        'ssl?': type("'if_available' | 'require' | 'require_implicit' | 'never'").describe(
          'Should we require SSL?',
        ),
        'ssl_certificate?': type('string').describe('SSL client certificate.'),
        'username?': type('string').describe('Remote server username.  Not needed for S3 buckets.'),
        'wasabi_access_key?': type('string').describe('Wasabi access key.'),
        'wasabi_bucket?': type('string').describe('Wasabi Bucket name'),
        'wasabi_region?': type('string').describe('Wasabi region'),
        'wasabi_secret_key?': type('string').describe('Wasabi secret key.'),
      }),
    },
  },
}
export const PostSftpHostKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'name?': type('string').describe('The friendly name of this SFTP Host Key.'),
        'private_key?': type('string').describe('The private key data.'),
      }),
    },
  },
}
export const PostSiteTestWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'action?': type('string').describe('action for test body'),
        'body?': type({}).describe('Additional body parameters.'),
        'encoding?': type('string').describe(
          'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
        ),
        'headers?': type({}).describe('Additional request headers.'),
        'method?': type('string').describe('HTTP method(GET or POST).'),
        url: type('string').describe('URL for testing the webhook.'),
      }),
    },
  },
  required: true,
}
export const PostUserPublicKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        public_key: type('string').describe('Actual contents of SSH key.'),
        title: type('string').describe('Internal reference for key.'),
        'user_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "User ID.  Provide a value of `0` to operate the current session's user.",
        ),
      }),
    },
  },
}

export const getActionNotificationExportResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      action_notification_export_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ActionNotificationExportResultEntitySchema).array()['~standard'] },
})

export const postActionNotificationExportsHandler = defineHandler({
  form: {
    '~standard': type({
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End date/time of export range.'),
      'query_folder?': type('string').describe(
        'Return notifications that were triggered by actions in this folder.',
      ),
      'query_message?': type('string').describe(
        'Error message associated with the request, if any.',
      ),
      'query_path?': type('string').describe(
        'Return notifications that were triggered by actions on this specific path.',
      ),
      'query_request_method?': type('string').describe(
        'The HTTP request method used by the webhook.',
      ),
      'query_request_url?': type('string').describe('The target webhook URL.'),
      'query_status?': type('string').describe(
        'The HTTP status returned from the server in response to the webhook request.',
      ),
      'query_success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
        ),
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start date/time of export range.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': ActionNotificationExportEntitySchema['~standard'] },
})

export const getActionNotificationExportsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ActionNotificationExportEntitySchema['~standard'] },
})

export const postActionWebhookFailuresIdRetryHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiKeyHandler = defineHandler({
  response: { '~standard': ApiKeyEntitySchema['~standard'] },
})

export const deleteApiKeyHandler = defineHandler({})

export const patchApiKeyHandler = defineHandler({
  form: {
    '~standard': type({
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('API Key expiration date'),
      'name?': type('string').describe('Internal name for the API Key.  For your use.'),
      'permission_set?': type(
        "'none' | 'full' | 'desktop_app' | 'sync_app' | 'office_integration' | 'mobile_app'",
      ).describe(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
    })['~standard'],
  },
  response: { '~standard': ApiKeyEntitySchema['~standard'] },
})

export const getApiKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ApiKeyEntitySchema).array()['~standard'] },
})

export const postApiKeysHandler = defineHandler({
  form: {
    '~standard': type({
      'description?': type('string').describe('User-supplied description of API key.'),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('API Key expiration date'),
      'name?': type('string').describe('Internal name for the API Key.  For your use.'),
      'path?': type('string').describe('Folder path restriction for this api key.'),
      'permission_set?': type(
        "'none' | 'full' | 'desktop_app' | 'sync_app' | 'office_integration' | 'mobile_app'",
      ).describe(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': ApiKeyEntitySchema['~standard'] },
})

export const getApiKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiKeyEntitySchema['~standard'] },
})

export const deleteApiKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchApiKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'description?': type('string').describe('User-supplied description of API key.'),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('API Key expiration date'),
      'name?': type('string').describe('Internal name for the API Key.  For your use.'),
      'permission_set?': type(
        "'none' | 'full' | 'desktop_app' | 'sync_app' | 'office_integration' | 'mobile_app'",
      ).describe(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
    })['~standard'],
  },
  response: { '~standard': ApiKeyEntitySchema['~standard'] },
})

export const getAppsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(AppEntitySchema).array()['~standard'] },
})

export const getAs2IncomingMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'as2_partner_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(As2IncomingMessageEntitySchema).array()['~standard'] },
})

export const getAs2OutgoingMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'as2_partner_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(As2OutgoingMessageEntitySchema).array()['~standard'] },
})

export const getAs2PartnersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(As2PartnerEntitySchema).array()['~standard'] },
})

export const postAs2PartnersHandler = defineHandler({
  form: {
    '~standard': type({
      as2_station_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Id of As2Station for this partner'),
      name: type('string').describe('AS2 Name'),
      public_certificate: 'string',
      'server_certificate?': type('string').describe('Remote server certificate security setting'),
      uri: type('string').describe('URL base for AS2 responses'),
    })['~standard'],
  },
  response: { '~standard': As2PartnerEntitySchema['~standard'] },
})

export const getAs2PartnersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': As2PartnerEntitySchema['~standard'] },
})

export const deleteAs2PartnersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchAs2PartnersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('AS2 Name'),
      'public_certificate?': 'string',
      'server_certificate?': type('string').describe('Remote server certificate security setting'),
      'uri?': type('string').describe('URL base for AS2 responses'),
    })['~standard'],
  },
  response: { '~standard': As2PartnerEntitySchema['~standard'] },
})

export const getAs2StationsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(As2StationEntitySchema).array()['~standard'] },
})

export const postAs2StationsHandler = defineHandler({
  form: {
    '~standard': type({
      name: type('string').describe('AS2 Name'),
      private_key: 'string',
      'private_key_password?': 'string',
      public_certificate: 'string',
    })['~standard'],
  },
  response: { '~standard': As2StationEntitySchema['~standard'] },
})

export const getAs2StationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': As2StationEntitySchema['~standard'] },
})

export const deleteAs2StationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchAs2StationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('AS2 Name'),
      'private_key?': 'string',
      'private_key_password?': 'string',
      'public_certificate?': 'string',
    })['~standard'],
  },
  response: { '~standard': As2StationEntitySchema['~standard'] },
})

export const getAutomationRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      automation_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(AutomationRunEntitySchema).array()['~standard'] },
})

export const getAutomationRunsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AutomationRunEntitySchema['~standard'] },
})

export const getAutomationsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'with_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'automation?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AutomationEntitySchema).array()['~standard'] },
})

export const postAutomationsHandler = defineHandler({
  form: {
    '~standard': type({
      automation: type(
        "'create_folder' | 'request_file' | 'request_move' | 'copy_newest_file' | 'delete_file' | 'copy_file' | 'move_file' | 'as2_send' | 'run_sync'",
      ).describe('Automation type'),
      'description?': type('string').describe('Description for the this Automation.'),
      'destination?': type('string').describe(
        'DEPRECATED: Destination Path. Use `destinations` instead.',
      ),
      'destination_replace_from?': type('string').describe(
        'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
      ),
      'destination_replace_to?': type('string').describe(
        'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
      ),
      'destinations?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'A list of String destination paths or Hash of folder_path and optional file_path.',
        ),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, this automation will not run.'),
      'group_ids?': type('string').describe(
        'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      ),
      'interval?': type('string').describe(
        'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
      ),
      'name?': type('string').describe('Name for this automation.'),
      'path?': type('string').describe('Path on which this Automation runs.  Supports globs.'),
      'schedule?': type({}).describe('Custom schedule for running this automation.'),
      'source?': type('string').describe('Source Path'),
      'sync_ids?': type('string').describe(
        'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      ),
      'trigger?': type(
        "'realtime' | 'daily' | 'custom_schedule' | 'webhook' | 'email' | 'action'",
      ).describe(
        'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
      ),
      'trigger_actions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
        ),
      'user_ids?': type('string').describe(
        'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      ),
      'value?': type({}).describe('A Hash of attributes specific to the automation type.'),
    })['~standard'],
  },
  response: { '~standard': AutomationEntitySchema['~standard'] },
})

export const getAutomationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AutomationEntitySchema['~standard'] },
})

export const deleteAutomationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchAutomationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'automation?': type(
        "'create_folder' | 'request_file' | 'request_move' | 'copy_newest_file' | 'delete_file' | 'copy_file' | 'move_file' | 'as2_send' | 'run_sync'",
      ).describe('Automation type'),
      'description?': type('string').describe('Description for the this Automation.'),
      'destination?': type('string').describe(
        'DEPRECATED: Destination Path. Use `destinations` instead.',
      ),
      'destination_replace_from?': type('string').describe(
        'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
      ),
      'destination_replace_to?': type('string').describe(
        'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
      ),
      'destinations?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'A list of String destination paths or Hash of folder_path and optional file_path.',
        ),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, this automation will not run.'),
      'group_ids?': type('string').describe(
        'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      ),
      'interval?': type('string').describe(
        'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
      ),
      'name?': type('string').describe('Name for this automation.'),
      'path?': type('string').describe('Path on which this Automation runs.  Supports globs.'),
      'schedule?': type({}).describe('Custom schedule for running this automation.'),
      'source?': type('string').describe('Source Path'),
      'sync_ids?': type('string').describe(
        'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      ),
      'trigger?': type(
        "'realtime' | 'daily' | 'custom_schedule' | 'webhook' | 'email' | 'action'",
      ).describe(
        'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
      ),
      'trigger_actions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
        ),
      'user_ids?': type('string').describe(
        'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
      ),
      'value?': type({}).describe('A Hash of attributes specific to the automation type.'),
    })['~standard'],
  },
  response: { '~standard': AutomationEntitySchema['~standard'] },
})

export const getBandwidthSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(BandwidthSnapshotEntitySchema).array()['~standard'] },
})

export const getBehaviorsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'behavior?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(BehaviorEntitySchema).array()['~standard'] },
})

export const postBehaviorsHandler = defineHandler({
  form: {
    '~standard': type({
      'attachment_file?': type('File').describe(
        'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
      ),
      behavior: type('string').describe('Behavior type.'),
      'description?': type('string').describe('Description for this behavior.'),
      'name?': type('string').describe('Name for this behavior.'),
      path: type('string').describe('Folder behaviors path.'),
      'value?': type('string').describe(
        'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
      ),
    })['~standard'],
  },
  response: { '~standard': BehaviorEntitySchema['~standard'] },
})

export const getBehaviorsFoldersPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'recursive?': 'string',
      'behavior?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(BehaviorEntitySchema).array()['~standard'] },
})

export const postBehaviorsWebhookTestHandler = defineHandler({
  form: {
    '~standard': type({
      'action?': type('string').describe('action for test body'),
      'body?': type({}).describe('Additional body parameters.'),
      'encoding?': type('string').describe(
        'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
      ),
      'headers?': type({}).describe('Additional request headers.'),
      'method?': type('string').describe('HTTP method(GET or POST).'),
      url: type('string').describe('URL for testing the webhook.'),
    })['~standard'],
  },
  response: { '~standard': StatusEntitySchema['~standard'] },
})

export const getBehaviorsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BehaviorEntitySchema['~standard'] },
})

export const deleteBehaviorsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchBehaviorsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'attachment_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, will delete the file stored in attachment'),
      'attachment_file?': type('File').describe(
        'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
      ),
      'behavior?': type('string').describe('Behavior type.'),
      'description?': type('string').describe('Description for this behavior.'),
      'name?': type('string').describe('Name for this behavior.'),
      'path?': type('string').describe('Folder behaviors path.'),
      'value?': type('string').describe(
        'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
      ),
    })['~standard'],
  },
  response: { '~standard': BehaviorEntitySchema['~standard'] },
})

export const getBundleDownloadsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'bundle_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bundle_registration_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BundleDownloadEntitySchema).array()['~standard'] },
})

export const getBundleNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bundle_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BundleNotificationEntitySchema).array()['~standard'] },
})

export const postBundleNotificationsHandler = defineHandler({
  form: {
    '~standard': type({
      bundle_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Bundle ID to notify on'),
      'notify_on_registration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers bundle notification when a registration action occurs for it.'),
      'notify_on_upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers bundle notification when a upload action occurs for it.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The id of the user to notify.'),
    })['~standard'],
  },
  response: { '~standard': BundleNotificationEntitySchema['~standard'] },
})

export const getBundleNotificationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BundleNotificationEntitySchema['~standard'] },
})

export const deleteBundleNotificationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchBundleNotificationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'notify_on_registration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers bundle notification when a registration action occurs for it.'),
      'notify_on_upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers bundle notification when a upload action occurs for it.'),
    })['~standard'],
  },
  response: { '~standard': BundleNotificationEntitySchema['~standard'] },
})

export const getBundleRecipientsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      bundle_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BundleRecipientEntitySchema).array()['~standard'] },
})

export const postBundleRecipientsHandler = defineHandler({
  form: {
    '~standard': type({
      bundle_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Bundle to share.'),
      'company?': type('string').describe('Company of recipient.'),
      'name?': type('string').describe('Name of recipient.'),
      'note?': type('string').describe('Note to include in email.'),
      recipient: type('string').describe('Email addresses to share this bundle with.'),
      'share_after_create?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Set to true to share the link with the recipient upon creation.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': BundleRecipientEntitySchema['~standard'] },
})

export const getBundleRegistrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'bundle_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(BundleRegistrationEntitySchema).array()['~standard'] },
})

export const getBundlesHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(BundleEntitySchema).array()['~standard'] },
})

export const postBundlesHandler = defineHandler({
  form: {
    '~standard': type({
      'clickwrap_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('ID of the clickwrap to use with this bundle.'),
      'code?': type('string').describe(
        'Bundle code.  This code forms the end part of the Public URL.',
      ),
      'description?': type('string').describe('Public description'),
      'dont_separate_submissions_by_folder?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
        ),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Bundle expiration date/time'),
      'form_field_set_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Id of Form Field Set to use with this bundle'),
      'inbox_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('ID of the associated inbox, if available.'),
      'max_uses?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximum number of times bundle can be accessed'),
      'note?': type('string').describe('Bundle internal note'),
      'password?': type('string').describe('Password for this bundle.'),
      'path_template?': type('string').describe(
        "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
      ),
      paths: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('A list of paths to include in this bundle.'),
      'permissions?': type(
        "'read' | 'write' | 'read_write' | 'full' | 'none' | 'preview_only'",
      ).describe('Permissions that apply to Folders in this Share Link.'),
      'preview_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Restrict users to previewing files only?'),
      'require_registration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Show a registration page that captures the downloader's name and email address?",
        ),
      'require_share_recipient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
        ),
      'send_email_receipt_to_uploader?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Send delivery receipt to the uploader. Note: For writable share only'),
      'skip_company?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('BundleRegistrations can be saved without providing company?'),
      'skip_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('BundleRegistrations can be saved without providing email?'),
      'skip_name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('BundleRegistrations can be saved without providing name?'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
      'watermark_attachment_file?': type('File').describe(
        'Preview watermark image applied to all bundle items.',
      ),
    })['~standard'],
  },
  response: { '~standard': BundleEntitySchema['~standard'] },
})

export const getBundlesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': BundleEntitySchema['~standard'] },
})

export const deleteBundlesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchBundlesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'clickwrap_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('ID of the clickwrap to use with this bundle.'),
      'code?': type('string').describe(
        'Bundle code.  This code forms the end part of the Public URL.',
      ),
      'description?': type('string').describe('Public description'),
      'dont_separate_submissions_by_folder?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
        ),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Bundle expiration date/time'),
      'form_field_set_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Id of Form Field Set to use with this bundle'),
      'inbox_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('ID of the associated inbox, if available.'),
      'max_uses?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximum number of times bundle can be accessed'),
      'note?': type('string').describe('Bundle internal note'),
      'password?': type('string').describe('Password for this bundle.'),
      'path_template?': type('string').describe(
        "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
      ),
      'paths?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('A list of paths to include in this bundle.'),
      'permissions?': type(
        "'read' | 'write' | 'read_write' | 'full' | 'none' | 'preview_only'",
      ).describe('Permissions that apply to Folders in this Share Link.'),
      'preview_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Restrict users to previewing files only?'),
      'require_registration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Show a registration page that captures the downloader's name and email address?",
        ),
      'require_share_recipient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
        ),
      'send_email_receipt_to_uploader?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Send delivery receipt to the uploader. Note: For writable share only'),
      'skip_company?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('BundleRegistrations can be saved without providing company?'),
      'skip_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('BundleRegistrations can be saved without providing email?'),
      'skip_name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('BundleRegistrations can be saved without providing name?'),
      'watermark_attachment_delete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, will delete the file stored in watermark_attachment'),
      'watermark_attachment_file?': type('File').describe(
        'Preview watermark image applied to all bundle items.',
      ),
    })['~standard'],
  },
  response: { '~standard': BundleEntitySchema['~standard'] },
})

export const postBundlesIdShareHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'note?': type('string').describe('Note to include in email.'),
      'recipients?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type({})).array(),
        )
        .describe('A list of recipients to share this bundle with. Required unless `to` is used.'),
      'to?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          'A list of email addresses to share this bundle with. Required unless `recipients` is used.',
        ),
    })['~standard'],
  },
})

export const getClickwrapsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ClickwrapEntitySchema).array()['~standard'] },
})

export const postClickwrapsHandler = defineHandler({
  form: {
    '~standard': type({
      'body?': type('string').describe('Body text of Clickwrap (supports Markdown formatting).'),
      'name?': type('string').describe(
        'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
      ),
      'use_with_bundles?': type("'none' | 'available' | 'require'").describe(
        'Use this Clickwrap for Bundles?',
      ),
      'use_with_inboxes?': type("'none' | 'available' | 'require'").describe(
        'Use this Clickwrap for Inboxes?',
      ),
      'use_with_users?': type("'none' | 'require'").describe(
        'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
      ),
    })['~standard'],
  },
  response: { '~standard': ClickwrapEntitySchema['~standard'] },
})

export const getClickwrapsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ClickwrapEntitySchema['~standard'] },
})

export const deleteClickwrapsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchClickwrapsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'body?': type('string').describe('Body text of Clickwrap (supports Markdown formatting).'),
      'name?': type('string').describe(
        'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
      ),
      'use_with_bundles?': type("'none' | 'available' | 'require'").describe(
        'Use this Clickwrap for Bundles?',
      ),
      'use_with_inboxes?': type("'none' | 'available' | 'require'").describe(
        'Use this Clickwrap for Inboxes?',
      ),
      'use_with_users?': type("'none' | 'require'").describe(
        'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
      ),
    })['~standard'],
  },
  response: { '~standard': ClickwrapEntitySchema['~standard'] },
})

export const getDnsRecordsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(DnsRecordEntitySchema).array()['~standard'] },
})

export const getExternalEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ExternalEventEntitySchema).array()['~standard'] },
})

export const postExternalEventsHandler = defineHandler({
  form: {
    '~standard': type({
      body: type('string').describe('Event body'),
      status: type(
        "'success' | 'failure' | 'partial_failure' | 'in_progress' | 'skipped'",
      ).describe('Status of event.'),
    })['~standard'],
  },
  response: { '~standard': ExternalEventEntitySchema['~standard'] },
})

export const getExternalEventsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ExternalEventEntitySchema['~standard'] },
})

export const postFileActionsBeginUploadPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Create parent directories if they do not exist?'),
      'part?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Part if uploading a part.'),
      'parts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('How many parts to fetch?'),
      'ref?': 'string',
      'restart?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('File byte offset to restart from.'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Total bytes of file being uploaded (include bytes being retained if appending/restarting).',
        ),
      'with_rename?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow file rename instead of overwrite?'),
    })['~standard'],
  },
  response: { '~standard': type(FileUploadPartEntitySchema).array()['~standard'] },
})

export const postFileActionsCopyPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  form: {
    '~standard': type({
      destination: type('string').describe('Copy destination path.'),
      'structure?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Copy structure only?'),
    })['~standard'],
  },
  response: { '~standard': FileActionEntitySchema['~standard'] },
})

export const getFileActionsMetadataPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'preview_size?': 'string',
      'with_previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'with_priority_color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FileEntitySchema['~standard'] },
})

export const postFileActionsMovePathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  form: {
    '~standard': type({ destination: type('string').describe('Move destination path.') })[
      '~standard'
    ],
  },
  response: { '~standard': FileActionEntitySchema['~standard'] },
})

export const postFileCommentReactionsHandler = defineHandler({
  form: {
    '~standard': type({
      emoji: type('string').describe('Emoji to react with.'),
      file_comment_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('ID of file comment to attach reaction to.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': FileCommentReactionEntitySchema['~standard'] },
})

export const deleteFileCommentReactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postFileCommentsHandler = defineHandler({
  form: {
    '~standard': type({
      body: type('string').describe('Comment body.'),
      path: type('string').describe('File path.'),
    })['~standard'],
  },
  response: { '~standard': FileCommentEntitySchema['~standard'] },
})

export const getFileCommentsFilesPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(FileCommentEntitySchema).array()['~standard'] },
})

export const deleteFileCommentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchFileCommentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: { '~standard': type({ body: type('string').describe('Comment body.') })['~standard'] },
  response: { '~standard': FileCommentEntitySchema['~standard'] },
})

export const getFileMigrationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': FileMigrationEntitySchema['~standard'] },
})

export const getFilesPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'action?': 'string',
      'preview_size?': 'string',
      'with_previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'with_priority_color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FileEntitySchema['~standard'] },
})

export const postFilesPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'action?': type('string').describe(
        'The action to perform.  Can be `append`, `attachment`, `end`, `upload`, `put`, or may not exist',
      ),
      'etags[etag]': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('etag identifier.'),
      'etags[part]': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        )
        .describe('Part number.'),
      'length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Length of file.'),
      'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Create parent directories if they do not exist?'),
      'part?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Part if uploading a part.'),
      'parts?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('How many parts to fetch?'),
      'provided_mtime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User provided modification time.'),
      'ref?': 'string',
      'restart?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('File byte offset to restart from.'),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Size of file.'),
      'structure?': type('string').describe('If copying folder, copy just the structure?'),
      'with_rename?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow file rename instead of overwrite?'),
    })['~standard'],
  },
  response: { '~standard': FileEntitySchema['~standard'] },
})

export const deleteFilesPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchFilesPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'priority_color?': type('string').describe('Priority/Bookmark color of file.'),
      'provided_mtime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Modified time of file.'),
    })['~standard'],
  },
  response: { '~standard': FileEntitySchema['~standard'] },
})

export const getFoldersPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filter?': 'string',
      'preview_size?': 'string',
      'search?': 'string',
      'search_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'with_previews?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'with_priority_color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(FileEntitySchema).array()['~standard'] },
})

export const postFoldersPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Create parent directories if they do not exist?'),
      'provided_mtime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('User provided modification time.'),
    })['~standard'],
  },
  response: { '~standard': FileEntitySchema['~standard'] },
})

export const getFormFieldSetsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(FormFieldSetEntitySchema).array()['~standard'] },
})

export const postFormFieldSetsHandler = defineHandler({
  form: {
    '~standard': type({
      'form_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'default_option?': type('string').describe(
              'Default option to be preselected in the dropdown or radio.',
            ),
            'field_type?': type('string').describe(
              'Type of field: text, text_area, dropdown, or radio',
            ),
            'help_text?': type('string').describe('Help text of field'),
            'id?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('Id of existing Form Field'),
            'label?': type('string').describe('Label of Field'),
            'options_for_select?': type('string').describe('List of options for dropdown or radio'),
            'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Is this a required field? (default true)'),
          }),
        ).array(),
      ),
      'skip_company?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip validating company'),
      'skip_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip validating form email'),
      'skip_name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip validating form name'),
      'title?': type('string').describe('Title to be displayed'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    }).describe('Create Form Field Set')['~standard'],
  },
  json: { '~standard': PostFormFieldSetsSchema['~standard'] },
  response: { '~standard': FormFieldSetEntitySchema['~standard'] },
})

export const getFormFieldSetsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': FormFieldSetEntitySchema['~standard'] },
})

export const deleteFormFieldSetsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchFormFieldSetsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'form_fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'default_option?': type('string').describe(
              'Default option to be preselected in the dropdown or radio.',
            ),
            'field_type?': type('string').describe(
              'Type of field: text, text_area, dropdown, or radio',
            ),
            'help_text?': type('string').describe('Help text of field'),
            'id?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe('Id of existing Form Field'),
            'label?': type('string').describe('Label of Field'),
            'options_for_select?': type('string').describe('List of options for dropdown or radio'),
            'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Is this a required field? (default true)'),
          }),
        ).array(),
      ),
      'skip_company?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip validating company'),
      'skip_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip validating form email'),
      'skip_name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip validating form name'),
      'title?': type('string').describe('Title to be displayed'),
    }).describe('Update Form Field Set')['~standard'],
  },
  json: { '~standard': PatchFormFieldSetsSchema['~standard'] },
  response: { '~standard': FormFieldSetEntitySchema['~standard'] },
})

export const getGroupUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GroupUserEntitySchema).array()['~standard'] },
})

export const postGroupUsersHandler = defineHandler({
  form: {
    '~standard': type({
      'admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user a group administrator?'),
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Group ID to add user to.'),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('User ID to add to group.'),
    })['~standard'],
  },
  response: { '~standard': GroupUserEntitySchema['~standard'] },
})

export const deleteGroupUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchGroupUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user a group administrator?'),
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Group ID to add user to.'),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('User ID to add to group.'),
    })['~standard'],
  },
  response: { '~standard': GroupUserEntitySchema['~standard'] },
})

export const getGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'ids?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(GroupEntitySchema).array()['~standard'] },
})

export const postGroupsHandler = defineHandler({
  form: {
    '~standard': type({
      'admin_ids?': type('string').describe(
        'A list of group admin user ids. If sent as a string, should be comma-delimited.',
      ),
      'name?': type('string').describe('Group name.'),
      'notes?': type('string').describe('Group notes.'),
      'user_ids?': type('string').describe(
        'A list of user ids. If sent as a string, should be comma-delimited.',
      ),
    })['~standard'],
  },
  response: { '~standard': GroupEntitySchema['~standard'] },
})

export const deleteGroupsGroupIdMembershipsUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchGroupsGroupIdMembershipsUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user a group administrator?'),
    })['~standard'],
  },
  response: { '~standard': GroupUserEntitySchema['~standard'] },
})

export const getGroupsGroupIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ group_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'path?': 'string',
      'user_id?': 'string',
      'include_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(PermissionEntitySchema).array()['~standard'] },
})

export const getGroupsGroupIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GroupUserEntitySchema).array()['~standard'] },
})

export const postGroupsGroupIdUsersHandler = defineHandler({
  param: {
    '~standard': type({
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'allowed_ips?': type('string').describe(
        'A list of allowed IPs if applicable.  Newline delimited',
      ),
      'announcements_read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Signifies that the user has read all the announcements in the UI.'),
      'attachments_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
      'authenticate_until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Scheduled Date/Time at which user will be deactivated'),
      'authentication_method?': type(
        "'password' | 'unused_former_ldap' | 'sso' | 'none' | 'email_signup' | 'password_with_imported_hash'",
      ).describe('How is this user authenticated?'),
      'avatar_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, the avatar will be deleted.'),
      'avatar_file?': type('File').describe('An image file for your user avatar.'),
      'billing_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow this user to perform operations on the account, payments, and invoices?'),
      'bypass_inactive_disable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Exempt this user from being disabled based on inactivity?'),
      'bypass_site_allowed_ips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow this user to skip site-wide IP blacklists?'),
      'change_password?': type('string').describe(
        'Used for changing a password on an existing user.',
      ),
      'change_password_confirmation?': type('string').describe(
        'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      ),
      'company?': type('string').describe("User's company"),
      'dav_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user connect with WebDAV?'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
      'email?': type('string').describe("User's email."),
      'ftp_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user access with FTP/FTPS?'),
      'grant_permission?': type('string').describe(
        'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      ),
      'group_ids?': type('string').describe(
        'A list of group ids to associate this user with.  Comma delimited.',
      ),
      'header_text?': type('string').describe(
        'Text to display to the user in the header of the UI',
      ),
      'imported_password_hash?': type('string').describe(
        "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      ),
      'language?': type('string').describe('Preferred language'),
      'name?': type('string').describe("User's full name"),
      'notes?': type('string').describe('Any internal notes on the user'),
      'notification_daily_send_time?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
      'office_integration_enabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Enable integration with Office for the web?'),
      'password?': type('string').describe('User password.'),
      'password_confirmation?': type('string').describe(
        'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      ),
      'password_validity_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Number of days to allow user to use the same password'),
      'receive_admin_alerts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
      'require_2fa?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
        '2FA required setting',
      ),
      'require_password_change?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is a password change required upon next user login?'),
      'restapi_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can this user access the REST API?'),
      'self_managed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Does this user manage it's own credentials or is it a shared/bot user?"),
      'sftp_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user access with SFTP?'),
      'site_admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user an administrator for this site?'),
      'skip_welcome_screen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip Welcome page in the UI?'),
      'ssl_required?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
        'SSL required setting',
      ),
      'sso_strategy_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('SSO (Single Sign On) strategy ID for the user, if applicable.'),
      'subscribe_to_newsletter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user subscribed to the newsletter?'),
      'time_zone?': type('string').describe('User time zone'),
      'user_root?': type('string').describe(
        'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
      ),
      'username?': type('string').describe("User's username"),
    })['~standard'],
  },
  response: { '~standard': UserEntitySchema['~standard'] },
})

export const getGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': GroupEntitySchema['~standard'] },
})

export const deleteGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchGroupsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'admin_ids?': type('string').describe(
        'A list of group admin user ids. If sent as a string, should be comma-delimited.',
      ),
      'name?': type('string').describe('Group name.'),
      'notes?': type('string').describe('Group notes.'),
      'user_ids?': type('string').describe(
        'A list of user ids. If sent as a string, should be comma-delimited.',
      ),
    })['~standard'],
  },
  response: { '~standard': GroupEntitySchema['~standard'] },
})

export const getHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'display?': 'string',
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ActionEntitySchema).array()['~standard'] },
})

export const getHistoryFilesPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'display?': 'string',
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ActionEntitySchema).array()['~standard'] },
})

export const getHistoryFoldersPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'display?': 'string',
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ActionEntitySchema).array()['~standard'] },
})

export const getHistoryLoginHandler = defineHandler({
  query: {
    '~standard': type({
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'display?': 'string',
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ActionEntitySchema).array()['~standard'] },
})

export const getHistoryUsersUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'display?': 'string',
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ActionEntitySchema).array()['~standard'] },
})

export const getHistoryExportResultsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      history_export_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(HistoryExportResultEntitySchema).array()['~standard'] },
})

export const postHistoryExportsHandler = defineHandler({
  form: {
    '~standard': type({
      'end_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End date/time of export range.'),
      'query_action?': type('string').describe(
        'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
      ),
      'query_destination?': type('string').describe(
        'Return results that are file moves with this path as destination.',
      ),
      'query_failure_type?': type('string').describe(
        'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
      ),
      'query_file_id?': type('string').describe(
        'Return results that are file actions related to the file indicated by this File ID',
      ),
      'query_folder?': type('string').describe(
        'Return results that are file actions related to files or folders inside this folder path.',
      ),
      'query_interface?': type('string').describe(
        'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
      ),
      'query_ip?': type('string').describe('Filter results by this IP address.'),
      'query_parent_id?': type('string').describe(
        'Return results that are file actions inside the parent folder specified by this folder ID',
      ),
      'query_path?': type('string').describe(
        'Return results that are file actions related to this path.',
      ),
      'query_src?': type('string').describe(
        'Return results that are file moves originating from this path.',
      ),
      'query_target_id?': type('string').describe(
        'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
      ),
      'query_target_name?': type('string').describe(
        'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
      ),
      'query_target_permission?': type('string').describe(
        'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
      ),
      'query_target_permission_set?': type('string').describe(
        'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
      ),
      'query_target_platform?': type('string').describe(
        'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
      ),
      'query_target_user_id?': type('string').describe(
        'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
      ),
      'query_target_username?': type('string').describe(
        'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
      ),
      'query_user_id?': type('string').describe(
        'Return results that are actions performed by the user indiciated by this User ID',
      ),
      'query_username?': type('string').describe('Filter results by this username.'),
      'start_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start date/time of export range.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': HistoryExportEntitySchema['~standard'] },
})

export const getHistoryExportsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HistoryExportEntitySchema['~standard'] },
})

export const getInboxRecipientsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      inbox_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(InboxRecipientEntitySchema).array()['~standard'] },
})

export const postInboxRecipientsHandler = defineHandler({
  form: {
    '~standard': type({
      'company?': type('string').describe('Company of recipient.'),
      inbox_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Inbox to share.'),
      'name?': type('string').describe('Name of recipient.'),
      'note?': type('string').describe('Note to include in email.'),
      recipient: type('string').describe('Email address to share this inbox with.'),
      'share_after_create?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Set to true to share the link with the recipient upon creation.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': InboxRecipientEntitySchema['~standard'] },
})

export const getInboxRegistrationsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'folder_behavior_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(InboxRegistrationEntitySchema).array()['~standard'] },
})

export const getInboxUploadsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'inbox_registration_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'inbox_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(InboxUploadEntitySchema).array()['~standard'] },
})

export const getInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(AccountLineItemEntitySchema).array()['~standard'] },
})

export const getInvoicesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AccountLineItemEntitySchema['~standard'] },
})

export const getIpAddressesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(IpAddressEntitySchema).array()['~standard'] },
})

export const getIpAddressesExavaultReservedHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(PublicIpAddressEntitySchema).array()['~standard'] },
})

export const getIpAddressesReservedHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(PublicIpAddressEntitySchema).array()['~standard'] },
})

export const getLocksPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'include_children?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(LockEntitySchema).array()['~standard'] },
})

export const postLocksPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'allow_access_by_any_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow lock to be updated by any user?'),
      'exclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is lock exclusive?'),
      'recursive?': type('string').describe('Does lock apply to subfolders?'),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Lock timeout length'),
    })['~standard'],
  },
  response: { '~standard': LockEntitySchema['~standard'] },
})

export const deleteLocksPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: { '~standard': type({ token: 'string' })['~standard'] },
})

export const getMessageCommentReactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      message_comment_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(MessageCommentReactionEntitySchema).array()['~standard'] },
})

export const postMessageCommentReactionsHandler = defineHandler({
  form: {
    '~standard': type({
      emoji: type('string').describe('Emoji to react with.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': MessageCommentReactionEntitySchema['~standard'] },
})

export const getMessageCommentReactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MessageCommentReactionEntitySchema['~standard'] },
})

export const deleteMessageCommentReactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getMessageCommentsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      message_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(MessageCommentEntitySchema).array()['~standard'] },
})

export const postMessageCommentsHandler = defineHandler({
  form: {
    '~standard': type({
      body: type('string').describe('Comment body.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': MessageCommentEntitySchema['~standard'] },
})

export const getMessageCommentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MessageCommentEntitySchema['~standard'] },
})

export const deleteMessageCommentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchMessageCommentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: { '~standard': type({ body: type('string').describe('Comment body.') })['~standard'] },
  response: { '~standard': MessageCommentEntitySchema['~standard'] },
})

export const getMessageReactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      message_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(MessageReactionEntitySchema).array()['~standard'] },
})

export const postMessageReactionsHandler = defineHandler({
  form: {
    '~standard': type({
      emoji: type('string').describe('Emoji to react with.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': MessageReactionEntitySchema['~standard'] },
})

export const getMessageReactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MessageReactionEntitySchema['~standard'] },
})

export const deleteMessageReactionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      project_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(MessageEntitySchema).array()['~standard'] },
})

export const postMessagesHandler = defineHandler({
  form: {
    '~standard': type({
      body: type('string').describe('Message body.'),
      project_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Project to which the message should be attached.'),
      subject: type('string').describe('Message subject.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': MessageEntitySchema['~standard'] },
})

export const getMessagesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MessageEntitySchema['~standard'] },
})

export const deleteMessagesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchMessagesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      body: type('string').describe('Message body.'),
      project_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Project to which the message should be attached.'),
      subject: type('string').describe('Message subject.'),
    })['~standard'],
  },
  response: { '~standard': MessageEntitySchema['~standard'] },
})

export const getNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'path?': 'string',
      'include_ancestors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(NotificationEntitySchema).array()['~standard'] },
})

export const postNotificationsHandler = defineHandler({
  form: {
    '~standard': type({
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The ID of the group to notify.  Provide `user_id`, `username` or `group_id`.'),
      'message?': type('string').describe('Custom message to include in notification emails.'),
      'notify_on_copy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
        ),
      'notify_on_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers notification when deleting files from this path'),
      'notify_on_download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers notification when downloading files from this path'),
      'notify_on_move?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers notification when moving files to this path'),
      'notify_on_upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers notification when uploading new files to this path'),
      'notify_user_actions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If `true` actions initiated by the user will still result in a notification'),
      'path?': type('string').describe('Path'),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If `true`, enable notifications for each subfolder in this path'),
      'send_interval?': type('string').describe(
        'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
      ),
      'trigger_by_share_recipients?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Notify when actions are performed by a share recipient?'),
      'triggering_filenames?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Array of filenames (possibly with wildcards) to match for action path'),
      'triggering_group_ids?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        )
        .describe('Only notify on actions made by a member of one of the specified groups'),
      'triggering_user_ids?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        )
        .describe('Only notify on actions made one of the specified users'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The id of the user to notify. Provide `user_id`, `username` or `group_id`.'),
      'username?': type('string').describe(
        'The username of the user to notify.  Provide `user_id`, `username` or `group_id`.',
      ),
    })['~standard'],
  },
  response: { '~standard': NotificationEntitySchema['~standard'] },
})

export const getNotificationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': NotificationEntitySchema['~standard'] },
})

export const deleteNotificationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchNotificationsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'message?': type('string').describe('Custom message to include in notification emails.'),
      'notify_on_copy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
        ),
      'notify_on_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers notification when deleting files from this path'),
      'notify_on_download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers notification when downloading files from this path'),
      'notify_on_move?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers notification when moving files to this path'),
      'notify_on_upload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Triggers notification when uploading new files to this path'),
      'notify_user_actions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If `true` actions initiated by the user will still result in a notification'),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If `true`, enable notifications for each subfolder in this path'),
      'send_interval?': type('string').describe(
        'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
      ),
      'trigger_by_share_recipients?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Notify when actions are performed by a share recipient?'),
      'triggering_filenames?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Array of filenames (possibly with wildcards) to match for action path'),
      'triggering_group_ids?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        )
        .describe('Only notify on actions made by a member of one of the specified groups'),
      'triggering_user_ids?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        )
        .describe('Only notify on actions made one of the specified users'),
    })['~standard'],
  },
  response: { '~standard': NotificationEntitySchema['~standard'] },
})

export const getPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(AccountLineItemEntitySchema).array()['~standard'] },
})

export const getPaymentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AccountLineItemEntitySchema['~standard'] },
})

export const getPermissionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'path?': 'string',
      'group_id?': 'string',
      'user_id?': 'string',
      'include_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(PermissionEntitySchema).array()['~standard'] },
})

export const postPermissionsHandler = defineHandler({
  form: {
    '~standard': type({
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Group ID'),
      'path?': type('string').describe('Folder path'),
      'permission?': type('string').describe(
        ' Permission type.  Can be `admin`, `full`, `readonly`, `writeonly`, `list`, or `history`',
      ),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Apply to subfolders recursively?'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('User ID.  Provide `username` or `user_id`'),
      'username?': type('string').describe('User username.  Provide `username` or `user_id`'),
    })['~standard'],
  },
  response: { '~standard': PermissionEntitySchema['~standard'] },
})

export const deletePermissionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getPrioritiesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      path: 'string',
    })['~standard'],
  },
  response: { '~standard': type(PriorityEntitySchema).array()['~standard'] },
})

export const getProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ProjectEntitySchema).array()['~standard'] },
})

export const postProjectsHandler = defineHandler({
  form: {
    '~standard': type({
      global_access: type('string').describe(
        'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
      ),
    })['~standard'],
  },
  response: { '~standard': ProjectEntitySchema['~standard'] },
})

export const getProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ProjectEntitySchema['~standard'] },
})

export const deleteProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchProjectsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      global_access: type('string').describe(
        'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
      ),
    })['~standard'],
  },
  response: { '~standard': ProjectEntitySchema['~standard'] },
})

export const getPublicKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(PublicKeyEntitySchema).array()['~standard'] },
})

export const postPublicKeysHandler = defineHandler({
  form: {
    '~standard': type({
      public_key: type('string').describe('Actual contents of SSH key.'),
      title: type('string').describe('Internal reference for key.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': PublicKeyEntitySchema['~standard'] },
})

export const getPublicKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PublicKeyEntitySchema['~standard'] },
})

export const deletePublicKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchPublicKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({ title: type('string').describe('Internal reference for key.') })[
      '~standard'
    ],
  },
  response: { '~standard': PublicKeyEntitySchema['~standard'] },
})

export const getRemoteBandwidthSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(RemoteBandwidthSnapshotEntitySchema).array()['~standard'] },
})

export const getRemoteServersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(RemoteServerEntitySchema).array()['~standard'] },
})

export const postRemoteServersHandler = defineHandler({
  form: {
    '~standard': type({
      'aws_access_key?': type('string').describe('AWS Access Key.'),
      'aws_secret_key?': type('string').describe('AWS secret key.'),
      'azure_blob_storage_access_key?': type('string').describe('Azure Blob Storage secret key.'),
      'azure_blob_storage_account?': type('string').describe('Azure Blob Storage Account name'),
      'azure_blob_storage_container?': type('string').describe('Azure Blob Storage Container name'),
      'azure_blob_storage_sas_token?': type('string').describe(
        'Shared Access Signature (SAS) token',
      ),
      'azure_files_storage_access_key?': type('string').describe('Azure File Storage access key.'),
      'azure_files_storage_account?': type('string').describe('Azure File Storage Account name'),
      'azure_files_storage_sas_token?': type('string').describe(
        'Shared Access Signature (SAS) token',
      ),
      'azure_files_storage_share_name?': type('string').describe('Azure File Storage Share name'),
      'backblaze_b2_application_key?': type('string').describe(
        'Backblaze B2 Cloud Storage applicationKey.',
      ),
      'backblaze_b2_bucket?': type('string').describe('Backblaze B2 Cloud Storage Bucket name'),
      'backblaze_b2_key_id?': type('string').describe('Backblaze B2 Cloud Storage keyID.'),
      'backblaze_b2_s3_endpoint?': type('string').describe(
        'Backblaze B2 Cloud Storage S3 Endpoint',
      ),
      'enable_dedicated_ips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('`true` if remote server only accepts connections from dedicated IPs'),
      'filebase_access_key?': type('string').describe('Filebase Access Key.'),
      'filebase_bucket?': type('string').describe('Filebase Bucket name'),
      'filebase_secret_key?': type('string').describe('Filebase secret key'),
      'files_agent_permission_set?': type("'read_write' | 'read_only' | 'write_only'").describe(
        'Local permissions for files agent. read_only, write_only, or read_write',
      ),
      'files_agent_root?': type('string').describe('Agent local root path'),
      'google_cloud_storage_bucket?': type('string').describe('Google Cloud Storage bucket name'),
      'google_cloud_storage_credentials_json?': type('string').describe(
        'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
      ),
      'google_cloud_storage_project_id?': type('string').describe('Google Cloud Project ID'),
      'hostname?': type('string').describe('Hostname or IP address'),
      'max_connections?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        ),
      'name?': type('string').describe('Internal name for your reference'),
      'one_drive_account_type?': type("'personal' | 'business_other'").describe(
        'Either personal or business_other account types',
      ),
      'password?': type('string').describe('Password if needed.'),
      'pin_to_site_region?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        ),
      'port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Port for remote server.  Not needed for S3.'),
      'private_key?': type('string').describe('Private key if needed.'),
      'private_key_passphrase?': type('string').describe('Passphrase for private key if needed.'),
      'rackspace_api_key?': type('string').describe(
        'Rackspace API key from the Rackspace Cloud Control Panel.',
      ),
      'rackspace_container?': type('string').describe(
        'The name of the container (top level directory) where files will sync.',
      ),
      'rackspace_region?': type('string').describe(
        'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
      ),
      'rackspace_username?': type('string').describe(
        'Rackspace username used to login to the Rackspace Cloud Control Panel.',
      ),
      'reset_authentication?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Reset authenticated account'),
      's3_bucket?': type('string').describe('S3 bucket name'),
      's3_compatible_access_key?': type('string').describe('S3-compatible Access Key.'),
      's3_compatible_bucket?': type('string').describe('S3-compatible Bucket name'),
      's3_compatible_endpoint?': type('string').describe('S3-compatible endpoint'),
      's3_compatible_region?': type('string').describe('S3-compatible endpoint'),
      's3_compatible_secret_key?': type('string').describe('S3-compatible secret key'),
      's3_region?': type('string').describe('S3 region'),
      'server_certificate?': type("'require_match' | 'allow_any'").describe(
        'Remote server certificate',
      ),
      'server_host_key?': type('string').describe(
        'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
      ),
      'server_type?': type
        .enumerated(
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
        )
        .describe('Remote server type.'),
      'ssl?': type("'if_available' | 'require' | 'require_implicit' | 'never'").describe(
        'Should we require SSL?',
      ),
      'ssl_certificate?': type('string').describe('SSL client certificate.'),
      'username?': type('string').describe('Remote server username.  Not needed for S3 buckets.'),
      'wasabi_access_key?': type('string').describe('Wasabi access key.'),
      'wasabi_bucket?': type('string').describe('Wasabi Bucket name'),
      'wasabi_region?': type('string').describe('Wasabi region'),
      'wasabi_secret_key?': type('string').describe('Wasabi secret key.'),
    })['~standard'],
  },
  response: { '~standard': RemoteServerEntitySchema['~standard'] },
})

export const getRemoteServersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RemoteServerEntitySchema['~standard'] },
})

export const deleteRemoteServersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchRemoteServersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'aws_access_key?': type('string').describe('AWS Access Key.'),
      'aws_secret_key?': type('string').describe('AWS secret key.'),
      'azure_blob_storage_access_key?': type('string').describe('Azure Blob Storage secret key.'),
      'azure_blob_storage_account?': type('string').describe('Azure Blob Storage Account name'),
      'azure_blob_storage_container?': type('string').describe('Azure Blob Storage Container name'),
      'azure_blob_storage_sas_token?': type('string').describe(
        'Shared Access Signature (SAS) token',
      ),
      'azure_files_storage_access_key?': type('string').describe('Azure File Storage access key.'),
      'azure_files_storage_account?': type('string').describe('Azure File Storage Account name'),
      'azure_files_storage_sas_token?': type('string').describe(
        'Shared Access Signature (SAS) token',
      ),
      'azure_files_storage_share_name?': type('string').describe('Azure File Storage Share name'),
      'backblaze_b2_application_key?': type('string').describe(
        'Backblaze B2 Cloud Storage applicationKey.',
      ),
      'backblaze_b2_bucket?': type('string').describe('Backblaze B2 Cloud Storage Bucket name'),
      'backblaze_b2_key_id?': type('string').describe('Backblaze B2 Cloud Storage keyID.'),
      'backblaze_b2_s3_endpoint?': type('string').describe(
        'Backblaze B2 Cloud Storage S3 Endpoint',
      ),
      'enable_dedicated_ips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('`true` if remote server only accepts connections from dedicated IPs'),
      'filebase_access_key?': type('string').describe('Filebase Access Key.'),
      'filebase_bucket?': type('string').describe('Filebase Bucket name'),
      'filebase_secret_key?': type('string').describe('Filebase secret key'),
      'files_agent_permission_set?': type("'read_write' | 'read_only' | 'write_only'").describe(
        'Local permissions for files agent. read_only, write_only, or read_write',
      ),
      'files_agent_root?': type('string').describe('Agent local root path'),
      'google_cloud_storage_bucket?': type('string').describe('Google Cloud Storage bucket name'),
      'google_cloud_storage_credentials_json?': type('string').describe(
        'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
      ),
      'google_cloud_storage_project_id?': type('string').describe('Google Cloud Project ID'),
      'hostname?': type('string').describe('Hostname or IP address'),
      'max_connections?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        ),
      'name?': type('string').describe('Internal name for your reference'),
      'one_drive_account_type?': type("'personal' | 'business_other'").describe(
        'Either personal or business_other account types',
      ),
      'password?': type('string').describe('Password if needed.'),
      'pin_to_site_region?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        ),
      'port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Port for remote server.  Not needed for S3.'),
      'private_key?': type('string').describe('Private key if needed.'),
      'private_key_passphrase?': type('string').describe('Passphrase for private key if needed.'),
      'rackspace_api_key?': type('string').describe(
        'Rackspace API key from the Rackspace Cloud Control Panel.',
      ),
      'rackspace_container?': type('string').describe(
        'The name of the container (top level directory) where files will sync.',
      ),
      'rackspace_region?': type('string').describe(
        'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
      ),
      'rackspace_username?': type('string').describe(
        'Rackspace username used to login to the Rackspace Cloud Control Panel.',
      ),
      'reset_authentication?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Reset authenticated account'),
      's3_bucket?': type('string').describe('S3 bucket name'),
      's3_compatible_access_key?': type('string').describe('S3-compatible Access Key.'),
      's3_compatible_bucket?': type('string').describe('S3-compatible Bucket name'),
      's3_compatible_endpoint?': type('string').describe('S3-compatible endpoint'),
      's3_compatible_region?': type('string').describe('S3-compatible endpoint'),
      's3_compatible_secret_key?': type('string').describe('S3-compatible secret key'),
      's3_region?': type('string').describe('S3 region'),
      'server_certificate?': type("'require_match' | 'allow_any'").describe(
        'Remote server certificate',
      ),
      'server_host_key?': type('string').describe(
        'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
      ),
      'server_type?': type
        .enumerated(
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
        )
        .describe('Remote server type.'),
      'ssl?': type("'if_available' | 'require' | 'require_implicit' | 'never'").describe(
        'Should we require SSL?',
      ),
      'ssl_certificate?': type('string').describe('SSL client certificate.'),
      'username?': type('string').describe('Remote server username.  Not needed for S3 buckets.'),
      'wasabi_access_key?': type('string').describe('Wasabi access key.'),
      'wasabi_bucket?': type('string').describe('Wasabi Bucket name'),
      'wasabi_region?': type('string').describe('Wasabi region'),
      'wasabi_secret_key?': type('string').describe('Wasabi secret key.'),
    })['~standard'],
  },
  response: { '~standard': RemoteServerEntitySchema['~standard'] },
})

export const getRemoteServersIdConfigurationFileHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RemoteServerConfigurationFileEntitySchema['~standard'] },
})

export const postRemoteServersIdConfigurationFileHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'api_token?': type('string').describe('Files Agent API Token'),
      'config_version?': type('string').describe('agent config version'),
      'hostname?': 'string',
      'permission_set?': 'string',
      'port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Incoming port for files agent connections'),
      'private_key?': type('string').describe('private key'),
      'public_key?': type('string').describe('public key'),
      'root?': type('string').describe('Agent local root path'),
      'server_host_key?': 'string',
      'status?': type('string').describe('either running or shutdown'),
      'subdomain?': 'string',
    })['~standard'],
  },
  response: { '~standard': RemoteServerConfigurationFileEntitySchema['~standard'] },
})

export const getRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'path?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RequestEntitySchema).array()['~standard'] },
})

export const postRequestsHandler = defineHandler({
  form: {
    '~standard': type({
      destination: type('string').describe('Destination filename (without extension) to request.'),
      'group_ids?': type('string').describe(
        'A list of group IDs to request the file from. If sent as a string, it should be comma-delimited.',
      ),
      path: type('string').describe('Folder path on which to request the file.'),
      'user_ids?': type('string').describe(
        'A list of user IDs to request the file from. If sent as a string, it should be comma-delimited.',
      ),
    })['~standard'],
  },
  response: { '~standard': RequestEntitySchema['~standard'] },
})

export const getRequestsFoldersPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(RequestEntitySchema).array()['~standard'] },
})

export const deleteRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postSessionsHandler = defineHandler({
  form: {
    '~standard': type({
      'otp?': type('string').describe(
        'If this user has a 2FA device, provide its OTP or code here.',
      ),
      'partial_session_id?': type('string').describe('Identifier for a partially-completed login'),
      'password?': type('string').describe('Password for sign in'),
      'username?': type('string').describe('Username to sign in as'),
    })['~standard'],
  },
  response: { '~standard': SessionEntitySchema['~standard'] },
})

export const deleteSessionsHandler = defineHandler({})

export const getSettingsChangesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(SettingsChangeEntitySchema).array()['~standard'] },
})

export const getSftpHostKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(SftpHostKeyEntitySchema).array()['~standard'] },
})

export const postSftpHostKeysHandler = defineHandler({
  form: {
    '~standard': type({
      'name?': type('string').describe('The friendly name of this SFTP Host Key.'),
      'private_key?': type('string').describe('The private key data.'),
    })['~standard'],
  },
  response: { '~standard': SftpHostKeyEntitySchema['~standard'] },
})

export const getSftpHostKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SftpHostKeyEntitySchema['~standard'] },
})

export const deleteSftpHostKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchSftpHostKeysIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('The friendly name of this SFTP Host Key.'),
      'private_key?': type('string').describe('The private key data.'),
    })['~standard'],
  },
  response: { '~standard': SftpHostKeyEntitySchema['~standard'] },
})

export const getSiteHandler = defineHandler({
  response: { '~standard': SiteEntitySchema['~standard'] },
})

export const patchSiteHandler = defineHandler({
  form: {
    '~standard': type({
      'active_sftp_host_key_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Id of the currently selected custom SFTP Host Key'),
      'allow_bundle_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Are manual Bundle names allowed?'),
      'allowed_2fa_method_bypass_for_ftp_sftp_dav?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
        ),
      'allowed_2fa_method_sms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is SMS two factor authentication allowed?'),
      'allowed_2fa_method_totp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is TOTP two factor authentication allowed?'),
      'allowed_2fa_method_u2f?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is U2F two factor authentication allowed?'),
      'allowed_2fa_method_webauthn?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is WebAuthn two factor authentication allowed?'),
      'allowed_2fa_method_yubi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is yubikey two factor authentication allowed?'),
      'allowed_countries?': type('string').describe(
        'Comma seperated list of allowed Country codes',
      ),
      'allowed_ips?': type('string').describe('List of allowed IP addresses'),
      'ask_about_overwrites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
        ),
      'bundle_activity_notifications?': type('string').describe(
        'Do Bundle owners receive activity notifications?',
      ),
      'bundle_expiration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Site-wide Bundle expiration in days'),
      'bundle_password_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Do Bundles require password protection?'),
      'bundle_registration_notifications?': type('string').describe(
        'Do Bundle owners receive registration notification?',
      ),
      'bundle_require_share_recipient?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Do Bundles require recipients for sharing?'),
      'bundle_upload_receipt_notifications?': type('string').describe(
        'Do Bundle uploaders receive upload confirmation notifications?',
      ),
      'bundle_watermark_attachment_delete?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, will delete the file stored in bundle_watermark_attachment'),
      'bundle_watermark_attachment_file?': 'File',
      'bundle_watermark_value?': type({}).describe(
        'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
      ),
      'color2_left?': type('string').describe('Page link and button color'),
      'color2_link?': type('string').describe('Top bar link color'),
      'color2_text?': type('string').describe('Page link and button color'),
      'color2_top?': type('string').describe('Top bar background color'),
      'color2_top_text?': type('string').describe('Top bar text color'),
      'custom_namespace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is this site using a custom namespace for users?'),
      'days_to_retain_backups?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Number of days to keep deleted files'),
      'default_time_zone?': type('string').describe('Site default time zone'),
      'desktop_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the desktop app enabled?'),
      'desktop_app_session_ip_pinning?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is desktop app session IP pinning enabled?'),
      'desktop_app_session_lifetime?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Desktop app session lifetime (in hours)'),
      'disable_2fa_with_delay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If set to true, we will begin the process of disabling 2FA on this site.'),
      'disable_files_certificate_generation?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
        ),
      'disable_password_reset?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is password reset disabled?'),
      'disable_users_from_inactivity_period_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'If greater than zero, users will unable to login if they do not show activity within this number of days.',
        ),
      'disallowed_countries?': type('string').describe(
        'Comma seperated list of disallowed Country codes',
      ),
      'domain?': type('string').describe('Custom domain'),
      'domain_hsts_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
        ),
      'domain_letsencrypt_chain?': type('string').describe(
        'Letsencrypt chain to use when registering SSL Certificate for domain.',
      ),
      'email?': type('string').describe('Main email for this site'),
      'folder_permissions_groups_only?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
        ),
      'ftp_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is FTP enabled?'),
      'icon128_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, will delete the file stored in icon128'),
      'icon128_file?': 'File',
      'icon16_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, will delete the file stored in icon16'),
      'icon16_file?': 'File',
      'icon32_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, will delete the file stored in icon32'),
      'icon32_file?': 'File',
      'icon48_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, will delete the file stored in icon48'),
      'icon48_file?': 'File',
      'immutable_files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Are files protected from modification?'),
      'include_password_in_welcome_email?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include password in emails to new users?'),
      'language?': type('string').describe('Site default language'),
      'ldap_base_dn?': type('string').describe('Base DN for looking up users in LDAP server'),
      'ldap_domain?': type('string').describe('Domain name that will be appended to usernames'),
      'ldap_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Main LDAP setting: is LDAP enabled?'),
      'ldap_group_action?': type('string').describe('Should we sync groups from LDAP server?'),
      'ldap_group_exclusion?': type('string').describe(
        'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
      ),
      'ldap_group_inclusion?': type('string').describe(
        'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
      ),
      'ldap_host?': type('string').describe('LDAP host'),
      'ldap_host_2?': type('string').describe('LDAP backup host'),
      'ldap_host_3?': type('string').describe('LDAP backup host'),
      'ldap_password_change?': type('string').describe('New LDAP password.'),
      'ldap_password_change_confirmation?': type('string').describe('Confirm new LDAP password.'),
      'ldap_port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('LDAP port'),
      'ldap_secure?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Use secure LDAP?'),
      'ldap_type?': type('string').describe('LDAP type'),
      'ldap_user_action?': type('string').describe('Should we sync users from LDAP server?'),
      'ldap_user_include_groups?': type('string').describe(
        'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
      ),
      'ldap_username?': type('string').describe('Username for signing in to LDAP server.'),
      'ldap_username_field?': type('string').describe('LDAP username field'),
      'login_help_text?': type('string').describe('Login help text'),
      'logo_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, will delete the file stored in logo'),
      'logo_file?': 'File',
      'max_prior_passwords?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Number of prior passwords to disallow'),
      'mobile_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the mobile app enabled?'),
      'mobile_app_session_ip_pinning?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is mobile app session IP pinning enabled?'),
      'mobile_app_session_lifetime?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Mobile app session lifetime (in hours)'),
      'motd_text?': type('string').describe(
        'A message to show users when they connect via FTP or SFTP.',
      ),
      'motd_use_for_ftp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Show message to users connecting via FTP'),
      'motd_use_for_sftp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Show message to users connecting via SFTP'),
      'name?': type('string').describe('Site name'),
      'non_sso_groups_allowed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
        ),
      'non_sso_users_allowed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
        ),
      'office_integration_available?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow users to use Office for the web?'),
      'office_integration_type?': type('string').describe(
        'Office integration application used to edit and view the MS Office documents',
      ),
      'opt_out_global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Use servers in the USA only?'),
      'overage_notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Notify site email of overages?'),
      'password_min_length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Shortest password length for users'),
      'password_require_letter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Require a letter in passwords?'),
      'password_require_mixed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Require lower and upper case letters in passwords?'),
      'password_require_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Require a number in passwords?'),
      'password_require_special?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Require special characters in password?'),
      'password_require_unbreached?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
        ),
      'password_requirements_apply_to_bundles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
        ),
      'password_validity_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Number of days password is valid'),
      'pin_all_remote_servers_to_site_region?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
        ),
      'reply_to_email?': type('string').describe('Reply-to email for this site'),
      'require_2fa?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Require two-factor authentication for all users?'),
      'require_2fa_user_type?': type('string').describe(
        'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
      ),
      'session_expiry?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Session expiry in hours'),
      'session_expiry_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Session expiry in minutes'),
      'session_pinned_by_ip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
        ),
      'sftp_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is SFTP enabled?'),
      'sftp_host_key_type?': type('string').describe('Sftp Host Key Type'),
      'sftp_insecure_ciphers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
        ),
      'sftp_user_root_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Use user FTP roots also for SFTP?'),
      'sharing_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow bundle creation'),
      'show_request_access_link?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Show request access link for users without access?  Currently unused.'),
      'site_footer?': type('string').describe('Custom site footer text'),
      'site_header?': type('string').describe('Custom site header text'),
      'smtp_address?': type('string').describe('SMTP server hostname or IP'),
      'smtp_authentication?': type('string').describe('SMTP server authentication type'),
      'smtp_from?': type('string').describe('From address to use when mailing through custom SMTP'),
      'smtp_password?': type('string').describe('Password for SMTP server.'),
      'smtp_port?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('SMTP server port'),
      'smtp_username?': type('string').describe('SMTP server username'),
      'ssl_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is SSL required?  Disabling this is insecure.'),
      'subdomain?': type('string').describe('Site subdomain'),
      'tls_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.'),
      'uploads_via_email_authentication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?'),
      'use_provided_modified_at?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow uploaders to set `provided_modified_at` for uploaded files?'),
      'user_lockout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Will users be locked out after incorrect login attempts?'),
      'user_lockout_lock_period?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('How many hours to lock user out for failed password?'),
      'user_lockout_tries?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Number of login tries within `user_lockout_within` hours before users are locked out',
        ),
      'user_lockout_within?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Number of hours for user lockout window'),
      'user_requests_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Enable User Requests feature'),
      'user_requests_notify_admins?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Send email to site admins when a user request is received?'),
      'welcome_custom_text?': type('string').describe('Custom text send in user welcome email'),
      'welcome_email_cc?': type('string').describe(
        'Include this email in welcome emails if enabled',
      ),
      'welcome_email_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Will the welcome email be sent to new users?'),
      'welcome_email_subject?': type('string').describe(
        'Include this email subject in welcome emails if enabled',
      ),
      'welcome_screen?': type('string').describe('Does the welcome screen appear?'),
      'windows_mode_ftp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Does FTP user Windows emulation mode?'),
    })['~standard'],
  },
  response: { '~standard': SiteEntitySchema['~standard'] },
})

export const getSiteApiKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ApiKeyEntitySchema).array()['~standard'] },
})

export const postSiteApiKeysHandler = defineHandler({
  form: {
    '~standard': type({
      'description?': type('string').describe('User-supplied description of API key.'),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('API Key expiration date'),
      'name?': type('string').describe('Internal name for the API Key.  For your use.'),
      'path?': type('string').describe('Folder path restriction for this api key.'),
      'permission_set?': type(
        "'none' | 'full' | 'desktop_app' | 'sync_app' | 'office_integration' | 'mobile_app'",
      ).describe(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': ApiKeyEntitySchema['~standard'] },
})

export const getSiteDnsRecordsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(DnsRecordEntitySchema).array()['~standard'] },
})

export const getSiteIpAddressesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(IpAddressEntitySchema).array()['~standard'] },
})

export const postSiteTestWebhookHandler = defineHandler({
  form: {
    '~standard': type({
      'action?': type('string').describe('action for test body'),
      'body?': type({}).describe('Additional body parameters.'),
      'encoding?': type('string').describe(
        'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
      ),
      'headers?': type({}).describe('Additional request headers.'),
      'method?': type('string').describe('HTTP method(GET or POST).'),
      url: type('string').describe('URL for testing the webhook.'),
    })['~standard'],
  },
  response: { '~standard': StatusEntitySchema['~standard'] },
})

export const getSiteUsageHandler = defineHandler({
  response: { '~standard': UsageSnapshotEntitySchema['~standard'] },
})

export const getSsoStrategiesHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(SsoStrategyEntitySchema).array()['~standard'] },
})

export const getSsoStrategiesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': SsoStrategyEntitySchema['~standard'] },
})

export const postSsoStrategiesIdSyncHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getStylesPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  response: { '~standard': StyleEntitySchema['~standard'] },
})

export const deleteStylesPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
})

export const patchStylesPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  form: {
    '~standard': type({ file: type('File').describe('Logo for custom branding.') })['~standard'],
  },
  response: { '~standard': StyleEntitySchema['~standard'] },
})

export const getUsageDailySnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(UsageDailySnapshotEntitySchema).array()['~standard'] },
})

export const getUsageSnapshotsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UsageSnapshotEntitySchema).array()['~standard'] },
})

export const patchUserHandler = defineHandler({
  form: {
    '~standard': type({
      'allowed_ips?': type('string').describe(
        'A list of allowed IPs if applicable.  Newline delimited',
      ),
      'announcements_read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Signifies that the user has read all the announcements in the UI.'),
      'attachments_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
      'authenticate_until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Scheduled Date/Time at which user will be deactivated'),
      'authentication_method?': type(
        "'password' | 'unused_former_ldap' | 'sso' | 'none' | 'email_signup' | 'password_with_imported_hash'",
      ).describe('How is this user authenticated?'),
      'avatar_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, the avatar will be deleted.'),
      'avatar_file?': type('File').describe('An image file for your user avatar.'),
      'billing_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow this user to perform operations on the account, payments, and invoices?'),
      'bypass_inactive_disable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Exempt this user from being disabled based on inactivity?'),
      'bypass_site_allowed_ips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow this user to skip site-wide IP blacklists?'),
      'change_password?': type('string').describe(
        'Used for changing a password on an existing user.',
      ),
      'change_password_confirmation?': type('string').describe(
        'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      ),
      'company?': type('string').describe("User's company"),
      'dav_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user connect with WebDAV?'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
      'email?': type('string').describe("User's email."),
      'ftp_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user access with FTP/FTPS?'),
      'grant_permission?': type('string').describe(
        'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      ),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Group ID to associate this user with.'),
      'group_ids?': type('string').describe(
        'A list of group ids to associate this user with.  Comma delimited.',
      ),
      'header_text?': type('string').describe(
        'Text to display to the user in the header of the UI',
      ),
      'imported_password_hash?': type('string').describe(
        "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      ),
      'language?': type('string').describe('Preferred language'),
      'name?': type('string').describe("User's full name"),
      'notes?': type('string').describe('Any internal notes on the user'),
      'notification_daily_send_time?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
      'office_integration_enabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Enable integration with Office for the web?'),
      'password?': type('string').describe('User password.'),
      'password_confirmation?': type('string').describe(
        'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      ),
      'password_validity_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Number of days to allow user to use the same password'),
      'receive_admin_alerts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
      'require_2fa?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
        '2FA required setting',
      ),
      'require_password_change?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is a password change required upon next user login?'),
      'restapi_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can this user access the REST API?'),
      'self_managed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Does this user manage it's own credentials or is it a shared/bot user?"),
      'sftp_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user access with SFTP?'),
      'site_admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user an administrator for this site?'),
      'skip_welcome_screen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip Welcome page in the UI?'),
      'ssl_required?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
        'SSL required setting',
      ),
      'sso_strategy_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('SSO (Single Sign On) strategy ID for the user, if applicable.'),
      'subscribe_to_newsletter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user subscribed to the newsletter?'),
      'time_zone?': type('string').describe('User time zone'),
      'user_root?': type('string').describe(
        'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
      ),
      'username?': type('string').describe("User's username"),
    })['~standard'],
  },
  response: { '~standard': UserEntitySchema['~standard'] },
})

export const getUserApiKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ApiKeyEntitySchema).array()['~standard'] },
})

export const postUserApiKeysHandler = defineHandler({
  form: {
    '~standard': type({
      'description?': type('string').describe('User-supplied description of API key.'),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('API Key expiration date'),
      'name?': type('string').describe('Internal name for the API Key.  For your use.'),
      'path?': type('string').describe('Folder path restriction for this api key.'),
      'permission_set?': type(
        "'none' | 'full' | 'desktop_app' | 'sync_app' | 'office_integration' | 'mobile_app'",
      ).describe(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': ApiKeyEntitySchema['~standard'] },
})

export const getUserGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GroupUserEntitySchema).array()['~standard'] },
})

export const getUserPublicKeysHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(PublicKeyEntitySchema).array()['~standard'] },
})

export const postUserPublicKeysHandler = defineHandler({
  form: {
    '~standard': type({
      public_key: type('string').describe('Actual contents of SSH key.'),
      title: type('string').describe('Internal reference for key.'),
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe("User ID.  Provide a value of `0` to operate the current session's user."),
    })['~standard'],
  },
  response: { '~standard': PublicKeyEntitySchema['~standard'] },
})

export const getUserCipherUsesHandler = defineHandler({
  query: {
    '~standard': type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserCipherUseEntitySchema).array()['~standard'] },
})

export const getUserRequestsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserRequestEntitySchema).array()['~standard'] },
})

export const postUserRequestsHandler = defineHandler({
  form: {
    '~standard': type({
      details: type('string').describe('Details of the user request'),
      email: type('string').describe('Email of user requested'),
      name: type('string').describe('Name of user requested'),
    })['~standard'],
  },
  response: { '~standard': UserRequestEntitySchema['~standard'] },
})

export const getUserRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UserRequestEntitySchema['~standard'] },
})

export const deleteUserRequestsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'ids?': 'string',
      'q[username]?': 'string',
      'q[email]?': 'string',
      'q[notes]?': 'string',
      'q[admin]?': 'string',
      'q[allowed_ips]?': 'string',
      'q[password_validity_days]?': 'string',
      'q[ssl_required]?': 'string',
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserEntitySchema).array()['~standard'] },
})

export const postUsersHandler = defineHandler({
  form: {
    '~standard': type({
      'allowed_ips?': type('string').describe(
        'A list of allowed IPs if applicable.  Newline delimited',
      ),
      'announcements_read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Signifies that the user has read all the announcements in the UI.'),
      'attachments_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
      'authenticate_until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Scheduled Date/Time at which user will be deactivated'),
      'authentication_method?': type(
        "'password' | 'unused_former_ldap' | 'sso' | 'none' | 'email_signup' | 'password_with_imported_hash'",
      ).describe('How is this user authenticated?'),
      'avatar_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, the avatar will be deleted.'),
      'avatar_file?': type('File').describe('An image file for your user avatar.'),
      'billing_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow this user to perform operations on the account, payments, and invoices?'),
      'bypass_inactive_disable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Exempt this user from being disabled based on inactivity?'),
      'bypass_site_allowed_ips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow this user to skip site-wide IP blacklists?'),
      'change_password?': type('string').describe(
        'Used for changing a password on an existing user.',
      ),
      'change_password_confirmation?': type('string').describe(
        'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      ),
      'company?': type('string').describe("User's company"),
      'dav_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user connect with WebDAV?'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
      'email?': type('string').describe("User's email."),
      'ftp_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user access with FTP/FTPS?'),
      'grant_permission?': type('string').describe(
        'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      ),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Group ID to associate this user with.'),
      'group_ids?': type('string').describe(
        'A list of group ids to associate this user with.  Comma delimited.',
      ),
      'header_text?': type('string').describe(
        'Text to display to the user in the header of the UI',
      ),
      'imported_password_hash?': type('string').describe(
        "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      ),
      'language?': type('string').describe('Preferred language'),
      'name?': type('string').describe("User's full name"),
      'notes?': type('string').describe('Any internal notes on the user'),
      'notification_daily_send_time?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
      'office_integration_enabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Enable integration with Office for the web?'),
      'password?': type('string').describe('User password.'),
      'password_confirmation?': type('string').describe(
        'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      ),
      'password_validity_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Number of days to allow user to use the same password'),
      'receive_admin_alerts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
      'require_2fa?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
        '2FA required setting',
      ),
      'require_password_change?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is a password change required upon next user login?'),
      'restapi_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can this user access the REST API?'),
      'self_managed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Does this user manage it's own credentials or is it a shared/bot user?"),
      'sftp_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user access with SFTP?'),
      'site_admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user an administrator for this site?'),
      'skip_welcome_screen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip Welcome page in the UI?'),
      'ssl_required?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
        'SSL required setting',
      ),
      'sso_strategy_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('SSO (Single Sign On) strategy ID for the user, if applicable.'),
      'subscribe_to_newsletter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user subscribed to the newsletter?'),
      'time_zone?': type('string').describe('User time zone'),
      'user_root?': type('string').describe(
        'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
      ),
      'username?': type('string').describe("User's username"),
    })['~standard'],
  },
  response: { '~standard': UserEntitySchema['~standard'] },
})

export const getUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UserEntitySchema['~standard'] },
})

export const deleteUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const patchUsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'allowed_ips?': type('string').describe(
        'A list of allowed IPs if applicable.  Newline delimited',
      ),
      'announcements_read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Signifies that the user has read all the announcements in the UI.'),
      'attachments_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
      'authenticate_until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Scheduled Date/Time at which user will be deactivated'),
      'authentication_method?': type(
        "'password' | 'unused_former_ldap' | 'sso' | 'none' | 'email_signup' | 'password_with_imported_hash'",
      ).describe('How is this user authenticated?'),
      'avatar_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('If true, the avatar will be deleted.'),
      'avatar_file?': type('File').describe('An image file for your user avatar.'),
      'billing_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow this user to perform operations on the account, payments, and invoices?'),
      'bypass_inactive_disable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Exempt this user from being disabled based on inactivity?'),
      'bypass_site_allowed_ips?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Allow this user to skip site-wide IP blacklists?'),
      'change_password?': type('string').describe(
        'Used for changing a password on an existing user.',
      ),
      'change_password_confirmation?': type('string').describe(
        'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      ),
      'company?': type('string').describe("User's company"),
      'dav_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user connect with WebDAV?'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
      'email?': type('string').describe("User's email."),
      'ftp_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user access with FTP/FTPS?'),
      'grant_permission?': type('string').describe(
        'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      ),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Group ID to associate this user with.'),
      'group_ids?': type('string').describe(
        'A list of group ids to associate this user with.  Comma delimited.',
      ),
      'header_text?': type('string').describe(
        'Text to display to the user in the header of the UI',
      ),
      'imported_password_hash?': type('string').describe(
        "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      ),
      'language?': type('string').describe('Preferred language'),
      'name?': type('string').describe("User's full name"),
      'notes?': type('string').describe('Any internal notes on the user'),
      'notification_daily_send_time?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
      'office_integration_enabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Enable integration with Office for the web?'),
      'password?': type('string').describe('User password.'),
      'password_confirmation?': type('string').describe(
        'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      ),
      'password_validity_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Number of days to allow user to use the same password'),
      'receive_admin_alerts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
      'require_2fa?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
        '2FA required setting',
      ),
      'require_password_change?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is a password change required upon next user login?'),
      'restapi_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can this user access the REST API?'),
      'self_managed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Does this user manage it's own credentials or is it a shared/bot user?"),
      'sftp_permission?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Can the user access with SFTP?'),
      'site_admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user an administrator for this site?'),
      'skip_welcome_screen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Skip Welcome page in the UI?'),
      'ssl_required?': type("'use_system_setting' | 'always_require' | 'never_require'").describe(
        'SSL required setting',
      ),
      'sso_strategy_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('SSO (Single Sign On) strategy ID for the user, if applicable.'),
      'subscribe_to_newsletter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Is the user subscribed to the newsletter?'),
      'time_zone?': type('string').describe('User time zone'),
      'user_root?': type('string').describe(
        'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
      ),
      'username?': type('string').describe("User's username"),
    })['~standard'],
  },
  response: { '~standard': UserEntitySchema['~standard'] },
})

export const postUsersId2faResetHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postUsersIdResendWelcomeEmailHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postUsersIdUnlockHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getUsersUserIdApiKeysHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    })['~standard'],
  },
  response: { '~standard': type(ApiKeyEntitySchema).array()['~standard'] },
})

export const postUsersUserIdApiKeysHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'description?': type('string').describe('User-supplied description of API key.'),
      'expires_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('API Key expiration date'),
      'name?': type('string').describe('Internal name for the API Key.  For your use.'),
      'path?': type('string').describe('Folder path restriction for this api key.'),
      'permission_set?': type(
        "'none' | 'full' | 'desktop_app' | 'sync_app' | 'office_integration' | 'mobile_app'",
      ).describe(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
    })['~standard'],
  },
  response: { '~standard': ApiKeyEntitySchema['~standard'] },
})

export const getUsersUserIdCipherUsesHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(UserCipherUseEntitySchema).array()['~standard'] },
})

export const getUsersUserIdGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(GroupUserEntitySchema).array()['~standard'] },
})

export const getUsersUserIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'path?': 'string',
      'group_id?': 'string',
      'include_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(PermissionEntitySchema).array()['~standard'] },
})

export const getUsersUserIdPublicKeysHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(PublicKeyEntitySchema).array()['~standard'] },
})

export const postUsersUserIdPublicKeysHandler = defineHandler({
  param: {
    '~standard': type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      public_key: type('string').describe('Actual contents of SSH key.'),
      title: type('string').describe('Internal reference for key.'),
    })['~standard'],
  },
  response: { '~standard': PublicKeyEntitySchema['~standard'] },
})

export const postWebhookTestsHandler = defineHandler({
  form: {
    '~standard': type({
      'action?': type('string').describe('action for test body'),
      'body?': type({}).describe('Additional body parameters.'),
      'encoding?': type('string').describe(
        'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
      ),
      'file_as_body?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Send the file data as the request body?'),
      'file_form_field?': type('string').describe(
        'Send the file data as a named parameter in the request POST body',
      ),
      'headers?': type({}).describe('Additional request headers.'),
      'method?': type('string').describe('HTTP method(GET or POST).'),
      'raw_body?': type('string').describe('raw body text'),
      url: type('string').describe('URL for testing the webhook.'),
    })['~standard'],
  },
  response: { '~standard': WebhookTestEntitySchema['~standard'] },
})
