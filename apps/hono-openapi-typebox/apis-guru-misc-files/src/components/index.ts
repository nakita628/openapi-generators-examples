import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const InvoiceLineItemEntitySchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Invoice line item amount', examples: [1] })),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Invoice line item created at date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Invoice line item description',
        examples: ['Service from 2019-01-01 through 2019-12-31'],
      }),
    ),
    plan: Type.Optional(Type.String({ description: 'Plan name', examples: ['Premier'] })),
    service_end_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Invoice line item service end date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    service_start_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Invoice line item service start date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    site: Type.Optional(Type.String({ description: 'Site name', examples: ['My site'] })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('invoice'),
          Type.Literal('invoice_adjustment'),
          Type.Literal('usage_overage'),
          Type.Literal('user_overage'),
          Type.Literal('addon_subscription'),
          Type.Literal('misc_fee'),
          Type.Literal('usage_overage_adjustment'),
          Type.Literal('user_overage_adjustment'),
          Type.Literal('addon_subscription_adjustment'),
          Type.Literal('misc_fee_adjustment'),
          Type.Literal('credit_expiration'),
        ],
        { description: 'Invoice line item type', examples: ['invoice'] },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Invoice line item updated date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
  },
  { ref: 'InvoiceLineItemEntity' },
)

export type InvoiceLineItemEntity = Static<typeof InvoiceLineItemEntitySchema>

export const PaymentLineItemEntitySchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Payment line item amount', examples: [1] })),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Payment line item created at date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    invoice_id: Type.Optional(Type.Integer({ description: 'Invoice ID', examples: [1] })),
    payment_id: Type.Optional(Type.Integer({ description: 'Payment ID', examples: [1] })),
  },
  { ref: 'PaymentLineItemEntity' },
)

export type PaymentLineItemEntity = Static<typeof PaymentLineItemEntitySchema>

export const AccountLineItemEntitySchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Line item amount', examples: [1] })),
    balance: Type.Optional(Type.Number({ description: 'Line item balance', examples: [1] })),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Line item created at',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    currency: Type.Optional(Type.String({ description: 'Line item currency', examples: ['USD'] })),
    download_uri: Type.Optional(
      Type.String({ description: 'Line item download uri', examples: ['https://url...'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Line item Id', examples: [1] })),
    invoice_line_items: Type.Optional(
      Type.Array(InvoiceLineItemEntitySchema, {
        description: 'Associated invoice line items',
        examples: [[null]],
      }),
    ),
    method: Type.Optional(
      Type.String({ description: 'Line item payment method', examples: ['paypal'] }),
    ),
    payment_line_items: Type.Optional(
      Type.Array(PaymentLineItemEntitySchema, {
        description: 'Associated payment line items',
        examples: [[null]],
      }),
    ),
    payment_reversed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date/time payment was reversed if applicable',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    payment_type: Type.Optional(
      Type.String({ description: 'Type of payment if applicable', examples: ['example'] }),
    ),
    site_name: Type.Optional(
      Type.String({ description: 'Site name this line item is for', examples: ['My Site'] }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Type of line item, either payment or invoice',
        examples: ['invoice'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Line item updated at',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
  },
  { ref: 'AccountLineItemEntity', description: 'List Payments' },
)

export type AccountLineItemEntity = Static<typeof AccountLineItemEntitySchema>

export const ActionEntitySchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [
          Type.Literal('create'),
          Type.Literal('read'),
          Type.Literal('update'),
          Type.Literal('destroy'),
          Type.Literal('move'),
          Type.Literal('login'),
          Type.Literal('failedlogin'),
          Type.Literal('copy'),
          Type.Literal('user_create'),
          Type.Literal('user_update'),
          Type.Literal('user_destroy'),
          Type.Literal('group_create'),
          Type.Literal('group_update'),
          Type.Literal('group_destroy'),
          Type.Literal('permission_create'),
          Type.Literal('permission_destroy'),
          Type.Literal('api_key_create'),
          Type.Literal('api_key_update'),
          Type.Literal('api_key_destroy'),
        ],
        { description: 'Type of action', examples: ['create'] },
      ),
    ),
    destination: Type.Optional(
      Type.String({
        description: 'The destination path for this action, if applicable',
        examples: ['/to_path'],
      }),
    ),
    display: Type.Optional(
      Type.String({
        description: 'Friendly displayed output',
        examples: ['Actual text of the action here.'],
      }),
    ),
    failure_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('expired_trial'),
          Type.Literal('account_overdue'),
          Type.Literal('locked_out'),
          Type.Literal('ip_mismatch'),
          Type.Literal('password_mismatch'),
          Type.Literal('site_mismatch'),
          Type.Literal('username_not_found'),
          Type.Literal('none'),
          Type.Literal('no_ftp_permission'),
          Type.Literal('no_web_permission'),
          Type.Literal('no_directory'),
          Type.Literal('errno_enoent'),
          Type.Literal('no_sftp_permission'),
          Type.Literal('no_dav_permission'),
          Type.Literal('no_restapi_permission'),
          Type.Literal('key_mismatch'),
          Type.Literal('region_mismatch'),
          Type.Literal('expired_access'),
          Type.Literal('desktop_ip_mismatch'),
          Type.Literal('desktop_api_key_not_used_quickly_enough'),
          Type.Literal('disabled'),
          Type.Literal('country_mismatch'),
        ],
        {
          description:
            'Failure type.  If action was a user login or session failure, why did it fail?',
          examples: ['none'],
        },
      ),
    ),
    id: Type.Optional(Type.Integer({ description: 'Action ID', examples: [1] })),
    interface: Type.Optional(
      Type.Union(
        [
          Type.Literal('web'),
          Type.Literal('ftp'),
          Type.Literal('robot'),
          Type.Literal('jsapi'),
          Type.Literal('webdesktopapi'),
          Type.Literal('sftp'),
          Type.Literal('dav'),
          Type.Literal('desktop'),
          Type.Literal('restapi'),
          Type.Literal('scim'),
          Type.Literal('office'),
          Type.Literal('mobile'),
          Type.Literal('as2'),
          Type.Literal('inbound_email'),
          Type.Literal('remote'),
        ],
        { description: 'Interface on which this action occurred.', examples: ['web'] },
      ),
    ),
    ip: Type.Optional(
      Type.String({
        description: 'IP Address that performed this action',
        examples: ['192.283.128.182'],
      }),
    ),
    path: Type.Optional(Type.String({ description: 'Path', examples: ['path'] })),
    source: Type.Optional(
      Type.String({
        description: 'The source path for this action, if applicable',
        examples: ['/from_path'],
      }),
    ),
    targets: Type.Optional(
      Type.Array(Type.Object({}, { examples: [[]] }), { description: 'Targets', examples: [[]] }),
    ),
    user_id: Type.Optional(Type.Integer({ description: 'User ID', examples: [1] })),
    username: Type.Optional(Type.String({ description: 'Username', examples: ['user'] })),
    when: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Action occurrence date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
  },
  { ref: 'ActionEntity', description: 'List site full action history.' },
)

export type ActionEntity = Static<typeof ActionEntitySchema>

export const ActionNotificationExportEntitySchema = Type.Object(
  {
    end_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'End date/time of export range.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    export_version: Type.Optional(
      Type.String({
        description: 'Version of the underlying records for the export.',
        examples: ['example'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'History Export ID', examples: [1] })),
    query_folder: Type.Optional(
      Type.String({
        description: 'Return notifications that were triggered by actions in this folder.',
        examples: ['MyFolder'],
      }),
    ),
    query_message: Type.Optional(
      Type.String({
        description: 'Error message associated with the request, if any.',
        examples: ['Connection Refused'],
      }),
    ),
    query_path: Type.Optional(
      Type.String({
        description: 'Return notifications that were triggered by actions on this specific path.',
        examples: ['MyFile.txt'],
      }),
    ),
    query_request_method: Type.Optional(
      Type.String({
        description: 'The HTTP request method used by the webhook.',
        examples: ['GET'],
      }),
    ),
    query_request_url: Type.Optional(
      Type.String({
        description: 'The target webhook URL.',
        examples: ['http://example.com/webhook'],
      }),
    ),
    query_status: Type.Optional(
      Type.String({
        description: 'The HTTP status returned from the server in response to the webhook request.',
        examples: ['200'],
      }),
    ),
    query_success: Type.Optional(
      Type.Boolean({
        description:
          'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
        examples: [true],
      }),
    ),
    results_url: Type.Optional(
      Type.String({
        description:
          'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
        examples: ['https://files.com/action_notification_results.csv'],
      }),
    ),
    start_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Start date/time of export range.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Status of export.  Valid values: `building`, `ready`, or `failed`',
        examples: ['ready'],
      }),
    ),
  },
  { ref: 'ActionNotificationExportEntity', description: 'Show Action Notification Export' },
)

export type ActionNotificationExportEntity = Static<typeof ActionNotificationExportEntitySchema>

export const ActionNotificationExportResultEntitySchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.Integer({ description: 'When the notification was sent.', examples: [1] }),
    ),
    folder: Type.Optional(
      Type.String({
        description: 'The folder associated with the triggering action for this notification.',
        examples: ['MyFolder'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Notification ID', examples: [1] })),
    message: Type.Optional(
      Type.String({
        description: 'A message indicating the overall status of the webhook notification.',
        examples: ['Success'],
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'The path to the actual file that triggered this notification.',
        examples: ['MyFolder/MyFile.txt'],
      }),
    ),
    request_headers: Type.Optional(
      Type.String({
        description: 'A JSON-encoded string with headers that were sent with the webhook.',
        examples: ['{"User-Agent":"Files.com Webhook"}'],
      }),
    ),
    request_method: Type.Optional(
      Type.String({ description: 'The HTTP verb used to perform the webhook.', examples: ['GET'] }),
    ),
    request_url: Type.Optional(
      Type.String({
        description: 'The webhook request URL.',
        examples: ['www.example.com/webhook_receiver'],
      }),
    ),
    status: Type.Optional(
      Type.Integer({
        description: 'HTTP status code returned in the webhook response.',
        examples: [200],
      }),
    ),
    success: Type.Optional(
      Type.Boolean({
        description: '`true` if the webhook succeeded by receiving a 200 or 204 response.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'ActionNotificationExportResultEntity',
    description: 'List Action Notification Export Results',
  },
)

export type ActionNotificationExportResultEntity = Static<
  typeof ActionNotificationExportResultEntitySchema
>

export const ApiKeyEntitySchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time which API Key was created',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'User-supplied description of API key.', examples: ['example'] }),
    ),
    descriptive_label: Type.Optional(
      Type.String({
        description:
          'Unique label that describes this API key.  Useful for external systems where you may have API keys from multiple accounts and want a human-readable label for each key.',
        examples: ['Site-wide API key for https://site.files.com/ (key ID #1)'],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'API Key expiration date',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'API Key ID', examples: [1] })),
    key: Type.Optional(
      Type.String({ description: 'API Key actual key string', examples: ['[key]'] }),
    ),
    last_use_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "API Key last used - note this value is only updated once per 3 hour period, so the 'actual' time of last use may be up to 3 hours later than this timestamp.",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Internal name for the API Key.  For your use.',
        examples: ['My Main API Key'],
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'Folder path restriction for this api key.',
        examples: ['shared/docs'],
      }),
    ),
    permission_set: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('full'),
          Type.Literal('desktop_app'),
          Type.Literal('sync_app'),
          Type.Literal('office_integration'),
          Type.Literal('mobile_app'),
        ],
        {
          description:
            'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
          examples: ['full'],
        },
      ),
    ),
    platform: Type.Optional(
      Type.String({
        description: 'If this API key represents a Desktop app, what platform was it created on?',
        examples: ['win32'],
      }),
    ),
    url: Type.Optional(Type.String({ description: 'URL for API host.', examples: ['example'] })),
    user_id: Type.Optional(
      Type.Integer({
        description: 'User ID for the owner of this API Key.  May be blank for Site-wide API Keys.',
        examples: [1],
      }),
    ),
  },
  { ref: 'ApiKeyEntity', description: 'List Api Keys' },
)

export type ApiKeyEntity = Static<typeof ApiKeyEntitySchema>

export const AppEntitySchema = Type.Object(
  {
    app_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('sdk'),
          Type.Literal('sso'),
          Type.Literal('remote_server'),
          Type.Literal('folder_behavior'),
          Type.Literal('client_app'),
          Type.Literal('app_integration'),
        ],
        { description: 'The type of the App', examples: ['example'] },
      ),
    ),
    documentation_links: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Collection of named links to documentation',
          examples: [{ 'Important Info': 'http://files.test/learn-more' }],
        },
      ),
    ),
    extended_description: Type.Optional(
      Type.String({ description: 'Long form description of the App', examples: ['example'] }),
    ),
    external_homepage_url: Type.Optional(
      Type.String({ description: 'Link to external homepage', examples: ['example'] }),
    ),
    featured: Type.Optional(
      Type.Boolean({ description: 'Is featured on the App listing?', examples: [true] }),
    ),
    folder_behavior_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('webhook'),
          Type.Literal('file_expiration'),
          Type.Literal('auto_encrypt'),
          Type.Literal('lock_subfolders'),
          Type.Literal('storage_region'),
          Type.Literal('serve_publicly'),
          Type.Literal('create_user_folders'),
          Type.Literal('remote_server_sync'),
          Type.Literal('inbox'),
          Type.Literal('append_timestamp'),
          Type.Literal('limit_file_extensions'),
          Type.Literal('limit_file_regex'),
          Type.Literal('amazon_sns'),
          Type.Literal('watermark'),
          Type.Literal('remote_server_mount'),
          Type.Literal('slack_webhook'),
          Type.Literal('auto_decrypt'),
          Type.Literal('override_upload_filename'),
        ],
        { description: 'Associated Folder Behavior type, if any', examples: ['example'] },
      ),
    ),
    icon_url: Type.Optional(Type.String({ description: 'App icon', examples: ['example'] })),
    logo_thumbnail_url: Type.Optional(
      Type.String({ description: 'Logo thumbnail for the App', examples: ['example'] }),
    ),
    logo_url: Type.Optional(
      Type.String({ description: 'Full size logo for the App', examples: ['example'] }),
    ),
    marketing_youtube_url: Type.Optional(
      Type.String({ description: 'Marketing video page', examples: ['example'] }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the App', examples: ['example'] })),
    remote_server_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ftp'),
          Type.Literal('sftp'),
          Type.Literal('s3'),
          Type.Literal('google_cloud_storage'),
          Type.Literal('webdav'),
          Type.Literal('wasabi'),
          Type.Literal('backblaze_b2'),
          Type.Literal('one_drive'),
          Type.Literal('rackspace'),
          Type.Literal('box'),
          Type.Literal('dropbox'),
          Type.Literal('google_drive'),
          Type.Literal('azure'),
          Type.Literal('sharepoint'),
          Type.Literal('s3_compatible'),
          Type.Literal('azure_files'),
          Type.Literal('files_agent'),
          Type.Literal('filebase'),
        ],
        { description: 'Associated Remote Server type, if any', examples: ['example'] },
      ),
    ),
    screenshot_list_urls: Type.Optional(
      Type.Array(Type.String({ examples: [['example']] }), {
        description: 'Screenshots of the App',
        examples: [['example']],
      }),
    ),
    short_description: Type.Optional(
      Type.String({ description: 'Short description of the App', examples: ['example'] }),
    ),
    sso_strategy_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('google'),
          Type.Literal('auth0'),
          Type.Literal('okta'),
          Type.Literal('atlassian'),
          Type.Literal('azure'),
          Type.Literal('box'),
          Type.Literal('dropbox'),
          Type.Literal('slack'),
          Type.Literal('_unused_ubuntu'),
          Type.Literal('onelogin'),
          Type.Literal('saml'),
          Type.Literal('idaptive'),
          Type.Literal('ldap'),
          Type.Literal('scim'),
        ],
        { description: 'Associated SSO Strategy type, if any', examples: ['example'] },
      ),
    ),
    tutorial_youtube_url: Type.Optional(
      Type.String({ description: 'Tutorial video page', examples: ['example'] }),
    ),
  },
  { ref: 'AppEntity', description: 'List Apps' },
)

export type AppEntity = Static<typeof AppEntitySchema>

export const As2IncomingMessageEntitySchema = Type.Object(
  {
    activity_log: Type.Optional(
      Type.String({ description: 'JSON Structure of the activity log.', examples: ['example'] }),
    ),
    as2_from: Type.Optional(
      Type.String({ description: 'AS2 FROM header of message', examples: ['example'] }),
    ),
    as2_partner_id: Type.Optional(
      Type.Integer({
        description: 'Id of the AS2 Partner associated with this message.',
        examples: [1],
      }),
    ),
    as2_station_id: Type.Optional(
      Type.Integer({
        description: 'Id of the AS2 Station associated with this message.',
        examples: [1],
      }),
    ),
    as2_to: Type.Optional(
      Type.String({ description: 'AS2 TO header of message', examples: ['example'] }),
    ),
    attachment_filename: Type.Optional(
      Type.String({ description: 'Filename of the file being received.', examples: ['example'] }),
    ),
    body_size: Type.Optional(
      Type.String({ description: 'Encrypted Payload Body Size', examples: ['example'] }),
    ),
    content_type: Type.Optional(
      Type.String({
        description: 'Content Type header of the incoming message.',
        examples: ['example'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Message creation date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    date: Type.Optional(Type.String({ description: 'Date Header', examples: ['example'] })),
    encrypted_uri: Type.Optional(
      Type.String({
        description: 'URL to download the encrypted signed smime that is to sent as AS2 body',
        examples: ['example'],
      }),
    ),
    hex_recipient_serial: Type.Optional(
      Type.String({
        description:
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial in hex format.",
        examples: ['A5:EB:C1:95:DC:D8:2B:E7'],
      }),
    ),
    http_headers: Type.Optional(
      Type.Object(
        {},
        {
          description: 'HTTP Headers sent with this message.',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    http_response_code: Type.Optional(
      Type.String({
        description: 'HTTP Response Code sent for this message',
        examples: ['example'],
      }),
    ),
    http_response_headers: Type.Optional(
      Type.Object(
        {},
        {
          description: 'HTTP Headers sent for this message.',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    id: Type.Optional(Type.Integer({ description: 'Id of the AS2 Partner.', examples: [1] })),
    ip: Type.Optional(
      Type.String({ description: 'IP Address of the Sender', examples: ['example'] }),
    ),
    mdn_response_uri: Type.Optional(
      Type.String({ description: 'URL to download the http response body', examples: ['example'] }),
    ),
    message_decrypted: Type.Optional(
      Type.Boolean({ description: 'Message decrypted successfully?', examples: [true] }),
    ),
    message_id: Type.Optional(
      Type.String({ description: 'AS2 Message Id', examples: ['example'] }),
    ),
    message_mdn_returned: Type.Optional(
      Type.Boolean({ description: 'MDN returned?', examples: [true] }),
    ),
    message_processing_success: Type.Optional(
      Type.Boolean({ description: 'Message processed successfully?', examples: [true] }),
    ),
    message_received: Type.Optional(
      Type.Boolean({ description: 'Message body received?', examples: [true] }),
    ),
    message_signature_verified: Type.Optional(
      Type.Boolean({ description: 'Message signature verified?', examples: [true] }),
    ),
    mic: Type.Optional(
      Type.String({ description: 'AS2 Message Integrity Check', examples: ['example'] }),
    ),
    mic_algo: Type.Optional(
      Type.String({
        description: 'AS2 Message Integrity Check Algorithm Used',
        examples: ['example'],
      }),
    ),
    processing_result: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_started'),
          Type.Literal('unable_to_find_station'),
          Type.Literal('unable_to_find_partner'),
          Type.Literal('unable_to_validate_signature'),
          Type.Literal('decrypt_fail'),
          Type.Literal('file_save_fail'),
          Type.Literal('success'),
        ],
        { description: 'Result of processing.', examples: ['example'] },
      ),
    ),
    processing_result_description: Type.Optional(
      Type.String({ description: 'Result of processing description.', examples: ['example'] }),
    ),
    raw_uri: Type.Optional(
      Type.String({
        description: 'URL to download the original file contents',
        examples: ['example'],
      }),
    ),
    recipient_issuer: Type.Optional(
      Type.String({
        description:
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s issuer",
        examples: ['example'],
      }),
    ),
    recipient_serial: Type.Optional(
      Type.String({
        description:
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial",
        examples: ['example'],
      }),
    ),
    smime_signed_uri: Type.Optional(
      Type.String({
        description: 'URL to download the file contents as smime with signature',
        examples: ['example'],
      }),
    ),
    smime_uri: Type.Optional(
      Type.String({
        description: 'URL to download the file contents encoded as smime',
        examples: ['example'],
      }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'AS2 Subject Header', examples: ['example'] }),
    ),
    uuid: Type.Optional(
      Type.String({ description: 'UUID assigned to this message.', examples: ['example'] }),
    ),
  },
  { ref: 'As2IncomingMessageEntity', description: 'List As2 Incoming Messages' },
)

export type As2IncomingMessageEntity = Static<typeof As2IncomingMessageEntitySchema>

export const As2OutgoingMessageEntitySchema = Type.Object(
  {
    activity_log: Type.Optional(
      Type.String({ description: 'JSON Structure of the activity log.', examples: ['example'] }),
    ),
    as2_from: Type.Optional(Type.String({ description: 'AS2 FROM', examples: ['example'] })),
    as2_partner_id: Type.Optional(
      Type.Integer({
        description: 'Id of the AS2 Partner associated with this message.',
        examples: [1],
      }),
    ),
    as2_station_id: Type.Optional(
      Type.Integer({
        description: 'Id of the AS2 Station associated with this message.',
        examples: [1],
      }),
    ),
    as2_to: Type.Optional(Type.String({ description: 'AS2 TO', examples: ['example'] })),
    attachment_filename: Type.Optional(
      Type.String({ description: 'Filename of the file being sent.', examples: ['example'] }),
    ),
    body_size: Type.Optional(
      Type.String({ description: 'Encrypted Payload Body Size', examples: ['example'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Message creation date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    date: Type.Optional(Type.String({ description: 'Date Header', examples: ['example'] })),
    encrypted_uri: Type.Optional(
      Type.String({
        description: 'URL to download the encrypted signed smime that is to sent as AS2 body',
        examples: ['example'],
      }),
    ),
    http_headers: Type.Optional(
      Type.Object(
        {},
        {
          description: 'HTTP Headers sent with this message.',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    http_response_code: Type.Optional(
      Type.String({
        description: 'HTTP Response Code received for this message',
        examples: ['example'],
      }),
    ),
    http_response_headers: Type.Optional(
      Type.Object(
        {},
        {
          description: 'HTTP Headers received for this message.',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    http_transmission_duration: Type.Optional(
      Type.Number({ description: 'HTTP transmission duration in seceonds', examples: [1] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Id of the AS2 Partner.', examples: [1] })),
    mdn_message_id_matched: Type.Optional(
      Type.Boolean({ description: 'MDN message id matched?', examples: [true] }),
    ),
    mdn_mic_matched: Type.Optional(
      Type.Boolean({ description: 'MDN MIC matched?', examples: [true] }),
    ),
    mdn_processing_success: Type.Optional(
      Type.Boolean({
        description: 'MDN disposition indicate a successful processing?',
        examples: [true],
      }),
    ),
    mdn_received: Type.Optional(
      Type.Boolean({ description: 'Did the partner give a response body?', examples: [true] }),
    ),
    mdn_response_uri: Type.Optional(
      Type.String({ description: 'URL to download the http response body', examples: ['example'] }),
    ),
    mdn_signature_verified: Type.Optional(
      Type.Boolean({ description: 'MDN signature verified?', examples: [true] }),
    ),
    mdn_valid: Type.Optional(
      Type.Boolean({ description: 'Is the response in MDN format?', examples: [true] }),
    ),
    message_id: Type.Optional(
      Type.String({ description: 'AS2 Message Id', examples: ['example'] }),
    ),
    mic: Type.Optional(
      Type.String({ description: 'AS2 Message Integrity Check SHA1', examples: ['example'] }),
    ),
    mic_sha_256: Type.Optional(
      Type.String({ description: 'AS2 Message Integrity Check SHA256', examples: ['example'] }),
    ),
    processing_result: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_started'),
          Type.Literal('send_failed'),
          Type.Literal('send_success'),
          Type.Literal('send_success_mdn_invalid'),
          Type.Literal('send_success_mic_mismatch'),
          Type.Literal('send_success_message_id_mismatch'),
          Type.Literal('send_success_signature_mismatch'),
          Type.Literal('send_success_processing_failure'),
          Type.Literal('send_failed_unknown_host'),
          Type.Literal('send_failed_bad_http_response_code'),
          Type.Literal('send_failed_ssl_error'),
          Type.Literal('send_failed_connection_refused'),
        ],
        { description: 'Result of processing.', examples: ['example'] },
      ),
    ),
    processing_result_description: Type.Optional(
      Type.String({ description: 'Result of processing description.', examples: ['example'] }),
    ),
    raw_uri: Type.Optional(
      Type.String({
        description: 'URL to download the original file contents',
        examples: ['example'],
      }),
    ),
    smime_signed_uri: Type.Optional(
      Type.String({
        description: 'URL to download the file contents as smime with signature',
        examples: ['example'],
      }),
    ),
    smime_uri: Type.Optional(
      Type.String({
        description: 'URL to download the file contents encoded as smime',
        examples: ['example'],
      }),
    ),
    uuid: Type.Optional(
      Type.String({ description: 'UUID assigned to this message.', examples: ['example'] }),
    ),
  },
  { ref: 'As2OutgoingMessageEntity', description: 'List As2 Outgoing Messages' },
)

export type As2OutgoingMessageEntity = Static<typeof As2OutgoingMessageEntitySchema>

export const As2PartnerEntitySchema = Type.Object(
  {
    as2_station_id: Type.Optional(
      Type.Integer({
        description: 'Id of the AS2 Station associated with this partner.',
        examples: [1],
      }),
    ),
    hex_public_certificate_serial: Type.Optional(
      Type.String({
        description: 'Serial of public certificate used for message security in hex format.',
        examples: ['A5:EB:C1:95:DC:D8:2B:E7'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Id of the AS2 Partner.', examples: [1] })),
    name: Type.Optional(
      Type.String({
        description: "The partner's formal AS2 name.",
        examples: ['AS2 Partner Name'],
      }),
    ),
    public_certificate_issuer: Type.Optional(
      Type.String({
        description: 'Issuer of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_md5: Type.Optional(
      Type.String({
        description: 'MD5 hash of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_not_after: Type.Optional(
      Type.String({
        description: 'Not after value of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_not_before: Type.Optional(
      Type.String({
        description: 'Not before value of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_serial: Type.Optional(
      Type.String({
        description: 'Serial of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_subject: Type.Optional(
      Type.String({
        description: 'Subject of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    server_certificate: Type.Optional(
      Type.Union([Type.Literal('require_match'), Type.Literal('allow_any')], {
        description: 'Remote server certificate security setting',
        examples: ['require_match'],
      }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'Public URI for sending AS2 message to.', examples: ['example'] }),
    ),
  },
  { ref: 'As2PartnerEntity', description: 'Create As2 Partner' },
)

export type As2PartnerEntity = Static<typeof As2PartnerEntitySchema>

export const As2StationEntitySchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({ description: "The station's AS2 domain name.", examples: ['domain.test'] }),
    ),
    hex_public_certificate_serial: Type.Optional(
      Type.String({
        description: 'Serial of public certificate used for message security in hex format.',
        examples: ['A5:EB:C1:95:DC:D8:2B:E7'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Id of the AS2 Station.', examples: [1] })),
    name: Type.Optional(
      Type.String({
        description: "The station's formal AS2 name.",
        examples: ['AS2 Station Name'],
      }),
    ),
    private_key_md5: Type.Optional(
      Type.String({
        description: 'MD5 hash of private key used for message security.',
        examples: ['example'],
      }),
    ),
    private_key_password_md5: Type.Optional(
      Type.String({
        description: 'MD5 hash of private key password used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_issuer: Type.Optional(
      Type.String({
        description: 'Issuer of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_md5: Type.Optional(
      Type.String({
        description: 'MD5 hash of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_not_after: Type.Optional(
      Type.String({
        description: 'Not after value of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_not_before: Type.Optional(
      Type.String({
        description: 'Not before value of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_serial: Type.Optional(
      Type.String({
        description: 'Serial of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    public_certificate_subject: Type.Optional(
      Type.String({
        description: 'Subject of public certificate used for message security.',
        examples: ['example'],
      }),
    ),
    uri: Type.Optional(
      Type.String({ description: 'Public URI for sending AS2 message to.', examples: ['example'] }),
    ),
  },
  { ref: 'As2StationEntity', description: 'Create As2 Station' },
)

export type As2StationEntity = Static<typeof As2StationEntitySchema>

export const AutoEntitySchema = Type.Object(
  { dynamic: Type.Optional(Type.Object({})) },
  { ref: 'AutoEntity' },
)

export type AutoEntity = Static<typeof AutoEntitySchema>

export const AutomationEntitySchema = Type.Object(
  {
    automation: Type.Optional(
      Type.Union(
        [
          Type.Literal('create_folder'),
          Type.Literal('request_file'),
          Type.Literal('request_move'),
          Type.Literal('copy_newest_file'),
          Type.Literal('delete_file'),
          Type.Literal('copy_file'),
          Type.Literal('move_file'),
          Type.Literal('as2_send'),
          Type.Literal('run_sync'),
        ],
        { description: 'Automation type', examples: ['create_folder'] },
      ),
    ),
    deleted: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the automation has been deleted.',
        examples: [true],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Description for the this Automation.', examples: ['example'] }),
    ),
    destination_replace_from: Type.Optional(
      Type.String({
        description:
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
        examples: ['example'],
      }),
    ),
    destination_replace_to: Type.Optional(
      Type.String({
        description:
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
        examples: ['example'],
      }),
    ),
    destinations: Type.Optional(
      Type.Array(Type.String({ examples: [['destination']] }), {
        description: 'Destination Path',
        examples: [['destination']],
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({ description: 'If true, this automation will not run.', examples: [true] }),
    ),
    group_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: [[1, 2]] }), {
        description: 'IDs of Groups for the Automation (i.e. who to Request File from)',
        examples: [[1, 2]],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Automation ID', examples: [1] })),
    interval: Type.Optional(
      Type.String({
        description:
          'If trigger is `daily`, this specifies how often to run this automation.  One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
        examples: ['week'],
      }),
    ),
    last_modified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Time when automation was last modified. Does not change for name or description updates.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name for this automation.', examples: ['example'] }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'Path on which this Automation runs.  Supports globs.',
        examples: ['example'],
      }),
    ),
    schedule: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'If trigger is `custom_schedule`, Custom schedule description for when the automation should be run.',
          examples: ['example'],
        },
      ),
    ),
    source: Type.Optional(Type.String({ description: 'Source Path', examples: ['example'] })),
    sync_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: [[1, 2]] }), {
        description: 'IDs of remote sync folder behaviors to run by this Automation',
        examples: [[1, 2]],
      }),
    ),
    trigger: Type.Optional(
      Type.Union(
        [
          Type.Literal('realtime'),
          Type.Literal('daily'),
          Type.Literal('custom_schedule'),
          Type.Literal('webhook'),
          Type.Literal('email'),
          Type.Literal('action'),
        ],
        {
          description:
            'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
          examples: ['realtime'],
        },
      ),
    ),
    trigger_actions: Type.Optional(
      Type.Array(Type.String({ examples: [['create']] }), {
        description:
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
        examples: [['create']],
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({ description: "User ID of the Automation's creator.", examples: [1] }),
    ),
    user_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: [[1, 2]] }), {
        description: 'IDs of Users for the Automation (i.e. who to Request File from)',
        examples: [[1, 2]],
      }),
    ),
    value: Type.Optional(
      Type.Object(
        {},
        {
          description: 'A Hash of attributes specific to the automation type.',
          examples: [{ limit: '1' }],
        },
      ),
    ),
    webhook_url: Type.Optional(
      Type.String({
        description:
          'If trigger is `webhook`, this is the URL of the webhook to trigger the Automation.',
        examples: ['https://app.files.com/api/webhooks/abc123'],
      }),
    ),
  },
  { ref: 'AutomationEntity', description: 'List Automations' },
)

export type AutomationEntity = Static<typeof AutomationEntitySchema>

export const AutomationRunEntitySchema = Type.Object(
  {
    automation_id: Type.Optional(
      Type.Integer({ description: 'ID of the associated Automation.', examples: [1] }),
    ),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Automation run completion/failure date/time.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Automation run start date/time.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'ID.', examples: [1] })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('running'),
          Type.Literal('success'),
          Type.Literal('partial_failure'),
          Type.Literal('failure'),
          Type.Literal('skipped'),
        ],
        {
          description:
            'The success status of the AutomationRun. One of `running`, `success`, `partial_failure`, or `failure`.',
          examples: ['success'],
        },
      ),
    ),
    status_messages_url: Type.Optional(
      Type.String({
        description: 'Link to status messages log file.',
        examples: ['https://www.example.com/log_file.txt'],
      }),
    ),
  },
  { ref: 'AutomationRunEntity', description: 'List Automation Runs' },
)

export type AutomationRunEntity = Static<typeof AutomationRunEntitySchema>

export const BandwidthSnapshotEntitySchema = Type.Object(
  {
    bytes_received: Type.Optional(
      Type.Number({ description: 'Site bandwidth report bytes received', examples: [1] }),
    ),
    bytes_sent: Type.Optional(
      Type.Number({ description: 'Site bandwidth report bytes sent', examples: [1] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Site bandwidth ID', examples: [1] })),
    logged_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time the site bandwidth report was logged',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    requests_get: Type.Optional(
      Type.Number({ description: 'Site bandwidth report get requests', examples: [1] }),
    ),
    requests_other: Type.Optional(
      Type.Number({ description: 'Site bandwidth report other requests', examples: [1] }),
    ),
    requests_put: Type.Optional(
      Type.Number({ description: 'Site bandwidth report put requests', examples: [1] }),
    ),
    sync_bytes_received: Type.Optional(
      Type.Number({ description: 'Site sync bandwidth report bytes received', examples: [1] }),
    ),
    sync_bytes_sent: Type.Optional(
      Type.Number({ description: 'Site sync bandwidth report bytes sent', examples: [1] }),
    ),
  },
  { ref: 'BandwidthSnapshotEntity', description: 'List Bandwidth Snapshots' },
)

export type BandwidthSnapshotEntity = Static<typeof BandwidthSnapshotEntitySchema>

export const BehaviorEntitySchema = Type.Object(
  {
    attachment_url: Type.Optional(
      Type.String({ description: 'URL for attached file', examples: ['example'] }),
    ),
    behavior: Type.Optional(Type.String({ description: 'Behavior type.', examples: ['webhook'] })),
    description: Type.Optional(
      Type.String({ description: 'Description for this behavior.', examples: ['example'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Folder behavior ID', examples: [1] })),
    name: Type.Optional(
      Type.String({ description: 'Name for this behavior.', examples: ['example'] }),
    ),
    path: Type.Optional(Type.String({ description: 'Folder path', examples: ['example'] })),
    value: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Settings for this behavior.  See the section above for an example value to provide here.  Formatting is different for each Behavior type.  May be sent as nested JSON or a single JSON-encoded string.  If using XML encoding for the API call, this data must be sent as a JSON-encoded string.',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
  },
  { ref: 'BehaviorEntity', description: 'List Behaviors' },
)

export type BehaviorEntity = Static<typeof BehaviorEntitySchema>

export const BundleRegistrationEntitySchema = Type.Object(
  {
    bundle_code: Type.Optional(
      Type.String({ description: 'Bundle URL code', examples: ['example'] }),
    ),
    bundle_id: Type.Optional(
      Type.Integer({ description: 'Id of associated bundle', examples: [1] }),
    ),
    bundle_recipient_id: Type.Optional(
      Type.Integer({ description: 'Id of associated bundle recipient', examples: [1] }),
    ),
    clickwrap_body: Type.Optional(
      Type.String({
        description: 'Clickwrap text that was shown to the registrant',
        examples: ['example'],
      }),
    ),
    code: Type.Optional(
      Type.String({ description: 'Registration cookie code', examples: ['abc123'] }),
    ),
    company: Type.Optional(
      Type.String({ description: 'Registrant company name', examples: ['Action Verb'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Registration creation date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Registrant email address', examples: ['john.doe@files.com'] }),
    ),
    form_field_data: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Data for form field set with form field ids as keys and user data as values',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    form_field_set_id: Type.Optional(
      Type.Integer({ description: 'Id of associated form field set', examples: [1] }),
    ),
    inbox_code: Type.Optional(
      Type.String({
        description: 'InboxRegistration cookie code, if there is an associated InboxRegistration',
        examples: ['abc123'],
      }),
    ),
    ip: Type.Optional(
      Type.String({ description: 'Registrant IP Address', examples: ['10.1.1.1'] }),
    ),
    name: Type.Optional(Type.String({ description: 'Registrant name', examples: ['account'] })),
  },
  { ref: 'BundleRegistrationEntity', description: 'List Bundle Registrations' },
)

export type BundleRegistrationEntity = Static<typeof BundleRegistrationEntitySchema>

export const BundleDownloadEntitySchema = Type.Object(
  {
    bundle_registration: Type.Optional(BundleRegistrationEntitySchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Download date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    download_method: Type.Optional(
      Type.Union([Type.Literal('file'), Type.Literal('full_zip')], {
        description: 'Download method (file or full_zip)',
        examples: ['file'],
      }),
    ),
    path: Type.Optional(Type.String({ description: 'Download path', examples: ['a/b/test.txt'] })),
  },
  { ref: 'BundleDownloadEntity', description: 'List Bundle Downloads' },
)

export type BundleDownloadEntity = Static<typeof BundleDownloadEntitySchema>

export const FormFieldEntitySchema = Type.Object(
  {
    default_option: Type.Optional(
      Type.String({ description: 'Default option for radio and dropdown', examples: ['red'] }),
    ),
    field_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('text_area'),
          Type.Literal('dropdown'),
          Type.Literal('radio'),
        ],
        { description: 'Type of Field', examples: ['text'] },
      ),
    ),
    form_field_set_id: Type.Optional(
      Type.Integer({ description: 'Form field set id', examples: [1] }),
    ),
    help_text: Type.Optional(
      Type.String({ description: 'Help text to be displayed', examples: ['Help Text'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Form field id', examples: [1] })),
    label: Type.Optional(
      Type.String({ description: 'Label to be displayed', examples: ['Sample Label'] }),
    ),
    options_for_select: Type.Optional(
      Type.Array(Type.String({ examples: [['red', 'green', 'blue']] }), {
        description: 'Options to display for radio and dropdown',
        examples: [['red', 'green', 'blue']],
      }),
    ),
    required: Type.Optional(
      Type.Boolean({ description: 'Is this a required field?', examples: [true] }),
    ),
  },
  { ref: 'FormFieldEntity' },
)

export type FormFieldEntity = Static<typeof FormFieldEntitySchema>

export const FormFieldSetEntitySchema = Type.Object(
  {
    form_fields: Type.Optional(
      Type.Array(FormFieldEntitySchema, {
        description: 'Associated form fields',
        examples: [[null]],
      }),
    ),
    form_layout: Type.Optional(
      Type.Array(Type.Integer({ examples: [[1, 2, 3, 4]] }), {
        description: 'Layout of the form',
        examples: [[1, 2, 3, 4]],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Form field set id', examples: [1] })),
    skip_company: Type.Optional(
      Type.Boolean({
        description:
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing company',
        examples: [true],
      }),
    ),
    skip_email: Type.Optional(
      Type.Boolean({
        description:
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing email',
        examples: [true],
      }),
    ),
    skip_name: Type.Optional(
      Type.Boolean({
        description:
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing name',
        examples: [true],
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'Title to be displayed', examples: ['Sample Form Title'] }),
    ),
  },
  { ref: 'FormFieldSetEntity', description: 'List Form Field Sets' },
)

export type FormFieldSetEntity = Static<typeof FormFieldSetEntitySchema>

export const ImageEntitySchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Image name', examples: ['My logo'] })),
    uri: Type.Optional(
      Type.String({
        description: 'Image URI',
        examples: ['https://mysite.files.com/.../my_image.png'],
      }),
    ),
  },
  { ref: 'ImageEntity' },
)

export type ImageEntity = Static<typeof ImageEntitySchema>

export const BundleEntitySchema = Type.Object(
  {
    clickwrap_body: Type.Optional(
      Type.String({
        description: 'Legal text that must be agreed to prior to accessing Bundle.',
        examples: ['[Legal text]'],
      }),
    ),
    clickwrap_id: Type.Optional(
      Type.Integer({ description: 'ID of the clickwrap to use with this bundle.', examples: [1] }),
    ),
    code: Type.Optional(
      Type.String({
        description: 'Bundle code.  This code forms the end part of the Public URL.',
        examples: ['abc123'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Bundle created at date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Public description',
        examples: ['The public description of the bundle.'],
      }),
    ),
    dont_separate_submissions_by_folder: Type.Optional(
      Type.Boolean({
        description:
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
        examples: [true],
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Bundle expiration date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    form_field_set: Type.Optional(FormFieldSetEntitySchema),
    has_inbox: Type.Optional(
      Type.Boolean({ description: 'Does this bundle have an associated inbox?', examples: [true] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Bundle ID', examples: [1] })),
    inbox_id: Type.Optional(
      Type.Integer({ description: 'ID of the associated inbox, if available.', examples: [1] }),
    ),
    max_uses: Type.Optional(
      Type.Integer({
        description: 'Maximum number of times bundle can be accessed',
        examples: [1],
      }),
    ),
    note: Type.Optional(
      Type.String({
        description: 'Bundle internal note',
        examples: ['The internal note on the bundle.'],
      }),
    ),
    password_protected: Type.Optional(
      Type.Boolean({ description: 'Is this bundle password protected?' }),
    ),
    path_template: Type.Optional(
      Type.String({
        description:
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
        examples: ['{{name}}_{{ip}}'],
      }),
    ),
    paths: Type.Optional(
      Type.Array(Type.String({ examples: [['file.txt']] }), {
        description: 'A list of paths in this bundle',
        examples: [['file.txt']],
      }),
    ),
    permissions: Type.Optional(
      Type.Union(
        [
          Type.Literal('read'),
          Type.Literal('write'),
          Type.Literal('read_write'),
          Type.Literal('full'),
          Type.Literal('none'),
          Type.Literal('preview_only'),
        ],
        {
          description: 'Permissions that apply to Folders in this Share Link.',
          examples: ['read'],
        },
      ),
    ),
    preview_only: Type.Optional(
      Type.Boolean({ description: 'Restrict users to previewing files only?' }),
    ),
    require_registration: Type.Optional(
      Type.Boolean({
        description:
          "Show a registration page that captures the downloader's name and email address?",
      }),
    ),
    require_share_recipient: Type.Optional(
      Type.Boolean({
        description:
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
      }),
    ),
    send_email_receipt_to_uploader: Type.Optional(
      Type.Boolean({
        description: 'Send delivery receipt to the uploader. Note: For writable share only',
        examples: [true],
      }),
    ),
    skip_company: Type.Optional(
      Type.Boolean({
        description: 'BundleRegistrations can be saved without providing company?',
        examples: [true],
      }),
    ),
    skip_email: Type.Optional(
      Type.Boolean({
        description: 'BundleRegistrations can be saved without providing email?',
        examples: [true],
      }),
    ),
    skip_name: Type.Optional(
      Type.Boolean({
        description: 'BundleRegistrations can be saved without providing name?',
        examples: [true],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'Public URL of Share Link',
        examples: ['https://subdomain.files.com/f/12345678'],
      }),
    ),
    user_id: Type.Optional(Type.Integer({ description: 'Bundle creator user ID', examples: [1] })),
    username: Type.Optional(
      Type.String({ description: 'Bundle creator username', examples: ['user'] }),
    ),
    watermark_attachment: Type.Optional(ImageEntitySchema),
    watermark_value: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
  },
  { ref: 'BundleEntity', description: 'Create Bundle' },
)

export type BundleEntity = Static<typeof BundleEntitySchema>

export const BundleNotificationEntitySchema = Type.Object(
  {
    bundle_id: Type.Optional(
      Type.Integer({ description: 'Bundle ID to notify on', examples: [1] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Bundle Notification ID', examples: [1] })),
    notify_on_registration: Type.Optional(
      Type.Boolean({
        description: 'Triggers bundle notification when a registration action occurs for it.',
        examples: [true],
      }),
    ),
    notify_on_upload: Type.Optional(
      Type.Boolean({
        description: 'Triggers bundle notification when a upload action occurs for it.',
        examples: [true],
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({ description: 'The id of the user to notify.', examples: [1] }),
    ),
  },
  { ref: 'BundleNotificationEntity', description: 'List Bundle Notifications' },
)

export type BundleNotificationEntity = Static<typeof BundleNotificationEntitySchema>

export const BundleRecipientEntitySchema = Type.Object(
  {
    company: Type.Optional(
      Type.String({ description: "The recipient's company.", examples: ['Acme Inc.'] }),
    ),
    name: Type.Optional(
      Type.String({ description: "The recipient's name.", examples: ['John Doe'] }),
    ),
    note: Type.Optional(
      Type.String({
        description: 'A note sent to the recipient with the bundle.',
        examples: ['Some note.'],
      }),
    ),
    recipient: Type.Optional(
      Type.String({
        description: "The recipient's email address.",
        examples: ['john.doe@example.com'],
      }),
    ),
    sent_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the Bundle was shared with this recipient.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
  },
  { ref: 'BundleRecipientEntity', description: 'List Bundle Recipients' },
)

export type BundleRecipientEntity = Static<typeof BundleRecipientEntitySchema>

export const ClickwrapEntitySchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description: 'Body text of Clickwrap (supports Markdown formatting).',
        examples: ['[Legal body text]'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Clickwrap ID', examples: [1] })),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        examples: ['Example Site NDA for Files.com Use'],
      }),
    ),
    use_with_bundles: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('available'), Type.Literal('require')], {
        description: 'Use this Clickwrap for Bundles?',
        examples: ['example'],
      }),
    ),
    use_with_inboxes: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('available'), Type.Literal('require')], {
        description: 'Use this Clickwrap for Inboxes?',
        examples: ['example'],
      }),
    ),
    use_with_users: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('require')], {
        description:
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        examples: ['example'],
      }),
    ),
  },
  { ref: 'ClickwrapEntity', description: 'Create Clickwrap' },
)

export type ClickwrapEntity = Static<typeof ClickwrapEntitySchema>

export const DnsRecordEntitySchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({ description: 'DNS record domain name', examples: ['my-custom-domain.com'] }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique label for DNS record; used by Zapier and other integrations.',
        examples: ['example'],
      }),
    ),
    rrtype: Type.Optional(Type.String({ description: 'DNS record type', examples: ['CNAME'] })),
    value: Type.Optional(
      Type.String({ description: 'DNS record value', examples: ['mysite.files.com'] }),
    ),
  },
  { ref: 'DnsRecordEntity', description: 'Show site DNS configuration.' },
)

export type DnsRecordEntity = Static<typeof DnsRecordEntitySchema>

export const ErrorsEntitySchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(Type.String({ examples: [[]] }), {
        description: 'A list of fields where errors occur',
        examples: [[]],
      }),
    ),
    messages: Type.Optional(
      Type.Array(Type.String({ examples: [[]] }), {
        description: 'A list of error messages',
        examples: [[]],
      }),
    ),
  },
  { ref: 'ErrorsEntity' },
)

export type ErrorsEntity = Static<typeof ErrorsEntitySchema>

export const ExternalEventEntitySchema = Type.Object(
  {
    body: Type.Optional(Type.String({ description: 'Event body', examples: ['example'] })),
    body_url: Type.Optional(
      Type.String({ description: 'Link to log file.', examples: ['example'] }),
    ),
    bytes_synced: Type.Optional(
      Type.Integer({
        description: 'For sync events, the total number of bytes synced.',
        examples: [1],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'External event create date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    errored_files: Type.Optional(
      Type.Integer({
        description: 'For sync events, the number of files that encountered errors.',
        examples: [1],
      }),
    ),
    event_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ldap_sync'),
          Type.Literal('remote_server_sync'),
          Type.Literal('lockout'),
          Type.Literal('ldap_login'),
          Type.Literal('saml_login'),
          Type.Literal('client_log'),
          Type.Literal('pending_work'),
        ],
        { description: 'Type of event being recorded.', examples: ['example'] },
      ),
    ),
    folder_behavior_id: Type.Optional(
      Type.Integer({ description: 'Folder Behavior ID', examples: [1] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Event ID', examples: [1] })),
    remote_server_type: Type.Optional(
      Type.String({ description: 'Associated Remote Server type, if any', examples: ['example'] }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('success'),
          Type.Literal('failure'),
          Type.Literal('partial_failure'),
          Type.Literal('in_progress'),
          Type.Literal('skipped'),
        ],
        { description: 'Status of event.', examples: ['example'] },
      ),
    ),
    successful_files: Type.Optional(
      Type.Integer({
        description: 'For sync events, the number of files handled successfully.',
        examples: [1],
      }),
    ),
  },
  { ref: 'ExternalEventEntity', description: 'List External Events' },
)

export type ExternalEventEntity = Static<typeof ExternalEventEntitySchema>

export const FileActionEntitySchema = Type.Object(
  {
    file_migration_id: Type.Optional(
      Type.Integer({
        description:
          'If status is pending, this is the id of the FileMigration to check for status updates.',
        examples: [1],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'Status of file operation.', examples: ['pending'] }),
    ),
  },
  { ref: 'FileActionEntity', description: 'Move file/folder' },
)

export type FileActionEntity = Static<typeof FileActionEntitySchema>

export const FileCommentReactionEntitySchema = Type.Object(
  {
    emoji: Type.Optional(
      Type.String({ description: 'Emoji used in the reaction.', examples: ['👍'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Reaction ID', examples: [1] })),
  },
  { ref: 'FileCommentReactionEntity', description: 'Create File Comment Reaction' },
)

export type FileCommentReactionEntity = Static<typeof FileCommentReactionEntitySchema>

export const FileCommentEntitySchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({ description: 'Comment body.', examples: ['What a great file!'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'File Comment ID', examples: [1] })),
    reactions: Type.Optional(
      Type.Array(FileCommentReactionEntitySchema, {
        description: 'Reactions to this comment.',
        examples: [[null]],
      }),
    ),
  },
  { ref: 'FileCommentEntity', description: 'List File Comments by path' },
)

export type FileCommentEntity = Static<typeof FileCommentEntitySchema>

export const PreviewEntitySchema = Type.Object(
  {
    download_uri: Type.Optional(
      Type.String({
        description: 'Link to download preview',
        examples: ['https://mysite.files.com/...'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Preview ID', examples: [1] })),
    size: Type.Optional(Type.String({ description: 'Preview size', examples: ['large'] })),
    status: Type.Optional(
      Type.String({
        description:
          'Preview status.  Can be invalid, not_generated, generating, complete, or file_too_large',
        examples: ['complete'],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Preview type. Can be image, pdf, pdf_native, video, or audio',
        examples: ['image'],
      }),
    ),
  },
  { ref: 'PreviewEntity' },
)

export type PreviewEntity = Static<typeof PreviewEntitySchema>

export const FileEntitySchema = Type.Object(
  {
    crc32: Type.Optional(
      Type.String({
        description:
          'File CRC32 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
        examples: ['70976923'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'File created date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    display_name: Type.Optional(
      Type.String({ description: 'File/Folder display name', examples: ['file.txt'] }),
    ),
    download_uri: Type.Optional(
      Type.String({
        description: 'Link to download file. Provided only in response to a download request.',
        examples: ['https://mysite.files.com/...'],
      }),
    ),
    is_locked: Type.Optional(
      Type.Boolean({
        description: 'Is this folder locked and unable to be modified?',
        examples: [true],
      }),
    ),
    md5: Type.Optional(
      Type.String({
        description:
          'File MD5 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
        examples: ['17c54824e9931a4688ca032d03f6663c'],
      }),
    ),
    mime_type: Type.Optional(
      Type.String({
        description:
          'MIME Type.  This is determined by the filename extension and is not stored separately internally.',
        examples: ['application/octet-stream'],
      }),
    ),
    mtime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'File last modified date/time, according to the server.  This is the timestamp of the last Files.com operation of the file, regardless of what modified timestamp was sent.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'File/Folder path', examples: ['path/file.txt'] }),
    ),
    permissions: Type.Optional(
      Type.String({
        description:
          "A short string representing the current user's permissions.  Can be `r`,`w`,`d`, `l` or any combination",
        examples: ['rwd'],
      }),
    ),
    preview: Type.Optional(PreviewEntitySchema),
    preview_id: Type.Optional(Type.Integer({ description: 'File preview ID', examples: [1] })),
    priority_color: Type.Optional(
      Type.String({ description: 'Bookmark/priority color of file/folder', examples: ['red'] }),
    ),
    provided_mtime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'File last modified date/time, according to the client who set it.  Files.com allows desktop, FTP, SFTP, and WebDAV clients to set modified at times.  This allows Desktop<->Cloud syncing to preserve modified at times.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    region: Type.Optional(Type.String({ description: 'Region location', examples: ['us-east-1'] })),
    size: Type.Optional(Type.Integer({ description: 'File/Folder size', examples: [1024] })),
    'subfolders_locked?': Type.Optional(
      Type.Boolean({
        description: 'Are subfolders locked and unable to be modified?',
        examples: [true],
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Type: `directory` or `file`.', examples: ['file'] }),
    ),
  },
  { ref: 'FileEntity', description: 'List Folders by path' },
)

export type FileEntity = Static<typeof FileEntitySchema>

export const FileMigrationEntitySchema = Type.Object(
  {
    dest_path: Type.Optional(
      Type.String({ description: 'Destination path', examples: ['MyFolder'] }),
    ),
    files_moved: Type.Optional(
      Type.Integer({ description: 'Number of files processed', examples: [1] }),
    ),
    files_total: Type.Optional(
      Type.Integer({
        description:
          'Deprecated: used to return a count of the applicable files.  Currently returns 0 always.  On remote servers, it is not possible to reliably determine the number of affected files for every migration operation.',
        examples: [1],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'File migration ID', examples: [1] })),
    log_url: Type.Optional(
      Type.String({
        description: 'Link to download the log file for this migration.',
        examples: ['https://www.example.com/log_file'],
      }),
    ),
    operation: Type.Optional(
      Type.Union(
        [
          Type.Literal('delete'),
          Type.Literal('move'),
          Type.Literal('copy'),
          Type.Literal('regional_migration'),
        ],
        { description: 'The type of operation', examples: ['move'] },
      ),
    ),
    path: Type.Optional(Type.String({ description: 'Source path', examples: ['MyFolder'] })),
    region: Type.Optional(Type.String({ description: 'Region', examples: ['USA'] })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('counting'),
          Type.Literal('processing'),
          Type.Literal('completed'),
          Type.Literal('processing_subfolders'),
          Type.Literal('finishing'),
          Type.Literal('creating_dest_folder'),
          Type.Literal('waiting_for_other_jobs'),
          Type.Literal('waiting_for_all_files'),
          Type.Literal('waiting_for_pending_subfolders'),
          Type.Literal('waiting_for_all_subfolders'),
          Type.Literal('failed'),
          Type.Literal('waiting_for_enqueued_operations'),
          Type.Literal('unused'),
          Type.Literal('processing_recursively'),
          Type.Literal('removing_deferred_folders'),
        ],
        { description: 'Status', examples: ['complete'] },
      ),
    ),
  },
  { ref: 'FileMigrationEntity', description: 'Show File Migration' },
)

export type FileMigrationEntity = Static<typeof FileMigrationEntitySchema>

export const FileUploadPartEntitySchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'Type of upload', examples: ['multipart'] })),
    ask_about_overwrites: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, this file exists and you may wish to ask the user for overwrite confirmation',
        examples: [true],
      }),
    ),
    available_parts: Type.Optional(
      Type.Integer({ description: 'Number of parts in the upload', examples: [1] }),
    ),
    expires: Type.Optional(
      Type.String({
        description:
          'Date/time of when this Upload part expires and the URL cannot be used any more',
        examples: ['example'],
      }),
    ),
    headers: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Additional upload headers to provide as part of the upload',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    http_method: Type.Optional(
      Type.String({
        description: 'HTTP Method to use for uploading the part, usually `PUT`',
        examples: ['PUT'],
      }),
    ),
    next_partsize: Type.Optional(
      Type.Integer({ description: 'Size in bytes for this part', examples: [1] }),
    ),
    parallel_parts: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, multiple parts may be uploaded in parallel.  If `false`, be sure to only upload one part at a time, in order.',
        examples: [true],
      }),
    ),
    parameters: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Additional HTTP parameters to send with the upload',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    part_number: Type.Optional(
      Type.Integer({ description: 'Number of this upload part', examples: [1] }),
    ),
    partsize: Type.Optional(
      Type.Integer({ description: 'Size in bytes for the next upload part', examples: [1] }),
    ),
    path: Type.Optional(Type.String({ description: 'New file path', examples: ['path'] })),
    ref: Type.Optional(
      Type.String({ description: 'Reference name for this upload part', examples: ['upload-1'] }),
    ),
    send: Type.Optional(
      Type.Object(
        {},
        { description: 'Content-Type and File to send', examples: [{ key: 'example value' }] },
      ),
    ),
    upload_uri: Type.Optional(
      Type.String({ description: 'URI to upload this part to', examples: ['example'] }),
    ),
  },
  { ref: 'FileUploadPartEntity', description: 'Begin file upload' },
)

export type FileUploadPartEntity = Static<typeof FileUploadPartEntitySchema>

export const GroupEntitySchema = Type.Object(
  {
    admin_ids: Type.Optional(
      Type.String({
        description:
          'Comma-delimited list of user IDs who are group administrators (separated by commas)',
        examples: ['1'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Group ID', examples: [1] })),
    name: Type.Optional(Type.String({ description: 'Group name', examples: ['owners'] })),
    notes: Type.Optional(
      Type.String({ description: 'Notes about this group', examples: ['example'] }),
    ),
    user_ids: Type.Optional(
      Type.String({
        description:
          'Comma-delimited list of user IDs who belong to this group (separated by commas)',
        examples: ['1'],
      }),
    ),
    usernames: Type.Optional(
      Type.String({
        description:
          'Comma-delimited list of usernames who belong to this group (separated by commas)',
        examples: ['example'],
      }),
    ),
  },
  { ref: 'GroupEntity', description: 'List Groups' },
)

export type GroupEntity = Static<typeof GroupEntitySchema>

export const GroupUserEntitySchema = Type.Object(
  {
    admin: Type.Optional(
      Type.Boolean({
        description: 'Is this user an administrator of this group?',
        examples: [true],
      }),
    ),
    group_id: Type.Optional(Type.Integer({ description: 'Group ID', examples: [1] })),
    group_name: Type.Optional(Type.String({ description: 'Group name', examples: ['example'] })),
    user_id: Type.Optional(Type.Integer({ description: 'User ID', examples: [1] })),
    usernames: Type.Optional(
      Type.Array(Type.String({ examples: [['user']] }), {
        description: 'A list of usernames for users in this group',
        examples: [['user']],
      }),
    ),
  },
  { ref: 'GroupUserEntity', description: 'Create Group User' },
)

export type GroupUserEntity = Static<typeof GroupUserEntitySchema>

export const HistoryExportEntitySchema = Type.Object(
  {
    end_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'End date/time of export range.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    history_version: Type.Optional(
      Type.String({ description: 'Version of the history for the export.', examples: ['example'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'History Export ID', examples: [1] })),
    query_action: Type.Optional(
      Type.String({
        description:
          'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
        examples: ['read'],
      }),
    ),
    query_destination: Type.Optional(
      Type.String({
        description: 'Return results that are file moves with this path as destination.',
        examples: ['DestFolder'],
      }),
    ),
    query_failure_type: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
        examples: ['bad_password'],
      }),
    ),
    query_file_id: Type.Optional(
      Type.String({
        description:
          'Return results that are file actions related to the file indicated by this File ID',
        examples: ['1'],
      }),
    ),
    query_folder: Type.Optional(
      Type.String({
        description:
          'Return results that are file actions related to files or folders inside this folder path.',
        examples: ['Folder'],
      }),
    ),
    query_interface: Type.Optional(
      Type.String({
        description:
          'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
        examples: ['ftp'],
      }),
    ),
    query_ip: Type.Optional(
      Type.String({ description: 'Filter results by this IP address.', examples: ['127.0.0.1'] }),
    ),
    query_parent_id: Type.Optional(
      Type.String({
        description:
          'Return results that are file actions inside the parent folder specified by this folder ID',
        examples: ['1'],
      }),
    ),
    query_path: Type.Optional(
      Type.String({
        description: 'Return results that are file actions related to this path.',
        examples: ['MyFile.txt'],
      }),
    ),
    query_src: Type.Optional(
      Type.String({
        description: 'Return results that are file moves originating from this path.',
        examples: ['SrcFolder'],
      }),
    ),
    query_target_id: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
        examples: ['1'],
      }),
    ),
    query_target_name: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
        examples: ['full'],
      }),
    ),
    query_target_permission: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
        examples: ['full'],
      }),
    ),
    query_target_permission_set: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
        examples: ['desktop_app'],
      }),
    ),
    query_target_platform: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
        examples: ['windows'],
      }),
    ),
    query_target_user_id: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
        examples: ['1'],
      }),
    ),
    query_target_username: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
        examples: ['jerry'],
      }),
    ),
    query_user_id: Type.Optional(
      Type.String({
        description:
          'Return results that are actions performed by the user indiciated by this User ID',
        examples: ['1'],
      }),
    ),
    query_username: Type.Optional(
      Type.String({ description: 'Filter results by this username.', examples: ['jerry'] }),
    ),
    results_url: Type.Optional(
      Type.String({
        description:
          'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
        examples: ['https://files.com/history_results.csv'],
      }),
    ),
    start_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Start date/time of export range.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Status of export.  Will be: `building`, `ready`, or `failed`',
        examples: ['ready'],
      }),
    ),
  },
  { ref: 'HistoryExportEntity', description: 'Show History Export' },
)

export type HistoryExportEntity = Static<typeof HistoryExportEntitySchema>

export const HistoryExportResultEntitySchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({
        description:
          'What action was taken. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
        examples: ['read'],
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'When the action happened', examples: [1] }),
    ),
    created_at_iso8601: Type.Optional(
      Type.Integer({ description: 'When the action happened, in ISO8601 format.', examples: [1] }),
    ),
    destination: Type.Optional(
      Type.String({
        description: 'File moved to this destination folder',
        examples: ['DestFolder'],
      }),
    ),
    failure_type: Type.Optional(
      Type.String({
        description:
          'The type of login failure, if applicable.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
        examples: ['bad_password'],
      }),
    ),
    file_id: Type.Optional(
      Type.Integer({ description: 'File ID related to the action', examples: [1] }),
    ),
    folder: Type.Optional(
      Type.String({ description: 'Folder in which the action occurred', examples: ['Folder'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Action ID', examples: [1] })),
    interface: Type.Optional(
      Type.String({
        description:
          'Inteface through which the action was taken. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
        examples: ['ftp'],
      }),
    ),
    ip: Type.Optional(
      Type.String({ description: 'Client IP that performed the action', examples: ['127.0.0.1'] }),
    ),
    parent_id: Type.Optional(
      Type.Integer({ description: 'ID of the parent folder', examples: [1] }),
    ),
    path: Type.Optional(
      Type.String({ description: 'Path of the related action', examples: ['MyFile.txt'] }),
    ),
    src: Type.Optional(
      Type.String({ description: 'File move originated from this path', examples: ['SrcFolder'] }),
    ),
    target_expires_at: Type.Optional(
      Type.Integer({
        description:
          'If searching for Histories about API keys, this is when the API key will expire',
        examples: [1],
      }),
    ),
    target_id: Type.Optional(
      Type.Integer({
        description: 'ID of the object (such as Users, or API Keys) on which the action was taken',
        examples: [1],
      }),
    ),
    target_name: Type.Optional(
      Type.String({
        description: 'Name of the User, Group or other object with a name related to this action',
        examples: ['full'],
      }),
    ),
    target_permission: Type.Optional(
      Type.String({ description: 'Permission level of the action', examples: ['full'] }),
    ),
    target_permission_set: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about API keys, this represents the permission set of the associated  API key',
        examples: ['desktop_app'],
      }),
    ),
    target_platform: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about API keys, this is the platform on which the action was taken',
        examples: ['windows'],
      }),
    ),
    target_recursive: Type.Optional(
      Type.Boolean({ description: 'Whether or not the action was recursive', examples: [true] }),
    ),
    target_user_id: Type.Optional(
      Type.Integer({
        description:
          'If searching for Histories about API keys, this is the User ID on which the action was taken',
        examples: [1],
      }),
    ),
    target_username: Type.Optional(
      Type.String({
        description:
          'If searching for Histories about API keys, this is the username on which the action was taken',
        examples: ['jerry'],
      }),
    ),
    user_id: Type.Optional(Type.Integer({ description: 'User ID', examples: [1] })),
    username: Type.Optional(
      Type.String({
        description: 'Username of the user that performed the action',
        examples: ['jerry'],
      }),
    ),
  },
  { ref: 'HistoryExportResultEntity', description: 'List History Export Results' },
)

export type HistoryExportResultEntity = Static<typeof HistoryExportResultEntitySchema>

export const InboxRecipientEntitySchema = Type.Object(
  {
    company: Type.Optional(
      Type.String({ description: "The recipient's company.", examples: ['Acme Inc.'] }),
    ),
    name: Type.Optional(
      Type.String({ description: "The recipient's name.", examples: ['John Doe'] }),
    ),
    note: Type.Optional(
      Type.String({
        description: 'A note sent to the recipient with the inbox.',
        examples: ['Some note.'],
      }),
    ),
    recipient: Type.Optional(
      Type.String({
        description: "The recipient's email address.",
        examples: ['john.doe@example.com'],
      }),
    ),
    sent_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the Inbox was shared with this recipient.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
  },
  { ref: 'InboxRecipientEntity', description: 'List Inbox Recipients' },
)

export type InboxRecipientEntity = Static<typeof InboxRecipientEntitySchema>

export const InboxRegistrationEntitySchema = Type.Object(
  {
    clickwrap_body: Type.Optional(
      Type.String({
        description: 'Clickwrap text that was shown to the registrant',
        examples: ['example'],
      }),
    ),
    code: Type.Optional(
      Type.String({ description: 'Registration cookie code', examples: ['abc123'] }),
    ),
    company: Type.Optional(
      Type.String({ description: 'Registrant company name', examples: ['Action Verb'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Registration creation date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Registrant email address', examples: ['john.doe@files.com'] }),
    ),
    form_field_data: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Data for form field set with form field ids as keys and user data as values',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    form_field_set_id: Type.Optional(
      Type.Integer({ description: 'Id of associated form field set', examples: [1] }),
    ),
    inbox_id: Type.Optional(Type.Integer({ description: 'Id of associated inbox', examples: [1] })),
    inbox_recipient_id: Type.Optional(
      Type.Integer({ description: 'Id of associated inbox recipient', examples: [1] }),
    ),
    inbox_title: Type.Optional(
      Type.String({ description: 'Title of associated inbox', examples: ['example'] }),
    ),
    name: Type.Optional(Type.String({ description: 'Registrant name', examples: ['account'] })),
  },
  { ref: 'InboxRegistrationEntity', description: 'List Inbox Registrations' },
)

export type InboxRegistrationEntity = Static<typeof InboxRegistrationEntitySchema>

export const InboxUploadEntitySchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Upload date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    inbox_registration: Type.Optional(InboxRegistrationEntitySchema),
    path: Type.Optional(Type.String({ description: 'Upload path', examples: ['a/b/test.txt'] })),
  },
  { ref: 'InboxUploadEntity', description: 'List Inbox Uploads' },
)

export type InboxUploadEntity = Static<typeof InboxUploadEntitySchema>

export const IpAddressEntitySchema = Type.Object(
  {
    associated_with: Type.Optional(
      Type.String({
        description: 'The object that this public IP address list is associated with.',
        examples: ['Site'],
      }),
    ),
    group_id: Type.Optional(Type.Integer({ description: 'Group ID', examples: [1] })),
    id: Type.Optional(
      Type.String({
        description: 'Unique label for list; used by Zapier and other integrations.',
        examples: ['Site'],
      }),
    ),
    ip_addresses: Type.Optional(
      Type.Array(Type.String({ examples: [['127.0.0.1']] }), {
        description: 'A list of IP addresses.',
        examples: [['127.0.0.1']],
      }),
    ),
  },
  { ref: 'IpAddressEntity', description: 'List IP Addresses associated with the current site' },
)

export type IpAddressEntity = Static<typeof IpAddressEntitySchema>

export const LockEntitySchema = Type.Object(
  {
    allow_access_by_any_user: Type.Optional(
      Type.Boolean({ description: 'Can lock be modified by users other than its creator?' }),
    ),
    depth: Type.Optional(
      Type.String({ description: 'DEPRECATED: Lock depth', examples: ['infinity'] }),
    ),
    exclusive: Type.Optional(Type.Boolean({ description: 'Is lock exclusive?' })),
    owner: Type.Optional(
      Type.String({
        description: 'Owner of the lock.  This can be any arbitrary string.',
        examples: ['user'],
      }),
    ),
    path: Type.Optional(Type.String({ description: 'Path', examples: ['locked_file'] })),
    recursive: Type.Optional(
      Type.Boolean({ description: 'Does lock apply to subfolders?', examples: [true] }),
    ),
    scope: Type.Optional(
      Type.String({ description: 'DEPRECATED: Lock scope', examples: ['shared'] }),
    ),
    timeout: Type.Optional(Type.Integer({ description: 'Lock timeout in seconds', examples: [1] })),
    token: Type.Optional(
      Type.String({
        description: 'Lock token.  Use to release lock.',
        examples: ['17c54824e9931a4688ca032d03f6663c'],
      }),
    ),
    type: Type.Optional(Type.String({ description: 'DEPRECATED: Lock type', examples: ['write'] })),
    user_id: Type.Optional(Type.Integer({ description: 'Lock creator user ID', examples: [1] })),
    username: Type.Optional(
      Type.String({ description: 'Lock creator username', examples: ['username'] }),
    ),
  },
  { ref: 'LockEntity', description: 'List Locks by path' },
)

export type LockEntity = Static<typeof LockEntitySchema>

export const MessageCommentReactionEntitySchema = Type.Object(
  {
    emoji: Type.Optional(
      Type.String({ description: 'Emoji used in the reaction.', examples: ['👍'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Reaction ID', examples: [1] })),
  },
  { ref: 'MessageCommentReactionEntity', description: 'List Message Comment Reactions' },
)

export type MessageCommentReactionEntity = Static<typeof MessageCommentReactionEntitySchema>

export const MessageCommentEntitySchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({ description: 'Comment body.', examples: ['What a great idea, thank you!'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Message Comment ID', examples: [1] })),
    reactions: Type.Optional(
      Type.Array(MessageCommentReactionEntitySchema, {
        description: 'Reactions to this comment.',
        examples: [[null]],
      }),
    ),
  },
  { ref: 'MessageCommentEntity', description: 'List Message Comments' },
)

export type MessageCommentEntity = Static<typeof MessageCommentEntitySchema>

export const MessageEntitySchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description: 'Message body.',
        examples: ['We should upgrade our Files.com account!'],
      }),
    ),
    comments: Type.Optional(
      Type.Array(MessageCommentEntitySchema, { description: 'Comments.', examples: [[null]] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Message ID', examples: [1] })),
    subject: Type.Optional(
      Type.String({ description: 'Message subject.', examples: ['Files.com Account Upgrade'] }),
    ),
  },
  { ref: 'MessageEntity', description: 'List Messages' },
)

export type MessageEntity = Static<typeof MessageEntitySchema>

export const MessageReactionEntitySchema = Type.Object(
  {
    emoji: Type.Optional(
      Type.String({ description: 'Emoji used in the reaction.', examples: ['👍'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Reaction ID', examples: [1] })),
  },
  { ref: 'MessageReactionEntity', description: 'List Message Reactions' },
)

export type MessageReactionEntity = Static<typeof MessageReactionEntitySchema>

export const NotificationEntitySchema = Type.Object(
  {
    group_id: Type.Optional(Type.Integer({ description: 'Notification group id', examples: [0] })),
    group_name: Type.Optional(
      Type.String({ description: 'Group name if applicable', examples: ['example'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Notification ID', examples: [1] })),
    message: Type.Optional(
      Type.String({
        description: 'Custom message to include in notification emails.',
        examples: ['custom notification email message'],
      }),
    ),
    notify_on_copy: Type.Optional(
      Type.Boolean({
        description: 'Triggers notification when copying files to this path',
        examples: [true],
      }),
    ),
    notify_on_delete: Type.Optional(
      Type.Boolean({
        description: 'Triggers notification when deleting files from this path',
        examples: [true],
      }),
    ),
    notify_on_download: Type.Optional(
      Type.Boolean({
        description: 'Triggers notification when downloading files from this path',
        examples: [true],
      }),
    ),
    notify_on_move: Type.Optional(
      Type.Boolean({
        description: 'Triggers notification when moving files to this path',
        examples: [true],
      }),
    ),
    notify_on_upload: Type.Optional(
      Type.Boolean({
        description: 'Triggers notification when uploading new files to this path',
        examples: [true],
      }),
    ),
    notify_user_actions: Type.Optional(
      Type.Boolean({
        description: 'Trigger notification on notification user actions?',
        examples: [true],
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'Folder path to notify on', examples: ['path'] }),
    ),
    recursive: Type.Optional(
      Type.Boolean({
        description: 'Enable notifications for each subfolder in this path',
        examples: [true],
      }),
    ),
    send_interval: Type.Optional(
      Type.Union(
        [
          Type.Literal('five_minutes'),
          Type.Literal('fifteen_minutes'),
          Type.Literal('hourly'),
          Type.Literal('daily'),
        ],
        {
          description: 'The time interval that notifications are aggregated to',
          examples: ['fifteen_minutes'],
        },
      ),
    ),
    suppressed_email: Type.Optional(
      Type.Boolean({
        description:
          'If true, it means that the recipient at this user\'s email address has manually unsubscribed from all emails, or had their email "hard bounce", which means that we are unable to send mail to this user\'s current email address. Notifications will resume if the user changes their email address.',
        examples: [true],
      }),
    ),
    trigger_by_share_recipients: Type.Optional(
      Type.Boolean({
        description: 'Notify when actions are performed by a share recipient?',
        examples: [true],
      }),
    ),
    triggering_filenames: Type.Optional(
      Type.Array(Type.String({ examples: [['*.jpg', 'notify_file.txt']] }), {
        description: 'Array of filenames (possibly with wildcards) to match for action path',
        examples: [['*.jpg', 'notify_file.txt']],
      }),
    ),
    triggering_group_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: [[1]] }), {
        description: 'Only notify on actions made by a member of one of the specified groups',
        examples: [[1]],
      }),
    ),
    triggering_user_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: [[1]] }), {
        description: 'Only notify on actions made one of the specified users',
        examples: [[1]],
      }),
    ),
    unsubscribed: Type.Optional(
      Type.Boolean({
        description: 'Is the user unsubscribed from this notification?',
        examples: [true],
      }),
    ),
    unsubscribed_reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('none'),
          Type.Literal('unsubscribe_link_clicked'),
          Type.Literal('mail_bounced'),
          Type.Literal('mail_marked_as_spam'),
        ],
        { description: 'The reason that the user unsubscribed', examples: ['example'] },
      ),
    ),
    user_id: Type.Optional(Type.Integer({ description: 'Notification user ID', examples: [1] })),
    username: Type.Optional(
      Type.String({ description: 'Notification username', examples: ['User'] }),
    ),
  },
  { ref: 'NotificationEntity', description: 'List Notifications' },
)

export type NotificationEntity = Static<typeof NotificationEntitySchema>

export const PermissionEntitySchema = Type.Object(
  {
    group_id: Type.Optional(Type.Integer({ description: 'Group ID', examples: [0] })),
    group_name: Type.Optional(
      Type.String({ description: 'Group name if applicable', examples: ['example'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Permission ID', examples: [1] })),
    path: Type.Optional(Type.String({ description: 'Folder path', examples: ['example'] })),
    permission: Type.Optional(
      Type.Union(
        [
          Type.Literal('full'),
          Type.Literal('readonly'),
          Type.Literal('writeonly'),
          Type.Literal('list'),
          Type.Literal('history'),
          Type.Literal('admin'),
          Type.Literal('bundle'),
        ],
        { description: 'Permission type', examples: ['full'] },
      ),
    ),
    recursive: Type.Optional(
      Type.Boolean({ description: 'Does this permission apply to subfolders?', examples: [true] }),
    ),
    user_id: Type.Optional(Type.Integer({ description: 'User ID', examples: [1] })),
    username: Type.Optional(Type.String({ description: "User's username", examples: ['Sser'] })),
  },
  { ref: 'PermissionEntity', description: 'List Permissions' },
)

export type PermissionEntity = Static<typeof PermissionEntitySchema>

export const PriorityEntitySchema = Type.Object(
  {
    color: Type.Optional(Type.String({ description: 'The priority color', examples: ['pink'] })),
    path: Type.Optional(
      Type.String({
        description: 'The path corresponding to the priority color',
        examples: ['foo/bar'],
      }),
    ),
  },
  { ref: 'PriorityEntity', description: 'List Priorities' },
)

export type PriorityEntity = Static<typeof PriorityEntitySchema>

export const ProjectEntitySchema = Type.Object(
  {
    global_access: Type.Optional(
      Type.Union(
        [Type.Literal('none'), Type.Literal('anyone_with_read'), Type.Literal('anyone_with_full')],
        { description: 'Global access settings', examples: ['none'] },
      ),
    ),
    id: Type.Optional(Type.Integer({ description: 'Project ID', examples: [1] })),
  },
  { ref: 'ProjectEntity', description: 'List Projects' },
)

export type ProjectEntity = Static<typeof ProjectEntitySchema>

export const PublicIpAddressEntitySchema = Type.Object(
  {
    ftp_enabled: Type.Optional(Type.Boolean({ examples: [true] })),
    ip_address: Type.Optional(
      Type.String({ description: 'The public IP address.', examples: ['1.1.1.1'] }),
    ),
    server_name: Type.Optional(
      Type.String({ description: 'The name of the frontend server.', examples: ['server-1'] }),
    ),
    sftp_enabled: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  { ref: 'PublicIpAddressEntity', description: 'List all possible public IP addresses' },
)

export type PublicIpAddressEntity = Static<typeof PublicIpAddressEntitySchema>

export const PublicKeyEntitySchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Public key created at date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description: 'Public key fingerprint',
        examples: ['43:51:43:a1:b5:fc:8b:b7:0a:3a:a9:b1:0f:66:73:a8'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Public key ID', examples: [1] })),
    title: Type.Optional(
      Type.String({ description: 'Public key title', examples: ['My public key'] }),
    ),
  },
  { ref: 'PublicKeyEntity', description: 'List Public Keys' },
)

export type PublicKeyEntity = Static<typeof PublicKeyEntitySchema>

export const RemoteBandwidthSnapshotEntitySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Site bandwidth ID', examples: [1] })),
    logged_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time the site bandwidth report was logged',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    remote_server_id: Type.Optional(
      Type.Integer({ description: 'ID of related Remote Server', examples: [1] }),
    ),
    sync_bytes_received: Type.Optional(
      Type.Number({ description: 'Site sync bandwidth report bytes received', examples: [1] }),
    ),
    sync_bytes_sent: Type.Optional(
      Type.Number({ description: 'Site sync bandwidth report bytes sent', examples: [1] }),
    ),
  },
  { ref: 'RemoteBandwidthSnapshotEntity', description: 'List Remote Bandwidth Snapshots' },
)

export type RemoteBandwidthSnapshotEntity = Static<typeof RemoteBandwidthSnapshotEntitySchema>

export const RemoteServerConfigurationFileEntitySchema = Type.Object(
  {
    api_token: Type.Optional(
      Type.String({ description: 'Files Agent API Token', examples: ['example'] }),
    ),
    config_version: Type.Optional(
      Type.String({ description: 'agent config version', examples: ['example'] }),
    ),
    hostname: Type.Optional(Type.String({ examples: ['example'] })),
    id: Type.Optional(Type.Integer({ description: 'Agent ID', examples: [1] })),
    permission_set: Type.Optional(Type.String({ description: '', examples: ['full'] })),
    port: Type.Optional(
      Type.Integer({ description: 'Incoming port for files agent connections', examples: [1] }),
    ),
    private_key: Type.Optional(Type.String({ description: 'private key', examples: ['example'] })),
    public_key: Type.Optional(Type.String({ description: 'public key', examples: ['example'] })),
    root: Type.Optional(
      Type.String({ description: 'Agent local root path', examples: ['example'] }),
    ),
    server_host_key: Type.Optional(Type.String({ examples: ['example'] })),
    status: Type.Optional(
      Type.String({ description: 'either running or shutdown', examples: ['example'] }),
    ),
    subdomain: Type.Optional(Type.String({ examples: ['example'] })),
  },
  {
    ref: 'RemoteServerConfigurationFileEntity',
    description:
      'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
  },
)

export type RemoteServerConfigurationFileEntity = Static<
  typeof RemoteServerConfigurationFileEntitySchema
>

export const RemoteServerEntitySchema = Type.Object(
  {
    auth_account_name: Type.Optional(
      Type.String({
        description: 'Describes the authorized account',
        examples: ['me@example.com'],
      }),
    ),
    auth_setup_link: Type.Optional(
      Type.String({
        description: 'Returns link to login with an Oauth provider',
        examples: ['auth/:provider'],
      }),
    ),
    auth_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('not_applicable'),
          Type.Literal('in_setup'),
          Type.Literal('complete'),
          Type.Literal('reauthenticate'),
        ],
        { description: 'Either `in_setup` or `complete`', examples: ['in_setup'] },
      ),
    ),
    authentication_method: Type.Optional(
      Type.String({ description: 'Type of authentication method', examples: ['password'] }),
    ),
    aws_access_key: Type.Optional(
      Type.String({ description: 'AWS Access Key.', examples: ['example'] }),
    ),
    azure_blob_storage_account: Type.Optional(
      Type.String({
        description: 'Azure Blob Storage Account name',
        examples: ['storage-account-name'],
      }),
    ),
    azure_blob_storage_container: Type.Optional(
      Type.String({
        description: 'Azure Blob Storage Container name',
        examples: ['container-name'],
      }),
    ),
    azure_blob_storage_sas_token: Type.Optional(
      Type.String({
        description: 'Shared Access Signature (SAS) token',
        examples: ['storage-sas-token'],
      }),
    ),
    azure_files_storage_account: Type.Optional(
      Type.String({
        description: 'Azure File Storage Account name',
        examples: ['storage-account-name'],
      }),
    ),
    azure_files_storage_sas_token: Type.Optional(
      Type.String({
        description: 'Shared Access Signature (SAS) token',
        examples: ['storage-sas-token'],
      }),
    ),
    azure_files_storage_share_name: Type.Optional(
      Type.String({ description: 'Azure File Storage Share name', examples: ['share-name'] }),
    ),
    backblaze_b2_bucket: Type.Optional(
      Type.String({
        description: 'Backblaze B2 Cloud Storage Bucket name',
        examples: ['my-bucket'],
      }),
    ),
    backblaze_b2_s3_endpoint: Type.Optional(
      Type.String({
        description: 'Backblaze B2 Cloud Storage S3 Endpoint',
        examples: ['s3.us-west-001.backblazeb2.com'],
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'If true, this server has been disabled due to failures.  Make any change or set disabled to false to clear this flag.',
        examples: [true],
      }),
    ),
    enable_dedicated_ips: Type.Optional(
      Type.Boolean({
        description: '`true` if remote server only accepts connections from dedicated IPs',
        examples: [true],
      }),
    ),
    filebase_access_key: Type.Optional(
      Type.String({ description: 'Filebase Access Key.', examples: ['example'] }),
    ),
    filebase_bucket: Type.Optional(
      Type.String({ description: 'Filebase Bucket name', examples: ['my-bucket'] }),
    ),
    files_agent_api_token: Type.Optional(
      Type.String({ description: 'Files Agent API Token', examples: ['example'] }),
    ),
    files_agent_permission_set: Type.Optional(
      Type.Union(
        [Type.Literal('read_write'), Type.Literal('read_only'), Type.Literal('write_only')],
        {
          description: 'Local permissions for files agent. read_only, write_only, or read_write',
          examples: ['read_write'],
        },
      ),
    ),
    files_agent_root: Type.Optional(
      Type.String({ description: 'Agent local root path', examples: ['example'] }),
    ),
    google_cloud_storage_bucket: Type.Optional(
      Type.String({ description: 'Google Cloud Storage bucket name', examples: ['my-bucket'] }),
    ),
    google_cloud_storage_project_id: Type.Optional(
      Type.String({ description: 'Google Cloud Project ID', examples: ['my-project'] }),
    ),
    hostname: Type.Optional(
      Type.String({ description: 'Hostname or IP address', examples: ['remote-server.com'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Remote server ID', examples: [1] })),
    max_connections: Type.Optional(
      Type.Integer({
        description:
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        examples: [1],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Internal name for your reference',
        examples: ['My Remote server'],
      }),
    ),
    one_drive_account_type: Type.Optional(
      Type.Union([Type.Literal('personal'), Type.Literal('business_other')], {
        description: 'Either personal or business_other account types',
        examples: ['personal'],
      }),
    ),
    pin_to_site_region: Type.Optional(
      Type.Boolean({
        description:
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        examples: [true],
      }),
    ),
    pinned_region: Type.Optional(
      Type.String({
        description:
          'If set, all communciations with this remote server are made through the provided region.',
        examples: ['us-east-1'],
      }),
    ),
    port: Type.Optional(
      Type.Integer({ description: 'Port for remote server.  Not needed for S3.', examples: [1] }),
    ),
    rackspace_container: Type.Optional(
      Type.String({
        description: 'The name of the container (top level directory) where files will sync.',
        examples: ['my-container'],
      }),
    ),
    rackspace_region: Type.Optional(
      Type.String({
        description:
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        examples: ['dfw'],
      }),
    ),
    rackspace_username: Type.Optional(
      Type.String({
        description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
        examples: ['rackspaceuser'],
      }),
    ),
    remote_home_path: Type.Optional(
      Type.String({
        description: 'Initial home folder on remote server',
        examples: ['/home/user1'],
      }),
    ),
    s3_bucket: Type.Optional(
      Type.String({ description: 'S3 bucket name', examples: ['my-bucket'] }),
    ),
    s3_compatible_access_key: Type.Optional(
      Type.String({ description: 'S3-compatible Access Key.', examples: ['example'] }),
    ),
    s3_compatible_bucket: Type.Optional(
      Type.String({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] }),
    ),
    s3_compatible_endpoint: Type.Optional(
      Type.String({ description: 'S3-compatible endpoint', examples: ['mys3platform.com'] }),
    ),
    s3_compatible_region: Type.Optional(
      Type.String({ description: 'S3-compatible endpoint', examples: ['us-east-1'] }),
    ),
    s3_region: Type.Optional(Type.String({ description: 'S3 region', examples: ['us-east-1'] })),
    server_certificate: Type.Optional(
      Type.Union([Type.Literal('require_match'), Type.Literal('allow_any')], {
        description: 'Remote server certificate',
        examples: ['require_match'],
      }),
    ),
    server_host_key: Type.Optional(
      Type.String({
        description:
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        examples: ['[public key]'],
      }),
    ),
    server_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('ftp'),
          Type.Literal('sftp'),
          Type.Literal('s3'),
          Type.Literal('google_cloud_storage'),
          Type.Literal('webdav'),
          Type.Literal('wasabi'),
          Type.Literal('backblaze_b2'),
          Type.Literal('one_drive'),
          Type.Literal('rackspace'),
          Type.Literal('box'),
          Type.Literal('dropbox'),
          Type.Literal('google_drive'),
          Type.Literal('azure'),
          Type.Literal('sharepoint'),
          Type.Literal('s3_compatible'),
          Type.Literal('azure_files'),
          Type.Literal('files_agent'),
          Type.Literal('filebase'),
        ],
        { description: 'Remote server type.', examples: ['s3'] },
      ),
    ),
    ssl: Type.Optional(
      Type.Union(
        [
          Type.Literal('if_available'),
          Type.Literal('require'),
          Type.Literal('require_implicit'),
          Type.Literal('never'),
        ],
        { description: 'Should we require SSL?', examples: ['if_available'] },
      ),
    ),
    username: Type.Optional(
      Type.String({
        description: 'Remote server username.  Not needed for S3 buckets.',
        examples: ['user'],
      }),
    ),
    wasabi_access_key: Type.Optional(
      Type.String({ description: 'Wasabi access key.', examples: ['example'] }),
    ),
    wasabi_bucket: Type.Optional(
      Type.String({ description: 'Wasabi Bucket name', examples: ['my-bucket'] }),
    ),
    wasabi_region: Type.Optional(
      Type.String({ description: 'Wasabi region', examples: ['us-west-1'] }),
    ),
  },
  { ref: 'RemoteServerEntity', description: 'Create Remote Server' },
)

export type RemoteServerEntity = Static<typeof RemoteServerEntitySchema>

export const RequestEntitySchema = Type.Object(
  {
    automation_id: Type.Optional(
      Type.String({ description: 'ID of automation that created request', examples: ['example'] }),
    ),
    destination: Type.Optional(
      Type.String({ description: 'Destination filename', examples: ['example'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Request ID', examples: [1] })),
    path: Type.Optional(Type.String({ description: 'Folder path', examples: ['example'] })),
    source: Type.Optional(
      Type.String({ description: 'Source filename, if applicable', examples: ['example'] }),
    ),
    user_display_name: Type.Optional(
      Type.String({
        description: 'User making the request (if applicable)',
        examples: ['example'],
      }),
    ),
  },
  { ref: 'RequestEntity', description: 'List Requests' },
)

export type RequestEntity = Static<typeof RequestEntitySchema>

export const SessionEntitySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Session ID',
        examples: ['60525f92e859c4c3d74cb02fd176b1525901b525'],
      }),
    ),
    language: Type.Optional(Type.String({ description: 'Session language', examples: ['en'] })),
    read_only: Type.Optional(
      Type.Boolean({ description: 'Is this session read only?', examples: [true] }),
    ),
    sftp_insecure_ciphers: Type.Optional(
      Type.Boolean({
        description:
          'Are insecure SFTP ciphers allowed for this user? (If this is set to true, the site administrator has signaled that it is ok to use less secure SSH ciphers for this user.)',
      }),
    ),
  },
  { ref: 'SessionEntity', description: 'Create user session (log in)' },
)

export type SessionEntity = Static<typeof SessionEntitySchema>

export const SettingsChangeEntitySchema = Type.Object(
  {
    changes: Type.Optional(
      Type.Array(Type.String({ examples: [['example']] }), {
        description: 'Markdown-formatted change messages.',
        examples: [['example']],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time this change was made',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({ description: 'The user id responsible for this change', examples: [1] }),
    ),
    user_is_files_support: Type.Optional(
      Type.Boolean({ description: 'true if this change was performed by Files.com support.' }),
    ),
    username: Type.Optional(
      Type.String({
        description: 'The username of the user responsible for this change',
        examples: ['some_user'],
      }),
    ),
  },
  { ref: 'SettingsChangeEntity', description: 'List Settings Changes' },
)

export type SettingsChangeEntity = Static<typeof SettingsChangeEntitySchema>

export const SftpHostKeyEntitySchema = Type.Object(
  {
    fingerprint_md5: Type.Optional(
      Type.String({ description: 'MD5 Fingerpint of the public key', examples: ['example'] }),
    ),
    fingerprint_sha256: Type.Optional(
      Type.String({ description: 'SHA256 Fingerpint of the public key', examples: ['example'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Sftp Host Key ID', examples: [1] })),
    name: Type.Optional(
      Type.String({
        description: 'The friendly name of this SFTP Host Key.',
        examples: ['example'],
      }),
    ),
  },
  { ref: 'SftpHostKeyEntity', description: 'Create Sftp Host Key' },
)

export type SftpHostKeyEntity = Static<typeof SftpHostKeyEntitySchema>

export const UserEntitySchema = Type.Object(
  {
    active_2fa: Type.Optional(
      Type.Boolean({ description: 'Is 2fa active for the user?', examples: [true] }),
    ),
    admin_group_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: [[1]] }), {
        description: 'List of group IDs of which this user is an administrator',
        examples: [[1]],
      }),
    ),
    allowed_ips: Type.Optional(
      Type.String({
        description: 'A list of allowed IPs if applicable.  Newline delimited',
        examples: ['127.0.0.1'],
      }),
    ),
    api_keys_count: Type.Optional(
      Type.Integer({ description: 'Number of api keys associated with this user', examples: [1] }),
    ),
    attachments_permission: Type.Optional(
      Type.Boolean({
        description:
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        examples: [true],
      }),
    ),
    authenticate_until: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Scheduled Date/Time at which user will be deactivated',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    authentication_method: Type.Optional(
      Type.Union(
        [
          Type.Literal('password'),
          Type.Literal('unused_former_ldap'),
          Type.Literal('sso'),
          Type.Literal('none'),
          Type.Literal('email_signup'),
          Type.Literal('password_with_imported_hash'),
        ],
        { description: 'How is this user authenticated?', examples: ['password'] },
      ),
    ),
    avatar_url: Type.Optional(
      Type.String({ description: "URL holding the user's avatar", examples: ['example'] }),
    ),
    billing_permission: Type.Optional(
      Type.Boolean({
        description:
          'Allow this user to perform operations on the account, payments, and invoices?',
      }),
    ),
    bypass_inactive_disable: Type.Optional(
      Type.Boolean({ description: 'Exempt this user from being disabled based on inactivity?' }),
    ),
    bypass_site_allowed_ips: Type.Optional(
      Type.Boolean({ description: 'Allow this user to skip site-wide IP blacklists?' }),
    ),
    company: Type.Optional(
      Type.String({ description: "User's company", examples: ['ACME Corp.'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this user was created',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    dav_permission: Type.Optional(
      Type.Boolean({ description: 'Can the user connect with WebDAV?', examples: [true] }),
    ),
    days_remaining_until_password_expire: Type.Optional(
      Type.Integer({
        description: 'Number of days remaining until password expires',
        examples: [1],
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        examples: [true],
      }),
    ),
    email: Type.Optional(
      Type.String({ format: 'email', description: 'User email address', examples: ['example'] }),
    ),
    externally_managed: Type.Optional(
      Type.Boolean({ description: 'Is this user managed by a SsoStrategy?', examples: [true] }),
    ),
    first_login_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's first login time",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    ftp_permission: Type.Optional(
      Type.Boolean({ description: 'Can the user access with FTP/FTPS?', examples: [true] }),
    ),
    group_ids: Type.Optional(
      Type.String({
        description: 'Comma-separated list of group IDs of which this user is a member',
        examples: ['example'],
      }),
    ),
    header_text: Type.Optional(
      Type.String({
        description: 'Text to display to the user in the header of the UI',
        examples: ['User-specific message.'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'User ID', examples: [1] })),
    language: Type.Optional(Type.String({ description: 'Preferred language', examples: ['en'] })),
    last_active_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "User's most recent activity time, which is the latest of most recent login, most recent API use, enablement, or creation",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    last_api_use_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's most recent API use time",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    last_dav_login_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's most recent login time via WebDAV",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    last_desktop_login_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's most recent login time via Desktop app",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    last_ftp_login_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's most recent login time via FTP",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    last_login_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's most recent login time via any protocol",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    last_protocol_cipher: Type.Optional(
      Type.String({
        description: 'The most recent protocol and cipher used',
        examples: ['example'],
      }),
    ),
    last_restapi_login_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's most recent login time via Rest API",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    last_sftp_login_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's most recent login time via SFTP",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    last_web_login_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "User's most recent login time via web",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    lockout_expires: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time in the future that the user will no longer be locked out if applicable',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    name: Type.Optional(Type.String({ description: "User's full name", examples: ['John Doe'] })),
    notes: Type.Optional(
      Type.String({
        description: 'Any internal notes on the user',
        examples: ['Internal notes on this user.'],
      }),
    ),
    notification_daily_send_time: Type.Optional(
      Type.Integer({
        description:
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        examples: [18],
      }),
    ),
    office_integration_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enable integration with Office for the web?',
        examples: [true],
      }),
    ),
    password_expire_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Password expiration datetime',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    password_expired: Type.Optional(
      Type.Boolean({ description: "Is user's password expired?", examples: [true] }),
    ),
    password_set_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Last time the user's password was set",
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    password_validity_days: Type.Optional(
      Type.Integer({
        description: 'Number of days to allow user to use the same password',
        examples: [1],
      }),
    ),
    public_keys_count: Type.Optional(
      Type.Integer({
        description: 'Number of public keys associated with this user',
        examples: [1],
      }),
    ),
    receive_admin_alerts: Type.Optional(
      Type.Boolean({
        description:
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        examples: [true],
      }),
    ),
    require_2fa: Type.Optional(
      Type.Union(
        [
          Type.Literal('use_system_setting'),
          Type.Literal('always_require'),
          Type.Literal('never_require'),
        ],
        { description: '2FA required setting', examples: ['always_require'] },
      ),
    ),
    require_password_change: Type.Optional(
      Type.Boolean({
        description: 'Is a password change required upon next user login?',
        examples: [true],
      }),
    ),
    restapi_permission: Type.Optional(
      Type.Boolean({ description: 'Can this user access the REST API?', examples: [true] }),
    ),
    self_managed: Type.Optional(
      Type.Boolean({
        description: "Does this user manage it's own credentials or is it a shared/bot user?",
        examples: [true],
      }),
    ),
    sftp_permission: Type.Optional(
      Type.Boolean({ description: 'Can the user access with SFTP?', examples: [true] }),
    ),
    site_admin: Type.Optional(
      Type.Boolean({
        description: 'Is the user an administrator for this site?',
        examples: [true],
      }),
    ),
    skip_welcome_screen: Type.Optional(
      Type.Boolean({ description: 'Skip Welcome page in the UI?', examples: [true] }),
    ),
    ssl_required: Type.Optional(
      Type.Union(
        [
          Type.Literal('use_system_setting'),
          Type.Literal('always_require'),
          Type.Literal('never_require'),
        ],
        { description: 'SSL required setting', examples: ['always_require'] },
      ),
    ),
    sso_strategy_id: Type.Optional(
      Type.Integer({
        description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
        examples: [1],
      }),
    ),
    subscribe_to_newsletter: Type.Optional(
      Type.Boolean({ description: 'Is the user subscribed to the newsletter?', examples: [true] }),
    ),
    time_zone: Type.Optional(
      Type.String({ description: 'User time zone', examples: ['Pacific Time (US & Canada)'] }),
    ),
    type_of_2fa: Type.Optional(
      Type.String({
        description:
          'Type(s) of 2FA methods in use.  Will be either `sms`, `totp`, `u2f`, `yubi`, or multiple values sorted alphabetically and joined by an underscore.',
        examples: ['yubi'],
      }),
    ),
    user_root: Type.Optional(
      Type.String({
        description:
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        examples: ['example'],
      }),
    ),
    username: Type.Optional(Type.String({ description: "User's username", examples: ['user'] })),
  },
  { ref: 'UserEntity', description: 'Create User' },
)

export type UserEntity = Static<typeof UserEntitySchema>

export const SiteEntitySchema = Type.Object(
  {
    active_sftp_host_key_id: Type.Optional(
      Type.Integer({
        description: 'Id of the currently selected custom SFTP Host Key',
        examples: [1],
      }),
    ),
    admin_user_id: Type.Optional(
      Type.Integer({ description: 'User ID for the main site administrator', examples: [1] }),
    ),
    allow_bundle_names: Type.Optional(
      Type.Boolean({ description: 'Are manual Bundle names allowed?', examples: [true] }),
    ),
    allowed_2fa_method_bypass_for_ftp_sftp_dav: Type.Optional(
      Type.Boolean({
        description:
          'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
        examples: [true],
      }),
    ),
    allowed_2fa_method_sms: Type.Optional(
      Type.Boolean({ description: 'Is SMS two factor authentication allowed?', examples: [true] }),
    ),
    allowed_2fa_method_totp: Type.Optional(
      Type.Boolean({ description: 'Is TOTP two factor authentication allowed?', examples: [true] }),
    ),
    allowed_2fa_method_u2f: Type.Optional(
      Type.Boolean({ description: 'Is U2F two factor authentication allowed?', examples: [true] }),
    ),
    allowed_2fa_method_webauthn: Type.Optional(
      Type.Boolean({
        description: 'Is WebAuthn two factor authentication allowed?',
        examples: [true],
      }),
    ),
    allowed_2fa_method_yubi: Type.Optional(
      Type.Boolean({
        description: 'Is yubikey two factor authentication allowed?',
        examples: [true],
      }),
    ),
    allowed_countries: Type.Optional(
      Type.String({
        description: 'Comma seperated list of allowed Country codes',
        examples: ['US,DE'],
      }),
    ),
    allowed_ips: Type.Optional(
      Type.String({ description: 'List of allowed IP addresses', examples: ['example'] }),
    ),
    ask_about_overwrites: Type.Optional(
      Type.Boolean({
        description:
          'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
        examples: [true],
      }),
    ),
    bundle_activity_notifications: Type.Optional(
      Type.Union(
        [Type.Literal('never'), Type.Literal('always'), Type.Literal('per_bundle_setting')],
        { description: 'Do Bundle owners receive activity notifications?', examples: ['never'] },
      ),
    ),
    bundle_expiration: Type.Optional(
      Type.Integer({ description: 'Site-wide Bundle expiration in days', examples: [1] }),
    ),
    bundle_password_required: Type.Optional(
      Type.Boolean({ description: 'Do Bundles require password protection?', examples: [true] }),
    ),
    bundle_registration_notifications: Type.Optional(
      Type.Union(
        [Type.Literal('never'), Type.Literal('always'), Type.Literal('per_bundle_setting')],
        { description: 'Do Bundle owners receive registration notification?', examples: ['never'] },
      ),
    ),
    bundle_require_share_recipient: Type.Optional(
      Type.Boolean({ description: 'Do Bundles require recipients for sharing?', examples: [true] }),
    ),
    bundle_upload_receipt_notifications: Type.Optional(
      Type.Union(
        [Type.Literal('never'), Type.Literal('always'), Type.Literal('per_bundle_setting')],
        {
          description: 'Do Bundle uploaders receive upload confirmation notifications?',
          examples: ['never'],
        },
      ),
    ),
    bundle_watermark_attachment: Type.Optional(ImageEntitySchema),
    bundle_watermark_value: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    color2_left: Type.Optional(
      Type.String({ description: 'Page link and button color', examples: ['#0066a7'] }),
    ),
    color2_link: Type.Optional(
      Type.String({ description: 'Top bar link color', examples: ['#d34f5d'] }),
    ),
    color2_text: Type.Optional(
      Type.String({ description: 'Page link and button color', examples: ['#0066a7'] }),
    ),
    color2_top: Type.Optional(
      Type.String({ description: 'Top bar background color', examples: ['#000000'] }),
    ),
    color2_top_text: Type.Optional(
      Type.String({ description: 'Top bar text color', examples: ['#ffffff'] }),
    ),
    contact_name: Type.Optional(
      Type.String({ description: 'Site main contact name', examples: ['John Doe'] }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Time this site was created',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    currency: Type.Optional(Type.String({ description: 'Preferred currency', examples: ['USD'] })),
    custom_namespace: Type.Optional(
      Type.Boolean({
        description: 'Is this site using a custom namespace for users?',
        examples: [true],
      }),
    ),
    days_to_retain_backups: Type.Optional(
      Type.Integer({ description: 'Number of days to keep deleted files', examples: [30] }),
    ),
    default_time_zone: Type.Optional(
      Type.String({
        description: 'Site default time zone',
        examples: ['Pacific Time (US & Canada)'],
      }),
    ),
    desktop_app: Type.Optional(
      Type.Boolean({ description: 'Is the desktop app enabled?', examples: [true] }),
    ),
    desktop_app_session_ip_pinning: Type.Optional(
      Type.Boolean({ description: 'Is desktop app session IP pinning enabled?', examples: [true] }),
    ),
    desktop_app_session_lifetime: Type.Optional(
      Type.Integer({ description: 'Desktop app session lifetime (in hours)', examples: [1] }),
    ),
    disable_files_certificate_generation: Type.Optional(
      Type.Boolean({
        description:
          'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
        examples: [true],
      }),
    ),
    disable_notifications: Type.Optional(
      Type.Boolean({ description: 'Are notifications disabled?', examples: [true] }),
    ),
    disable_password_reset: Type.Optional(
      Type.Boolean({ description: 'Is password reset disabled?', examples: [true] }),
    ),
    disable_users_from_inactivity_period_days: Type.Optional(
      Type.Integer({
        description:
          'If greater than zero, users will unable to login if they do not show activity within this number of days.',
        examples: [1],
      }),
    ),
    disallowed_countries: Type.Optional(
      Type.String({
        description: 'Comma seperated list of disallowed Country codes',
        examples: ['US,DE'],
      }),
    ),
    domain: Type.Optional(
      Type.String({ description: 'Custom domain', examples: ['my-custom-domain.com'] }),
    ),
    domain_hsts_header: Type.Optional(
      Type.Boolean({
        description:
          'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
        examples: [true],
      }),
    ),
    domain_letsencrypt_chain: Type.Optional(
      Type.Union(
        [Type.Literal('default'), Type.Literal('isrg_root_x1'), Type.Literal('dst_root_ca_x3')],
        {
          description: 'Letsencrypt chain to use when registering SSL Certificate for domain.',
          examples: ['example'],
        },
      ),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Main email for this site',
        examples: ['example'],
      }),
    ),
    folder_permissions_groups_only: Type.Optional(
      Type.Boolean({
        description:
          'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
        examples: [true],
      }),
    ),
    ftp_enabled: Type.Optional(Type.Boolean({ description: 'Is FTP enabled?', examples: [true] })),
    hipaa: Type.Optional(
      Type.Boolean({
        description: 'Is there a signed HIPAA BAA between Files.com and this site?',
        examples: [true],
      }),
    ),
    icon128: Type.Optional(ImageEntitySchema),
    icon16: Type.Optional(ImageEntitySchema),
    icon32: Type.Optional(ImageEntitySchema),
    icon48: Type.Optional(ImageEntitySchema),
    immutable_files_set_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Can files be modified?',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    include_password_in_welcome_email: Type.Optional(
      Type.Boolean({ description: 'Include password in emails to new users?', examples: [true] }),
    ),
    language: Type.Optional(
      Type.String({ description: 'Site default language', examples: ['en'] }),
    ),
    ldap_base_dn: Type.Optional(
      Type.String({
        description: 'Base DN for looking up users in LDAP server',
        examples: ['example'],
      }),
    ),
    ldap_domain: Type.Optional(
      Type.String({
        description: 'Domain name that will be appended to usernames',
        examples: ['mysite.com'],
      }),
    ),
    ldap_enabled: Type.Optional(
      Type.Boolean({ description: 'Main LDAP setting: is LDAP enabled?', examples: [true] }),
    ),
    ldap_group_action: Type.Optional(
      Type.String({
        description: 'Should we sync groups from LDAP server?',
        examples: ['disabled'],
      }),
    ),
    ldap_group_exclusion: Type.Optional(
      Type.String({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
        examples: ['example'],
      }),
    ),
    ldap_group_inclusion: Type.Optional(
      Type.String({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
        examples: ['example'],
      }),
    ),
    ldap_host: Type.Optional(
      Type.String({ description: 'LDAP host', examples: ['ldap.site.com'] }),
    ),
    ldap_host_2: Type.Optional(
      Type.String({ description: 'LDAP backup host', examples: ['ldap2.site.com'] }),
    ),
    ldap_host_3: Type.Optional(
      Type.String({ description: 'LDAP backup host', examples: ['ldap3.site.com'] }),
    ),
    ldap_port: Type.Optional(Type.Integer({ description: 'LDAP port', examples: [1] })),
    ldap_secure: Type.Optional(Type.Boolean({ description: 'Use secure LDAP?', examples: [true] })),
    ldap_type: Type.Optional(Type.String({ description: 'LDAP type', examples: ['open_ldap'] })),
    ldap_user_action: Type.Optional(
      Type.String({
        description: 'Should we sync users from LDAP server?',
        examples: ['disabled'],
      }),
    ),
    ldap_user_include_groups: Type.Optional(
      Type.String({
        description:
          'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
        examples: ['example'],
      }),
    ),
    ldap_username: Type.Optional(
      Type.String({
        description: 'Username for signing in to LDAP server.',
        examples: ['[ldap username]'],
      }),
    ),
    ldap_username_field: Type.Optional(
      Type.String({ description: 'LDAP username field', examples: ['sAMAccountName'] }),
    ),
    login_help_text: Type.Optional(
      Type.String({ description: 'Login help text', examples: ['Login page help text.'] }),
    ),
    logo: Type.Optional(ImageEntitySchema),
    max_prior_passwords: Type.Optional(
      Type.Integer({ description: 'Number of prior passwords to disallow', examples: [1] }),
    ),
    mobile_app: Type.Optional(
      Type.Boolean({ description: 'Is the mobile app enabled?', examples: [true] }),
    ),
    mobile_app_session_ip_pinning: Type.Optional(
      Type.Boolean({ description: 'Is mobile app session IP pinning enabled?', examples: [true] }),
    ),
    mobile_app_session_lifetime: Type.Optional(
      Type.Integer({ description: 'Mobile app session lifetime (in hours)', examples: [1] }),
    ),
    motd_text: Type.Optional(
      Type.String({
        description: 'A message to show users when they connect via FTP or SFTP.',
        examples: ['example'],
      }),
    ),
    motd_use_for_ftp: Type.Optional(
      Type.Boolean({ description: 'Show message to users connecting via FTP', examples: [true] }),
    ),
    motd_use_for_sftp: Type.Optional(
      Type.Boolean({ description: 'Show message to users connecting via SFTP', examples: [true] }),
    ),
    name: Type.Optional(Type.String({ description: 'Site name', examples: ['My Site'] })),
    next_billing_amount: Type.Optional(
      Type.Number({ description: 'Next billing amount', examples: [1] }),
    ),
    next_billing_date: Type.Optional(
      Type.String({ description: 'Next billing date', examples: ['Apr 20'] }),
    ),
    non_sso_groups_allowed: Type.Optional(
      Type.Boolean({
        description:
          'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
        examples: [true],
      }),
    ),
    non_sso_users_allowed: Type.Optional(
      Type.Boolean({
        description:
          'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
        examples: [true],
      }),
    ),
    office_integration_available: Type.Optional(
      Type.Boolean({ description: 'Allow users to use Office for the web?', examples: [true] }),
    ),
    office_integration_type: Type.Optional(
      Type.Union(
        [Type.Literal('only_office'), Type.Literal('office_365'), Type.Literal('disabled')],
        {
          description:
            'Office integration application used to edit and view the MS Office documents',
          examples: ['example'],
        },
      ),
    ),
    oncehub_link: Type.Optional(
      Type.String({
        description: 'Link to scheduling a meeting with our Sales team',
        examples: ['https://go.oncehub.com/files'],
      }),
    ),
    opt_out_global: Type.Optional(
      Type.Boolean({ description: 'Use servers in the USA only?', examples: [true] }),
    ),
    overage_notified_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last time the site was notified about an overage',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    overage_notify: Type.Optional(
      Type.Boolean({ description: 'Notify site email of overages?', examples: [true] }),
    ),
    overdue: Type.Optional(
      Type.Boolean({ description: "Is this site's billing overdue?", examples: [true] }),
    ),
    password_min_length: Type.Optional(
      Type.Integer({ description: 'Shortest password length for users', examples: [1] }),
    ),
    password_require_letter: Type.Optional(
      Type.Boolean({ description: 'Require a letter in passwords?', examples: [true] }),
    ),
    password_require_mixed: Type.Optional(
      Type.Boolean({
        description: 'Require lower and upper case letters in passwords?',
        examples: [true],
      }),
    ),
    password_require_number: Type.Optional(
      Type.Boolean({ description: 'Require a number in passwords?', examples: [true] }),
    ),
    password_require_special: Type.Optional(
      Type.Boolean({ description: 'Require special characters in password?', examples: [true] }),
    ),
    password_require_unbreached: Type.Optional(
      Type.Boolean({
        description:
          'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
        examples: [true],
      }),
    ),
    password_requirements_apply_to_bundles: Type.Optional(
      Type.Boolean({
        description:
          "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
        examples: [true],
      }),
    ),
    password_validity_days: Type.Optional(
      Type.Integer({ description: 'Number of days password is valid', examples: [1] }),
    ),
    phone: Type.Optional(
      Type.String({ description: 'Site phone number', examples: ['555-555-5555'] }),
    ),
    pin_all_remote_servers_to_site_region: Type.Optional(
      Type.Boolean({
        description:
          'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
        examples: [true],
      }),
    ),
    reply_to_email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Reply-to email for this site',
        examples: ['example'],
      }),
    ),
    require_2fa: Type.Optional(
      Type.Boolean({
        description: 'Require two-factor authentication for all users?',
        examples: [true],
      }),
    ),
    require_2fa_stop_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'If set, requirement for two-factor authentication has been scheduled to end on this date-time.',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    require_2fa_user_type: Type.Optional(
      Type.Union(
        [Type.Literal('all'), Type.Literal('folder_and_site_admins'), Type.Literal('site_admins')],
        {
          description:
            'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
          examples: ['`site_admins`'],
        },
      ),
    ),
    session: Type.Optional(SessionEntitySchema),
    session_expiry: Type.Optional(
      Type.Number({ description: 'Session expiry in hours', examples: [6] }),
    ),
    session_expiry_minutes: Type.Optional(
      Type.Integer({ description: 'Session expiry in minutes', examples: [360] }),
    ),
    session_pinned_by_ip: Type.Optional(
      Type.Boolean({
        description:
          'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
        examples: [true],
      }),
    ),
    sftp_enabled: Type.Optional(
      Type.Boolean({ description: 'Is SFTP enabled?', examples: [true] }),
    ),
    sftp_host_key_type: Type.Optional(
      Type.Union([Type.Literal('default'), Type.Literal('exavault'), Type.Literal('custom')], {
        description: 'Sftp Host Key Type',
        examples: ['default'],
      }),
    ),
    sftp_insecure_ciphers: Type.Optional(
      Type.Boolean({
        description:
          'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
      }),
    ),
    sftp_user_root_enabled: Type.Optional(
      Type.Boolean({ description: 'Use user FTP roots also for SFTP?' }),
    ),
    sharing_enabled: Type.Optional(
      Type.Boolean({ description: 'Allow bundle creation', examples: [true] }),
    ),
    show_request_access_link: Type.Optional(
      Type.Boolean({
        description: 'Show request access link for users without access?  Currently unused.',
        examples: [true],
      }),
    ),
    site_footer: Type.Optional(
      Type.String({ description: 'Custom site footer text', examples: ['example'] }),
    ),
    site_header: Type.Optional(
      Type.String({ description: 'Custom site header text', examples: ['example'] }),
    ),
    smtp_address: Type.Optional(
      Type.String({
        description: 'SMTP server hostname or IP',
        examples: ['smtp.my-mail-server.com'],
      }),
    ),
    smtp_authentication: Type.Optional(
      Type.String({ description: 'SMTP server authentication type', examples: ['plain'] }),
    ),
    smtp_from: Type.Optional(
      Type.String({
        description: 'From address to use when mailing through custom SMTP',
        examples: ['me@my-mail-server.com'],
      }),
    ),
    smtp_port: Type.Optional(Type.Integer({ description: 'SMTP server port', examples: [25] })),
    smtp_username: Type.Optional(
      Type.String({ description: 'SMTP server username', examples: ['mail'] }),
    ),
    ssl_required: Type.Optional(
      Type.Boolean({
        description: 'Is SSL required?  Disabling this is insecure.',
        examples: [true],
      }),
    ),
    subdomain: Type.Optional(Type.String({ description: 'Site subdomain', examples: ['mysite'] })),
    switch_to_plan_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'If switching plans, when does the new plan take effect?',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    tls_disabled: Type.Optional(
      Type.Boolean({
        description: 'Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.',
      }),
    ),
    trial_days_left: Type.Optional(
      Type.Integer({ description: 'Number of days left in trial', examples: [1] }),
    ),
    trial_until: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When does this Site trial expire?',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Last time this Site was updated',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    uploads_via_email_authentication: Type.Optional(
      Type.Boolean({
        description: 'Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?',
        examples: [true],
      }),
    ),
    use_provided_modified_at: Type.Optional(
      Type.Boolean({
        description: 'Allow uploaders to set `provided_modified_at` for uploaded files?',
        examples: [true],
      }),
    ),
    user: Type.Optional(UserEntitySchema),
    user_lockout: Type.Optional(
      Type.Boolean({
        description: 'Will users be locked out after incorrect login attempts?',
        examples: [true],
      }),
    ),
    user_lockout_lock_period: Type.Optional(
      Type.Integer({
        description: 'How many hours to lock user out for failed password?',
        examples: [1],
      }),
    ),
    user_lockout_tries: Type.Optional(
      Type.Integer({
        description:
          'Number of login tries within `user_lockout_within` hours before users are locked out',
        examples: [1],
      }),
    ),
    user_lockout_within: Type.Optional(
      Type.Integer({ description: 'Number of hours for user lockout window', examples: [6] }),
    ),
    user_requests_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable User Requests feature', examples: [true] }),
    ),
    user_requests_notify_admins: Type.Optional(
      Type.Boolean({
        description: 'Send email to site admins when a user request is received?',
        examples: [true],
      }),
    ),
    welcome_custom_text: Type.Optional(
      Type.String({
        description: 'Custom text send in user welcome email',
        examples: ['Welcome to my site!'],
      }),
    ),
    welcome_email_cc: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Include this email in welcome emails if enabled',
        examples: ['example'],
      }),
    ),
    welcome_email_enabled: Type.Optional(
      Type.Boolean({
        description: 'Will the welcome email be sent to new users?',
        examples: [true],
      }),
    ),
    welcome_email_subject: Type.Optional(
      Type.String({
        description: 'Include this email subject in welcome emails if enabled',
        examples: ['example'],
      }),
    ),
    welcome_screen: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('hidden'), Type.Literal('disabled')], {
        description: 'Does the welcome screen appear?',
        examples: ['user_controlled'],
      }),
    ),
    windows_mode_ftp: Type.Optional(
      Type.Boolean({ description: 'Does FTP user Windows emulation mode?', examples: [true] }),
    ),
  },
  { ref: 'SiteEntity', description: 'Show site settings' },
)

export type SiteEntity = Static<typeof SiteEntitySchema>

export const SsoStrategyEntitySchema = Type.Object(
  {
    deprovision_behavior: Type.Optional(
      Type.Union([Type.Literal('disable'), Type.Literal('delete')], {
        description: 'Method used for deprovisioning users.',
        examples: ['disable'],
      }),
    ),
    deprovision_groups: Type.Optional(
      Type.Boolean({
        description:
          'Auto-deprovision group membership based on group memberships on the SSO side?',
      }),
    ),
    deprovision_users: Type.Optional(Type.Boolean({ description: 'Auto-deprovision users?' })),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Is strategy enabled?  This may become automatically set to `false` after a high number and duration of failures.',
        examples: [true],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'ID', examples: [1] })),
    label: Type.Optional(
      Type.String({
        description: 'Custom label for the SSO provider on the login page.',
        examples: ['My Corporate SSO Provider'],
      }),
    ),
    ldap_base_dn: Type.Optional(
      Type.String({
        description: 'Base DN for looking up users in LDAP server',
        examples: ['example'],
      }),
    ),
    ldap_domain: Type.Optional(
      Type.String({
        description: 'Domain name that will be appended to LDAP usernames',
        examples: ['mysite.com'],
      }),
    ),
    ldap_host: Type.Optional(
      Type.String({ description: 'LDAP host', examples: ['ldap.site.com'] }),
    ),
    ldap_host_2: Type.Optional(
      Type.String({ description: 'LDAP backup host', examples: ['ldap2.site.com'] }),
    ),
    ldap_host_3: Type.Optional(
      Type.String({ description: 'LDAP backup host', examples: ['ldap3.site.com'] }),
    ),
    ldap_port: Type.Optional(Type.Integer({ description: 'LDAP port', examples: [1] })),
    ldap_secure: Type.Optional(Type.Boolean({ description: 'Use secure LDAP?', examples: [true] })),
    ldap_username: Type.Optional(
      Type.String({
        description: 'Username for signing in to LDAP server.',
        examples: ['[ldap username]'],
      }),
    ),
    ldap_username_field: Type.Optional(
      Type.Union([Type.Literal('sAMAccountName'), Type.Literal('userPrincipalName')], {
        description: 'LDAP username field',
        examples: ['sAMAccountName'],
      }),
    ),
    logo_url: Type.Optional(
      Type.String({
        description: 'URL holding a custom logo for the SSO provider on the login page.',
        examples: ['https://mysite.files.com/.../logo.png'],
      }),
    ),
    protocol: Type.Optional(
      Type.Union(
        [
          Type.Literal('oauth2'),
          Type.Literal('_unused_openid2'),
          Type.Literal('saml'),
          Type.Literal('active_directory'),
          Type.Literal('open_ldap'),
          Type.Literal('scim'),
        ],
        { description: 'SSO Protocol', examples: ['oauth2'] },
      ),
    ),
    provider: Type.Optional(
      Type.Union(
        [
          Type.Literal('google'),
          Type.Literal('auth0'),
          Type.Literal('okta'),
          Type.Literal('atlassian'),
          Type.Literal('azure'),
          Type.Literal('box'),
          Type.Literal('dropbox'),
          Type.Literal('slack'),
          Type.Literal('_unused_ubuntu'),
          Type.Literal('onelogin'),
          Type.Literal('saml'),
          Type.Literal('idaptive'),
          Type.Literal('ldap'),
          Type.Literal('scim'),
        ],
        { description: 'Provider name', examples: ['okta'] },
      ),
    ),
    provision_attachments_permission: Type.Optional(
      Type.Boolean({
        description:
          'DEPRECATED: Auto-provisioned users get Sharing permission. Use a Group with the Bundle permission instead.',
        examples: [true],
      }),
    ),
    provision_company: Type.Optional(
      Type.String({
        description: 'Default company for auto provisioned users.',
        examples: ['ACME Corp.'],
      }),
    ),
    provision_dav_permission: Type.Optional(
      Type.Boolean({
        description: 'Auto-provisioned users get WebDAV permission?',
        examples: [true],
      }),
    ),
    provision_email_signup_groups: Type.Optional(
      Type.String({
        description:
          'Comma-separated list of group names whose members will be created with email_signup authentication.',
        examples: ['Employees'],
      }),
    ),
    provision_ftp_permission: Type.Optional(
      Type.Boolean({ description: 'Auto-provisioned users get FTP permission?', examples: [true] }),
    ),
    provision_group_default: Type.Optional(
      Type.String({
        description:
          'Comma-separated list of group names for groups to automatically add all auto-provisioned users to.',
        examples: ['Employees'],
      }),
    ),
    provision_group_exclusion: Type.Optional(
      Type.String({
        description:
          'Comma-separated list of group names for groups (with optional wildcards) that will be excluded from auto-provisioning.',
        examples: ['Employees'],
      }),
    ),
    provision_group_inclusion: Type.Optional(
      Type.String({
        description:
          'Comma-separated list of group names for groups (with optional wildcards) that will be auto-provisioned.',
        examples: ['Employees'],
      }),
    ),
    provision_group_required: Type.Optional(
      Type.String({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to require membership for user provisioning.',
        examples: ['example'],
      }),
    ),
    provision_groups: Type.Optional(
      Type.Boolean({
        description: 'Auto-provision group membership based on group memberships on the SSO side?',
      }),
    ),
    provision_sftp_permission: Type.Optional(
      Type.Boolean({
        description: 'Auto-provisioned users get SFTP permission?',
        examples: [true],
      }),
    ),
    provision_site_admin_groups: Type.Optional(
      Type.String({
        description:
          'Comma-separated list of group names whose members will be created as Site Admins.',
        examples: ['Employees'],
      }),
    ),
    provision_time_zone: Type.Optional(
      Type.String({
        description: 'Default time zone for auto provisioned users.',
        examples: ['Eastern Time (US & Canada)'],
      }),
    ),
    provision_users: Type.Optional(Type.Boolean({ description: 'Auto-provision users?' })),
    saml_provider_cert_fingerprint: Type.Optional(
      Type.String({
        description:
          'Identity provider sha256 cert fingerprint if saml_provider_metadata_url is not available.',
        examples: ['example'],
      }),
    ),
    saml_provider_issuer_url: Type.Optional(
      Type.String({ description: 'Identity provider issuer url', examples: ['example'] }),
    ),
    saml_provider_metadata_content: Type.Optional(
      Type.String({ description: 'Custom identity provider metadata', examples: ['example'] }),
    ),
    saml_provider_metadata_url: Type.Optional(
      Type.String({
        description: 'Metadata URL for the SAML identity provider',
        examples: ['example'],
      }),
    ),
    saml_provider_slo_target_url: Type.Optional(
      Type.String({ description: 'Identity provider SLO endpoint', examples: ['example'] }),
    ),
    saml_provider_sso_target_url: Type.Optional(
      Type.String({
        description:
          'Identity provider SSO endpoint if saml_provider_metadata_url is not available.',
        examples: ['example'],
      }),
    ),
    scim_authentication_method: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('basic'), Type.Literal('token')], {
        description: 'SCIM authentication type.',
        examples: ['example'],
      }),
    ),
    scim_oauth_access_token: Type.Optional(
      Type.String({ description: 'SCIM OAuth Access Token.', examples: ['example'] }),
    ),
    scim_oauth_access_token_expires_at: Type.Optional(
      Type.String({
        description: 'SCIM OAuth Access Token Expiration Time.',
        examples: ['example'],
      }),
    ),
    scim_username: Type.Optional(
      Type.String({ description: 'SCIM username.', examples: ['example'] }),
    ),
    subdomain: Type.Optional(Type.String({ description: 'Subdomain', examples: ['my-site'] })),
  },
  { ref: 'SsoStrategyEntity', description: 'List Sso Strategies' },
)

export type SsoStrategyEntity = Static<typeof SsoStrategyEntitySchema>

export const StatusEntitySchema = Type.Object(
  {
    clickwrap_body: Type.Optional(
      Type.String({ description: 'Required Clickwrap body', examples: ['example'] }),
    ),
    clickwrap_id: Type.Optional(
      Type.Integer({ description: 'Required Clickwrap id', examples: [1] }),
    ),
    code: Type.Optional(Type.Integer({ description: 'Status HTTP code', examples: [200] })),
    data: Type.Optional(AutoEntitySchema),
    errors: Type.Optional(
      Type.Array(ErrorsEntitySchema, { description: 'A list of api errors', examples: [[null]] }),
    ),
    message: Type.Optional(Type.String({ description: 'Error message', examples: ['example'] })),
    status: Type.Optional(Type.String({ description: 'Status message', examples: [''] })),
  },
  { ref: 'StatusEntity', description: 'Test webhook.' },
)

export type StatusEntity = Static<typeof StatusEntitySchema>

export const StyleEntitySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Style ID', examples: [1] })),
    logo: Type.Optional(ImageEntitySchema),
    path: Type.Optional(Type.String({ description: 'Folder path', examples: ['example'] })),
    thumbnail: Type.Optional(ImageEntitySchema),
  },
  { ref: 'StyleEntity', description: 'Show Style' },
)

export type StyleEntity = Static<typeof StyleEntitySchema>

export const UsageDailySnapshotEntitySchema = Type.Object(
  {
    api_usage_available: Type.Optional(
      Type.Boolean({
        description:
          'True if the API usage fields `read_api_usage` and `write_api_usage` can be relied upon.  If this is false, we suggest hiding that value from any UI.',
        examples: [true],
      }),
    ),
    current_storage: Type.Optional(
      Type.Integer({ description: 'GB of Files Native Storage used on this day.', examples: [1] }),
    ),
    date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date of this usage record',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    deleted_files_counted_in_minimum: Type.Optional(
      Type.Integer({
        description:
          'GB of Files Native Storage used on this day for files that have been permanently deleted but were uploaded less than 30 days ago, and are still billable.',
        examples: [1],
      }),
    ),
    deleted_files_storage: Type.Optional(
      Type.Integer({
        description:
          'GB of Files Native Storage used on this day for files that have been deleted and are stored as backups.',
        examples: [1],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'ID of the usage record', examples: [1] })),
    read_api_usage: Type.Optional(
      Type.Integer({
        description:
          'Read API Calls used on this day. Note: only updated for days before the current day.',
        examples: [1],
      }),
    ),
    root_storage: Type.Optional(
      Type.Integer({
        description:
          'GB of Files Native Storage used for the root folder.  Included here because this value will not be part of `usage_by_top_level_dir`',
        examples: [1],
      }),
    ),
    usage_by_top_level_dir: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Usage broken down by each top-level folder',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
    user_count: Type.Optional(
      Type.Integer({ description: 'Number of billable users as of this day.', examples: [1] }),
    ),
    write_api_usage: Type.Optional(
      Type.Integer({
        description:
          'Write API Calls used on this day. Note: only updated for days before the current day.',
        examples: [1],
      }),
    ),
  },
  { ref: 'UsageDailySnapshotEntity', description: 'List Usage Daily Snapshots' },
)

export type UsageDailySnapshotEntity = Static<typeof UsageDailySnapshotEntitySchema>

export const UsageSnapshotEntitySchema = Type.Object(
  {
    bytes_sent: Type.Optional(
      Type.Number({
        description: 'Transfer Usage for period - Outbound GB from Files Native Storage',
        examples: [1],
      }),
    ),
    current_storage: Type.Optional(
      Type.Number({
        description:
          'Current total Storage Usage GB as of end date (not necessarily high water mark, which is used for billing)',
        examples: [1],
      }),
    ),
    deleted_files_counted_in_minimum: Type.Optional(
      Type.Number({
        description:
          'Storage Usage for files that are deleted but uploaded within last 30 days as of end date (not necessarily high water mark, which is used for billing)',
        examples: [1],
      }),
    ),
    deleted_files_storage: Type.Optional(
      Type.Number({
        description:
          'Storage Usage for files that are deleted but retained as backups as of end date (not necessarily high water mark, which is used for billing)',
        examples: [1],
      }),
    ),
    end_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Usage snapshot end date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    high_water_storage: Type.Optional(
      Type.Number({
        description: 'Highest Storage Usage GB recorded in time period (used for billing)',
        examples: [1],
      }),
    ),
    high_water_user_count: Type.Optional(
      Type.Number({ description: 'Highest user count number in time period', examples: [1] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'Usage snapshot ID', examples: [1] })),
    root_storage: Type.Optional(
      Type.Number({
        description:
          'Storage Usage for root folder as of end date (not necessarily high water mark, which is used for billing)',
        examples: [1],
      }),
    ),
    start_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Usage snapshot start date/time',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    sync_bytes_received: Type.Optional(
      Type.Number({
        description: 'Transfer Usage for period - Inbound GB to Remote Servers (Sync/Mount)',
        examples: [1],
      }),
    ),
    sync_bytes_sent: Type.Optional(
      Type.Number({
        description: 'Transfer Usage for period - Outbound GB from Remote Servers (Sync/Mount)',
        examples: [1],
      }),
    ),
    total_billable_transfer_usage: Type.Optional(
      Type.Number({
        description: 'Transfer usage for period - Total Billable amount',
        examples: [1],
      }),
    ),
    total_billable_usage: Type.Optional(
      Type.Number({
        description: 'Storage + Transfer Usage - Total Billable amount',
        examples: [1],
      }),
    ),
    usage_by_top_level_dir: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Storage Usage - map of root folders to their usage as of end date (not necessarily high water mark, which is used for billing)',
          examples: [{ key: 'example value' }],
        },
      ),
    ),
  },
  { ref: 'UsageSnapshotEntity', description: 'List Usage Snapshots' },
)

export type UsageSnapshotEntity = Static<typeof UsageSnapshotEntitySchema>

export const UserCipherUseEntitySchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The earliest recorded use of this combination of interface and protocol and cipher (for this user)',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    id: Type.Optional(Type.Integer({ description: 'UserCipherUse ID', examples: [1] })),
    interface: Type.Optional(
      Type.Union(
        [
          Type.Literal('web'),
          Type.Literal('ftp'),
          Type.Literal('sftp'),
          Type.Literal('dav'),
          Type.Literal('desktop'),
          Type.Literal('restapi'),
          Type.Literal('robot'),
          Type.Literal('jsapi'),
        ],
        { description: 'The interface accessed', examples: ['restapi'] },
      ),
    ),
    protocol_cipher: Type.Optional(
      Type.String({
        description: 'The protocol and cipher employed',
        examples: ['TLSv1.2; ECDHE-RSA-AES256-GCM-SHA384'],
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The most recent use of this combination of interface and protocol and cipher (for this user)',
        examples: ['2000-01-01T01:00:00Z'],
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({ description: 'ID of the user who performed this access', examples: [1] }),
    ),
  },
  { ref: 'UserCipherUseEntity', description: 'List User Cipher Uses' },
)

export type UserCipherUseEntity = Static<typeof UserCipherUseEntitySchema>

export const UserRequestEntitySchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({
        description: "Details of the user's request",
        examples: ['Changed Departments'],
      }),
    ),
    email: Type.Optional(
      Type.String({ format: 'email', description: 'User email address', examples: ['example'] }),
    ),
    id: Type.Optional(Type.Integer({ description: 'ID', examples: [1] })),
    name: Type.Optional(Type.String({ description: "User's full name", examples: ['John Doe'] })),
  },
  { ref: 'UserRequestEntity', description: 'Create User Request' },
)

export type UserRequestEntity = Static<typeof UserRequestEntitySchema>

export const WebhookTestEntitySchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Status HTTP code', examples: [200] })),
    data: Type.Optional(AutoEntitySchema),
    message: Type.Optional(Type.String({ description: 'Error message', examples: [''] })),
    status: Type.Optional(Type.String({ description: 'Status message', examples: [''] })),
    success: Type.Optional(
      Type.Boolean({ description: 'The success status of the webhook test', examples: [true] }),
    ),
  },
  { ref: 'WebhookTestEntity', description: 'Create Webhook Test' },
)

export type WebhookTestEntity = Static<typeof WebhookTestEntitySchema>

export const PatchFormFieldSetsSchema = Type.Object(
  {
    form_fields: Type.Optional(
      Type.Array(
        Type.Object({
          default_option: Type.Optional(
            Type.String({
              description: 'Default option to be preselected in the dropdown or radio.',
            }),
          ),
          field_type: Type.Optional(
            Type.String({ description: 'Type of field: text, text_area, dropdown, or radio' }),
          ),
          help_text: Type.Optional(Type.String({ description: 'Help text of field' })),
          id: Type.Optional(Type.Integer({ description: 'Id of existing Form Field' })),
          label: Type.Optional(Type.String({ description: 'Label of Field' })),
          options_for_select: Type.Optional(
            Type.String({ description: 'List of options for dropdown or radio' }),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Is this a required field? (default true)' }),
          ),
        }),
      ),
    ),
    skip_company: Type.Optional(Type.Boolean({ description: 'Skip validating company' })),
    skip_email: Type.Optional(Type.Boolean({ description: 'Skip validating form email' })),
    skip_name: Type.Optional(Type.Boolean({ description: 'Skip validating form name' })),
    title: Type.Optional(Type.String({ description: 'Title to be displayed' })),
  },
  { ref: 'patchFormFieldSets', description: 'Update Form Field Set' },
)

export type PatchFormFieldSets = Static<typeof PatchFormFieldSetsSchema>

export const PostFormFieldSetsSchema = Type.Object(
  {
    form_fields: Type.Optional(
      Type.Array(
        Type.Object({
          default_option: Type.Optional(
            Type.String({
              description: 'Default option to be preselected in the dropdown or radio.',
            }),
          ),
          field_type: Type.Optional(
            Type.String({ description: 'Type of field: text, text_area, dropdown, or radio' }),
          ),
          help_text: Type.Optional(Type.String({ description: 'Help text of field' })),
          id: Type.Optional(Type.Integer({ description: 'Id of existing Form Field' })),
          label: Type.Optional(Type.String({ description: 'Label of Field' })),
          options_for_select: Type.Optional(
            Type.String({ description: 'List of options for dropdown or radio' }),
          ),
          required: Type.Optional(
            Type.Boolean({ description: 'Is this a required field? (default true)' }),
          ),
        }),
      ),
    ),
    skip_company: Type.Optional(Type.Boolean({ description: 'Skip validating company' })),
    skip_email: Type.Optional(Type.Boolean({ description: 'Skip validating form email' })),
    skip_name: Type.Optional(Type.Boolean({ description: 'Skip validating form name' })),
    title: Type.Optional(Type.String({ description: 'Title to be displayed' })),
    user_id: Type.Optional(
      Type.Integer({
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  },
  { ref: 'postFormFieldSets', description: 'Create Form Field Set' },
)

export type PostFormFieldSets = Static<typeof PostFormFieldSetsSchema>

export const ApiKeySecurityScheme = {
  description: 'API Key - supports user-based or site-wide API keys',
  in: 'header',
  name: 'X-FilesAPI-Key',
  type: 'apiKey',
}

export const PatchFileCommentsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(Type.Object({ body: Type.String({ description: 'Comment body.' }) })),
      ),
    },
  },
  required: true,
}
export const PatchGroupUsersIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            admin: Type.Optional(
              Type.Boolean({ description: 'Is the user a group administrator?' }),
            ),
            group_id: Type.Integer({ description: 'Group ID to add user to.' }),
            user_id: Type.Integer({ description: 'User ID to add to group.' }),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const PatchGroupsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            admin_ids: Type.Optional(
              Type.String({
                description:
                  'A list of group admin user ids. If sent as a string, should be comma-delimited.',
              }),
            ),
            name: Type.Optional(Type.String({ description: 'Group name.' })),
            notes: Type.Optional(Type.String({ description: 'Group notes.' })),
            user_ids: Type.Optional(
              Type.String({
                description: 'A list of user ids. If sent as a string, should be comma-delimited.',
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const PatchProjectsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            global_access: Type.String({
              description:
                'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
            }),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const PatchUserRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            allowed_ips: Type.Optional(
              Type.String({
                description: 'A list of allowed IPs if applicable.  Newline delimited',
                examples: ['127.0.0.1'],
              }),
            ),
            announcements_read: Type.Optional(
              Type.Boolean({
                description: 'Signifies that the user has read all the announcements in the UI.',
              }),
            ),
            attachments_permission: Type.Optional(
              Type.Boolean({
                description:
                  'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
                examples: [true],
              }),
            ),
            authenticate_until: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'Scheduled Date/Time at which user will be deactivated',
                examples: ['2000-01-01T01:00:00Z'],
              }),
            ),
            authentication_method: Type.Optional(
              Type.Union(
                [
                  Type.Literal('password'),
                  Type.Literal('unused_former_ldap'),
                  Type.Literal('sso'),
                  Type.Literal('none'),
                  Type.Literal('email_signup'),
                  Type.Literal('password_with_imported_hash'),
                ],
                { description: 'How is this user authenticated?', examples: ['password'] },
              ),
            ),
            avatar_delete: Type.Optional(
              Type.Boolean({ description: 'If true, the avatar will be deleted.' }),
            ),
            avatar_file: Type.Optional(
              Type.String({ description: 'An image file for your user avatar.' }),
            ),
            billing_permission: Type.Optional(
              Type.Boolean({
                description:
                  'Allow this user to perform operations on the account, payments, and invoices?',
              }),
            ),
            bypass_inactive_disable: Type.Optional(
              Type.Boolean({
                description: 'Exempt this user from being disabled based on inactivity?',
              }),
            ),
            bypass_site_allowed_ips: Type.Optional(
              Type.Boolean({ description: 'Allow this user to skip site-wide IP blacklists?' }),
            ),
            change_password: Type.Optional(
              Type.String({ description: 'Used for changing a password on an existing user.' }),
            ),
            change_password_confirmation: Type.Optional(
              Type.String({
                description:
                  'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
              }),
            ),
            company: Type.Optional(
              Type.String({ description: "User's company", examples: ['ACME Corp.'] }),
            ),
            dav_permission: Type.Optional(
              Type.Boolean({ description: 'Can the user connect with WebDAV?', examples: [true] }),
            ),
            disabled: Type.Optional(
              Type.Boolean({
                description:
                  'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
                examples: [true],
              }),
            ),
            email: Type.Optional(Type.String({ description: "User's email." })),
            ftp_permission: Type.Optional(
              Type.Boolean({ description: 'Can the user access with FTP/FTPS?', examples: [true] }),
            ),
            grant_permission: Type.Optional(
              Type.String({
                description:
                  'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
              }),
            ),
            group_id: Type.Optional(
              Type.Integer({ description: 'Group ID to associate this user with.' }),
            ),
            group_ids: Type.Optional(
              Type.String({
                description: 'A list of group ids to associate this user with.  Comma delimited.',
              }),
            ),
            header_text: Type.Optional(
              Type.String({
                description: 'Text to display to the user in the header of the UI',
                examples: ['User-specific message.'],
              }),
            ),
            imported_password_hash: Type.Optional(
              Type.String({
                description:
                  "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
              }),
            ),
            language: Type.Optional(
              Type.String({ description: 'Preferred language', examples: ['en'] }),
            ),
            name: Type.Optional(
              Type.String({ description: "User's full name", examples: ['John Doe'] }),
            ),
            notes: Type.Optional(
              Type.String({
                description: 'Any internal notes on the user',
                examples: ['Internal notes on this user.'],
              }),
            ),
            notification_daily_send_time: Type.Optional(
              Type.Integer({
                description:
                  'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
                examples: [18],
              }),
            ),
            office_integration_enabled: Type.Optional(
              Type.Boolean({
                description: 'Enable integration with Office for the web?',
                examples: [true],
              }),
            ),
            password: Type.Optional(Type.String({ description: 'User password.' })),
            password_confirmation: Type.Optional(
              Type.String({
                description:
                  'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
              }),
            ),
            password_validity_days: Type.Optional(
              Type.Integer({
                description: 'Number of days to allow user to use the same password',
                examples: [1],
              }),
            ),
            receive_admin_alerts: Type.Optional(
              Type.Boolean({
                description:
                  'Should the user receive admin alerts such a certificate expiration notifications and overages?',
                examples: [true],
              }),
            ),
            require_2fa: Type.Optional(
              Type.Union(
                [
                  Type.Literal('use_system_setting'),
                  Type.Literal('always_require'),
                  Type.Literal('never_require'),
                ],
                { description: '2FA required setting', examples: ['always_require'] },
              ),
            ),
            require_password_change: Type.Optional(
              Type.Boolean({
                description: 'Is a password change required upon next user login?',
                examples: [true],
              }),
            ),
            restapi_permission: Type.Optional(
              Type.Boolean({ description: 'Can this user access the REST API?', examples: [true] }),
            ),
            self_managed: Type.Optional(
              Type.Boolean({
                description:
                  "Does this user manage it's own credentials or is it a shared/bot user?",
                examples: [true],
              }),
            ),
            sftp_permission: Type.Optional(
              Type.Boolean({ description: 'Can the user access with SFTP?', examples: [true] }),
            ),
            site_admin: Type.Optional(
              Type.Boolean({
                description: 'Is the user an administrator for this site?',
                examples: [true],
              }),
            ),
            skip_welcome_screen: Type.Optional(
              Type.Boolean({ description: 'Skip Welcome page in the UI?', examples: [true] }),
            ),
            ssl_required: Type.Optional(
              Type.Union(
                [
                  Type.Literal('use_system_setting'),
                  Type.Literal('always_require'),
                  Type.Literal('never_require'),
                ],
                { description: 'SSL required setting', examples: ['always_require'] },
              ),
            ),
            sso_strategy_id: Type.Optional(
              Type.Integer({
                description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
                examples: [1],
              }),
            ),
            subscribe_to_newsletter: Type.Optional(
              Type.Boolean({
                description: 'Is the user subscribed to the newsletter?',
                examples: [true],
              }),
            ),
            time_zone: Type.Optional(
              Type.String({
                description: 'User time zone',
                examples: ['Pacific Time (US & Canada)'],
              }),
            ),
            user_root: Type.Optional(
              Type.String({
                description:
                  'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
                examples: ['example'],
              }),
            ),
            username: Type.Optional(
              Type.String({ description: "User's username", examples: ['user'] }),
            ),
          }),
        ),
      ),
    },
  },
}
export const PostApiKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            description: Type.Optional(
              Type.String({
                description: 'User-supplied description of API key.',
                examples: ['example'],
              }),
            ),
            expires_at: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'API Key expiration date',
                examples: ['2000-01-01T01:00:00Z'],
              }),
            ),
            name: Type.Optional(
              Type.String({
                description: 'Internal name for the API Key.  For your use.',
                examples: ['My Main API Key'],
              }),
            ),
            path: Type.Optional(
              Type.String({
                description: 'Folder path restriction for this api key.',
                examples: ['shared/docs'],
              }),
            ),
            permission_set: Type.Optional(
              Type.Union(
                [
                  Type.Literal('none'),
                  Type.Literal('full'),
                  Type.Literal('desktop_app'),
                  Type.Literal('sync_app'),
                  Type.Literal('office_integration'),
                  Type.Literal('mobile_app'),
                ],
                {
                  description:
                    'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
                  examples: ['full'],
                  default: 'full',
                },
              ),
            ),
            user_id: Type.Optional(
              Type.Integer({
                description:
                  "User ID.  Provide a value of `0` to operate the current session's user.",
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const PostClickwrapsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            body: Type.Optional(
              Type.String({
                description: 'Body text of Clickwrap (supports Markdown formatting).',
                examples: ['[Legal body text]'],
              }),
            ),
            name: Type.Optional(
              Type.String({
                description:
                  'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
                examples: ['Example Site NDA for Files.com Use'],
              }),
            ),
            use_with_bundles: Type.Optional(
              Type.Union(
                [Type.Literal('none'), Type.Literal('available'), Type.Literal('require')],
                { description: 'Use this Clickwrap for Bundles?', examples: ['example'] },
              ),
            ),
            use_with_inboxes: Type.Optional(
              Type.Union(
                [Type.Literal('none'), Type.Literal('available'), Type.Literal('require')],
                { description: 'Use this Clickwrap for Inboxes?', examples: ['example'] },
              ),
            ),
            use_with_users: Type.Optional(
              Type.Union([Type.Literal('none'), Type.Literal('require')], {
                description:
                  'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
                examples: ['example'],
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const PostMessageCommentReactionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            emoji: Type.String({ description: 'Emoji to react with.' }),
            user_id: Type.Optional(
              Type.Integer({
                description:
                  "User ID.  Provide a value of `0` to operate the current session's user.",
              }),
            ),
          }),
        ),
      ),
    },
  },
}
export const PostRemoteServersRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            aws_access_key: Type.Optional(
              Type.String({ description: 'AWS Access Key.', examples: ['example'] }),
            ),
            aws_secret_key: Type.Optional(Type.String({ description: 'AWS secret key.' })),
            azure_blob_storage_access_key: Type.Optional(
              Type.String({ description: 'Azure Blob Storage secret key.' }),
            ),
            azure_blob_storage_account: Type.Optional(
              Type.String({
                description: 'Azure Blob Storage Account name',
                examples: ['storage-account-name'],
              }),
            ),
            azure_blob_storage_container: Type.Optional(
              Type.String({
                description: 'Azure Blob Storage Container name',
                examples: ['container-name'],
              }),
            ),
            azure_blob_storage_sas_token: Type.Optional(
              Type.String({
                description: 'Shared Access Signature (SAS) token',
                examples: ['storage-sas-token'],
              }),
            ),
            azure_files_storage_access_key: Type.Optional(
              Type.String({ description: 'Azure File Storage access key.' }),
            ),
            azure_files_storage_account: Type.Optional(
              Type.String({
                description: 'Azure File Storage Account name',
                examples: ['storage-account-name'],
              }),
            ),
            azure_files_storage_sas_token: Type.Optional(
              Type.String({
                description: 'Shared Access Signature (SAS) token',
                examples: ['storage-sas-token'],
              }),
            ),
            azure_files_storage_share_name: Type.Optional(
              Type.String({
                description: 'Azure File Storage Share name',
                examples: ['share-name'],
              }),
            ),
            backblaze_b2_application_key: Type.Optional(
              Type.String({ description: 'Backblaze B2 Cloud Storage applicationKey.' }),
            ),
            backblaze_b2_bucket: Type.Optional(
              Type.String({
                description: 'Backblaze B2 Cloud Storage Bucket name',
                examples: ['my-bucket'],
              }),
            ),
            backblaze_b2_key_id: Type.Optional(
              Type.String({ description: 'Backblaze B2 Cloud Storage keyID.' }),
            ),
            backblaze_b2_s3_endpoint: Type.Optional(
              Type.String({
                description: 'Backblaze B2 Cloud Storage S3 Endpoint',
                examples: ['s3.us-west-001.backblazeb2.com'],
              }),
            ),
            enable_dedicated_ips: Type.Optional(
              Type.Boolean({
                description: '`true` if remote server only accepts connections from dedicated IPs',
                examples: [true],
              }),
            ),
            filebase_access_key: Type.Optional(
              Type.String({ description: 'Filebase Access Key.', examples: ['example'] }),
            ),
            filebase_bucket: Type.Optional(
              Type.String({ description: 'Filebase Bucket name', examples: ['my-bucket'] }),
            ),
            filebase_secret_key: Type.Optional(Type.String({ description: 'Filebase secret key' })),
            files_agent_permission_set: Type.Optional(
              Type.Union(
                [Type.Literal('read_write'), Type.Literal('read_only'), Type.Literal('write_only')],
                {
                  description:
                    'Local permissions for files agent. read_only, write_only, or read_write',
                  examples: ['read_write'],
                },
              ),
            ),
            files_agent_root: Type.Optional(
              Type.String({ description: 'Agent local root path', examples: ['example'] }),
            ),
            google_cloud_storage_bucket: Type.Optional(
              Type.String({
                description: 'Google Cloud Storage bucket name',
                examples: ['my-bucket'],
              }),
            ),
            google_cloud_storage_credentials_json: Type.Optional(
              Type.String({
                description:
                  'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
              }),
            ),
            google_cloud_storage_project_id: Type.Optional(
              Type.String({ description: 'Google Cloud Project ID', examples: ['my-project'] }),
            ),
            hostname: Type.Optional(
              Type.String({
                description: 'Hostname or IP address',
                examples: ['remote-server.com'],
              }),
            ),
            max_connections: Type.Optional(
              Type.Integer({
                description:
                  'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
                examples: [1],
              }),
            ),
            name: Type.Optional(
              Type.String({
                description: 'Internal name for your reference',
                examples: ['My Remote server'],
              }),
            ),
            one_drive_account_type: Type.Optional(
              Type.Union([Type.Literal('personal'), Type.Literal('business_other')], {
                description: 'Either personal or business_other account types',
                examples: ['personal'],
              }),
            ),
            password: Type.Optional(Type.String({ description: 'Password if needed.' })),
            pin_to_site_region: Type.Optional(
              Type.Boolean({
                description:
                  'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
                examples: [true],
              }),
            ),
            port: Type.Optional(
              Type.Integer({
                description: 'Port for remote server.  Not needed for S3.',
                examples: [1],
              }),
            ),
            private_key: Type.Optional(Type.String({ description: 'Private key if needed.' })),
            private_key_passphrase: Type.Optional(
              Type.String({ description: 'Passphrase for private key if needed.' }),
            ),
            rackspace_api_key: Type.Optional(
              Type.String({
                description: 'Rackspace API key from the Rackspace Cloud Control Panel.',
              }),
            ),
            rackspace_container: Type.Optional(
              Type.String({
                description:
                  'The name of the container (top level directory) where files will sync.',
                examples: ['my-container'],
              }),
            ),
            rackspace_region: Type.Optional(
              Type.String({
                description:
                  'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
                examples: ['dfw'],
              }),
            ),
            rackspace_username: Type.Optional(
              Type.String({
                description:
                  'Rackspace username used to login to the Rackspace Cloud Control Panel.',
                examples: ['rackspaceuser'],
              }),
            ),
            reset_authentication: Type.Optional(
              Type.Boolean({ description: 'Reset authenticated account' }),
            ),
            s3_bucket: Type.Optional(
              Type.String({ description: 'S3 bucket name', examples: ['my-bucket'] }),
            ),
            s3_compatible_access_key: Type.Optional(
              Type.String({ description: 'S3-compatible Access Key.', examples: ['example'] }),
            ),
            s3_compatible_bucket: Type.Optional(
              Type.String({ description: 'S3-compatible Bucket name', examples: ['my-bucket'] }),
            ),
            s3_compatible_endpoint: Type.Optional(
              Type.String({
                description: 'S3-compatible endpoint',
                examples: ['mys3platform.com'],
              }),
            ),
            s3_compatible_region: Type.Optional(
              Type.String({ description: 'S3-compatible endpoint', examples: ['us-east-1'] }),
            ),
            s3_compatible_secret_key: Type.Optional(
              Type.String({ description: 'S3-compatible secret key' }),
            ),
            s3_region: Type.Optional(
              Type.String({ description: 'S3 region', examples: ['us-east-1'] }),
            ),
            server_certificate: Type.Optional(
              Type.Union([Type.Literal('require_match'), Type.Literal('allow_any')], {
                description: 'Remote server certificate',
                examples: ['require_match'],
              }),
            ),
            server_host_key: Type.Optional(
              Type.String({
                description:
                  'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
                examples: ['[public key]'],
              }),
            ),
            server_type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('ftp'),
                  Type.Literal('sftp'),
                  Type.Literal('s3'),
                  Type.Literal('google_cloud_storage'),
                  Type.Literal('webdav'),
                  Type.Literal('wasabi'),
                  Type.Literal('backblaze_b2'),
                  Type.Literal('one_drive'),
                  Type.Literal('rackspace'),
                  Type.Literal('box'),
                  Type.Literal('dropbox'),
                  Type.Literal('google_drive'),
                  Type.Literal('azure'),
                  Type.Literal('sharepoint'),
                  Type.Literal('s3_compatible'),
                  Type.Literal('azure_files'),
                  Type.Literal('files_agent'),
                  Type.Literal('filebase'),
                ],
                { description: 'Remote server type.', examples: ['s3'] },
              ),
            ),
            ssl: Type.Optional(
              Type.Union(
                [
                  Type.Literal('if_available'),
                  Type.Literal('require'),
                  Type.Literal('require_implicit'),
                  Type.Literal('never'),
                ],
                { description: 'Should we require SSL?', examples: ['if_available'] },
              ),
            ),
            ssl_certificate: Type.Optional(Type.String({ description: 'SSL client certificate.' })),
            username: Type.Optional(
              Type.String({
                description: 'Remote server username.  Not needed for S3 buckets.',
                examples: ['user'],
              }),
            ),
            wasabi_access_key: Type.Optional(
              Type.String({ description: 'Wasabi access key.', examples: ['example'] }),
            ),
            wasabi_bucket: Type.Optional(
              Type.String({ description: 'Wasabi Bucket name', examples: ['my-bucket'] }),
            ),
            wasabi_region: Type.Optional(
              Type.String({ description: 'Wasabi region', examples: ['us-west-1'] }),
            ),
            wasabi_secret_key: Type.Optional(Type.String({ description: 'Wasabi secret key.' })),
          }),
        ),
      ),
    },
  },
}
export const PostSftpHostKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            name: Type.Optional(
              Type.String({ description: 'The friendly name of this SFTP Host Key.' }),
            ),
            private_key: Type.Optional(Type.String({ description: 'The private key data.' })),
          }),
        ),
      ),
    },
  },
}
export const PostSiteTestWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            action: Type.Optional(
              Type.String({ description: 'action for test body', examples: ['test'] }),
            ),
            body: Type.Optional(
              Type.Object(
                {},
                {
                  description: 'Additional body parameters.',
                  examples: [{ 'test-param': 'testvalue' }],
                },
              ),
            ),
            encoding: Type.Optional(
              Type.String({
                description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
                examples: ['RAW'],
              }),
            ),
            headers: Type.Optional(
              Type.Object(
                {},
                {
                  description: 'Additional request headers.',
                  examples: [{ 'x-test-header': 'testvalue' }],
                },
              ),
            ),
            method: Type.Optional(
              Type.String({ description: 'HTTP method(GET or POST).', examples: ['GET'] }),
            ),
            url: Type.String({
              description: 'URL for testing the webhook.',
              examples: ['https://www.site.com/...'],
            }),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const PostUserPublicKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            public_key: Type.String({ description: 'Actual contents of SSH key.' }),
            title: Type.String({
              description: 'Internal reference for key.',
              examples: ['My Main Key'],
            }),
            user_id: Type.Optional(
              Type.Integer({
                description:
                  "User ID.  Provide a value of `0` to operate the current session's user.",
              }),
            ),
          }),
        ),
      ),
    },
  },
}
