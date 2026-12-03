import { t } from 'elysia'

export const InvoiceLineItemEntitySchema = t.Object({
  amount: t.Optional(
    t.Number({ format: 'double', example: 1, description: 'Invoice line item amount' }),
  ),
  created_at: t.Optional(
    t.Date({
      example: '2000-01-01T01:00:00Z',
      description: 'Invoice line item created at date/time',
    }),
  ),
  description: t.Optional(
    t.String({
      example: 'Service from 2019-01-01 through 2019-12-31',
      description: 'Invoice line item description',
    }),
  ),
  plan: t.Optional(t.String({ example: 'Premier', description: 'Plan name' })),
  service_end_at: t.Optional(
    t.Date({
      example: '2000-01-01T01:00:00Z',
      description: 'Invoice line item service end date/time',
    }),
  ),
  service_start_at: t.Optional(
    t.Date({
      example: '2000-01-01T01:00:00Z',
      description: 'Invoice line item service start date/time',
    }),
  ),
  site: t.Optional(t.String({ example: 'My site', description: 'Site name' })),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { example: 'invoice', description: 'Invoice line item type', default: undefined },
    ),
  ),
  updated_at: t.Optional(
    t.Date({ example: '2000-01-01T01:00:00Z', description: 'Invoice line item updated date/time' }),
  ),
})

export const PaymentLineItemEntitySchema = t.Object({
  amount: t.Optional(
    t.Number({ format: 'double', example: 1, description: 'Payment line item amount' }),
  ),
  created_at: t.Optional(
    t.Date({
      example: '2000-01-01T01:00:00Z',
      description: 'Payment line item created at date/time',
    }),
  ),
  invoice_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'Invoice ID',
    }),
  ),
  payment_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'Payment ID',
    }),
  ),
})

export const AccountLineItemEntitySchema = t.Object(
  {
    amount: t.Optional(t.Number({ format: 'double', example: 1, description: 'Line item amount' })),
    balance: t.Optional(
      t.Number({ format: 'double', example: 1, description: 'Line item balance' }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Line item created at' }),
    ),
    currency: t.Optional(t.String({ example: 'USD', description: 'Line item currency' })),
    download_uri: t.Optional(
      t.String({ example: 'https://url...', description: 'Line item download uri' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Line item Id',
      }),
    ),
    invoice_line_items: t.Optional(
      t.Array(InvoiceLineItemEntitySchema, {
        example: [null],
        description: 'Associated invoice line items',
      }),
    ),
    method: t.Optional(t.String({ example: 'paypal', description: 'Line item payment method' })),
    payment_line_items: t.Optional(
      t.Array(PaymentLineItemEntitySchema, {
        example: [null],
        description: 'Associated payment line items',
      }),
    ),
    payment_reversed_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'Date/time payment was reversed if applicable',
      }),
    ),
    payment_type: t.Optional(
      t.String({ example: 'example', description: 'Type of payment if applicable' }),
    ),
    site_name: t.Optional(
      t.String({ example: 'My Site', description: 'Site name this line item is for' }),
    ),
    type: t.Optional(
      t.String({ example: 'invoice', description: 'Type of line item, either payment or invoice' }),
    ),
    updated_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Line item updated at' }),
    ),
  },
  { description: 'List Payments' },
)

export const ActionEntitySchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'create', description: 'Type of action', default: undefined },
      ),
    ),
    destination: t.Optional(
      t.String({
        example: '/to_path',
        description: 'The destination path for this action, if applicable',
      }),
    ),
    display: t.Optional(
      t.String({
        example: 'Actual text of the action here.',
        description: 'Friendly displayed output',
      }),
    ),
    failure_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'none',
          description:
            'Failure type.  If action was a user login or session failure, why did it fail?',
          default: undefined,
        },
      ),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Action ID',
      }),
    ),
    interface: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'web',
          description: 'Interface on which this action occurred.',
          default: undefined,
        },
      ),
    ),
    ip: t.Optional(
      t.String({
        example: '192.283.128.182',
        description: 'IP Address that performed this action',
      }),
    ),
    path: t.Optional(t.String({ example: 'path', description: 'Path' })),
    source: t.Optional(
      t.String({
        example: '/from_path',
        description: 'The source path for this action, if applicable',
      }),
    ),
    targets: t.Optional(
      t.Array(t.Object({}, { example: [] }), { example: [], description: 'Targets' }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'User ID',
      }),
    ),
    username: t.Optional(t.String({ example: 'user', description: 'Username' })),
    when: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Action occurrence date/time' }),
    ),
  },
  { description: 'List site full action history.' },
)

export const ActionNotificationExportEntitySchema = t.Object(
  {
    end_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'End date/time of export range.' }),
    ),
    export_version: t.Optional(
      t.String({
        example: 'example',
        description: 'Version of the underlying records for the export.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'History Export ID',
      }),
    ),
    query_folder: t.Optional(
      t.String({
        example: 'MyFolder',
        description: 'Return notifications that were triggered by actions in this folder.',
      }),
    ),
    query_message: t.Optional(
      t.String({
        example: 'Connection Refused',
        description: 'Error message associated with the request, if any.',
      }),
    ),
    query_path: t.Optional(
      t.String({
        example: 'MyFile.txt',
        description: 'Return notifications that were triggered by actions on this specific path.',
      }),
    ),
    query_request_method: t.Optional(
      t.String({ example: 'GET', description: 'The HTTP request method used by the webhook.' }),
    ),
    query_request_url: t.Optional(
      t.String({ example: 'http://example.com/webhook', description: 'The target webhook URL.' }),
    ),
    query_status: t.Optional(
      t.String({
        example: '200',
        description: 'The HTTP status returned from the server in response to the webhook request.',
      }),
    ),
    query_success: t.Optional(
      t.Boolean({
        example: true,
        description:
          'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
      }),
    ),
    results_url: t.Optional(
      t.String({
        example: 'https://files.com/action_notification_results.csv',
        description:
          'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
      }),
    ),
    start_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Start date/time of export range.' }),
    ),
    status: t.Optional(
      t.String({
        example: 'ready',
        description: 'Status of export.  Valid values: `building`, `ready`, or `failed`',
      }),
    ),
  },
  { description: 'Show Action Notification Export' },
)

export const ActionNotificationExportResultEntitySchema = t.Object(
  {
    created_at: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'When the notification was sent.',
      }),
    ),
    folder: t.Optional(
      t.String({
        example: 'MyFolder',
        description: 'The folder associated with the triggering action for this notification.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Notification ID',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'Success',
        description: 'A message indicating the overall status of the webhook notification.',
      }),
    ),
    path: t.Optional(
      t.String({
        example: 'MyFolder/MyFile.txt',
        description: 'The path to the actual file that triggered this notification.',
      }),
    ),
    request_headers: t.Optional(
      t.String({
        example: '{"User-Agent":"Files.com Webhook"}',
        description: 'A JSON-encoded string with headers that were sent with the webhook.',
      }),
    ),
    request_method: t.Optional(
      t.String({ example: 'GET', description: 'The HTTP verb used to perform the webhook.' }),
    ),
    request_url: t.Optional(
      t.String({
        example: 'www.example.com/webhook_receiver',
        description: 'The webhook request URL.',
      }),
    ),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'HTTP status code returned in the webhook response.',
      }),
    ),
    success: t.Optional(
      t.Boolean({
        example: true,
        description: '`true` if the webhook succeeded by receiving a 200 or 204 response.',
      }),
    ),
  },
  { description: 'List Action Notification Export Results' },
)

export const ApiKeyEntitySchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Time which API Key was created' }),
    ),
    description: t.Optional(
      t.String({ example: 'example', description: 'User-supplied description of API key.' }),
    ),
    descriptive_label: t.Optional(
      t.String({
        example: 'Site-wide API key for https://site.files.com/ (key ID #1)',
        description:
          'Unique label that describes this API key.  Useful for external systems where you may have API keys from multiple accounts and want a human-readable label for each key.',
      }),
    ),
    expires_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'API Key expiration date' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'API Key ID',
      }),
    ),
    key: t.Optional(t.String({ example: '[key]', description: 'API Key actual key string' })),
    last_use_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description:
          "API Key last used - note this value is only updated once per 3 hour period, so the 'actual' time of last use may be up to 3 hours later than this timestamp.",
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'My Main API Key',
        description: 'Internal name for the API Key.  For your use.',
      }),
    ),
    path: t.Optional(
      t.String({
        example: 'shared/docs',
        description: 'Folder path restriction for this api key.',
      }),
    ),
    permission_set: t.Optional(
      t.UnionEnum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'], {
        example: 'full',
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        default: undefined,
      }),
    ),
    platform: t.Optional(
      t.String({
        example: 'win32',
        description: 'If this API key represents a Desktop app, what platform was it created on?',
      }),
    ),
    url: t.Optional(t.String({ example: 'example', description: 'URL for API host.' })),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'User ID for the owner of this API Key.  May be blank for Site-wide API Keys.',
      }),
    ),
  },
  { description: 'List Api Keys' },
)

export const AppEntitySchema = t.Object(
  {
    app_type: t.Optional(
      t.UnionEnum(
        ['sdk', 'sso', 'remote_server', 'folder_behavior', 'client_app', 'app_integration'],
        { example: 'example', description: 'The type of the App', default: undefined },
      ),
    ),
    documentation_links: t.Optional(
      t.Object(
        {},
        {
          example: { 'Important Info': 'http://files.test/learn-more' },
          description: 'Collection of named links to documentation',
        },
      ),
    ),
    extended_description: t.Optional(
      t.String({ example: 'example', description: 'Long form description of the App' }),
    ),
    external_homepage_url: t.Optional(
      t.String({ example: 'example', description: 'Link to external homepage' }),
    ),
    featured: t.Optional(
      t.Boolean({ example: true, description: 'Is featured on the App listing?' }),
    ),
    folder_behavior_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'example',
          description: 'Associated Folder Behavior type, if any',
          default: undefined,
        },
      ),
    ),
    icon_url: t.Optional(t.String({ example: 'example', description: 'App icon' })),
    logo_thumbnail_url: t.Optional(
      t.String({ example: 'example', description: 'Logo thumbnail for the App' }),
    ),
    logo_url: t.Optional(
      t.String({ example: 'example', description: 'Full size logo for the App' }),
    ),
    marketing_youtube_url: t.Optional(
      t.String({ example: 'example', description: 'Marketing video page' }),
    ),
    name: t.Optional(t.String({ example: 'example', description: 'Name of the App' })),
    remote_server_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'example',
          description: 'Associated Remote Server type, if any',
          default: undefined,
        },
      ),
    ),
    screenshot_list_urls: t.Optional(
      t.Array(t.String({ example: ['example'] }), {
        example: ['example'],
        description: 'Screenshots of the App',
      }),
    ),
    short_description: t.Optional(
      t.String({ example: 'example', description: 'Short description of the App' }),
    ),
    sso_strategy_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: 'example',
          description: 'Associated SSO Strategy type, if any',
          default: undefined,
        },
      ),
    ),
    tutorial_youtube_url: t.Optional(
      t.String({ example: 'example', description: 'Tutorial video page' }),
    ),
  },
  { description: 'List Apps' },
)

export const As2IncomingMessageEntitySchema = t.Object(
  {
    activity_log: t.Optional(
      t.String({ example: 'example', description: 'JSON Structure of the activity log.' }),
    ),
    as2_from: t.Optional(
      t.String({ example: 'example', description: 'AS2 FROM header of message' }),
    ),
    as2_partner_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the AS2 Partner associated with this message.',
      }),
    ),
    as2_station_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the AS2 Station associated with this message.',
      }),
    ),
    as2_to: t.Optional(t.String({ example: 'example', description: 'AS2 TO header of message' })),
    attachment_filename: t.Optional(
      t.String({ example: 'example', description: 'Filename of the file being received.' }),
    ),
    body_size: t.Optional(
      t.String({ example: 'example', description: 'Encrypted Payload Body Size' }),
    ),
    content_type: t.Optional(
      t.String({ example: 'example', description: 'Content Type header of the incoming message.' }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Message creation date/time' }),
    ),
    date: t.Optional(t.String({ example: 'example', description: 'Date Header' })),
    encrypted_uri: t.Optional(
      t.String({
        example: 'example',
        description: 'URL to download the encrypted signed smime that is to sent as AS2 body',
      }),
    ),
    hex_recipient_serial: t.Optional(
      t.String({
        example: 'A5:EB:C1:95:DC:D8:2B:E7',
        description:
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial in hex format.",
      }),
    ),
    http_headers: t.Optional(
      t.Object(
        {},
        { example: { key: 'example value' }, description: 'HTTP Headers sent with this message.' },
      ),
    ),
    http_response_code: t.Optional(
      t.String({ example: 'example', description: 'HTTP Response Code sent for this message' }),
    ),
    http_response_headers: t.Optional(
      t.Object(
        {},
        { example: { key: 'example value' }, description: 'HTTP Headers sent for this message.' },
      ),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the AS2 Partner.',
      }),
    ),
    ip: t.Optional(t.String({ example: 'example', description: 'IP Address of the Sender' })),
    mdn_response_uri: t.Optional(
      t.String({ example: 'example', description: 'URL to download the http response body' }),
    ),
    message_decrypted: t.Optional(
      t.Boolean({ example: true, description: 'Message decrypted successfully?' }),
    ),
    message_id: t.Optional(t.String({ example: 'example', description: 'AS2 Message Id' })),
    message_mdn_returned: t.Optional(t.Boolean({ example: true, description: 'MDN returned?' })),
    message_processing_success: t.Optional(
      t.Boolean({ example: true, description: 'Message processed successfully?' }),
    ),
    message_received: t.Optional(
      t.Boolean({ example: true, description: 'Message body received?' }),
    ),
    message_signature_verified: t.Optional(
      t.Boolean({ example: true, description: 'Message signature verified?' }),
    ),
    mic: t.Optional(t.String({ example: 'example', description: 'AS2 Message Integrity Check' })),
    mic_algo: t.Optional(
      t.String({ example: 'example', description: 'AS2 Message Integrity Check Algorithm Used' }),
    ),
    processing_result: t.Optional(
      t.UnionEnum(
        [
          'not_started',
          'unable_to_find_station',
          'unable_to_find_partner',
          'unable_to_validate_signature',
          'decrypt_fail',
          'file_save_fail',
          'success',
        ],
        { example: 'example', description: 'Result of processing.', default: undefined },
      ),
    ),
    processing_result_description: t.Optional(
      t.String({ example: 'example', description: 'Result of processing description.' }),
    ),
    raw_uri: t.Optional(
      t.String({ example: 'example', description: 'URL to download the original file contents' }),
    ),
    recipient_issuer: t.Optional(
      t.String({
        example: 'example',
        description:
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s issuer",
      }),
    ),
    recipient_serial: t.Optional(
      t.String({
        example: 'example',
        description:
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial",
      }),
    ),
    smime_signed_uri: t.Optional(
      t.String({
        example: 'example',
        description: 'URL to download the file contents as smime with signature',
      }),
    ),
    smime_uri: t.Optional(
      t.String({
        example: 'example',
        description: 'URL to download the file contents encoded as smime',
      }),
    ),
    subject: t.Optional(t.String({ example: 'example', description: 'AS2 Subject Header' })),
    uuid: t.Optional(
      t.String({ example: 'example', description: 'UUID assigned to this message.' }),
    ),
  },
  { description: 'List As2 Incoming Messages' },
)

export const As2OutgoingMessageEntitySchema = t.Object(
  {
    activity_log: t.Optional(
      t.String({ example: 'example', description: 'JSON Structure of the activity log.' }),
    ),
    as2_from: t.Optional(t.String({ example: 'example', description: 'AS2 FROM' })),
    as2_partner_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the AS2 Partner associated with this message.',
      }),
    ),
    as2_station_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the AS2 Station associated with this message.',
      }),
    ),
    as2_to: t.Optional(t.String({ example: 'example', description: 'AS2 TO' })),
    attachment_filename: t.Optional(
      t.String({ example: 'example', description: 'Filename of the file being sent.' }),
    ),
    body_size: t.Optional(
      t.String({ example: 'example', description: 'Encrypted Payload Body Size' }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Message creation date/time' }),
    ),
    date: t.Optional(t.String({ example: 'example', description: 'Date Header' })),
    encrypted_uri: t.Optional(
      t.String({
        example: 'example',
        description: 'URL to download the encrypted signed smime that is to sent as AS2 body',
      }),
    ),
    http_headers: t.Optional(
      t.Object(
        {},
        { example: { key: 'example value' }, description: 'HTTP Headers sent with this message.' },
      ),
    ),
    http_response_code: t.Optional(
      t.String({ example: 'example', description: 'HTTP Response Code received for this message' }),
    ),
    http_response_headers: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description: 'HTTP Headers received for this message.',
        },
      ),
    ),
    http_transmission_duration: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'HTTP transmission duration in seceonds',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the AS2 Partner.',
      }),
    ),
    mdn_message_id_matched: t.Optional(
      t.Boolean({ example: true, description: 'MDN message id matched?' }),
    ),
    mdn_mic_matched: t.Optional(t.Boolean({ example: true, description: 'MDN MIC matched?' })),
    mdn_processing_success: t.Optional(
      t.Boolean({
        example: true,
        description: 'MDN disposition indicate a successful processing?',
      }),
    ),
    mdn_received: t.Optional(
      t.Boolean({ example: true, description: 'Did the partner give a response body?' }),
    ),
    mdn_response_uri: t.Optional(
      t.String({ example: 'example', description: 'URL to download the http response body' }),
    ),
    mdn_signature_verified: t.Optional(
      t.Boolean({ example: true, description: 'MDN signature verified?' }),
    ),
    mdn_valid: t.Optional(
      t.Boolean({ example: true, description: 'Is the response in MDN format?' }),
    ),
    message_id: t.Optional(t.String({ example: 'example', description: 'AS2 Message Id' })),
    mic: t.Optional(
      t.String({ example: 'example', description: 'AS2 Message Integrity Check SHA1' }),
    ),
    mic_sha_256: t.Optional(
      t.String({ example: 'example', description: 'AS2 Message Integrity Check SHA256' }),
    ),
    processing_result: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'example', description: 'Result of processing.', default: undefined },
      ),
    ),
    processing_result_description: t.Optional(
      t.String({ example: 'example', description: 'Result of processing description.' }),
    ),
    raw_uri: t.Optional(
      t.String({ example: 'example', description: 'URL to download the original file contents' }),
    ),
    smime_signed_uri: t.Optional(
      t.String({
        example: 'example',
        description: 'URL to download the file contents as smime with signature',
      }),
    ),
    smime_uri: t.Optional(
      t.String({
        example: 'example',
        description: 'URL to download the file contents encoded as smime',
      }),
    ),
    uuid: t.Optional(
      t.String({ example: 'example', description: 'UUID assigned to this message.' }),
    ),
  },
  { description: 'List As2 Outgoing Messages' },
)

export const As2PartnerEntitySchema = t.Object(
  {
    as2_station_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the AS2 Station associated with this partner.',
      }),
    ),
    hex_public_certificate_serial: t.Optional(
      t.String({
        example: 'A5:EB:C1:95:DC:D8:2B:E7',
        description: 'Serial of public certificate used for message security in hex format.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the AS2 Partner.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AS2 Partner Name', description: "The partner's formal AS2 name." }),
    ),
    public_certificate_issuer: t.Optional(
      t.String({
        example: 'example',
        description: 'Issuer of public certificate used for message security.',
      }),
    ),
    public_certificate_md5: t.Optional(
      t.String({
        example: 'example',
        description: 'MD5 hash of public certificate used for message security.',
      }),
    ),
    public_certificate_not_after: t.Optional(
      t.String({
        example: 'example',
        description: 'Not after value of public certificate used for message security.',
      }),
    ),
    public_certificate_not_before: t.Optional(
      t.String({
        example: 'example',
        description: 'Not before value of public certificate used for message security.',
      }),
    ),
    public_certificate_serial: t.Optional(
      t.String({
        example: 'example',
        description: 'Serial of public certificate used for message security.',
      }),
    ),
    public_certificate_subject: t.Optional(
      t.String({
        example: 'example',
        description: 'Subject of public certificate used for message security.',
      }),
    ),
    server_certificate: t.Optional(
      t.UnionEnum(['require_match', 'allow_any'], {
        example: 'require_match',
        description: 'Remote server certificate security setting',
        default: undefined,
      }),
    ),
    uri: t.Optional(
      t.String({ example: 'example', description: 'Public URI for sending AS2 message to.' }),
    ),
  },
  { description: 'Create As2 Partner' },
)

export const As2StationEntitySchema = t.Object(
  {
    domain: t.Optional(
      t.String({ example: 'domain.test', description: "The station's AS2 domain name." }),
    ),
    hex_public_certificate_serial: t.Optional(
      t.String({
        example: 'A5:EB:C1:95:DC:D8:2B:E7',
        description: 'Serial of public certificate used for message security in hex format.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the AS2 Station.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'AS2 Station Name', description: "The station's formal AS2 name." }),
    ),
    private_key_md5: t.Optional(
      t.String({
        example: 'example',
        description: 'MD5 hash of private key used for message security.',
      }),
    ),
    private_key_password_md5: t.Optional(
      t.String({
        example: 'example',
        description: 'MD5 hash of private key password used for message security.',
      }),
    ),
    public_certificate_issuer: t.Optional(
      t.String({
        example: 'example',
        description: 'Issuer of public certificate used for message security.',
      }),
    ),
    public_certificate_md5: t.Optional(
      t.String({
        example: 'example',
        description: 'MD5 hash of public certificate used for message security.',
      }),
    ),
    public_certificate_not_after: t.Optional(
      t.String({
        example: 'example',
        description: 'Not after value of public certificate used for message security.',
      }),
    ),
    public_certificate_not_before: t.Optional(
      t.String({
        example: 'example',
        description: 'Not before value of public certificate used for message security.',
      }),
    ),
    public_certificate_serial: t.Optional(
      t.String({
        example: 'example',
        description: 'Serial of public certificate used for message security.',
      }),
    ),
    public_certificate_subject: t.Optional(
      t.String({
        example: 'example',
        description: 'Subject of public certificate used for message security.',
      }),
    ),
    uri: t.Optional(
      t.String({ example: 'example', description: 'Public URI for sending AS2 message to.' }),
    ),
  },
  { description: 'Create As2 Station' },
)

export const AutoEntitySchema = t.Object({ dynamic: t.Optional(t.Object({})) })

export const AutomationEntitySchema = t.Object(
  {
    automation: t.Optional(
      t.UnionEnum(
        [
          'create_folder',
          'request_file',
          'request_move',
          'copy_newest_file',
          'delete_file',
          'copy_file',
          'move_file',
          'as2_send',
          'run_sync',
        ],
        { example: 'create_folder', description: 'Automation type', default: undefined },
      ),
    ),
    deleted: t.Optional(
      t.Boolean({ example: true, description: 'Indicates if the automation has been deleted.' }),
    ),
    description: t.Optional(
      t.String({ example: 'example', description: 'Description for the this Automation.' }),
    ),
    destination_replace_from: t.Optional(
      t.String({
        example: 'example',
        description:
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
      }),
    ),
    destination_replace_to: t.Optional(
      t.String({
        example: 'example',
        description:
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
      }),
    ),
    destinations: t.Optional(
      t.Array(t.String({ example: ['destination'] }), {
        example: ['destination'],
        description: 'Destination Path',
      }),
    ),
    disabled: t.Optional(
      t.Boolean({ example: true, description: 'If true, this automation will not run.' }),
    ),
    group_ids: t.Optional(
      t.Array(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: [1, 2] }),
        {
          example: [1, 2],
          description: 'IDs of Groups for the Automation (i.e. who to Request File from)',
        },
      ),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Automation ID',
      }),
    ),
    interval: t.Optional(
      t.String({
        example: 'week',
        description:
          'If trigger is `daily`, this specifies how often to run this automation.  One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
      }),
    ),
    last_modified_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description:
          'Time when automation was last modified. Does not change for name or description updates.',
      }),
    ),
    name: t.Optional(t.String({ example: 'example', description: 'Name for this automation.' })),
    path: t.Optional(
      t.String({
        example: 'example',
        description: 'Path on which this Automation runs.  Supports globs.',
      }),
    ),
    schedule: t.Optional(
      t.Object(
        {},
        {
          example: 'example',
          description:
            'If trigger is `custom_schedule`, Custom schedule description for when the automation should be run.',
        },
      ),
    ),
    source: t.Optional(t.String({ example: 'example', description: 'Source Path' })),
    sync_ids: t.Optional(
      t.Array(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: [1, 2] }),
        {
          example: [1, 2],
          description: 'IDs of remote sync folder behaviors to run by this Automation',
        },
      ),
    ),
    trigger: t.Optional(
      t.UnionEnum(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action'], {
        example: 'realtime',
        description:
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        default: undefined,
      }),
    ),
    trigger_actions: t.Optional(
      t.Array(t.String({ example: ['create'] }), {
        example: ['create'],
        description:
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: "User ID of the Automation's creator.",
      }),
    ),
    user_ids: t.Optional(
      t.Array(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: [1, 2] }),
        {
          example: [1, 2],
          description: 'IDs of Users for the Automation (i.e. who to Request File from)',
        },
      ),
    ),
    value: t.Optional(
      t.Object(
        {},
        {
          example: { limit: '1' },
          description: 'A Hash of attributes specific to the automation type.',
        },
      ),
    ),
    webhook_url: t.Optional(
      t.String({
        example: 'https://app.files.com/api/webhooks/abc123',
        description:
          'If trigger is `webhook`, this is the URL of the webhook to trigger the Automation.',
      }),
    ),
  },
  { description: 'List Automations' },
)

export const AutomationRunEntitySchema = t.Object(
  {
    automation_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the associated Automation.',
      }),
    ),
    completed_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'Automation run completion/failure date/time.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Automation run start date/time.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['running', 'success', 'partial_failure', 'failure', 'skipped'], {
        example: 'success',
        description:
          'The success status of the AutomationRun. One of `running`, `success`, `partial_failure`, or `failure`.',
        default: undefined,
      }),
    ),
    status_messages_url: t.Optional(
      t.String({
        example: 'https://www.example.com/log_file.txt',
        description: 'Link to status messages log file.',
      }),
    ),
  },
  { description: 'List Automation Runs' },
)

export const BandwidthSnapshotEntitySchema = t.Object(
  {
    bytes_received: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Site bandwidth report bytes received',
      }),
    ),
    bytes_sent: t.Optional(
      t.Number({ format: 'double', example: 1, description: 'Site bandwidth report bytes sent' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Site bandwidth ID',
      }),
    ),
    logged_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'Time the site bandwidth report was logged',
      }),
    ),
    requests_get: t.Optional(
      t.Number({ format: 'double', example: 1, description: 'Site bandwidth report get requests' }),
    ),
    requests_other: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Site bandwidth report other requests',
      }),
    ),
    requests_put: t.Optional(
      t.Number({ format: 'double', example: 1, description: 'Site bandwidth report put requests' }),
    ),
    sync_bytes_received: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Site sync bandwidth report bytes received',
      }),
    ),
    sync_bytes_sent: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Site sync bandwidth report bytes sent',
      }),
    ),
  },
  { description: 'List Bandwidth Snapshots' },
)

export const BehaviorEntitySchema = t.Object(
  {
    attachment_url: t.Optional(
      t.String({ example: 'example', description: 'URL for attached file' }),
    ),
    behavior: t.Optional(t.String({ example: 'webhook', description: 'Behavior type.' })),
    description: t.Optional(
      t.String({ example: 'example', description: 'Description for this behavior.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Folder behavior ID',
      }),
    ),
    name: t.Optional(t.String({ example: 'example', description: 'Name for this behavior.' })),
    path: t.Optional(t.String({ example: 'example', description: 'Folder path' })),
    value: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description:
            'Settings for this behavior.  See the section above for an example value to provide here.  Formatting is different for each Behavior type.  May be sent as nested JSON or a single JSON-encoded string.  If using XML encoding for the API call, this data must be sent as a JSON-encoded string.',
        },
      ),
    ),
  },
  { description: 'List Behaviors' },
)

export const BundleRegistrationEntitySchema = t.Object(
  {
    bundle_code: t.Optional(t.String({ example: 'example', description: 'Bundle URL code' })),
    bundle_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of associated bundle',
      }),
    ),
    bundle_recipient_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of associated bundle recipient',
      }),
    ),
    clickwrap_body: t.Optional(
      t.String({
        example: 'example',
        description: 'Clickwrap text that was shown to the registrant',
      }),
    ),
    code: t.Optional(t.String({ example: 'abc123', description: 'Registration cookie code' })),
    company: t.Optional(
      t.String({ example: 'Action Verb', description: 'Registrant company name' }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Registration creation date/time' }),
    ),
    email: t.Optional(
      t.String({ example: 'john.doe@files.com', description: 'Registrant email address' }),
    ),
    form_field_data: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description:
            'Data for form field set with form field ids as keys and user data as values',
        },
      ),
    ),
    form_field_set_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of associated form field set',
      }),
    ),
    inbox_code: t.Optional(
      t.String({
        example: 'abc123',
        description: 'InboxRegistration cookie code, if there is an associated InboxRegistration',
      }),
    ),
    ip: t.Optional(t.String({ example: '10.1.1.1', description: 'Registrant IP Address' })),
    name: t.Optional(t.String({ example: 'account', description: 'Registrant name' })),
  },
  { description: 'List Bundle Registrations' },
)

export const BundleDownloadEntitySchema = t.Object(
  {
    bundle_registration: t.Optional(BundleRegistrationEntitySchema),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Download date/time' }),
    ),
    download_method: t.Optional(
      t.UnionEnum(['file', 'full_zip'], {
        example: 'file',
        description: 'Download method (file or full_zip)',
        default: undefined,
      }),
    ),
    path: t.Optional(t.String({ example: 'a/b/test.txt', description: 'Download path' })),
  },
  { description: 'List Bundle Downloads' },
)

export const FormFieldEntitySchema = t.Object({
  default_option: t.Optional(
    t.String({ example: 'red', description: 'Default option for radio and dropdown' }),
  ),
  field_type: t.Optional(
    t.UnionEnum(['text', 'text_area', 'dropdown', 'radio'], {
      example: 'text',
      description: 'Type of Field',
      default: undefined,
    }),
  ),
  form_field_set_id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'Form field set id',
    }),
  ),
  help_text: t.Optional(
    t.String({ example: 'Help Text', description: 'Help text to be displayed' }),
  ),
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'Form field id',
    }),
  ),
  label: t.Optional(t.String({ example: 'Sample Label', description: 'Label to be displayed' })),
  options_for_select: t.Optional(
    t.Array(t.String({ example: ['red', 'green', 'blue'] }), {
      example: ['red', 'green', 'blue'],
      description: 'Options to display for radio and dropdown',
    }),
  ),
  required: t.Optional(t.Boolean({ example: true, description: 'Is this a required field?' })),
})

export const FormFieldSetEntitySchema = t.Object(
  {
    form_fields: t.Optional(
      t.Array(FormFieldEntitySchema, { example: [null], description: 'Associated form fields' }),
    ),
    form_layout: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: [1, 2, 3, 4],
        }),
        { example: [1, 2, 3, 4], description: 'Layout of the form' },
      ),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Form field set id',
      }),
    ),
    skip_company: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing company',
      }),
    ),
    skip_email: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing email',
      }),
    ),
    skip_name: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing name',
      }),
    ),
    title: t.Optional(
      t.String({ example: 'Sample Form Title', description: 'Title to be displayed' }),
    ),
  },
  { description: 'List Form Field Sets' },
)

export const ImageEntitySchema = t.Object({
  name: t.Optional(t.String({ example: 'My logo', description: 'Image name' })),
  uri: t.Optional(
    t.String({ example: 'https://mysite.files.com/.../my_image.png', description: 'Image URI' }),
  ),
})

export const BundleEntitySchema = t.Object(
  {
    clickwrap_body: t.Optional(
      t.String({
        example: '[Legal text]',
        description: 'Legal text that must be agreed to prior to accessing Bundle.',
      }),
    ),
    clickwrap_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the clickwrap to use with this bundle.',
      }),
    ),
    code: t.Optional(
      t.String({
        example: 'abc123',
        description: 'Bundle code.  This code forms the end part of the Public URL.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Bundle created at date/time' }),
    ),
    description: t.Optional(
      t.String({
        example: 'The public description of the bundle.',
        description: 'Public description',
      }),
    ),
    dont_separate_submissions_by_folder: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
      }),
    ),
    expires_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Bundle expiration date/time' }),
    ),
    form_field_set: t.Optional(FormFieldSetEntitySchema),
    has_inbox: t.Optional(
      t.Boolean({ example: true, description: 'Does this bundle have an associated inbox?' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Bundle ID',
      }),
    ),
    inbox_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the associated inbox, if available.',
      }),
    ),
    max_uses: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Maximum number of times bundle can be accessed',
      }),
    ),
    note: t.Optional(
      t.String({
        example: 'The internal note on the bundle.',
        description: 'Bundle internal note',
      }),
    ),
    password_protected: t.Optional(
      t.Boolean({ description: 'Is this bundle password protected?' }),
    ),
    path_template: t.Optional(
      t.String({
        example: '{{name}}_{{ip}}',
        description:
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
      }),
    ),
    paths: t.Optional(
      t.Array(t.String({ example: ['file.txt'] }), {
        example: ['file.txt'],
        description: 'A list of paths in this bundle',
      }),
    ),
    permissions: t.Optional(
      t.UnionEnum(['read', 'write', 'read_write', 'full', 'none', 'preview_only'], {
        example: 'read',
        description: 'Permissions that apply to Folders in this Share Link.',
        default: undefined,
      }),
    ),
    preview_only: t.Optional(
      t.Boolean({ description: 'Restrict users to previewing files only?' }),
    ),
    require_registration: t.Optional(
      t.Boolean({
        description:
          "Show a registration page that captures the downloader's name and email address?",
      }),
    ),
    require_share_recipient: t.Optional(
      t.Boolean({
        description:
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
      }),
    ),
    send_email_receipt_to_uploader: t.Optional(
      t.Boolean({
        example: true,
        description: 'Send delivery receipt to the uploader. Note: For writable share only',
      }),
    ),
    skip_company: t.Optional(
      t.Boolean({
        example: true,
        description: 'BundleRegistrations can be saved without providing company?',
      }),
    ),
    skip_email: t.Optional(
      t.Boolean({
        example: true,
        description: 'BundleRegistrations can be saved without providing email?',
      }),
    ),
    skip_name: t.Optional(
      t.Boolean({
        example: true,
        description: 'BundleRegistrations can be saved without providing name?',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://subdomain.files.com/f/12345678',
        description: 'Public URL of Share Link',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Bundle creator user ID',
      }),
    ),
    username: t.Optional(t.String({ example: 'user', description: 'Bundle creator username' })),
    watermark_attachment: t.Optional(ImageEntitySchema),
    watermark_value: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description:
            'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
        },
      ),
    ),
  },
  { description: 'Create Bundle' },
)

export const BundleNotificationEntitySchema = t.Object(
  {
    bundle_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Bundle ID to notify on',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Bundle Notification ID',
      }),
    ),
    notify_on_registration: t.Optional(
      t.Boolean({
        example: true,
        description: 'Triggers bundle notification when a registration action occurs for it.',
      }),
    ),
    notify_on_upload: t.Optional(
      t.Boolean({
        example: true,
        description: 'Triggers bundle notification when a upload action occurs for it.',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'The id of the user to notify.',
      }),
    ),
  },
  { description: 'List Bundle Notifications' },
)

export const BundleRecipientEntitySchema = t.Object(
  {
    company: t.Optional(
      t.String({ example: 'Acme Inc.', description: "The recipient's company." }),
    ),
    name: t.Optional(t.String({ example: 'John Doe', description: "The recipient's name." })),
    note: t.Optional(
      t.String({
        example: 'Some note.',
        description: 'A note sent to the recipient with the bundle.',
      }),
    ),
    recipient: t.Optional(
      t.String({ example: 'john.doe@example.com', description: "The recipient's email address." }),
    ),
    sent_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'When the Bundle was shared with this recipient.',
      }),
    ),
  },
  { description: 'List Bundle Recipients' },
)

export const ClickwrapEntitySchema = t.Object(
  {
    body: t.Optional(
      t.String({
        example: '[Legal body text]',
        description: 'Body text of Clickwrap (supports Markdown formatting).',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Clickwrap ID',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Example Site NDA for Files.com Use',
        description:
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
      }),
    ),
    use_with_bundles: t.Optional(
      t.UnionEnum(['none', 'available', 'require'], {
        example: 'example',
        description: 'Use this Clickwrap for Bundles?',
        default: undefined,
      }),
    ),
    use_with_inboxes: t.Optional(
      t.UnionEnum(['none', 'available', 'require'], {
        example: 'example',
        description: 'Use this Clickwrap for Inboxes?',
        default: undefined,
      }),
    ),
    use_with_users: t.Optional(
      t.UnionEnum(['none', 'require'], {
        example: 'example',
        description:
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        default: undefined,
      }),
    ),
  },
  { description: 'Create Clickwrap' },
)

export const DnsRecordEntitySchema = t.Object(
  {
    domain: t.Optional(
      t.String({ example: 'my-custom-domain.com', description: 'DNS record domain name' }),
    ),
    id: t.Optional(
      t.String({
        example: 'example',
        description: 'Unique label for DNS record; used by Zapier and other integrations.',
      }),
    ),
    rrtype: t.Optional(t.String({ example: 'CNAME', description: 'DNS record type' })),
    value: t.Optional(t.String({ example: 'mysite.files.com', description: 'DNS record value' })),
  },
  { description: 'Show site DNS configuration.' },
)

export const ErrorsEntitySchema = t.Object({
  fields: t.Optional(
    t.Array(t.String({ example: [] }), {
      example: [],
      description: 'A list of fields where errors occur',
    }),
  ),
  messages: t.Optional(
    t.Array(t.String({ example: [] }), { example: [], description: 'A list of error messages' }),
  ),
})

export const ExternalEventEntitySchema = t.Object(
  {
    body: t.Optional(t.String({ example: 'example', description: 'Event body' })),
    body_url: t.Optional(t.String({ example: 'example', description: 'Link to log file.' })),
    bytes_synced: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'For sync events, the total number of bytes synced.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'External event create date/time' }),
    ),
    errored_files: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'For sync events, the number of files that encountered errors.',
      }),
    ),
    event_type: t.Optional(
      t.UnionEnum(
        [
          'ldap_sync',
          'remote_server_sync',
          'lockout',
          'ldap_login',
          'saml_login',
          'client_log',
          'pending_work',
        ],
        { example: 'example', description: 'Type of event being recorded.', default: undefined },
      ),
    ),
    folder_behavior_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Folder Behavior ID',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Event ID',
      }),
    ),
    remote_server_type: t.Optional(
      t.String({ example: 'example', description: 'Associated Remote Server type, if any' }),
    ),
    status: t.Optional(
      t.UnionEnum(['success', 'failure', 'partial_failure', 'in_progress', 'skipped'], {
        example: 'example',
        description: 'Status of event.',
        default: undefined,
      }),
    ),
    successful_files: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'For sync events, the number of files handled successfully.',
      }),
    ),
  },
  { description: 'List External Events' },
)

export const FileActionEntitySchema = t.Object(
  {
    file_migration_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'If status is pending, this is the id of the FileMigration to check for status updates.',
      }),
    ),
    status: t.Optional(t.String({ example: 'pending', description: 'Status of file operation.' })),
  },
  { description: 'Move file/folder' },
)

export const FileCommentReactionEntitySchema = t.Object(
  {
    emoji: t.Optional(t.String({ example: '👍', description: 'Emoji used in the reaction.' })),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Reaction ID',
      }),
    ),
  },
  { description: 'Create File Comment Reaction' },
)

export const FileCommentEntitySchema = t.Object(
  {
    body: t.Optional(t.String({ example: 'What a great file!', description: 'Comment body.' })),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'File Comment ID',
      }),
    ),
    reactions: t.Optional(
      t.Array(FileCommentReactionEntitySchema, {
        example: [null],
        description: 'Reactions to this comment.',
      }),
    ),
  },
  { description: 'List File Comments by path' },
)

export const PreviewEntitySchema = t.Object({
  download_uri: t.Optional(
    t.String({ example: 'https://mysite.files.com/...', description: 'Link to download preview' }),
  ),
  id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'Preview ID',
    }),
  ),
  size: t.Optional(t.String({ example: 'large', description: 'Preview size' })),
  status: t.Optional(
    t.String({
      example: 'complete',
      description:
        'Preview status.  Can be invalid, not_generated, generating, complete, or file_too_large',
    }),
  ),
  type: t.Optional(
    t.String({
      example: 'image',
      description: 'Preview type. Can be image, pdf, pdf_native, video, or audio',
    }),
  ),
})

export const FileEntitySchema = t.Object(
  {
    crc32: t.Optional(
      t.String({
        example: '70976923',
        description:
          'File CRC32 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'File created date/time' }),
    ),
    display_name: t.Optional(
      t.String({ example: 'file.txt', description: 'File/Folder display name' }),
    ),
    download_uri: t.Optional(
      t.String({
        example: 'https://mysite.files.com/...',
        description: 'Link to download file. Provided only in response to a download request.',
      }),
    ),
    is_locked: t.Optional(
      t.Boolean({ example: true, description: 'Is this folder locked and unable to be modified?' }),
    ),
    md5: t.Optional(
      t.String({
        example: '17c54824e9931a4688ca032d03f6663c',
        description:
          'File MD5 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
      }),
    ),
    mime_type: t.Optional(
      t.String({
        example: 'application/octet-stream',
        description:
          'MIME Type.  This is determined by the filename extension and is not stored separately internally.',
      }),
    ),
    mtime: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description:
          'File last modified date/time, according to the server.  This is the timestamp of the last Files.com operation of the file, regardless of what modified timestamp was sent.',
      }),
    ),
    path: t.Optional(t.String({ example: 'path/file.txt', description: 'File/Folder path' })),
    permissions: t.Optional(
      t.String({
        example: 'rwd',
        description:
          "A short string representing the current user's permissions.  Can be `r`,`w`,`d`, `l` or any combination",
      }),
    ),
    preview: t.Optional(PreviewEntitySchema),
    preview_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'File preview ID',
      }),
    ),
    priority_color: t.Optional(
      t.String({ example: 'red', description: 'Bookmark/priority color of file/folder' }),
    ),
    provided_mtime: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description:
          'File last modified date/time, according to the client who set it.  Files.com allows desktop, FTP, SFTP, and WebDAV clients to set modified at times.  This allows Desktop<->Cloud syncing to preserve modified at times.',
      }),
    ),
    region: t.Optional(t.String({ example: 'us-east-1', description: 'Region location' })),
    size: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1024,
        description: 'File/Folder size',
      }),
    ),
    'subfolders_locked?': t.Optional(
      t.Boolean({ example: true, description: 'Are subfolders locked and unable to be modified?' }),
    ),
    type: t.Optional(t.String({ example: 'file', description: 'Type: `directory` or `file`.' })),
  },
  { description: 'List Folders by path' },
)

export const FileMigrationEntitySchema = t.Object(
  {
    dest_path: t.Optional(t.String({ example: 'MyFolder', description: 'Destination path' })),
    files_moved: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of files processed',
      }),
    ),
    files_total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'Deprecated: used to return a count of the applicable files.  Currently returns 0 always.  On remote servers, it is not possible to reliably determine the number of affected files for every migration operation.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'File migration ID',
      }),
    ),
    log_url: t.Optional(
      t.String({
        example: 'https://www.example.com/log_file',
        description: 'Link to download the log file for this migration.',
      }),
    ),
    operation: t.Optional(
      t.UnionEnum(['delete', 'move', 'copy', 'regional_migration'], {
        example: 'move',
        description: 'The type of operation',
        default: undefined,
      }),
    ),
    path: t.Optional(t.String({ example: 'MyFolder', description: 'Source path' })),
    region: t.Optional(t.String({ example: 'USA', description: 'Region' })),
    status: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'complete', description: 'Status', default: undefined },
      ),
    ),
  },
  { description: 'Show File Migration' },
)

export const FileUploadPartEntitySchema = t.Object(
  {
    action: t.Optional(t.String({ example: 'multipart', description: 'Type of upload' })),
    ask_about_overwrites: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If `true`, this file exists and you may wish to ask the user for overwrite confirmation',
      }),
    ),
    available_parts: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of parts in the upload',
      }),
    ),
    expires: t.Optional(
      t.String({
        example: 'example',
        description:
          'Date/time of when this Upload part expires and the URL cannot be used any more',
      }),
    ),
    headers: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description: 'Additional upload headers to provide as part of the upload',
        },
      ),
    ),
    http_method: t.Optional(
      t.String({
        example: 'PUT',
        description: 'HTTP Method to use for uploading the part, usually `PUT`',
      }),
    ),
    next_partsize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Size in bytes for this part',
      }),
    ),
    parallel_parts: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If `true`, multiple parts may be uploaded in parallel.  If `false`, be sure to only upload one part at a time, in order.',
      }),
    ),
    parameters: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description: 'Additional HTTP parameters to send with the upload',
        },
      ),
    ),
    part_number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of this upload part',
      }),
    ),
    partsize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Size in bytes for the next upload part',
      }),
    ),
    path: t.Optional(t.String({ example: 'path', description: 'New file path' })),
    ref: t.Optional(
      t.String({ example: 'upload-1', description: 'Reference name for this upload part' }),
    ),
    send: t.Optional(
      t.Object(
        {},
        { example: { key: 'example value' }, description: 'Content-Type and File to send' },
      ),
    ),
    upload_uri: t.Optional(
      t.String({ example: 'example', description: 'URI to upload this part to' }),
    ),
  },
  { description: 'Begin file upload' },
)

export const GroupEntitySchema = t.Object(
  {
    admin_ids: t.Optional(
      t.String({
        example: '1',
        description:
          'Comma-delimited list of user IDs who are group administrators (separated by commas)',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Group ID',
      }),
    ),
    name: t.Optional(t.String({ example: 'owners', description: 'Group name' })),
    notes: t.Optional(t.String({ example: 'example', description: 'Notes about this group' })),
    user_ids: t.Optional(
      t.String({
        example: '1',
        description:
          'Comma-delimited list of user IDs who belong to this group (separated by commas)',
      }),
    ),
    usernames: t.Optional(
      t.String({
        example: 'example',
        description:
          'Comma-delimited list of usernames who belong to this group (separated by commas)',
      }),
    ),
  },
  { description: 'List Groups' },
)

export const GroupUserEntitySchema = t.Object(
  {
    admin: t.Optional(
      t.Boolean({ example: true, description: 'Is this user an administrator of this group?' }),
    ),
    group_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Group ID',
      }),
    ),
    group_name: t.Optional(t.String({ example: 'example', description: 'Group name' })),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'User ID',
      }),
    ),
    usernames: t.Optional(
      t.Array(t.String({ example: ['user'] }), {
        example: ['user'],
        description: 'A list of usernames for users in this group',
      }),
    ),
  },
  { description: 'Create Group User' },
)

export const HistoryExportEntitySchema = t.Object(
  {
    end_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'End date/time of export range.' }),
    ),
    history_version: t.Optional(
      t.String({ example: 'example', description: 'Version of the history for the export.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'History Export ID',
      }),
    ),
    query_action: t.Optional(
      t.String({
        example: 'read',
        description:
          'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
      }),
    ),
    query_destination: t.Optional(
      t.String({
        example: 'DestFolder',
        description: 'Return results that are file moves with this path as destination.',
      }),
    ),
    query_failure_type: t.Optional(
      t.String({
        example: 'bad_password',
        description:
          'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
      }),
    ),
    query_file_id: t.Optional(
      t.String({
        example: '1',
        description:
          'Return results that are file actions related to the file indicated by this File ID',
      }),
    ),
    query_folder: t.Optional(
      t.String({
        example: 'Folder',
        description:
          'Return results that are file actions related to files or folders inside this folder path.',
      }),
    ),
    query_interface: t.Optional(
      t.String({
        example: 'ftp',
        description:
          'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
      }),
    ),
    query_ip: t.Optional(
      t.String({ example: '127.0.0.1', description: 'Filter results by this IP address.' }),
    ),
    query_parent_id: t.Optional(
      t.String({
        example: '1',
        description:
          'Return results that are file actions inside the parent folder specified by this folder ID',
      }),
    ),
    query_path: t.Optional(
      t.String({
        example: 'MyFile.txt',
        description: 'Return results that are file actions related to this path.',
      }),
    ),
    query_src: t.Optional(
      t.String({
        example: 'SrcFolder',
        description: 'Return results that are file moves originating from this path.',
      }),
    ),
    query_target_id: t.Optional(
      t.String({
        example: '1',
        description:
          'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
      }),
    ),
    query_target_name: t.Optional(
      t.String({
        example: 'full',
        description:
          'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
      }),
    ),
    query_target_permission: t.Optional(
      t.String({
        example: 'full',
        description:
          'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
      }),
    ),
    query_target_permission_set: t.Optional(
      t.String({
        example: 'desktop_app',
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
      }),
    ),
    query_target_platform: t.Optional(
      t.String({
        example: 'windows',
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
      }),
    ),
    query_target_user_id: t.Optional(
      t.String({
        example: '1',
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
      }),
    ),
    query_target_username: t.Optional(
      t.String({
        example: 'jerry',
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
      }),
    ),
    query_user_id: t.Optional(
      t.String({
        example: '1',
        description:
          'Return results that are actions performed by the user indiciated by this User ID',
      }),
    ),
    query_username: t.Optional(
      t.String({ example: 'jerry', description: 'Filter results by this username.' }),
    ),
    results_url: t.Optional(
      t.String({
        example: 'https://files.com/history_results.csv',
        description:
          'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
      }),
    ),
    start_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Start date/time of export range.' }),
    ),
    status: t.Optional(
      t.String({
        example: 'ready',
        description: 'Status of export.  Will be: `building`, `ready`, or `failed`',
      }),
    ),
  },
  { description: 'Show History Export' },
)

export const HistoryExportResultEntitySchema = t.Object(
  {
    action: t.Optional(
      t.String({
        example: 'read',
        description:
          'What action was taken. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
      }),
    ),
    created_at: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'When the action happened',
      }),
    ),
    created_at_iso8601: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'When the action happened, in ISO8601 format.',
      }),
    ),
    destination: t.Optional(
      t.String({ example: 'DestFolder', description: 'File moved to this destination folder' }),
    ),
    failure_type: t.Optional(
      t.String({
        example: 'bad_password',
        description:
          'The type of login failure, if applicable.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
      }),
    ),
    file_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'File ID related to the action',
      }),
    ),
    folder: t.Optional(
      t.String({ example: 'Folder', description: 'Folder in which the action occurred' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Action ID',
      }),
    ),
    interface: t.Optional(
      t.String({
        example: 'ftp',
        description:
          'Inteface through which the action was taken. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
      }),
    ),
    ip: t.Optional(
      t.String({ example: '127.0.0.1', description: 'Client IP that performed the action' }),
    ),
    parent_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the parent folder',
      }),
    ),
    path: t.Optional(
      t.String({ example: 'MyFile.txt', description: 'Path of the related action' }),
    ),
    src: t.Optional(
      t.String({ example: 'SrcFolder', description: 'File move originated from this path' }),
    ),
    target_expires_at: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'If searching for Histories about API keys, this is when the API key will expire',
      }),
    ),
    target_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the object (such as Users, or API Keys) on which the action was taken',
      }),
    ),
    target_name: t.Optional(
      t.String({
        example: 'full',
        description: 'Name of the User, Group or other object with a name related to this action',
      }),
    ),
    target_permission: t.Optional(
      t.String({ example: 'full', description: 'Permission level of the action' }),
    ),
    target_permission_set: t.Optional(
      t.String({
        example: 'desktop_app',
        description:
          'If searching for Histories about API keys, this represents the permission set of the associated  API key',
      }),
    ),
    target_platform: t.Optional(
      t.String({
        example: 'windows',
        description:
          'If searching for Histories about API keys, this is the platform on which the action was taken',
      }),
    ),
    target_recursive: t.Optional(
      t.Boolean({ example: true, description: 'Whether or not the action was recursive' }),
    ),
    target_user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'If searching for Histories about API keys, this is the User ID on which the action was taken',
      }),
    ),
    target_username: t.Optional(
      t.String({
        example: 'jerry',
        description:
          'If searching for Histories about API keys, this is the username on which the action was taken',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'User ID',
      }),
    ),
    username: t.Optional(
      t.String({ example: 'jerry', description: 'Username of the user that performed the action' }),
    ),
  },
  { description: 'List History Export Results' },
)

export const InboxRecipientEntitySchema = t.Object(
  {
    company: t.Optional(
      t.String({ example: 'Acme Inc.', description: "The recipient's company." }),
    ),
    name: t.Optional(t.String({ example: 'John Doe', description: "The recipient's name." })),
    note: t.Optional(
      t.String({
        example: 'Some note.',
        description: 'A note sent to the recipient with the inbox.',
      }),
    ),
    recipient: t.Optional(
      t.String({ example: 'john.doe@example.com', description: "The recipient's email address." }),
    ),
    sent_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'When the Inbox was shared with this recipient.',
      }),
    ),
  },
  { description: 'List Inbox Recipients' },
)

export const InboxRegistrationEntitySchema = t.Object(
  {
    clickwrap_body: t.Optional(
      t.String({
        example: 'example',
        description: 'Clickwrap text that was shown to the registrant',
      }),
    ),
    code: t.Optional(t.String({ example: 'abc123', description: 'Registration cookie code' })),
    company: t.Optional(
      t.String({ example: 'Action Verb', description: 'Registrant company name' }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Registration creation date/time' }),
    ),
    email: t.Optional(
      t.String({ example: 'john.doe@files.com', description: 'Registrant email address' }),
    ),
    form_field_data: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description:
            'Data for form field set with form field ids as keys and user data as values',
        },
      ),
    ),
    form_field_set_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of associated form field set',
      }),
    ),
    inbox_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of associated inbox',
      }),
    ),
    inbox_recipient_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of associated inbox recipient',
      }),
    ),
    inbox_title: t.Optional(
      t.String({ example: 'example', description: 'Title of associated inbox' }),
    ),
    name: t.Optional(t.String({ example: 'account', description: 'Registrant name' })),
  },
  { description: 'List Inbox Registrations' },
)

export const InboxUploadEntitySchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Upload date/time' }),
    ),
    inbox_registration: t.Optional(InboxRegistrationEntitySchema),
    path: t.Optional(t.String({ example: 'a/b/test.txt', description: 'Upload path' })),
  },
  { description: 'List Inbox Uploads' },
)

export const IpAddressEntitySchema = t.Object(
  {
    associated_with: t.Optional(
      t.String({
        example: 'Site',
        description: 'The object that this public IP address list is associated with.',
      }),
    ),
    group_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Group ID',
      }),
    ),
    id: t.Optional(
      t.String({
        example: 'Site',
        description: 'Unique label for list; used by Zapier and other integrations.',
      }),
    ),
    ip_addresses: t.Optional(
      t.Array(t.String({ example: ['127.0.0.1'] }), {
        example: ['127.0.0.1'],
        description: 'A list of IP addresses.',
      }),
    ),
  },
  { description: 'List IP Addresses associated with the current site' },
)

export const LockEntitySchema = t.Object(
  {
    allow_access_by_any_user: t.Optional(
      t.Boolean({ description: 'Can lock be modified by users other than its creator?' }),
    ),
    depth: t.Optional(t.String({ example: 'infinity', description: 'DEPRECATED: Lock depth' })),
    exclusive: t.Optional(t.Boolean({ description: 'Is lock exclusive?' })),
    owner: t.Optional(
      t.String({
        example: 'user',
        description: 'Owner of the lock.  This can be any arbitrary string.',
      }),
    ),
    path: t.Optional(t.String({ example: 'locked_file', description: 'Path' })),
    recursive: t.Optional(
      t.Boolean({ example: true, description: 'Does lock apply to subfolders?' }),
    ),
    scope: t.Optional(t.String({ example: 'shared', description: 'DEPRECATED: Lock scope' })),
    timeout: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Lock timeout in seconds',
      }),
    ),
    token: t.Optional(
      t.String({
        example: '17c54824e9931a4688ca032d03f6663c',
        description: 'Lock token.  Use to release lock.',
      }),
    ),
    type: t.Optional(t.String({ example: 'write', description: 'DEPRECATED: Lock type' })),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Lock creator user ID',
      }),
    ),
    username: t.Optional(t.String({ example: 'username', description: 'Lock creator username' })),
  },
  { description: 'List Locks by path' },
)

export const MessageCommentReactionEntitySchema = t.Object(
  {
    emoji: t.Optional(t.String({ example: '👍', description: 'Emoji used in the reaction.' })),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Reaction ID',
      }),
    ),
  },
  { description: 'List Message Comment Reactions' },
)

export const MessageCommentEntitySchema = t.Object(
  {
    body: t.Optional(
      t.String({ example: 'What a great idea, thank you!', description: 'Comment body.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Message Comment ID',
      }),
    ),
    reactions: t.Optional(
      t.Array(MessageCommentReactionEntitySchema, {
        example: [null],
        description: 'Reactions to this comment.',
      }),
    ),
  },
  { description: 'List Message Comments' },
)

export const MessageEntitySchema = t.Object(
  {
    body: t.Optional(
      t.String({
        example: 'We should upgrade our Files.com account!',
        description: 'Message body.',
      }),
    ),
    comments: t.Optional(
      t.Array(MessageCommentEntitySchema, { example: [null], description: 'Comments.' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Message ID',
      }),
    ),
    subject: t.Optional(
      t.String({ example: 'Files.com Account Upgrade', description: 'Message subject.' }),
    ),
  },
  { description: 'List Messages' },
)

export const MessageReactionEntitySchema = t.Object(
  {
    emoji: t.Optional(t.String({ example: '👍', description: 'Emoji used in the reaction.' })),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Reaction ID',
      }),
    ),
  },
  { description: 'List Message Reactions' },
)

export const NotificationEntitySchema = t.Object(
  {
    group_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 0,
        description: 'Notification group id',
      }),
    ),
    group_name: t.Optional(
      t.String({ example: 'example', description: 'Group name if applicable' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Notification ID',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'custom notification email message',
        description: 'Custom message to include in notification emails.',
      }),
    ),
    notify_on_copy: t.Optional(
      t.Boolean({
        example: true,
        description: 'Triggers notification when copying files to this path',
      }),
    ),
    notify_on_delete: t.Optional(
      t.Boolean({
        example: true,
        description: 'Triggers notification when deleting files from this path',
      }),
    ),
    notify_on_download: t.Optional(
      t.Boolean({
        example: true,
        description: 'Triggers notification when downloading files from this path',
      }),
    ),
    notify_on_move: t.Optional(
      t.Boolean({
        example: true,
        description: 'Triggers notification when moving files to this path',
      }),
    ),
    notify_on_upload: t.Optional(
      t.Boolean({
        example: true,
        description: 'Triggers notification when uploading new files to this path',
      }),
    ),
    notify_user_actions: t.Optional(
      t.Boolean({
        example: true,
        description: 'Trigger notification on notification user actions?',
      }),
    ),
    path: t.Optional(t.String({ example: 'path', description: 'Folder path to notify on' })),
    recursive: t.Optional(
      t.Boolean({
        example: true,
        description: 'Enable notifications for each subfolder in this path',
      }),
    ),
    send_interval: t.Optional(
      t.UnionEnum(['five_minutes', 'fifteen_minutes', 'hourly', 'daily'], {
        example: 'fifteen_minutes',
        description: 'The time interval that notifications are aggregated to',
        default: undefined,
      }),
    ),
    suppressed_email: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If true, it means that the recipient at this user\'s email address has manually unsubscribed from all emails, or had their email "hard bounce", which means that we are unable to send mail to this user\'s current email address. Notifications will resume if the user changes their email address.',
      }),
    ),
    trigger_by_share_recipients: t.Optional(
      t.Boolean({
        example: true,
        description: 'Notify when actions are performed by a share recipient?',
      }),
    ),
    triggering_filenames: t.Optional(
      t.Array(t.String({ example: ['*.jpg', 'notify_file.txt'] }), {
        example: ['*.jpg', 'notify_file.txt'],
        description: 'Array of filenames (possibly with wildcards) to match for action path',
      }),
    ),
    triggering_group_ids: t.Optional(
      t.Array(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: [1] }),
        {
          example: [1],
          description: 'Only notify on actions made by a member of one of the specified groups',
        },
      ),
    ),
    triggering_user_ids: t.Optional(
      t.Array(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: [1] }),
        { example: [1], description: 'Only notify on actions made one of the specified users' },
      ),
    ),
    unsubscribed: t.Optional(
      t.Boolean({ example: true, description: 'Is the user unsubscribed from this notification?' }),
    ),
    unsubscribed_reason: t.Optional(
      t.UnionEnum(['none', 'unsubscribe_link_clicked', 'mail_bounced', 'mail_marked_as_spam'], {
        example: 'example',
        description: 'The reason that the user unsubscribed',
        default: undefined,
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Notification user ID',
      }),
    ),
    username: t.Optional(t.String({ example: 'User', description: 'Notification username' })),
  },
  { description: 'List Notifications' },
)

export const PermissionEntitySchema = t.Object(
  {
    group_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 0,
        description: 'Group ID',
      }),
    ),
    group_name: t.Optional(
      t.String({ example: 'example', description: 'Group name if applicable' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Permission ID',
      }),
    ),
    path: t.Optional(t.String({ example: 'example', description: 'Folder path' })),
    permission: t.Optional(
      t.UnionEnum(['full', 'readonly', 'writeonly', 'list', 'history', 'admin', 'bundle'], {
        example: 'full',
        description: 'Permission type',
        default: undefined,
      }),
    ),
    recursive: t.Optional(
      t.Boolean({ example: true, description: 'Does this permission apply to subfolders?' }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'User ID',
      }),
    ),
    username: t.Optional(t.String({ example: 'Sser', description: "User's username" })),
  },
  { description: 'List Permissions' },
)

export const PriorityEntitySchema = t.Object(
  {
    color: t.Optional(t.String({ example: 'pink', description: 'The priority color' })),
    path: t.Optional(
      t.String({ example: 'foo/bar', description: 'The path corresponding to the priority color' }),
    ),
  },
  { description: 'List Priorities' },
)

export const ProjectEntitySchema = t.Object(
  {
    global_access: t.Optional(
      t.UnionEnum(['none', 'anyone_with_read', 'anyone_with_full'], {
        example: 'none',
        description: 'Global access settings',
        default: undefined,
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Project ID',
      }),
    ),
  },
  { description: 'List Projects' },
)

export const PublicIpAddressEntitySchema = t.Object(
  {
    ftp_enabled: t.Optional(t.Boolean({ example: true })),
    ip_address: t.Optional(t.String({ example: '1.1.1.1', description: 'The public IP address.' })),
    server_name: t.Optional(
      t.String({ example: 'server-1', description: 'The name of the frontend server.' }),
    ),
    sftp_enabled: t.Optional(t.Boolean({ example: true })),
  },
  { description: 'List all possible public IP addresses' },
)

export const PublicKeyEntitySchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Public key created at date/time' }),
    ),
    fingerprint: t.Optional(
      t.String({
        example: '43:51:43:a1:b5:fc:8b:b7:0a:3a:a9:b1:0f:66:73:a8',
        description: 'Public key fingerprint',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Public key ID',
      }),
    ),
    title: t.Optional(t.String({ example: 'My public key', description: 'Public key title' })),
  },
  { description: 'List Public Keys' },
)

export const RemoteBandwidthSnapshotEntitySchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Site bandwidth ID',
      }),
    ),
    logged_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'Time the site bandwidth report was logged',
      }),
    ),
    remote_server_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of related Remote Server',
      }),
    ),
    sync_bytes_received: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Site sync bandwidth report bytes received',
      }),
    ),
    sync_bytes_sent: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Site sync bandwidth report bytes sent',
      }),
    ),
  },
  { description: 'List Remote Bandwidth Snapshots' },
)

export const RemoteServerConfigurationFileEntitySchema = t.Object(
  {
    api_token: t.Optional(t.String({ example: 'example', description: 'Files Agent API Token' })),
    config_version: t.Optional(
      t.String({ example: 'example', description: 'agent config version' }),
    ),
    hostname: t.Optional(t.String({ example: 'example' })),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Agent ID',
      }),
    ),
    permission_set: t.Optional(t.String({ example: 'full', description: '' })),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Incoming port for files agent connections',
      }),
    ),
    private_key: t.Optional(t.String({ example: 'example', description: 'private key' })),
    public_key: t.Optional(t.String({ example: 'example', description: 'public key' })),
    root: t.Optional(t.String({ example: 'example', description: 'Agent local root path' })),
    server_host_key: t.Optional(t.String({ example: 'example' })),
    status: t.Optional(t.String({ example: 'example', description: 'either running or shutdown' })),
    subdomain: t.Optional(t.String({ example: 'example' })),
  },
  {
    description:
      'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
  },
)

export const RemoteServerEntitySchema = t.Object(
  {
    auth_account_name: t.Optional(
      t.String({ example: 'me@example.com', description: 'Describes the authorized account' }),
    ),
    auth_setup_link: t.Optional(
      t.String({
        example: 'auth/:provider',
        description: 'Returns link to login with an Oauth provider',
      }),
    ),
    auth_status: t.Optional(
      t.UnionEnum(['not_applicable', 'in_setup', 'complete', 'reauthenticate'], {
        example: 'in_setup',
        description: 'Either `in_setup` or `complete`',
        default: undefined,
      }),
    ),
    authentication_method: t.Optional(
      t.String({ example: 'password', description: 'Type of authentication method' }),
    ),
    aws_access_key: t.Optional(t.String({ example: 'example', description: 'AWS Access Key.' })),
    azure_blob_storage_account: t.Optional(
      t.String({ example: 'storage-account-name', description: 'Azure Blob Storage Account name' }),
    ),
    azure_blob_storage_container: t.Optional(
      t.String({ example: 'container-name', description: 'Azure Blob Storage Container name' }),
    ),
    azure_blob_storage_sas_token: t.Optional(
      t.String({
        example: 'storage-sas-token',
        description: 'Shared Access Signature (SAS) token',
      }),
    ),
    azure_files_storage_account: t.Optional(
      t.String({ example: 'storage-account-name', description: 'Azure File Storage Account name' }),
    ),
    azure_files_storage_sas_token: t.Optional(
      t.String({
        example: 'storage-sas-token',
        description: 'Shared Access Signature (SAS) token',
      }),
    ),
    azure_files_storage_share_name: t.Optional(
      t.String({ example: 'share-name', description: 'Azure File Storage Share name' }),
    ),
    backblaze_b2_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Backblaze B2 Cloud Storage Bucket name' }),
    ),
    backblaze_b2_s3_endpoint: t.Optional(
      t.String({
        example: 's3.us-west-001.backblazeb2.com',
        description: 'Backblaze B2 Cloud Storage S3 Endpoint',
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If true, this server has been disabled due to failures.  Make any change or set disabled to false to clear this flag.',
      }),
    ),
    enable_dedicated_ips: t.Optional(
      t.Boolean({
        example: true,
        description: '`true` if remote server only accepts connections from dedicated IPs',
      }),
    ),
    filebase_access_key: t.Optional(
      t.String({ example: 'example', description: 'Filebase Access Key.' }),
    ),
    filebase_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Filebase Bucket name' }),
    ),
    files_agent_api_token: t.Optional(
      t.String({ example: 'example', description: 'Files Agent API Token' }),
    ),
    files_agent_permission_set: t.Optional(
      t.UnionEnum(['read_write', 'read_only', 'write_only'], {
        example: 'read_write',
        description: 'Local permissions for files agent. read_only, write_only, or read_write',
        default: undefined,
      }),
    ),
    files_agent_root: t.Optional(
      t.String({ example: 'example', description: 'Agent local root path' }),
    ),
    google_cloud_storage_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Google Cloud Storage bucket name' }),
    ),
    google_cloud_storage_project_id: t.Optional(
      t.String({ example: 'my-project', description: 'Google Cloud Project ID' }),
    ),
    hostname: t.Optional(
      t.String({ example: 'remote-server.com', description: 'Hostname or IP address' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Remote server ID',
      }),
    ),
    max_connections: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'My Remote server', description: 'Internal name for your reference' }),
    ),
    one_drive_account_type: t.Optional(
      t.UnionEnum(['personal', 'business_other'], {
        example: 'personal',
        description: 'Either personal or business_other account types',
        default: undefined,
      }),
    ),
    pin_to_site_region: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
      }),
    ),
    pinned_region: t.Optional(
      t.String({
        example: 'us-east-1',
        description:
          'If set, all communciations with this remote server are made through the provided region.',
      }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Port for remote server.  Not needed for S3.',
      }),
    ),
    rackspace_container: t.Optional(
      t.String({
        example: 'my-container',
        description: 'The name of the container (top level directory) where files will sync.',
      }),
    ),
    rackspace_region: t.Optional(
      t.String({
        example: 'dfw',
        description:
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
      }),
    ),
    rackspace_username: t.Optional(
      t.String({
        example: 'rackspaceuser',
        description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
      }),
    ),
    remote_home_path: t.Optional(
      t.String({ example: '/home/user1', description: 'Initial home folder on remote server' }),
    ),
    s3_bucket: t.Optional(t.String({ example: 'my-bucket', description: 'S3 bucket name' })),
    s3_compatible_access_key: t.Optional(
      t.String({ example: 'example', description: 'S3-compatible Access Key.' }),
    ),
    s3_compatible_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'S3-compatible Bucket name' }),
    ),
    s3_compatible_endpoint: t.Optional(
      t.String({ example: 'mys3platform.com', description: 'S3-compatible endpoint' }),
    ),
    s3_compatible_region: t.Optional(
      t.String({ example: 'us-east-1', description: 'S3-compatible endpoint' }),
    ),
    s3_region: t.Optional(t.String({ example: 'us-east-1', description: 'S3 region' })),
    server_certificate: t.Optional(
      t.UnionEnum(['require_match', 'allow_any'], {
        example: 'require_match',
        description: 'Remote server certificate',
        default: undefined,
      }),
    ),
    server_host_key: t.Optional(
      t.String({
        example: '[public key]',
        description:
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
      }),
    ),
    server_type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 's3', description: 'Remote server type.', default: undefined },
      ),
    ),
    ssl: t.Optional(
      t.UnionEnum(['if_available', 'require', 'require_implicit', 'never'], {
        example: 'if_available',
        description: 'Should we require SSL?',
        default: undefined,
      }),
    ),
    username: t.Optional(
      t.String({
        example: 'user',
        description: 'Remote server username.  Not needed for S3 buckets.',
      }),
    ),
    wasabi_access_key: t.Optional(
      t.String({ example: 'example', description: 'Wasabi access key.' }),
    ),
    wasabi_bucket: t.Optional(
      t.String({ example: 'my-bucket', description: 'Wasabi Bucket name' }),
    ),
    wasabi_region: t.Optional(t.String({ example: 'us-west-1', description: 'Wasabi region' })),
  },
  { description: 'Create Remote Server' },
)

export const RequestEntitySchema = t.Object(
  {
    automation_id: t.Optional(
      t.String({ example: 'example', description: 'ID of automation that created request' }),
    ),
    destination: t.Optional(t.String({ example: 'example', description: 'Destination filename' })),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Request ID',
      }),
    ),
    path: t.Optional(t.String({ example: 'example', description: 'Folder path' })),
    source: t.Optional(
      t.String({ example: 'example', description: 'Source filename, if applicable' }),
    ),
    user_display_name: t.Optional(
      t.String({ example: 'example', description: 'User making the request (if applicable)' }),
    ),
  },
  { description: 'List Requests' },
)

export const SessionEntitySchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '60525f92e859c4c3d74cb02fd176b1525901b525', description: 'Session ID' }),
    ),
    language: t.Optional(t.String({ example: 'en', description: 'Session language' })),
    read_only: t.Optional(t.Boolean({ example: true, description: 'Is this session read only?' })),
    sftp_insecure_ciphers: t.Optional(
      t.Boolean({
        description:
          'Are insecure SFTP ciphers allowed for this user? (If this is set to true, the site administrator has signaled that it is ok to use less secure SSH ciphers for this user.)',
      }),
    ),
  },
  { description: 'Create user session (log in)' },
)

export const SettingsChangeEntitySchema = t.Object(
  {
    changes: t.Optional(
      t.Array(t.String({ example: ['example'] }), {
        example: ['example'],
        description: 'Markdown-formatted change messages.',
      }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'The time this change was made' }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'The user id responsible for this change',
      }),
    ),
    user_is_files_support: t.Optional(
      t.Boolean({ description: 'true if this change was performed by Files.com support.' }),
    ),
    username: t.Optional(
      t.String({
        example: 'some_user',
        description: 'The username of the user responsible for this change',
      }),
    ),
  },
  { description: 'List Settings Changes' },
)

export const SftpHostKeyEntitySchema = t.Object(
  {
    fingerprint_md5: t.Optional(
      t.String({ example: 'example', description: 'MD5 Fingerpint of the public key' }),
    ),
    fingerprint_sha256: t.Optional(
      t.String({ example: 'example', description: 'SHA256 Fingerpint of the public key' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Sftp Host Key ID',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'example', description: 'The friendly name of this SFTP Host Key.' }),
    ),
  },
  { description: 'Create Sftp Host Key' },
)

export const UserEntitySchema = t.Object(
  {
    active_2fa: t.Optional(
      t.Boolean({ example: true, description: 'Is 2fa active for the user?' }),
    ),
    admin_group_ids: t.Optional(
      t.Array(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: [1] }),
        { example: [1], description: 'List of group IDs of which this user is an administrator' },
      ),
    ),
    allowed_ips: t.Optional(
      t.String({
        example: '127.0.0.1',
        description: 'A list of allowed IPs if applicable.  Newline delimited',
      }),
    ),
    api_keys_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of api keys associated with this user',
      }),
    ),
    attachments_permission: t.Optional(
      t.Boolean({
        example: true,
        description:
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
      }),
    ),
    authenticate_until: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'Scheduled Date/Time at which user will be deactivated',
      }),
    ),
    authentication_method: t.Optional(
      t.UnionEnum(
        [
          'password',
          'unused_former_ldap',
          'sso',
          'none',
          'email_signup',
          'password_with_imported_hash',
        ],
        { example: 'password', description: 'How is this user authenticated?', default: undefined },
      ),
    ),
    avatar_url: t.Optional(
      t.String({ example: 'example', description: "URL holding the user's avatar" }),
    ),
    billing_permission: t.Optional(
      t.Boolean({
        description:
          'Allow this user to perform operations on the account, payments, and invoices?',
      }),
    ),
    bypass_inactive_disable: t.Optional(
      t.Boolean({ description: 'Exempt this user from being disabled based on inactivity?' }),
    ),
    bypass_site_allowed_ips: t.Optional(
      t.Boolean({ description: 'Allow this user to skip site-wide IP blacklists?' }),
    ),
    company: t.Optional(t.String({ example: 'ACME Corp.', description: "User's company" })),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'When this user was created' }),
    ),
    dav_permission: t.Optional(
      t.Boolean({ example: true, description: 'Can the user connect with WebDAV?' }),
    ),
    days_remaining_until_password_expire: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of days remaining until password expires',
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
      }),
    ),
    email: t.Optional(
      t.String({ format: 'email', example: 'example', description: 'User email address' }),
    ),
    externally_managed: t.Optional(
      t.Boolean({ example: true, description: 'Is this user managed by a SsoStrategy?' }),
    ),
    first_login_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: "User's first login time" }),
    ),
    ftp_permission: t.Optional(
      t.Boolean({ example: true, description: 'Can the user access with FTP/FTPS?' }),
    ),
    group_ids: t.Optional(
      t.String({
        example: 'example',
        description: 'Comma-separated list of group IDs of which this user is a member',
      }),
    ),
    header_text: t.Optional(
      t.String({
        example: 'User-specific message.',
        description: 'Text to display to the user in the header of the UI',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'User ID',
      }),
    ),
    language: t.Optional(t.String({ example: 'en', description: 'Preferred language' })),
    last_active_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description:
          "User's most recent activity time, which is the latest of most recent login, most recent API use, enablement, or creation",
      }),
    ),
    last_api_use_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: "User's most recent API use time" }),
    ),
    last_dav_login_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: "User's most recent login time via WebDAV",
      }),
    ),
    last_desktop_login_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: "User's most recent login time via Desktop app",
      }),
    ),
    last_ftp_login_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: "User's most recent login time via FTP",
      }),
    ),
    last_login_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: "User's most recent login time via any protocol",
      }),
    ),
    last_protocol_cipher: t.Optional(
      t.String({ example: 'example', description: 'The most recent protocol and cipher used' }),
    ),
    last_restapi_login_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: "User's most recent login time via Rest API",
      }),
    ),
    last_sftp_login_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: "User's most recent login time via SFTP",
      }),
    ),
    last_web_login_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: "User's most recent login time via web",
      }),
    ),
    lockout_expires: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'Time in the future that the user will no longer be locked out if applicable',
      }),
    ),
    name: t.Optional(t.String({ example: 'John Doe', description: "User's full name" })),
    notes: t.Optional(
      t.String({
        example: 'Internal notes on this user.',
        description: 'Any internal notes on the user',
      }),
    ),
    notification_daily_send_time: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 18,
        description:
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
      }),
    ),
    office_integration_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enable integration with Office for the web?' }),
    ),
    password_expire_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Password expiration datetime' }),
    ),
    password_expired: t.Optional(
      t.Boolean({ example: true, description: "Is user's password expired?" }),
    ),
    password_set_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: "Last time the user's password was set",
      }),
    ),
    password_validity_days: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of days to allow user to use the same password',
      }),
    ),
    public_keys_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of public keys associated with this user',
      }),
    ),
    receive_admin_alerts: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
      }),
    ),
    require_2fa: t.Optional(
      t.UnionEnum(['use_system_setting', 'always_require', 'never_require'], {
        example: 'always_require',
        description: '2FA required setting',
        default: undefined,
      }),
    ),
    require_password_change: t.Optional(
      t.Boolean({
        example: true,
        description: 'Is a password change required upon next user login?',
      }),
    ),
    restapi_permission: t.Optional(
      t.Boolean({ example: true, description: 'Can this user access the REST API?' }),
    ),
    self_managed: t.Optional(
      t.Boolean({
        example: true,
        description: "Does this user manage it's own credentials or is it a shared/bot user?",
      }),
    ),
    sftp_permission: t.Optional(
      t.Boolean({ example: true, description: 'Can the user access with SFTP?' }),
    ),
    site_admin: t.Optional(
      t.Boolean({ example: true, description: 'Is the user an administrator for this site?' }),
    ),
    skip_welcome_screen: t.Optional(
      t.Boolean({ example: true, description: 'Skip Welcome page in the UI?' }),
    ),
    ssl_required: t.Optional(
      t.UnionEnum(['use_system_setting', 'always_require', 'never_require'], {
        example: 'always_require',
        description: 'SSL required setting',
        default: undefined,
      }),
    ),
    sso_strategy_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
      }),
    ),
    subscribe_to_newsletter: t.Optional(
      t.Boolean({ example: true, description: 'Is the user subscribed to the newsletter?' }),
    ),
    time_zone: t.Optional(
      t.String({ example: 'Pacific Time (US & Canada)', description: 'User time zone' }),
    ),
    type_of_2fa: t.Optional(
      t.String({
        example: 'yubi',
        description:
          'Type(s) of 2FA methods in use.  Will be either `sms`, `totp`, `u2f`, `yubi`, or multiple values sorted alphabetically and joined by an underscore.',
      }),
    ),
    user_root: t.Optional(
      t.String({
        example: 'example',
        description:
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
      }),
    ),
    username: t.Optional(t.String({ example: 'user', description: "User's username" })),
  },
  { description: 'Create User' },
)

export const SiteEntitySchema = t.Object(
  {
    active_sftp_host_key_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Id of the currently selected custom SFTP Host Key',
      }),
    ),
    admin_user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'User ID for the main site administrator',
      }),
    ),
    allow_bundle_names: t.Optional(
      t.Boolean({ example: true, description: 'Are manual Bundle names allowed?' }),
    ),
    allowed_2fa_method_bypass_for_ftp_sftp_dav: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
      }),
    ),
    allowed_2fa_method_sms: t.Optional(
      t.Boolean({ example: true, description: 'Is SMS two factor authentication allowed?' }),
    ),
    allowed_2fa_method_totp: t.Optional(
      t.Boolean({ example: true, description: 'Is TOTP two factor authentication allowed?' }),
    ),
    allowed_2fa_method_u2f: t.Optional(
      t.Boolean({ example: true, description: 'Is U2F two factor authentication allowed?' }),
    ),
    allowed_2fa_method_webauthn: t.Optional(
      t.Boolean({ example: true, description: 'Is WebAuthn two factor authentication allowed?' }),
    ),
    allowed_2fa_method_yubi: t.Optional(
      t.Boolean({ example: true, description: 'Is yubikey two factor authentication allowed?' }),
    ),
    allowed_countries: t.Optional(
      t.String({ example: 'US,DE', description: 'Comma seperated list of allowed Country codes' }),
    ),
    allowed_ips: t.Optional(
      t.String({ example: 'example', description: 'List of allowed IP addresses' }),
    ),
    ask_about_overwrites: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
      }),
    ),
    bundle_activity_notifications: t.Optional(
      t.UnionEnum(['never', 'always', 'per_bundle_setting'], {
        example: 'never',
        description: 'Do Bundle owners receive activity notifications?',
        default: undefined,
      }),
    ),
    bundle_expiration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Site-wide Bundle expiration in days',
      }),
    ),
    bundle_password_required: t.Optional(
      t.Boolean({ example: true, description: 'Do Bundles require password protection?' }),
    ),
    bundle_registration_notifications: t.Optional(
      t.UnionEnum(['never', 'always', 'per_bundle_setting'], {
        example: 'never',
        description: 'Do Bundle owners receive registration notification?',
        default: undefined,
      }),
    ),
    bundle_require_share_recipient: t.Optional(
      t.Boolean({ example: true, description: 'Do Bundles require recipients for sharing?' }),
    ),
    bundle_upload_receipt_notifications: t.Optional(
      t.UnionEnum(['never', 'always', 'per_bundle_setting'], {
        example: 'never',
        description: 'Do Bundle uploaders receive upload confirmation notifications?',
        default: undefined,
      }),
    ),
    bundle_watermark_attachment: t.Optional(ImageEntitySchema),
    bundle_watermark_value: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description:
            'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
        },
      ),
    ),
    color2_left: t.Optional(
      t.String({ example: '#0066a7', description: 'Page link and button color' }),
    ),
    color2_link: t.Optional(t.String({ example: '#d34f5d', description: 'Top bar link color' })),
    color2_text: t.Optional(
      t.String({ example: '#0066a7', description: 'Page link and button color' }),
    ),
    color2_top: t.Optional(
      t.String({ example: '#000000', description: 'Top bar background color' }),
    ),
    color2_top_text: t.Optional(
      t.String({ example: '#ffffff', description: 'Top bar text color' }),
    ),
    contact_name: t.Optional(
      t.String({ example: 'John Doe', description: 'Site main contact name' }),
    ),
    created_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Time this site was created' }),
    ),
    currency: t.Optional(t.String({ example: 'USD', description: 'Preferred currency' })),
    custom_namespace: t.Optional(
      t.Boolean({ example: true, description: 'Is this site using a custom namespace for users?' }),
    ),
    days_to_retain_backups: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 30,
        description: 'Number of days to keep deleted files',
      }),
    ),
    default_time_zone: t.Optional(
      t.String({ example: 'Pacific Time (US & Canada)', description: 'Site default time zone' }),
    ),
    desktop_app: t.Optional(
      t.Boolean({ example: true, description: 'Is the desktop app enabled?' }),
    ),
    desktop_app_session_ip_pinning: t.Optional(
      t.Boolean({ example: true, description: 'Is desktop app session IP pinning enabled?' }),
    ),
    desktop_app_session_lifetime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Desktop app session lifetime (in hours)',
      }),
    ),
    disable_files_certificate_generation: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
      }),
    ),
    disable_notifications: t.Optional(
      t.Boolean({ example: true, description: 'Are notifications disabled?' }),
    ),
    disable_password_reset: t.Optional(
      t.Boolean({ example: true, description: 'Is password reset disabled?' }),
    ),
    disable_users_from_inactivity_period_days: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'If greater than zero, users will unable to login if they do not show activity within this number of days.',
      }),
    ),
    disallowed_countries: t.Optional(
      t.String({
        example: 'US,DE',
        description: 'Comma seperated list of disallowed Country codes',
      }),
    ),
    domain: t.Optional(t.String({ example: 'my-custom-domain.com', description: 'Custom domain' })),
    domain_hsts_header: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
      }),
    ),
    domain_letsencrypt_chain: t.Optional(
      t.UnionEnum(['default', 'isrg_root_x1', 'dst_root_ca_x3'], {
        example: 'example',
        description: 'Letsencrypt chain to use when registering SSL Certificate for domain.',
        default: undefined,
      }),
    ),
    email: t.Optional(
      t.String({ format: 'email', example: 'example', description: 'Main email for this site' }),
    ),
    folder_permissions_groups_only: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
      }),
    ),
    ftp_enabled: t.Optional(t.Boolean({ example: true, description: 'Is FTP enabled?' })),
    hipaa: t.Optional(
      t.Boolean({
        example: true,
        description: 'Is there a signed HIPAA BAA between Files.com and this site?',
      }),
    ),
    icon128: t.Optional(ImageEntitySchema),
    icon16: t.Optional(ImageEntitySchema),
    icon32: t.Optional(ImageEntitySchema),
    icon48: t.Optional(ImageEntitySchema),
    immutable_files_set_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Can files be modified?' }),
    ),
    include_password_in_welcome_email: t.Optional(
      t.Boolean({ example: true, description: 'Include password in emails to new users?' }),
    ),
    language: t.Optional(t.String({ example: 'en', description: 'Site default language' })),
    ldap_base_dn: t.Optional(
      t.String({ example: 'example', description: 'Base DN for looking up users in LDAP server' }),
    ),
    ldap_domain: t.Optional(
      t.String({
        example: 'mysite.com',
        description: 'Domain name that will be appended to usernames',
      }),
    ),
    ldap_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Main LDAP setting: is LDAP enabled?' }),
    ),
    ldap_group_action: t.Optional(
      t.String({ example: 'disabled', description: 'Should we sync groups from LDAP server?' }),
    ),
    ldap_group_exclusion: t.Optional(
      t.String({
        example: 'example',
        description:
          'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
      }),
    ),
    ldap_group_inclusion: t.Optional(
      t.String({
        example: 'example',
        description:
          'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
      }),
    ),
    ldap_host: t.Optional(t.String({ example: 'ldap.site.com', description: 'LDAP host' })),
    ldap_host_2: t.Optional(
      t.String({ example: 'ldap2.site.com', description: 'LDAP backup host' }),
    ),
    ldap_host_3: t.Optional(
      t.String({ example: 'ldap3.site.com', description: 'LDAP backup host' }),
    ),
    ldap_port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'LDAP port',
      }),
    ),
    ldap_secure: t.Optional(t.Boolean({ example: true, description: 'Use secure LDAP?' })),
    ldap_type: t.Optional(t.String({ example: 'open_ldap', description: 'LDAP type' })),
    ldap_user_action: t.Optional(
      t.String({ example: 'disabled', description: 'Should we sync users from LDAP server?' }),
    ),
    ldap_user_include_groups: t.Optional(
      t.String({
        example: 'example',
        description:
          'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
      }),
    ),
    ldap_username: t.Optional(
      t.String({
        example: '[ldap username]',
        description: 'Username for signing in to LDAP server.',
      }),
    ),
    ldap_username_field: t.Optional(
      t.String({ example: 'sAMAccountName', description: 'LDAP username field' }),
    ),
    login_help_text: t.Optional(
      t.String({ example: 'Login page help text.', description: 'Login help text' }),
    ),
    logo: t.Optional(ImageEntitySchema),
    max_prior_passwords: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of prior passwords to disallow',
      }),
    ),
    mobile_app: t.Optional(t.Boolean({ example: true, description: 'Is the mobile app enabled?' })),
    mobile_app_session_ip_pinning: t.Optional(
      t.Boolean({ example: true, description: 'Is mobile app session IP pinning enabled?' }),
    ),
    mobile_app_session_lifetime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Mobile app session lifetime (in hours)',
      }),
    ),
    motd_text: t.Optional(
      t.String({
        example: 'example',
        description: 'A message to show users when they connect via FTP or SFTP.',
      }),
    ),
    motd_use_for_ftp: t.Optional(
      t.Boolean({ example: true, description: 'Show message to users connecting via FTP' }),
    ),
    motd_use_for_sftp: t.Optional(
      t.Boolean({ example: true, description: 'Show message to users connecting via SFTP' }),
    ),
    name: t.Optional(t.String({ example: 'My Site', description: 'Site name' })),
    next_billing_amount: t.Optional(
      t.Number({ format: 'double', example: 1, description: 'Next billing amount' }),
    ),
    next_billing_date: t.Optional(
      t.String({ example: 'Apr 20', description: 'Next billing date' }),
    ),
    non_sso_groups_allowed: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
      }),
    ),
    non_sso_users_allowed: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
      }),
    ),
    office_integration_available: t.Optional(
      t.Boolean({ example: true, description: 'Allow users to use Office for the web?' }),
    ),
    office_integration_type: t.Optional(
      t.UnionEnum(['only_office', 'office_365', 'disabled'], {
        example: 'example',
        description: 'Office integration application used to edit and view the MS Office documents',
        default: undefined,
      }),
    ),
    oncehub_link: t.Optional(
      t.String({
        example: 'https://go.oncehub.com/files',
        description: 'Link to scheduling a meeting with our Sales team',
      }),
    ),
    opt_out_global: t.Optional(
      t.Boolean({ example: true, description: 'Use servers in the USA only?' }),
    ),
    overage_notified_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'Last time the site was notified about an overage',
      }),
    ),
    overage_notify: t.Optional(
      t.Boolean({ example: true, description: 'Notify site email of overages?' }),
    ),
    overdue: t.Optional(
      t.Boolean({ example: true, description: "Is this site's billing overdue?" }),
    ),
    password_min_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Shortest password length for users',
      }),
    ),
    password_require_letter: t.Optional(
      t.Boolean({ example: true, description: 'Require a letter in passwords?' }),
    ),
    password_require_mixed: t.Optional(
      t.Boolean({
        example: true,
        description: 'Require lower and upper case letters in passwords?',
      }),
    ),
    password_require_number: t.Optional(
      t.Boolean({ example: true, description: 'Require a number in passwords?' }),
    ),
    password_require_special: t.Optional(
      t.Boolean({ example: true, description: 'Require special characters in password?' }),
    ),
    password_require_unbreached: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
      }),
    ),
    password_requirements_apply_to_bundles: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
      }),
    ),
    password_validity_days: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of days password is valid',
      }),
    ),
    phone: t.Optional(t.String({ example: '555-555-5555', description: 'Site phone number' })),
    pin_all_remote_servers_to_site_region: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
      }),
    ),
    reply_to_email: t.Optional(
      t.String({
        format: 'email',
        example: 'example',
        description: 'Reply-to email for this site',
      }),
    ),
    require_2fa: t.Optional(
      t.Boolean({ example: true, description: 'Require two-factor authentication for all users?' }),
    ),
    require_2fa_stop_time: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description:
          'If set, requirement for two-factor authentication has been scheduled to end on this date-time.',
      }),
    ),
    require_2fa_user_type: t.Optional(
      t.UnionEnum(['all', 'folder_and_site_admins', 'site_admins'], {
        example: '`site_admins`',
        description:
          'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
        default: undefined,
      }),
    ),
    session: t.Optional(SessionEntitySchema),
    session_expiry: t.Optional(
      t.Number({ format: 'double', example: 6, description: 'Session expiry in hours' }),
    ),
    session_expiry_minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 360,
        description: 'Session expiry in minutes',
      }),
    ),
    session_pinned_by_ip: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
      }),
    ),
    sftp_enabled: t.Optional(t.Boolean({ example: true, description: 'Is SFTP enabled?' })),
    sftp_host_key_type: t.Optional(
      t.UnionEnum(['default', 'exavault', 'custom'], {
        example: 'default',
        description: 'Sftp Host Key Type',
        default: undefined,
      }),
    ),
    sftp_insecure_ciphers: t.Optional(
      t.Boolean({
        description:
          'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
      }),
    ),
    sftp_user_root_enabled: t.Optional(
      t.Boolean({ description: 'Use user FTP roots also for SFTP?' }),
    ),
    sharing_enabled: t.Optional(t.Boolean({ example: true, description: 'Allow bundle creation' })),
    show_request_access_link: t.Optional(
      t.Boolean({
        example: true,
        description: 'Show request access link for users without access?  Currently unused.',
      }),
    ),
    site_footer: t.Optional(
      t.String({ example: 'example', description: 'Custom site footer text' }),
    ),
    site_header: t.Optional(
      t.String({ example: 'example', description: 'Custom site header text' }),
    ),
    smtp_address: t.Optional(
      t.String({ example: 'smtp.my-mail-server.com', description: 'SMTP server hostname or IP' }),
    ),
    smtp_authentication: t.Optional(
      t.String({ example: 'plain', description: 'SMTP server authentication type' }),
    ),
    smtp_from: t.Optional(
      t.String({
        example: 'me@my-mail-server.com',
        description: 'From address to use when mailing through custom SMTP',
      }),
    ),
    smtp_port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 25,
        description: 'SMTP server port',
      }),
    ),
    smtp_username: t.Optional(t.String({ example: 'mail', description: 'SMTP server username' })),
    ssl_required: t.Optional(
      t.Boolean({ example: true, description: 'Is SSL required?  Disabling this is insecure.' }),
    ),
    subdomain: t.Optional(t.String({ example: 'mysite', description: 'Site subdomain' })),
    switch_to_plan_date: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'If switching plans, when does the new plan take effect?',
      }),
    ),
    tls_disabled: t.Optional(
      t.Boolean({
        description: 'Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.',
      }),
    ),
    trial_days_left: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of days left in trial',
      }),
    ),
    trial_until: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'When does this Site trial expire?' }),
    ),
    updated_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Last time this Site was updated' }),
    ),
    uploads_via_email_authentication: t.Optional(
      t.Boolean({
        example: true,
        description: 'Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?',
      }),
    ),
    use_provided_modified_at: t.Optional(
      t.Boolean({
        example: true,
        description: 'Allow uploaders to set `provided_modified_at` for uploaded files?',
      }),
    ),
    user: t.Optional(UserEntitySchema),
    user_lockout: t.Optional(
      t.Boolean({
        example: true,
        description: 'Will users be locked out after incorrect login attempts?',
      }),
    ),
    user_lockout_lock_period: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'How many hours to lock user out for failed password?',
      }),
    ),
    user_lockout_tries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'Number of login tries within `user_lockout_within` hours before users are locked out',
      }),
    ),
    user_lockout_within: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 6,
        description: 'Number of hours for user lockout window',
      }),
    ),
    user_requests_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enable User Requests feature' }),
    ),
    user_requests_notify_admins: t.Optional(
      t.Boolean({
        example: true,
        description: 'Send email to site admins when a user request is received?',
      }),
    ),
    welcome_custom_text: t.Optional(
      t.String({
        example: 'Welcome to my site!',
        description: 'Custom text send in user welcome email',
      }),
    ),
    welcome_email_cc: t.Optional(
      t.String({
        format: 'email',
        example: 'example',
        description: 'Include this email in welcome emails if enabled',
      }),
    ),
    welcome_email_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Will the welcome email be sent to new users?' }),
    ),
    welcome_email_subject: t.Optional(
      t.String({
        example: 'example',
        description: 'Include this email subject in welcome emails if enabled',
      }),
    ),
    welcome_screen: t.Optional(
      t.UnionEnum(['enabled', 'hidden', 'disabled'], {
        example: 'user_controlled',
        description: 'Does the welcome screen appear?',
        default: undefined,
      }),
    ),
    windows_mode_ftp: t.Optional(
      t.Boolean({ example: true, description: 'Does FTP user Windows emulation mode?' }),
    ),
  },
  { description: 'Show site settings' },
)

export const SsoStrategyEntitySchema = t.Object(
  {
    deprovision_behavior: t.Optional(
      t.UnionEnum(['disable', 'delete'], {
        example: 'disable',
        description: 'Method used for deprovisioning users.',
        default: undefined,
      }),
    ),
    deprovision_groups: t.Optional(
      t.Boolean({
        description:
          'Auto-deprovision group membership based on group memberships on the SSO side?',
      }),
    ),
    deprovision_users: t.Optional(t.Boolean({ description: 'Auto-deprovision users?' })),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Is strategy enabled?  This may become automatically set to `false` after a high number and duration of failures.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID',
      }),
    ),
    label: t.Optional(
      t.String({
        example: 'My Corporate SSO Provider',
        description: 'Custom label for the SSO provider on the login page.',
      }),
    ),
    ldap_base_dn: t.Optional(
      t.String({ example: 'example', description: 'Base DN for looking up users in LDAP server' }),
    ),
    ldap_domain: t.Optional(
      t.String({
        example: 'mysite.com',
        description: 'Domain name that will be appended to LDAP usernames',
      }),
    ),
    ldap_host: t.Optional(t.String({ example: 'ldap.site.com', description: 'LDAP host' })),
    ldap_host_2: t.Optional(
      t.String({ example: 'ldap2.site.com', description: 'LDAP backup host' }),
    ),
    ldap_host_3: t.Optional(
      t.String({ example: 'ldap3.site.com', description: 'LDAP backup host' }),
    ),
    ldap_port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'LDAP port',
      }),
    ),
    ldap_secure: t.Optional(t.Boolean({ example: true, description: 'Use secure LDAP?' })),
    ldap_username: t.Optional(
      t.String({
        example: '[ldap username]',
        description: 'Username for signing in to LDAP server.',
      }),
    ),
    ldap_username_field: t.Optional(
      t.UnionEnum(['sAMAccountName', 'userPrincipalName'], {
        example: 'sAMAccountName',
        description: 'LDAP username field',
        default: undefined,
      }),
    ),
    logo_url: t.Optional(
      t.String({
        example: 'https://mysite.files.com/.../logo.png',
        description: 'URL holding a custom logo for the SSO provider on the login page.',
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['oauth2', '_unused_openid2', 'saml', 'active_directory', 'open_ldap', 'scim'], {
        example: 'oauth2',
        description: 'SSO Protocol',
        default: undefined,
      }),
    ),
    provider: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { example: 'okta', description: 'Provider name', default: undefined },
      ),
    ),
    provision_attachments_permission: t.Optional(
      t.Boolean({
        example: true,
        description:
          'DEPRECATED: Auto-provisioned users get Sharing permission. Use a Group with the Bundle permission instead.',
      }),
    ),
    provision_company: t.Optional(
      t.String({
        example: 'ACME Corp.',
        description: 'Default company for auto provisioned users.',
      }),
    ),
    provision_dav_permission: t.Optional(
      t.Boolean({ example: true, description: 'Auto-provisioned users get WebDAV permission?' }),
    ),
    provision_email_signup_groups: t.Optional(
      t.String({
        example: 'Employees',
        description:
          'Comma-separated list of group names whose members will be created with email_signup authentication.',
      }),
    ),
    provision_ftp_permission: t.Optional(
      t.Boolean({ example: true, description: 'Auto-provisioned users get FTP permission?' }),
    ),
    provision_group_default: t.Optional(
      t.String({
        example: 'Employees',
        description:
          'Comma-separated list of group names for groups to automatically add all auto-provisioned users to.',
      }),
    ),
    provision_group_exclusion: t.Optional(
      t.String({
        example: 'Employees',
        description:
          'Comma-separated list of group names for groups (with optional wildcards) that will be excluded from auto-provisioning.',
      }),
    ),
    provision_group_inclusion: t.Optional(
      t.String({
        example: 'Employees',
        description:
          'Comma-separated list of group names for groups (with optional wildcards) that will be auto-provisioned.',
      }),
    ),
    provision_group_required: t.Optional(
      t.String({
        example: 'example',
        description:
          'Comma or newline separated list of group names (with optional wildcards) to require membership for user provisioning.',
      }),
    ),
    provision_groups: t.Optional(
      t.Boolean({
        description: 'Auto-provision group membership based on group memberships on the SSO side?',
      }),
    ),
    provision_sftp_permission: t.Optional(
      t.Boolean({ example: true, description: 'Auto-provisioned users get SFTP permission?' }),
    ),
    provision_site_admin_groups: t.Optional(
      t.String({
        example: 'Employees',
        description:
          'Comma-separated list of group names whose members will be created as Site Admins.',
      }),
    ),
    provision_time_zone: t.Optional(
      t.String({
        example: 'Eastern Time (US & Canada)',
        description: 'Default time zone for auto provisioned users.',
      }),
    ),
    provision_users: t.Optional(t.Boolean({ description: 'Auto-provision users?' })),
    saml_provider_cert_fingerprint: t.Optional(
      t.String({
        example: 'example',
        description:
          'Identity provider sha256 cert fingerprint if saml_provider_metadata_url is not available.',
      }),
    ),
    saml_provider_issuer_url: t.Optional(
      t.String({ example: 'example', description: 'Identity provider issuer url' }),
    ),
    saml_provider_metadata_content: t.Optional(
      t.String({ example: 'example', description: 'Custom identity provider metadata' }),
    ),
    saml_provider_metadata_url: t.Optional(
      t.String({ example: 'example', description: 'Metadata URL for the SAML identity provider' }),
    ),
    saml_provider_slo_target_url: t.Optional(
      t.String({ example: 'example', description: 'Identity provider SLO endpoint' }),
    ),
    saml_provider_sso_target_url: t.Optional(
      t.String({
        example: 'example',
        description:
          'Identity provider SSO endpoint if saml_provider_metadata_url is not available.',
      }),
    ),
    scim_authentication_method: t.Optional(
      t.UnionEnum(['none', 'basic', 'token'], {
        example: 'example',
        description: 'SCIM authentication type.',
        default: undefined,
      }),
    ),
    scim_oauth_access_token: t.Optional(
      t.String({ example: 'example', description: 'SCIM OAuth Access Token.' }),
    ),
    scim_oauth_access_token_expires_at: t.Optional(
      t.String({ example: 'example', description: 'SCIM OAuth Access Token Expiration Time.' }),
    ),
    scim_username: t.Optional(t.String({ example: 'example', description: 'SCIM username.' })),
    subdomain: t.Optional(t.String({ example: 'my-site', description: 'Subdomain' })),
  },
  { description: 'List Sso Strategies' },
)

export const StatusEntitySchema = t.Object(
  {
    clickwrap_body: t.Optional(
      t.String({ example: 'example', description: 'Required Clickwrap body' }),
    ),
    clickwrap_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Required Clickwrap id',
      }),
    ),
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'Status HTTP code',
      }),
    ),
    data: t.Optional(AutoEntitySchema),
    errors: t.Optional(
      t.Array(ErrorsEntitySchema, { example: [null], description: 'A list of api errors' }),
    ),
    message: t.Optional(t.String({ example: 'example', description: 'Error message' })),
    status: t.Optional(t.String({ example: '', description: 'Status message' })),
  },
  { description: 'Test webhook.' },
)

export const StyleEntitySchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Style ID',
      }),
    ),
    logo: t.Optional(ImageEntitySchema),
    path: t.Optional(t.String({ example: 'example', description: 'Folder path' })),
    thumbnail: t.Optional(ImageEntitySchema),
  },
  { description: 'Show Style' },
)

export const UsageDailySnapshotEntitySchema = t.Object(
  {
    api_usage_available: t.Optional(
      t.Boolean({
        example: true,
        description:
          'True if the API usage fields `read_api_usage` and `write_api_usage` can be relied upon.  If this is false, we suggest hiding that value from any UI.',
      }),
    ),
    current_storage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'GB of Files Native Storage used on this day.',
      }),
    ),
    date: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'The date of this usage record' }),
    ),
    deleted_files_counted_in_minimum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'GB of Files Native Storage used on this day for files that have been permanently deleted but were uploaded less than 30 days ago, and are still billable.',
      }),
    ),
    deleted_files_storage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'GB of Files Native Storage used on this day for files that have been deleted and are stored as backups.',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the usage record',
      }),
    ),
    read_api_usage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'Read API Calls used on this day. Note: only updated for days before the current day.',
      }),
    ),
    root_storage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'GB of Files Native Storage used for the root folder.  Included here because this value will not be part of `usage_by_top_level_dir`',
      }),
    ),
    usage_by_top_level_dir: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description: 'Usage broken down by each top-level folder',
        },
      ),
    ),
    user_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of billable users as of this day.',
      }),
    ),
    write_api_usage: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description:
          'Write API Calls used on this day. Note: only updated for days before the current day.',
      }),
    ),
  },
  { description: 'List Usage Daily Snapshots' },
)

export const UsageSnapshotEntitySchema = t.Object(
  {
    bytes_sent: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Transfer Usage for period - Outbound GB from Files Native Storage',
      }),
    ),
    current_storage: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description:
          'Current total Storage Usage GB as of end date (not necessarily high water mark, which is used for billing)',
      }),
    ),
    deleted_files_counted_in_minimum: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description:
          'Storage Usage for files that are deleted but uploaded within last 30 days as of end date (not necessarily high water mark, which is used for billing)',
      }),
    ),
    deleted_files_storage: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description:
          'Storage Usage for files that are deleted but retained as backups as of end date (not necessarily high water mark, which is used for billing)',
      }),
    ),
    end_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Usage snapshot end date/time' }),
    ),
    high_water_storage: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Highest Storage Usage GB recorded in time period (used for billing)',
      }),
    ),
    high_water_user_count: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Highest user count number in time period',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Usage snapshot ID',
      }),
    ),
    root_storage: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description:
          'Storage Usage for root folder as of end date (not necessarily high water mark, which is used for billing)',
      }),
    ),
    start_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Usage snapshot start date/time' }),
    ),
    sync_bytes_received: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Transfer Usage for period - Inbound GB to Remote Servers (Sync/Mount)',
      }),
    ),
    sync_bytes_sent: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Transfer Usage for period - Outbound GB from Remote Servers (Sync/Mount)',
      }),
    ),
    total_billable_transfer_usage: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Transfer usage for period - Total Billable amount',
      }),
    ),
    total_billable_usage: t.Optional(
      t.Number({
        format: 'double',
        example: 1,
        description: 'Storage + Transfer Usage - Total Billable amount',
      }),
    ),
    usage_by_top_level_dir: t.Optional(
      t.Object(
        {},
        {
          example: { key: 'example value' },
          description:
            'Storage Usage - map of root folders to their usage as of end date (not necessarily high water mark, which is used for billing)',
        },
      ),
    ),
  },
  { description: 'List Usage Snapshots' },
)

export const UserCipherUseEntitySchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description:
          'The earliest recorded use of this combination of interface and protocol and cipher (for this user)',
      }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'UserCipherUse ID',
      }),
    ),
    interface: t.Optional(
      t.UnionEnum(['web', 'ftp', 'sftp', 'dav', 'desktop', 'restapi', 'robot', 'jsapi'], {
        example: 'restapi',
        description: 'The interface accessed',
        default: undefined,
      }),
    ),
    protocol_cipher: t.Optional(
      t.String({
        example: 'TLSv1.2; ECDHE-RSA-AES256-GCM-SHA384',
        description: 'The protocol and cipher employed',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description:
          'The most recent use of this combination of interface and protocol and cipher (for this user)',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID of the user who performed this access',
      }),
    ),
  },
  { description: 'List User Cipher Uses' },
)

export const UserRequestEntitySchema = t.Object(
  {
    details: t.Optional(
      t.String({ example: 'Changed Departments', description: "Details of the user's request" }),
    ),
    email: t.Optional(
      t.String({ format: 'email', example: 'example', description: 'User email address' }),
    ),
    id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'ID',
      }),
    ),
    name: t.Optional(t.String({ example: 'John Doe', description: "User's full name" })),
  },
  { description: 'Create User Request' },
)

export const WebhookTestEntitySchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 200,
        description: 'Status HTTP code',
      }),
    ),
    data: t.Optional(AutoEntitySchema),
    message: t.Optional(t.String({ example: '', description: 'Error message' })),
    status: t.Optional(t.String({ example: '', description: 'Status message' })),
    success: t.Optional(
      t.Boolean({ example: true, description: 'The success status of the webhook test' }),
    ),
  },
  { description: 'Create Webhook Test' },
)

export const PatchFormFieldSetsSchema = t.Object(
  {
    form_fields: t.Optional(
      t.Array(
        t.Object({
          default_option: t.Optional(
            t.String({ description: 'Default option to be preselected in the dropdown or radio.' }),
          ),
          field_type: t.Optional(
            t.String({ description: 'Type of field: text, text_area, dropdown, or radio' }),
          ),
          help_text: t.Optional(t.String({ description: 'Help text of field' })),
          id: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Id of existing Form Field',
            }),
          ),
          label: t.Optional(t.String({ description: 'Label of Field' })),
          options_for_select: t.Optional(
            t.String({ description: 'List of options for dropdown or radio' }),
          ),
          required: t.Optional(
            t.Boolean({ description: 'Is this a required field? (default true)' }),
          ),
        }),
      ),
    ),
    skip_company: t.Optional(t.Boolean({ description: 'Skip validating company' })),
    skip_email: t.Optional(t.Boolean({ description: 'Skip validating form email' })),
    skip_name: t.Optional(t.Boolean({ description: 'Skip validating form name' })),
    title: t.Optional(t.String({ description: 'Title to be displayed' })),
  },
  { description: 'Update Form Field Set' },
)

export const PostFormFieldSetsSchema = t.Object(
  {
    form_fields: t.Optional(
      t.Array(
        t.Object({
          default_option: t.Optional(
            t.String({ description: 'Default option to be preselected in the dropdown or radio.' }),
          ),
          field_type: t.Optional(
            t.String({ description: 'Type of field: text, text_area, dropdown, or radio' }),
          ),
          help_text: t.Optional(t.String({ description: 'Help text of field' })),
          id: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Id of existing Form Field',
            }),
          ),
          label: t.Optional(t.String({ description: 'Label of Field' })),
          options_for_select: t.Optional(
            t.String({ description: 'List of options for dropdown or radio' }),
          ),
          required: t.Optional(
            t.Boolean({ description: 'Is this a required field? (default true)' }),
          ),
        }),
      ),
    ),
    skip_company: t.Optional(t.Boolean({ description: 'Skip validating company' })),
    skip_email: t.Optional(t.Boolean({ description: 'Skip validating form email' })),
    skip_name: t.Optional(t.Boolean({ description: 'Skip validating form name' })),
    title: t.Optional(t.String({ description: 'Title to be displayed' })),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  },
  { description: 'Create Form Field Set' },
)
