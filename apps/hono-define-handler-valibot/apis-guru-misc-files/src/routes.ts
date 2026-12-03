import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InvoiceLineItemEntitySchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('Invoice line item amount'),
      v.metadata({ examples: [1] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Invoice line item created at date/time'),
      v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Invoice line item description'),
      v.metadata({ examples: ['Service from 2019-01-01 through 2019-12-31'] }),
    ),
    plan: v.pipe(v.string(), v.description('Plan name'), v.metadata({ examples: ['Premier'] })),
    service_end_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Invoice line item service end date/time'),
      v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
    ),
    service_start_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Invoice line item service start date/time'),
      v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
    ),
    site: v.pipe(v.string(), v.description('Site name'), v.metadata({ examples: ['My site'] })),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Invoice line item type'),
      v.metadata({ examples: ['invoice'] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Invoice line item updated date/time'),
      v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
    ),
  }),
)

export type InvoiceLineItemEntity = v.InferOutput<typeof InvoiceLineItemEntitySchema>

export const PaymentLineItemEntitySchema = v.partial(
  v.object({
    amount: v.pipe(
      v.number(),
      v.description('Payment line item amount'),
      v.metadata({ examples: [1] }),
    ),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Payment line item created at date/time'),
      v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
    ),
    invoice_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Invoice ID'),
      v.metadata({ examples: [1] }),
    ),
    payment_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Payment ID'),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type PaymentLineItemEntity = v.InferOutput<typeof PaymentLineItemEntitySchema>

export const AccountLineItemEntitySchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(v.number(), v.description('Line item amount'), v.metadata({ examples: [1] })),
      balance: v.pipe(
        v.number(),
        v.description('Line item balance'),
        v.metadata({ examples: [1] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Line item created at'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Line item currency'),
        v.metadata({ examples: ['USD'] }),
      ),
      download_uri: v.pipe(
        v.string(),
        v.description('Line item download uri'),
        v.metadata({ examples: ['https://url...'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Line item Id'),
        v.metadata({ examples: [1] }),
      ),
      invoice_line_items: v.pipe(
        v.array(InvoiceLineItemEntitySchema),
        v.description('Associated invoice line items'),
        v.metadata({ examples: [[null]] }),
      ),
      method: v.pipe(
        v.string(),
        v.description('Line item payment method'),
        v.metadata({ examples: ['paypal'] }),
      ),
      payment_line_items: v.pipe(
        v.array(PaymentLineItemEntitySchema),
        v.description('Associated payment line items'),
        v.metadata({ examples: [[null]] }),
      ),
      payment_reversed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date/time payment was reversed if applicable'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      payment_type: v.pipe(
        v.string(),
        v.description('Type of payment if applicable'),
        v.metadata({ examples: ['example'] }),
      ),
      site_name: v.pipe(
        v.string(),
        v.description('Site name this line item is for'),
        v.metadata({ examples: ['My Site'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of line item, either payment or invoice'),
        v.metadata({ examples: ['invoice'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Line item updated at'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
    }),
  ),
  v.description('List Payments'),
)

export type AccountLineItemEntity = v.InferOutput<typeof AccountLineItemEntitySchema>

export const ActionEntitySchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist([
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
        ]),
        v.description('Type of action'),
        v.metadata({ examples: ['create'] }),
      ),
      destination: v.pipe(
        v.string(),
        v.description('The destination path for this action, if applicable'),
        v.metadata({ examples: ['/to_path'] }),
      ),
      display: v.pipe(
        v.string(),
        v.description('Friendly displayed output'),
        v.metadata({ examples: ['Actual text of the action here.'] }),
      ),
      failure_type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'Failure type.  If action was a user login or session failure, why did it fail?',
        ),
        v.metadata({ examples: ['none'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Action ID'),
        v.metadata({ examples: [1] }),
      ),
      interface: v.pipe(
        v.picklist([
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
        ]),
        v.description('Interface on which this action occurred.'),
        v.metadata({ examples: ['web'] }),
      ),
      ip: v.pipe(
        v.string(),
        v.description('IP Address that performed this action'),
        v.metadata({ examples: ['192.283.128.182'] }),
      ),
      path: v.pipe(v.string(), v.description('Path'), v.metadata({ examples: ['path'] })),
      source: v.pipe(
        v.string(),
        v.description('The source path for this action, if applicable'),
        v.metadata({ examples: ['/from_path'] }),
      ),
      targets: v.pipe(
        v.array(v.pipe(v.object({}), v.metadata({ examples: [[]] }))),
        v.description('Targets'),
        v.metadata({ examples: [[]] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('User ID'),
        v.metadata({ examples: [1] }),
      ),
      username: v.pipe(v.string(), v.description('Username'), v.metadata({ examples: ['user'] })),
      when: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Action occurrence date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
    }),
  ),
  v.description('List site full action history.'),
)

export type ActionEntity = v.InferOutput<typeof ActionEntitySchema>

export const ActionNotificationExportEntitySchema = v.pipe(
  v.partial(
    v.object({
      end_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End date/time of export range.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      export_version: v.pipe(
        v.string(),
        v.description('Version of the underlying records for the export.'),
        v.metadata({ examples: ['example'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('History Export ID'),
        v.metadata({ examples: [1] }),
      ),
      query_folder: v.pipe(
        v.string(),
        v.description('Return notifications that were triggered by actions in this folder.'),
        v.metadata({ examples: ['MyFolder'] }),
      ),
      query_message: v.pipe(
        v.string(),
        v.description('Error message associated with the request, if any.'),
        v.metadata({ examples: ['Connection Refused'] }),
      ),
      query_path: v.pipe(
        v.string(),
        v.description('Return notifications that were triggered by actions on this specific path.'),
        v.metadata({ examples: ['MyFile.txt'] }),
      ),
      query_request_method: v.pipe(
        v.string(),
        v.description('The HTTP request method used by the webhook.'),
        v.metadata({ examples: ['GET'] }),
      ),
      query_request_url: v.pipe(
        v.string(),
        v.description('The target webhook URL.'),
        v.metadata({ examples: ['http://example.com/webhook'] }),
      ),
      query_status: v.pipe(
        v.string(),
        v.description(
          'The HTTP status returned from the server in response to the webhook request.',
        ),
        v.metadata({ examples: ['200'] }),
      ),
      query_success: v.pipe(
        v.boolean(),
        v.description(
          'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
        ),
        v.metadata({ examples: [true] }),
      ),
      results_url: v.pipe(
        v.string(),
        v.description(
          'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
        ),
        v.metadata({ examples: ['https://files.com/action_notification_results.csv'] }),
      ),
      start_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start date/time of export range.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status of export.  Valid values: `building`, `ready`, or `failed`'),
        v.metadata({ examples: ['ready'] }),
      ),
    }),
  ),
  v.description('Show Action Notification Export'),
)

export type ActionNotificationExportEntity = v.InferOutput<
  typeof ActionNotificationExportEntitySchema
>

export const ActionNotificationExportResultEntitySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('When the notification was sent.'),
        v.metadata({ examples: [1] }),
      ),
      folder: v.pipe(
        v.string(),
        v.description('The folder associated with the triggering action for this notification.'),
        v.metadata({ examples: ['MyFolder'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Notification ID'),
        v.metadata({ examples: [1] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A message indicating the overall status of the webhook notification.'),
        v.metadata({ examples: ['Success'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('The path to the actual file that triggered this notification.'),
        v.metadata({ examples: ['MyFolder/MyFile.txt'] }),
      ),
      request_headers: v.pipe(
        v.string(),
        v.description('A JSON-encoded string with headers that were sent with the webhook.'),
        v.metadata({ examples: ['{"User-Agent":"Files.com Webhook"}'] }),
      ),
      request_method: v.pipe(
        v.string(),
        v.description('The HTTP verb used to perform the webhook.'),
        v.metadata({ examples: ['GET'] }),
      ),
      request_url: v.pipe(
        v.string(),
        v.description('The webhook request URL.'),
        v.metadata({ examples: ['www.example.com/webhook_receiver'] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('HTTP status code returned in the webhook response.'),
        v.metadata({ examples: [200] }),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('`true` if the webhook succeeded by receiving a 200 or 204 response.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('List Action Notification Export Results'),
)

export type ActionNotificationExportResultEntity = v.InferOutput<
  typeof ActionNotificationExportResultEntitySchema
>

export const ApiKeyEntitySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time which API Key was created'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('User-supplied description of API key.'),
        v.metadata({ examples: ['example'] }),
      ),
      descriptive_label: v.pipe(
        v.string(),
        v.description(
          'Unique label that describes this API key.  Useful for external systems where you may have API keys from multiple accounts and want a human-readable label for each key.',
        ),
        v.metadata({ examples: ['Site-wide API key for https://site.files.com/ (key ID #1)'] }),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('API Key expiration date'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('API Key ID'),
        v.metadata({ examples: [1] }),
      ),
      key: v.pipe(
        v.string(),
        v.description('API Key actual key string'),
        v.metadata({ examples: ['[key]'] }),
      ),
      last_use_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "API Key last used - note this value is only updated once per 3 hour period, so the 'actual' time of last use may be up to 3 hours later than this timestamp.",
        ),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Internal name for the API Key.  For your use.'),
        v.metadata({ examples: ['My Main API Key'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('Folder path restriction for this api key.'),
        v.metadata({ examples: ['shared/docs'] }),
      ),
      permission_set: v.pipe(
        v.picklist(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app']),
        v.description(
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        ),
        v.metadata({ examples: ['full'] }),
      ),
      platform: v.pipe(
        v.string(),
        v.description('If this API key represents a Desktop app, what platform was it created on?'),
        v.metadata({ examples: ['win32'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('URL for API host.'),
        v.metadata({ examples: ['example'] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'User ID for the owner of this API Key.  May be blank for Site-wide API Keys.',
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List Api Keys'),
)

export type ApiKeyEntity = v.InferOutput<typeof ApiKeyEntitySchema>

export const AppEntitySchema = v.pipe(
  v.partial(
    v.object({
      app_type: v.pipe(
        v.picklist([
          'sdk',
          'sso',
          'remote_server',
          'folder_behavior',
          'client_app',
          'app_integration',
        ]),
        v.description('The type of the App'),
        v.metadata({ examples: ['example'] }),
      ),
      documentation_links: v.pipe(
        v.object({}),
        v.description('Collection of named links to documentation'),
        v.metadata({ examples: [{ 'Important Info': 'http://files.test/learn-more' }] }),
      ),
      extended_description: v.pipe(
        v.string(),
        v.description('Long form description of the App'),
        v.metadata({ examples: ['example'] }),
      ),
      external_homepage_url: v.pipe(
        v.string(),
        v.description('Link to external homepage'),
        v.metadata({ examples: ['example'] }),
      ),
      featured: v.pipe(
        v.boolean(),
        v.description('Is featured on the App listing?'),
        v.metadata({ examples: [true] }),
      ),
      folder_behavior_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Associated Folder Behavior type, if any'),
        v.metadata({ examples: ['example'] }),
      ),
      icon_url: v.pipe(
        v.string(),
        v.description('App icon'),
        v.metadata({ examples: ['example'] }),
      ),
      logo_thumbnail_url: v.pipe(
        v.string(),
        v.description('Logo thumbnail for the App'),
        v.metadata({ examples: ['example'] }),
      ),
      logo_url: v.pipe(
        v.string(),
        v.description('Full size logo for the App'),
        v.metadata({ examples: ['example'] }),
      ),
      marketing_youtube_url: v.pipe(
        v.string(),
        v.description('Marketing video page'),
        v.metadata({ examples: ['example'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the App'),
        v.metadata({ examples: ['example'] }),
      ),
      remote_server_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Associated Remote Server type, if any'),
        v.metadata({ examples: ['example'] }),
      ),
      screenshot_list_urls: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [['example']] }))),
        v.description('Screenshots of the App'),
        v.metadata({ examples: [['example']] }),
      ),
      short_description: v.pipe(
        v.string(),
        v.description('Short description of the App'),
        v.metadata({ examples: ['example'] }),
      ),
      sso_strategy_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Associated SSO Strategy type, if any'),
        v.metadata({ examples: ['example'] }),
      ),
      tutorial_youtube_url: v.pipe(
        v.string(),
        v.description('Tutorial video page'),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('List Apps'),
)

export type AppEntity = v.InferOutput<typeof AppEntitySchema>

export const As2IncomingMessageEntitySchema = v.pipe(
  v.partial(
    v.object({
      activity_log: v.pipe(
        v.string(),
        v.description('JSON Structure of the activity log.'),
        v.metadata({ examples: ['example'] }),
      ),
      as2_from: v.pipe(
        v.string(),
        v.description('AS2 FROM header of message'),
        v.metadata({ examples: ['example'] }),
      ),
      as2_partner_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the AS2 Partner associated with this message.'),
        v.metadata({ examples: [1] }),
      ),
      as2_station_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the AS2 Station associated with this message.'),
        v.metadata({ examples: [1] }),
      ),
      as2_to: v.pipe(
        v.string(),
        v.description('AS2 TO header of message'),
        v.metadata({ examples: ['example'] }),
      ),
      attachment_filename: v.pipe(
        v.string(),
        v.description('Filename of the file being received.'),
        v.metadata({ examples: ['example'] }),
      ),
      body_size: v.pipe(
        v.string(),
        v.description('Encrypted Payload Body Size'),
        v.metadata({ examples: ['example'] }),
      ),
      content_type: v.pipe(
        v.string(),
        v.description('Content Type header of the incoming message.'),
        v.metadata({ examples: ['example'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Message creation date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      date: v.pipe(v.string(), v.description('Date Header'), v.metadata({ examples: ['example'] })),
      encrypted_uri: v.pipe(
        v.string(),
        v.description('URL to download the encrypted signed smime that is to sent as AS2 body'),
        v.metadata({ examples: ['example'] }),
      ),
      hex_recipient_serial: v.pipe(
        v.string(),
        v.description(
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial in hex format.",
        ),
        v.metadata({ examples: ['A5:EB:C1:95:DC:D8:2B:E7'] }),
      ),
      http_headers: v.pipe(
        v.object({}),
        v.description('HTTP Headers sent with this message.'),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      http_response_code: v.pipe(
        v.string(),
        v.description('HTTP Response Code sent for this message'),
        v.metadata({ examples: ['example'] }),
      ),
      http_response_headers: v.pipe(
        v.object({}),
        v.description('HTTP Headers sent for this message.'),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the AS2 Partner.'),
        v.metadata({ examples: [1] }),
      ),
      ip: v.pipe(
        v.string(),
        v.description('IP Address of the Sender'),
        v.metadata({ examples: ['example'] }),
      ),
      mdn_response_uri: v.pipe(
        v.string(),
        v.description('URL to download the http response body'),
        v.metadata({ examples: ['example'] }),
      ),
      message_decrypted: v.pipe(
        v.boolean(),
        v.description('Message decrypted successfully?'),
        v.metadata({ examples: [true] }),
      ),
      message_id: v.pipe(
        v.string(),
        v.description('AS2 Message Id'),
        v.metadata({ examples: ['example'] }),
      ),
      message_mdn_returned: v.pipe(
        v.boolean(),
        v.description('MDN returned?'),
        v.metadata({ examples: [true] }),
      ),
      message_processing_success: v.pipe(
        v.boolean(),
        v.description('Message processed successfully?'),
        v.metadata({ examples: [true] }),
      ),
      message_received: v.pipe(
        v.boolean(),
        v.description('Message body received?'),
        v.metadata({ examples: [true] }),
      ),
      message_signature_verified: v.pipe(
        v.boolean(),
        v.description('Message signature verified?'),
        v.metadata({ examples: [true] }),
      ),
      mic: v.pipe(
        v.string(),
        v.description('AS2 Message Integrity Check'),
        v.metadata({ examples: ['example'] }),
      ),
      mic_algo: v.pipe(
        v.string(),
        v.description('AS2 Message Integrity Check Algorithm Used'),
        v.metadata({ examples: ['example'] }),
      ),
      processing_result: v.pipe(
        v.picklist([
          'not_started',
          'unable_to_find_station',
          'unable_to_find_partner',
          'unable_to_validate_signature',
          'decrypt_fail',
          'file_save_fail',
          'success',
        ]),
        v.description('Result of processing.'),
        v.metadata({ examples: ['example'] }),
      ),
      processing_result_description: v.pipe(
        v.string(),
        v.description('Result of processing description.'),
        v.metadata({ examples: ['example'] }),
      ),
      raw_uri: v.pipe(
        v.string(),
        v.description('URL to download the original file contents'),
        v.metadata({ examples: ['example'] }),
      ),
      recipient_issuer: v.pipe(
        v.string(),
        v.description(
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s issuer",
        ),
        v.metadata({ examples: ['example'] }),
      ),
      recipient_serial: v.pipe(
        v.string(),
        v.description(
          "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial",
        ),
        v.metadata({ examples: ['example'] }),
      ),
      smime_signed_uri: v.pipe(
        v.string(),
        v.description('URL to download the file contents as smime with signature'),
        v.metadata({ examples: ['example'] }),
      ),
      smime_uri: v.pipe(
        v.string(),
        v.description('URL to download the file contents encoded as smime'),
        v.metadata({ examples: ['example'] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('AS2 Subject Header'),
        v.metadata({ examples: ['example'] }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('UUID assigned to this message.'),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('List As2 Incoming Messages'),
)

export type As2IncomingMessageEntity = v.InferOutput<typeof As2IncomingMessageEntitySchema>

export const As2OutgoingMessageEntitySchema = v.pipe(
  v.partial(
    v.object({
      activity_log: v.pipe(
        v.string(),
        v.description('JSON Structure of the activity log.'),
        v.metadata({ examples: ['example'] }),
      ),
      as2_from: v.pipe(
        v.string(),
        v.description('AS2 FROM'),
        v.metadata({ examples: ['example'] }),
      ),
      as2_partner_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the AS2 Partner associated with this message.'),
        v.metadata({ examples: [1] }),
      ),
      as2_station_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the AS2 Station associated with this message.'),
        v.metadata({ examples: [1] }),
      ),
      as2_to: v.pipe(v.string(), v.description('AS2 TO'), v.metadata({ examples: ['example'] })),
      attachment_filename: v.pipe(
        v.string(),
        v.description('Filename of the file being sent.'),
        v.metadata({ examples: ['example'] }),
      ),
      body_size: v.pipe(
        v.string(),
        v.description('Encrypted Payload Body Size'),
        v.metadata({ examples: ['example'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Message creation date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      date: v.pipe(v.string(), v.description('Date Header'), v.metadata({ examples: ['example'] })),
      encrypted_uri: v.pipe(
        v.string(),
        v.description('URL to download the encrypted signed smime that is to sent as AS2 body'),
        v.metadata({ examples: ['example'] }),
      ),
      http_headers: v.pipe(
        v.object({}),
        v.description('HTTP Headers sent with this message.'),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      http_response_code: v.pipe(
        v.string(),
        v.description('HTTP Response Code received for this message'),
        v.metadata({ examples: ['example'] }),
      ),
      http_response_headers: v.pipe(
        v.object({}),
        v.description('HTTP Headers received for this message.'),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      http_transmission_duration: v.pipe(
        v.number(),
        v.description('HTTP transmission duration in seceonds'),
        v.metadata({ examples: [1] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the AS2 Partner.'),
        v.metadata({ examples: [1] }),
      ),
      mdn_message_id_matched: v.pipe(
        v.boolean(),
        v.description('MDN message id matched?'),
        v.metadata({ examples: [true] }),
      ),
      mdn_mic_matched: v.pipe(
        v.boolean(),
        v.description('MDN MIC matched?'),
        v.metadata({ examples: [true] }),
      ),
      mdn_processing_success: v.pipe(
        v.boolean(),
        v.description('MDN disposition indicate a successful processing?'),
        v.metadata({ examples: [true] }),
      ),
      mdn_received: v.pipe(
        v.boolean(),
        v.description('Did the partner give a response body?'),
        v.metadata({ examples: [true] }),
      ),
      mdn_response_uri: v.pipe(
        v.string(),
        v.description('URL to download the http response body'),
        v.metadata({ examples: ['example'] }),
      ),
      mdn_signature_verified: v.pipe(
        v.boolean(),
        v.description('MDN signature verified?'),
        v.metadata({ examples: [true] }),
      ),
      mdn_valid: v.pipe(
        v.boolean(),
        v.description('Is the response in MDN format?'),
        v.metadata({ examples: [true] }),
      ),
      message_id: v.pipe(
        v.string(),
        v.description('AS2 Message Id'),
        v.metadata({ examples: ['example'] }),
      ),
      mic: v.pipe(
        v.string(),
        v.description('AS2 Message Integrity Check SHA1'),
        v.metadata({ examples: ['example'] }),
      ),
      mic_sha_256: v.pipe(
        v.string(),
        v.description('AS2 Message Integrity Check SHA256'),
        v.metadata({ examples: ['example'] }),
      ),
      processing_result: v.pipe(
        v.picklist([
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
        ]),
        v.description('Result of processing.'),
        v.metadata({ examples: ['example'] }),
      ),
      processing_result_description: v.pipe(
        v.string(),
        v.description('Result of processing description.'),
        v.metadata({ examples: ['example'] }),
      ),
      raw_uri: v.pipe(
        v.string(),
        v.description('URL to download the original file contents'),
        v.metadata({ examples: ['example'] }),
      ),
      smime_signed_uri: v.pipe(
        v.string(),
        v.description('URL to download the file contents as smime with signature'),
        v.metadata({ examples: ['example'] }),
      ),
      smime_uri: v.pipe(
        v.string(),
        v.description('URL to download the file contents encoded as smime'),
        v.metadata({ examples: ['example'] }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('UUID assigned to this message.'),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('List As2 Outgoing Messages'),
)

export type As2OutgoingMessageEntity = v.InferOutput<typeof As2OutgoingMessageEntitySchema>

export const As2PartnerEntitySchema = v.pipe(
  v.partial(
    v.object({
      as2_station_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the AS2 Station associated with this partner.'),
        v.metadata({ examples: [1] }),
      ),
      hex_public_certificate_serial: v.pipe(
        v.string(),
        v.description('Serial of public certificate used for message security in hex format.'),
        v.metadata({ examples: ['A5:EB:C1:95:DC:D8:2B:E7'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the AS2 Partner.'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The partner's formal AS2 name."),
        v.metadata({ examples: ['AS2 Partner Name'] }),
      ),
      public_certificate_issuer: v.pipe(
        v.string(),
        v.description('Issuer of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_md5: v.pipe(
        v.string(),
        v.description('MD5 hash of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_not_after: v.pipe(
        v.string(),
        v.description('Not after value of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_not_before: v.pipe(
        v.string(),
        v.description('Not before value of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_serial: v.pipe(
        v.string(),
        v.description('Serial of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_subject: v.pipe(
        v.string(),
        v.description('Subject of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      server_certificate: v.pipe(
        v.picklist(['require_match', 'allow_any']),
        v.description('Remote server certificate security setting'),
        v.metadata({ examples: ['require_match'] }),
      ),
      uri: v.pipe(
        v.string(),
        v.description('Public URI for sending AS2 message to.'),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('Create As2 Partner'),
)

export type As2PartnerEntity = v.InferOutput<typeof As2PartnerEntitySchema>

export const As2StationEntitySchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(
        v.string(),
        v.description("The station's AS2 domain name."),
        v.metadata({ examples: ['domain.test'] }),
      ),
      hex_public_certificate_serial: v.pipe(
        v.string(),
        v.description('Serial of public certificate used for message security in hex format.'),
        v.metadata({ examples: ['A5:EB:C1:95:DC:D8:2B:E7'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the AS2 Station.'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The station's formal AS2 name."),
        v.metadata({ examples: ['AS2 Station Name'] }),
      ),
      private_key_md5: v.pipe(
        v.string(),
        v.description('MD5 hash of private key used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      private_key_password_md5: v.pipe(
        v.string(),
        v.description('MD5 hash of private key password used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_issuer: v.pipe(
        v.string(),
        v.description('Issuer of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_md5: v.pipe(
        v.string(),
        v.description('MD5 hash of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_not_after: v.pipe(
        v.string(),
        v.description('Not after value of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_not_before: v.pipe(
        v.string(),
        v.description('Not before value of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_serial: v.pipe(
        v.string(),
        v.description('Serial of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      public_certificate_subject: v.pipe(
        v.string(),
        v.description('Subject of public certificate used for message security.'),
        v.metadata({ examples: ['example'] }),
      ),
      uri: v.pipe(
        v.string(),
        v.description('Public URI for sending AS2 message to.'),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('Create As2 Station'),
)

export type As2StationEntity = v.InferOutput<typeof As2StationEntitySchema>

export const AutoEntitySchema = v.partial(v.object({ dynamic: v.partial(v.object({})) }))

export type AutoEntity = v.InferOutput<typeof AutoEntitySchema>

export const AutomationEntitySchema = v.pipe(
  v.partial(
    v.object({
      automation: v.pipe(
        v.picklist([
          'create_folder',
          'request_file',
          'request_move',
          'copy_newest_file',
          'delete_file',
          'copy_file',
          'move_file',
          'as2_send',
          'run_sync',
        ]),
        v.description('Automation type'),
        v.metadata({ examples: ['create_folder'] }),
      ),
      deleted: v.pipe(
        v.boolean(),
        v.description('Indicates if the automation has been deleted.'),
        v.metadata({ examples: [true] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description for the this Automation.'),
        v.metadata({ examples: ['example'] }),
      ),
      destination_replace_from: v.pipe(
        v.string(),
        v.description(
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      destination_replace_to: v.pipe(
        v.string(),
        v.description(
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      destinations: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [['destination']] }))),
        v.description('Destination Path'),
        v.metadata({ examples: [['destination']] }),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description('If true, this automation will not run.'),
        v.metadata({ examples: [true] }),
      ),
      group_ids: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        v.description('IDs of Groups for the Automation (i.e. who to Request File from)'),
        v.metadata({ examples: [[1, 2]] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Automation ID'),
        v.metadata({ examples: [1] }),
      ),
      interval: v.pipe(
        v.string(),
        v.description(
          'If trigger is `daily`, this specifies how often to run this automation.  One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
        ),
        v.metadata({ examples: ['week'] }),
      ),
      last_modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Time when automation was last modified. Does not change for name or description updates.',
        ),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name for this automation.'),
        v.metadata({ examples: ['example'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('Path on which this Automation runs.  Supports globs.'),
        v.metadata({ examples: ['example'] }),
      ),
      schedule: v.pipe(
        v.object({}),
        v.description(
          'If trigger is `custom_schedule`, Custom schedule description for when the automation should be run.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      source: v.pipe(
        v.string(),
        v.description('Source Path'),
        v.metadata({ examples: ['example'] }),
      ),
      sync_ids: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        v.description('IDs of remote sync folder behaviors to run by this Automation'),
        v.metadata({ examples: [[1, 2]] }),
      ),
      trigger: v.pipe(
        v.picklist(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action']),
        v.description(
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        ),
        v.metadata({ examples: ['realtime'] }),
      ),
      trigger_actions: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [['create']] }))),
        v.description(
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
        ),
        v.metadata({ examples: [['create']] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("User ID of the Automation's creator."),
        v.metadata({ examples: [1] }),
      ),
      user_ids: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [[1, 2]] }),
          ),
        ),
        v.description('IDs of Users for the Automation (i.e. who to Request File from)'),
        v.metadata({ examples: [[1, 2]] }),
      ),
      value: v.pipe(
        v.object({}),
        v.description('A Hash of attributes specific to the automation type.'),
        v.metadata({ examples: [{ limit: '1' }] }),
      ),
      webhook_url: v.pipe(
        v.string(),
        v.description(
          'If trigger is `webhook`, this is the URL of the webhook to trigger the Automation.',
        ),
        v.metadata({ examples: ['https://app.files.com/api/webhooks/abc123'] }),
      ),
    }),
  ),
  v.description('List Automations'),
)

export type AutomationEntity = v.InferOutput<typeof AutomationEntitySchema>

export const AutomationRunEntitySchema = v.pipe(
  v.partial(
    v.object({
      automation_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the associated Automation.'),
        v.metadata({ examples: [1] }),
      ),
      completed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Automation run completion/failure date/time.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Automation run start date/time.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID.'),
        v.metadata({ examples: [1] }),
      ),
      status: v.pipe(
        v.picklist(['running', 'success', 'partial_failure', 'failure', 'skipped']),
        v.description(
          'The success status of the AutomationRun. One of `running`, `success`, `partial_failure`, or `failure`.',
        ),
        v.metadata({ examples: ['success'] }),
      ),
      status_messages_url: v.pipe(
        v.string(),
        v.description('Link to status messages log file.'),
        v.metadata({ examples: ['https://www.example.com/log_file.txt'] }),
      ),
    }),
  ),
  v.description('List Automation Runs'),
)

export type AutomationRunEntity = v.InferOutput<typeof AutomationRunEntitySchema>

export const BandwidthSnapshotEntitySchema = v.pipe(
  v.partial(
    v.object({
      bytes_received: v.pipe(
        v.number(),
        v.description('Site bandwidth report bytes received'),
        v.metadata({ examples: [1] }),
      ),
      bytes_sent: v.pipe(
        v.number(),
        v.description('Site bandwidth report bytes sent'),
        v.metadata({ examples: [1] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Site bandwidth ID'),
        v.metadata({ examples: [1] }),
      ),
      logged_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the site bandwidth report was logged'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      requests_get: v.pipe(
        v.number(),
        v.description('Site bandwidth report get requests'),
        v.metadata({ examples: [1] }),
      ),
      requests_other: v.pipe(
        v.number(),
        v.description('Site bandwidth report other requests'),
        v.metadata({ examples: [1] }),
      ),
      requests_put: v.pipe(
        v.number(),
        v.description('Site bandwidth report put requests'),
        v.metadata({ examples: [1] }),
      ),
      sync_bytes_received: v.pipe(
        v.number(),
        v.description('Site sync bandwidth report bytes received'),
        v.metadata({ examples: [1] }),
      ),
      sync_bytes_sent: v.pipe(
        v.number(),
        v.description('Site sync bandwidth report bytes sent'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List Bandwidth Snapshots'),
)

export type BandwidthSnapshotEntity = v.InferOutput<typeof BandwidthSnapshotEntitySchema>

export const BehaviorEntitySchema = v.pipe(
  v.partial(
    v.object({
      attachment_url: v.pipe(
        v.string(),
        v.description('URL for attached file'),
        v.metadata({ examples: ['example'] }),
      ),
      behavior: v.pipe(
        v.string(),
        v.description('Behavior type.'),
        v.metadata({ examples: ['webhook'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description for this behavior.'),
        v.metadata({ examples: ['example'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Folder behavior ID'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name for this behavior.'),
        v.metadata({ examples: ['example'] }),
      ),
      path: v.pipe(v.string(), v.description('Folder path'), v.metadata({ examples: ['example'] })),
      value: v.pipe(
        v.object({}),
        v.description(
          'Settings for this behavior.  See the section above for an example value to provide here.  Formatting is different for each Behavior type.  May be sent as nested JSON or a single JSON-encoded string.  If using XML encoding for the API call, this data must be sent as a JSON-encoded string.',
        ),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
    }),
  ),
  v.description('List Behaviors'),
)

export type BehaviorEntity = v.InferOutput<typeof BehaviorEntitySchema>

export const BundleRegistrationEntitySchema = v.pipe(
  v.partial(
    v.object({
      bundle_code: v.pipe(
        v.string(),
        v.description('Bundle URL code'),
        v.metadata({ examples: ['example'] }),
      ),
      bundle_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of associated bundle'),
        v.metadata({ examples: [1] }),
      ),
      bundle_recipient_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of associated bundle recipient'),
        v.metadata({ examples: [1] }),
      ),
      clickwrap_body: v.pipe(
        v.string(),
        v.description('Clickwrap text that was shown to the registrant'),
        v.metadata({ examples: ['example'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Registration cookie code'),
        v.metadata({ examples: ['abc123'] }),
      ),
      company: v.pipe(
        v.string(),
        v.description('Registrant company name'),
        v.metadata({ examples: ['Action Verb'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Registration creation date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Registrant email address'),
        v.metadata({ examples: ['john.doe@files.com'] }),
      ),
      form_field_data: v.pipe(
        v.object({}),
        v.description(
          'Data for form field set with form field ids as keys and user data as values',
        ),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      form_field_set_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of associated form field set'),
        v.metadata({ examples: [1] }),
      ),
      inbox_code: v.pipe(
        v.string(),
        v.description('InboxRegistration cookie code, if there is an associated InboxRegistration'),
        v.metadata({ examples: ['abc123'] }),
      ),
      ip: v.pipe(
        v.string(),
        v.description('Registrant IP Address'),
        v.metadata({ examples: ['10.1.1.1'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Registrant name'),
        v.metadata({ examples: ['account'] }),
      ),
    }),
  ),
  v.description('List Bundle Registrations'),
)

export type BundleRegistrationEntity = v.InferOutput<typeof BundleRegistrationEntitySchema>

export const BundleDownloadEntitySchema = v.pipe(
  v.partial(
    v.object({
      bundle_registration: BundleRegistrationEntitySchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Download date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      download_method: v.pipe(
        v.picklist(['file', 'full_zip']),
        v.description('Download method (file or full_zip)'),
        v.metadata({ examples: ['file'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('Download path'),
        v.metadata({ examples: ['a/b/test.txt'] }),
      ),
    }),
  ),
  v.description('List Bundle Downloads'),
)

export type BundleDownloadEntity = v.InferOutput<typeof BundleDownloadEntitySchema>

export const FormFieldEntitySchema = v.partial(
  v.object({
    default_option: v.pipe(
      v.string(),
      v.description('Default option for radio and dropdown'),
      v.metadata({ examples: ['red'] }),
    ),
    field_type: v.pipe(
      v.picklist(['text', 'text_area', 'dropdown', 'radio']),
      v.description('Type of Field'),
      v.metadata({ examples: ['text'] }),
    ),
    form_field_set_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Form field set id'),
      v.metadata({ examples: [1] }),
    ),
    help_text: v.pipe(
      v.string(),
      v.description('Help text to be displayed'),
      v.metadata({ examples: ['Help Text'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Form field id'),
      v.metadata({ examples: [1] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('Label to be displayed'),
      v.metadata({ examples: ['Sample Label'] }),
    ),
    options_for_select: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [['red', 'green', 'blue']] }))),
      v.description('Options to display for radio and dropdown'),
      v.metadata({ examples: [['red', 'green', 'blue']] }),
    ),
    required: v.pipe(
      v.boolean(),
      v.description('Is this a required field?'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type FormFieldEntity = v.InferOutput<typeof FormFieldEntitySchema>

export const FormFieldSetEntitySchema = v.pipe(
  v.partial(
    v.object({
      form_fields: v.pipe(
        v.array(FormFieldEntitySchema),
        v.description('Associated form fields'),
        v.metadata({ examples: [[null]] }),
      ),
      form_layout: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [[1, 2, 3, 4]] }),
          ),
        ),
        v.description('Layout of the form'),
        v.metadata({ examples: [[1, 2, 3, 4]] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Form field set id'),
        v.metadata({ examples: [1] }),
      ),
      skip_company: v.pipe(
        v.boolean(),
        v.description(
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing company',
        ),
        v.metadata({ examples: [true] }),
      ),
      skip_email: v.pipe(
        v.boolean(),
        v.description(
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing email',
        ),
        v.metadata({ examples: [true] }),
      ),
      skip_name: v.pipe(
        v.boolean(),
        v.description(
          'Any associated InboxRegistrations or BundleRegistrations can be saved without providing name',
        ),
        v.metadata({ examples: [true] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Title to be displayed'),
        v.metadata({ examples: ['Sample Form Title'] }),
      ),
    }),
  ),
  v.description('List Form Field Sets'),
)

export type FormFieldSetEntity = v.InferOutput<typeof FormFieldSetEntitySchema>

export const ImageEntitySchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('Image name'), v.metadata({ examples: ['My logo'] })),
    uri: v.pipe(
      v.string(),
      v.description('Image URI'),
      v.metadata({ examples: ['https://mysite.files.com/.../my_image.png'] }),
    ),
  }),
)

export type ImageEntity = v.InferOutput<typeof ImageEntitySchema>

export const BundleEntitySchema = v.pipe(
  v.partial(
    v.object({
      clickwrap_body: v.pipe(
        v.string(),
        v.description('Legal text that must be agreed to prior to accessing Bundle.'),
        v.metadata({ examples: ['[Legal text]'] }),
      ),
      clickwrap_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the clickwrap to use with this bundle.'),
        v.metadata({ examples: [1] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Bundle code.  This code forms the end part of the Public URL.'),
        v.metadata({ examples: ['abc123'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Bundle created at date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Public description'),
        v.metadata({ examples: ['The public description of the bundle.'] }),
      ),
      dont_separate_submissions_by_folder: v.pipe(
        v.boolean(),
        v.description(
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
        ),
        v.metadata({ examples: [true] }),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Bundle expiration date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      form_field_set: FormFieldSetEntitySchema,
      has_inbox: v.pipe(
        v.boolean(),
        v.description('Does this bundle have an associated inbox?'),
        v.metadata({ examples: [true] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Bundle ID'),
        v.metadata({ examples: [1] }),
      ),
      inbox_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the associated inbox, if available.'),
        v.metadata({ examples: [1] }),
      ),
      max_uses: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum number of times bundle can be accessed'),
        v.metadata({ examples: [1] }),
      ),
      note: v.pipe(
        v.string(),
        v.description('Bundle internal note'),
        v.metadata({ examples: ['The internal note on the bundle.'] }),
      ),
      password_protected: v.pipe(v.boolean(), v.description('Is this bundle password protected?')),
      path_template: v.pipe(
        v.string(),
        v.description(
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
        ),
        v.metadata({ examples: ['{{name}}_{{ip}}'] }),
      ),
      paths: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [['file.txt']] }))),
        v.description('A list of paths in this bundle'),
        v.metadata({ examples: [['file.txt']] }),
      ),
      permissions: v.pipe(
        v.picklist(['read', 'write', 'read_write', 'full', 'none', 'preview_only']),
        v.description('Permissions that apply to Folders in this Share Link.'),
        v.metadata({ examples: ['read'] }),
      ),
      preview_only: v.pipe(v.boolean(), v.description('Restrict users to previewing files only?')),
      require_registration: v.pipe(
        v.boolean(),
        v.description(
          "Show a registration page that captures the downloader's name and email address?",
        ),
      ),
      require_share_recipient: v.pipe(
        v.boolean(),
        v.description(
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
        ),
      ),
      send_email_receipt_to_uploader: v.pipe(
        v.boolean(),
        v.description('Send delivery receipt to the uploader. Note: For writable share only'),
        v.metadata({ examples: [true] }),
      ),
      skip_company: v.pipe(
        v.boolean(),
        v.description('BundleRegistrations can be saved without providing company?'),
        v.metadata({ examples: [true] }),
      ),
      skip_email: v.pipe(
        v.boolean(),
        v.description('BundleRegistrations can be saved without providing email?'),
        v.metadata({ examples: [true] }),
      ),
      skip_name: v.pipe(
        v.boolean(),
        v.description('BundleRegistrations can be saved without providing name?'),
        v.metadata({ examples: [true] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('Public URL of Share Link'),
        v.metadata({ examples: ['https://subdomain.files.com/f/12345678'] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Bundle creator user ID'),
        v.metadata({ examples: [1] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('Bundle creator username'),
        v.metadata({ examples: ['user'] }),
      ),
      watermark_attachment: ImageEntitySchema,
      watermark_value: v.pipe(
        v.object({}),
        v.description(
          'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
        ),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
    }),
  ),
  v.description('Create Bundle'),
)

export type BundleEntity = v.InferOutput<typeof BundleEntitySchema>

export const BundleNotificationEntitySchema = v.pipe(
  v.partial(
    v.object({
      bundle_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Bundle ID to notify on'),
        v.metadata({ examples: [1] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Bundle Notification ID'),
        v.metadata({ examples: [1] }),
      ),
      notify_on_registration: v.pipe(
        v.boolean(),
        v.description('Triggers bundle notification when a registration action occurs for it.'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_upload: v.pipe(
        v.boolean(),
        v.description('Triggers bundle notification when a upload action occurs for it.'),
        v.metadata({ examples: [true] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The id of the user to notify.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List Bundle Notifications'),
)

export type BundleNotificationEntity = v.InferOutput<typeof BundleNotificationEntitySchema>

export const BundleRecipientEntitySchema = v.pipe(
  v.partial(
    v.object({
      company: v.pipe(
        v.string(),
        v.description("The recipient's company."),
        v.metadata({ examples: ['Acme Inc.'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The recipient's name."),
        v.metadata({ examples: ['John Doe'] }),
      ),
      note: v.pipe(
        v.string(),
        v.description('A note sent to the recipient with the bundle.'),
        v.metadata({ examples: ['Some note.'] }),
      ),
      recipient: v.pipe(
        v.string(),
        v.description("The recipient's email address."),
        v.metadata({ examples: ['john.doe@example.com'] }),
      ),
      sent_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the Bundle was shared with this recipient.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
    }),
  ),
  v.description('List Bundle Recipients'),
)

export type BundleRecipientEntity = v.InferOutput<typeof BundleRecipientEntitySchema>

export const ClickwrapEntitySchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('Body text of Clickwrap (supports Markdown formatting).'),
        v.metadata({ examples: ['[Legal body text]'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Clickwrap ID'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        ),
        v.metadata({ examples: ['Example Site NDA for Files.com Use'] }),
      ),
      use_with_bundles: v.pipe(
        v.picklist(['none', 'available', 'require']),
        v.description('Use this Clickwrap for Bundles?'),
        v.metadata({ examples: ['example'] }),
      ),
      use_with_inboxes: v.pipe(
        v.picklist(['none', 'available', 'require']),
        v.description('Use this Clickwrap for Inboxes?'),
        v.metadata({ examples: ['example'] }),
      ),
      use_with_users: v.pipe(
        v.picklist(['none', 'require']),
        v.description(
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('Create Clickwrap'),
)

export type ClickwrapEntity = v.InferOutput<typeof ClickwrapEntitySchema>

export const DnsRecordEntitySchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(
        v.string(),
        v.description('DNS record domain name'),
        v.metadata({ examples: ['my-custom-domain.com'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique label for DNS record; used by Zapier and other integrations.'),
        v.metadata({ examples: ['example'] }),
      ),
      rrtype: v.pipe(
        v.string(),
        v.description('DNS record type'),
        v.metadata({ examples: ['CNAME'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('DNS record value'),
        v.metadata({ examples: ['mysite.files.com'] }),
      ),
    }),
  ),
  v.description('Show site DNS configuration.'),
)

export type DnsRecordEntity = v.InferOutput<typeof DnsRecordEntitySchema>

export const ErrorsEntitySchema = v.partial(
  v.object({
    fields: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [[]] }))),
      v.description('A list of fields where errors occur'),
      v.metadata({ examples: [[]] }),
    ),
    messages: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [[]] }))),
      v.description('A list of error messages'),
      v.metadata({ examples: [[]] }),
    ),
  }),
)

export type ErrorsEntity = v.InferOutput<typeof ErrorsEntitySchema>

export const ExternalEventEntitySchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('Event body'), v.metadata({ examples: ['example'] })),
      body_url: v.pipe(
        v.string(),
        v.description('Link to log file.'),
        v.metadata({ examples: ['example'] }),
      ),
      bytes_synced: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('For sync events, the total number of bytes synced.'),
        v.metadata({ examples: [1] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('External event create date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      errored_files: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('For sync events, the number of files that encountered errors.'),
        v.metadata({ examples: [1] }),
      ),
      event_type: v.pipe(
        v.picklist([
          'ldap_sync',
          'remote_server_sync',
          'lockout',
          'ldap_login',
          'saml_login',
          'client_log',
          'pending_work',
        ]),
        v.description('Type of event being recorded.'),
        v.metadata({ examples: ['example'] }),
      ),
      folder_behavior_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Folder Behavior ID'),
        v.metadata({ examples: [1] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Event ID'),
        v.metadata({ examples: [1] }),
      ),
      remote_server_type: v.pipe(
        v.string(),
        v.description('Associated Remote Server type, if any'),
        v.metadata({ examples: ['example'] }),
      ),
      status: v.pipe(
        v.picklist(['success', 'failure', 'partial_failure', 'in_progress', 'skipped']),
        v.description('Status of event.'),
        v.metadata({ examples: ['example'] }),
      ),
      successful_files: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('For sync events, the number of files handled successfully.'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List External Events'),
)

export type ExternalEventEntity = v.InferOutput<typeof ExternalEventEntitySchema>

export const FileActionEntitySchema = v.pipe(
  v.partial(
    v.object({
      file_migration_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'If status is pending, this is the id of the FileMigration to check for status updates.',
        ),
        v.metadata({ examples: [1] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status of file operation.'),
        v.metadata({ examples: ['pending'] }),
      ),
    }),
  ),
  v.description('Move file/folder'),
)

export type FileActionEntity = v.InferOutput<typeof FileActionEntitySchema>

export const FileCommentReactionEntitySchema = v.pipe(
  v.partial(
    v.object({
      emoji: v.pipe(
        v.string(),
        v.description('Emoji used in the reaction.'),
        v.metadata({ examples: ['👍'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Reaction ID'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('Create File Comment Reaction'),
)

export type FileCommentReactionEntity = v.InferOutput<typeof FileCommentReactionEntitySchema>

export const FileCommentEntitySchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('Comment body.'),
        v.metadata({ examples: ['What a great file!'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('File Comment ID'),
        v.metadata({ examples: [1] }),
      ),
      reactions: v.pipe(
        v.array(FileCommentReactionEntitySchema),
        v.description('Reactions to this comment.'),
        v.metadata({ examples: [[null]] }),
      ),
    }),
  ),
  v.description('List File Comments by path'),
)

export type FileCommentEntity = v.InferOutput<typeof FileCommentEntitySchema>

export const PreviewEntitySchema = v.partial(
  v.object({
    download_uri: v.pipe(
      v.string(),
      v.description('Link to download preview'),
      v.metadata({ examples: ['https://mysite.files.com/...'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Preview ID'),
      v.metadata({ examples: [1] }),
    ),
    size: v.pipe(v.string(), v.description('Preview size'), v.metadata({ examples: ['large'] })),
    status: v.pipe(
      v.string(),
      v.description(
        'Preview status.  Can be invalid, not_generated, generating, complete, or file_too_large',
      ),
      v.metadata({ examples: ['complete'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Preview type. Can be image, pdf, pdf_native, video, or audio'),
      v.metadata({ examples: ['image'] }),
    ),
  }),
)

export type PreviewEntity = v.InferOutput<typeof PreviewEntitySchema>

export const FileEntitySchema = v.pipe(
  v.partial(
    v.object({
      crc32: v.pipe(
        v.string(),
        v.description(
          'File CRC32 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
        ),
        v.metadata({ examples: ['70976923'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('File created date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('File/Folder display name'),
        v.metadata({ examples: ['file.txt'] }),
      ),
      download_uri: v.pipe(
        v.string(),
        v.description('Link to download file. Provided only in response to a download request.'),
        v.metadata({ examples: ['https://mysite.files.com/...'] }),
      ),
      is_locked: v.pipe(
        v.boolean(),
        v.description('Is this folder locked and unable to be modified?'),
        v.metadata({ examples: [true] }),
      ),
      md5: v.pipe(
        v.string(),
        v.description(
          'File MD5 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
        ),
        v.metadata({ examples: ['17c54824e9931a4688ca032d03f6663c'] }),
      ),
      mime_type: v.pipe(
        v.string(),
        v.description(
          'MIME Type.  This is determined by the filename extension and is not stored separately internally.',
        ),
        v.metadata({ examples: ['application/octet-stream'] }),
      ),
      mtime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'File last modified date/time, according to the server.  This is the timestamp of the last Files.com operation of the file, regardless of what modified timestamp was sent.',
        ),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('File/Folder path'),
        v.metadata({ examples: ['path/file.txt'] }),
      ),
      permissions: v.pipe(
        v.string(),
        v.description(
          "A short string representing the current user's permissions.  Can be `r`,`w`,`d`, `l` or any combination",
        ),
        v.metadata({ examples: ['rwd'] }),
      ),
      preview: PreviewEntitySchema,
      preview_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('File preview ID'),
        v.metadata({ examples: [1] }),
      ),
      priority_color: v.pipe(
        v.string(),
        v.description('Bookmark/priority color of file/folder'),
        v.metadata({ examples: ['red'] }),
      ),
      provided_mtime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'File last modified date/time, according to the client who set it.  Files.com allows desktop, FTP, SFTP, and WebDAV clients to set modified at times.  This allows Desktop<->Cloud syncing to preserve modified at times.',
        ),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      region: v.pipe(
        v.string(),
        v.description('Region location'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('File/Folder size'),
        v.metadata({ examples: [1024] }),
      ),
      'subfolders_locked?': v.pipe(
        v.boolean(),
        v.description('Are subfolders locked and unable to be modified?'),
        v.metadata({ examples: [true] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type: `directory` or `file`.'),
        v.metadata({ examples: ['file'] }),
      ),
    }),
  ),
  v.description('List Folders by path'),
)

export type FileEntity = v.InferOutput<typeof FileEntitySchema>

export const FileMigrationEntitySchema = v.pipe(
  v.partial(
    v.object({
      dest_path: v.pipe(
        v.string(),
        v.description('Destination path'),
        v.metadata({ examples: ['MyFolder'] }),
      ),
      files_moved: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of files processed'),
        v.metadata({ examples: [1] }),
      ),
      files_total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Deprecated: used to return a count of the applicable files.  Currently returns 0 always.  On remote servers, it is not possible to reliably determine the number of affected files for every migration operation.',
        ),
        v.metadata({ examples: [1] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('File migration ID'),
        v.metadata({ examples: [1] }),
      ),
      log_url: v.pipe(
        v.string(),
        v.description('Link to download the log file for this migration.'),
        v.metadata({ examples: ['https://www.example.com/log_file'] }),
      ),
      operation: v.pipe(
        v.picklist(['delete', 'move', 'copy', 'regional_migration']),
        v.description('The type of operation'),
        v.metadata({ examples: ['move'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('Source path'),
        v.metadata({ examples: ['MyFolder'] }),
      ),
      region: v.pipe(v.string(), v.description('Region'), v.metadata({ examples: ['USA'] })),
      status: v.pipe(
        v.picklist([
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
        ]),
        v.description('Status'),
        v.metadata({ examples: ['complete'] }),
      ),
    }),
  ),
  v.description('Show File Migration'),
)

export type FileMigrationEntity = v.InferOutput<typeof FileMigrationEntitySchema>

export const FileUploadPartEntitySchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description('Type of upload'),
        v.metadata({ examples: ['multipart'] }),
      ),
      ask_about_overwrites: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, this file exists and you may wish to ask the user for overwrite confirmation',
        ),
        v.metadata({ examples: [true] }),
      ),
      available_parts: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of parts in the upload'),
        v.metadata({ examples: [1] }),
      ),
      expires: v.pipe(
        v.string(),
        v.description(
          'Date/time of when this Upload part expires and the URL cannot be used any more',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      headers: v.pipe(
        v.object({}),
        v.description('Additional upload headers to provide as part of the upload'),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      http_method: v.pipe(
        v.string(),
        v.description('HTTP Method to use for uploading the part, usually `PUT`'),
        v.metadata({ examples: ['PUT'] }),
      ),
      next_partsize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Size in bytes for this part'),
        v.metadata({ examples: [1] }),
      ),
      parallel_parts: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, multiple parts may be uploaded in parallel.  If `false`, be sure to only upload one part at a time, in order.',
        ),
        v.metadata({ examples: [true] }),
      ),
      parameters: v.pipe(
        v.object({}),
        v.description('Additional HTTP parameters to send with the upload'),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      part_number: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of this upload part'),
        v.metadata({ examples: [1] }),
      ),
      partsize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Size in bytes for the next upload part'),
        v.metadata({ examples: [1] }),
      ),
      path: v.pipe(v.string(), v.description('New file path'), v.metadata({ examples: ['path'] })),
      ref: v.pipe(
        v.string(),
        v.description('Reference name for this upload part'),
        v.metadata({ examples: ['upload-1'] }),
      ),
      send: v.pipe(
        v.object({}),
        v.description('Content-Type and File to send'),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      upload_uri: v.pipe(
        v.string(),
        v.description('URI to upload this part to'),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('Begin file upload'),
)

export type FileUploadPartEntity = v.InferOutput<typeof FileUploadPartEntitySchema>

export const GroupEntitySchema = v.pipe(
  v.partial(
    v.object({
      admin_ids: v.pipe(
        v.string(),
        v.description(
          'Comma-delimited list of user IDs who are group administrators (separated by commas)',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Group ID'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(v.string(), v.description('Group name'), v.metadata({ examples: ['owners'] })),
      notes: v.pipe(
        v.string(),
        v.description('Notes about this group'),
        v.metadata({ examples: ['example'] }),
      ),
      user_ids: v.pipe(
        v.string(),
        v.description(
          'Comma-delimited list of user IDs who belong to this group (separated by commas)',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      usernames: v.pipe(
        v.string(),
        v.description(
          'Comma-delimited list of usernames who belong to this group (separated by commas)',
        ),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('List Groups'),
)

export type GroupEntity = v.InferOutput<typeof GroupEntitySchema>

export const GroupUserEntitySchema = v.pipe(
  v.partial(
    v.object({
      admin: v.pipe(
        v.boolean(),
        v.description('Is this user an administrator of this group?'),
        v.metadata({ examples: [true] }),
      ),
      group_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Group ID'),
        v.metadata({ examples: [1] }),
      ),
      group_name: v.pipe(
        v.string(),
        v.description('Group name'),
        v.metadata({ examples: ['example'] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('User ID'),
        v.metadata({ examples: [1] }),
      ),
      usernames: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [['user']] }))),
        v.description('A list of usernames for users in this group'),
        v.metadata({ examples: [['user']] }),
      ),
    }),
  ),
  v.description('Create Group User'),
)

export type GroupUserEntity = v.InferOutput<typeof GroupUserEntitySchema>

export const HistoryExportEntitySchema = v.pipe(
  v.partial(
    v.object({
      end_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End date/time of export range.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      history_version: v.pipe(
        v.string(),
        v.description('Version of the history for the export.'),
        v.metadata({ examples: ['example'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('History Export ID'),
        v.metadata({ examples: [1] }),
      ),
      query_action: v.pipe(
        v.string(),
        v.description(
          'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
        ),
        v.metadata({ examples: ['read'] }),
      ),
      query_destination: v.pipe(
        v.string(),
        v.description('Return results that are file moves with this path as destination.'),
        v.metadata({ examples: ['DestFolder'] }),
      ),
      query_failure_type: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
        ),
        v.metadata({ examples: ['bad_password'] }),
      ),
      query_file_id: v.pipe(
        v.string(),
        v.description(
          'Return results that are file actions related to the file indicated by this File ID',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_folder: v.pipe(
        v.string(),
        v.description(
          'Return results that are file actions related to files or folders inside this folder path.',
        ),
        v.metadata({ examples: ['Folder'] }),
      ),
      query_interface: v.pipe(
        v.string(),
        v.description(
          'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
        ),
        v.metadata({ examples: ['ftp'] }),
      ),
      query_ip: v.pipe(
        v.string(),
        v.description('Filter results by this IP address.'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      query_parent_id: v.pipe(
        v.string(),
        v.description(
          'Return results that are file actions inside the parent folder specified by this folder ID',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_path: v.pipe(
        v.string(),
        v.description('Return results that are file actions related to this path.'),
        v.metadata({ examples: ['MyFile.txt'] }),
      ),
      query_src: v.pipe(
        v.string(),
        v.description('Return results that are file moves originating from this path.'),
        v.metadata({ examples: ['SrcFolder'] }),
      ),
      query_target_id: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_target_name: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
        ),
        v.metadata({ examples: ['full'] }),
      ),
      query_target_permission: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
        ),
        v.metadata({ examples: ['full'] }),
      ),
      query_target_permission_set: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
        ),
        v.metadata({ examples: ['desktop_app'] }),
      ),
      query_target_platform: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
        ),
        v.metadata({ examples: ['windows'] }),
      ),
      query_target_user_id: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_target_username: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
        ),
        v.metadata({ examples: ['jerry'] }),
      ),
      query_user_id: v.pipe(
        v.string(),
        v.description(
          'Return results that are actions performed by the user indiciated by this User ID',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_username: v.pipe(
        v.string(),
        v.description('Filter results by this username.'),
        v.metadata({ examples: ['jerry'] }),
      ),
      results_url: v.pipe(
        v.string(),
        v.description(
          'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
        ),
        v.metadata({ examples: ['https://files.com/history_results.csv'] }),
      ),
      start_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start date/time of export range.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status of export.  Will be: `building`, `ready`, or `failed`'),
        v.metadata({ examples: ['ready'] }),
      ),
    }),
  ),
  v.description('Show History Export'),
)

export type HistoryExportEntity = v.InferOutput<typeof HistoryExportEntitySchema>

export const HistoryExportResultEntitySchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description(
          'What action was taken. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
        ),
        v.metadata({ examples: ['read'] }),
      ),
      created_at: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('When the action happened'),
        v.metadata({ examples: [1] }),
      ),
      created_at_iso8601: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('When the action happened, in ISO8601 format.'),
        v.metadata({ examples: [1] }),
      ),
      destination: v.pipe(
        v.string(),
        v.description('File moved to this destination folder'),
        v.metadata({ examples: ['DestFolder'] }),
      ),
      failure_type: v.pipe(
        v.string(),
        v.description(
          'The type of login failure, if applicable.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
        ),
        v.metadata({ examples: ['bad_password'] }),
      ),
      file_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('File ID related to the action'),
        v.metadata({ examples: [1] }),
      ),
      folder: v.pipe(
        v.string(),
        v.description('Folder in which the action occurred'),
        v.metadata({ examples: ['Folder'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Action ID'),
        v.metadata({ examples: [1] }),
      ),
      interface: v.pipe(
        v.string(),
        v.description(
          'Inteface through which the action was taken. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
        ),
        v.metadata({ examples: ['ftp'] }),
      ),
      ip: v.pipe(
        v.string(),
        v.description('Client IP that performed the action'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      parent_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the parent folder'),
        v.metadata({ examples: [1] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('Path of the related action'),
        v.metadata({ examples: ['MyFile.txt'] }),
      ),
      src: v.pipe(
        v.string(),
        v.description('File move originated from this path'),
        v.metadata({ examples: ['SrcFolder'] }),
      ),
      target_expires_at: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'If searching for Histories about API keys, this is when the API key will expire',
        ),
        v.metadata({ examples: [1] }),
      ),
      target_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'ID of the object (such as Users, or API Keys) on which the action was taken',
        ),
        v.metadata({ examples: [1] }),
      ),
      target_name: v.pipe(
        v.string(),
        v.description('Name of the User, Group or other object with a name related to this action'),
        v.metadata({ examples: ['full'] }),
      ),
      target_permission: v.pipe(
        v.string(),
        v.description('Permission level of the action'),
        v.metadata({ examples: ['full'] }),
      ),
      target_permission_set: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this represents the permission set of the associated  API key',
        ),
        v.metadata({ examples: ['desktop_app'] }),
      ),
      target_platform: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this is the platform on which the action was taken',
        ),
        v.metadata({ examples: ['windows'] }),
      ),
      target_recursive: v.pipe(
        v.boolean(),
        v.description('Whether or not the action was recursive'),
        v.metadata({ examples: [true] }),
      ),
      target_user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'If searching for Histories about API keys, this is the User ID on which the action was taken',
        ),
        v.metadata({ examples: [1] }),
      ),
      target_username: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this is the username on which the action was taken',
        ),
        v.metadata({ examples: ['jerry'] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('User ID'),
        v.metadata({ examples: [1] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('Username of the user that performed the action'),
        v.metadata({ examples: ['jerry'] }),
      ),
    }),
  ),
  v.description('List History Export Results'),
)

export type HistoryExportResultEntity = v.InferOutput<typeof HistoryExportResultEntitySchema>

export const InboxRecipientEntitySchema = v.pipe(
  v.partial(
    v.object({
      company: v.pipe(
        v.string(),
        v.description("The recipient's company."),
        v.metadata({ examples: ['Acme Inc.'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The recipient's name."),
        v.metadata({ examples: ['John Doe'] }),
      ),
      note: v.pipe(
        v.string(),
        v.description('A note sent to the recipient with the inbox.'),
        v.metadata({ examples: ['Some note.'] }),
      ),
      recipient: v.pipe(
        v.string(),
        v.description("The recipient's email address."),
        v.metadata({ examples: ['john.doe@example.com'] }),
      ),
      sent_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the Inbox was shared with this recipient.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
    }),
  ),
  v.description('List Inbox Recipients'),
)

export type InboxRecipientEntity = v.InferOutput<typeof InboxRecipientEntitySchema>

export const InboxRegistrationEntitySchema = v.pipe(
  v.partial(
    v.object({
      clickwrap_body: v.pipe(
        v.string(),
        v.description('Clickwrap text that was shown to the registrant'),
        v.metadata({ examples: ['example'] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Registration cookie code'),
        v.metadata({ examples: ['abc123'] }),
      ),
      company: v.pipe(
        v.string(),
        v.description('Registrant company name'),
        v.metadata({ examples: ['Action Verb'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Registration creation date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Registrant email address'),
        v.metadata({ examples: ['john.doe@files.com'] }),
      ),
      form_field_data: v.pipe(
        v.object({}),
        v.description(
          'Data for form field set with form field ids as keys and user data as values',
        ),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      form_field_set_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of associated form field set'),
        v.metadata({ examples: [1] }),
      ),
      inbox_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of associated inbox'),
        v.metadata({ examples: [1] }),
      ),
      inbox_recipient_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of associated inbox recipient'),
        v.metadata({ examples: [1] }),
      ),
      inbox_title: v.pipe(
        v.string(),
        v.description('Title of associated inbox'),
        v.metadata({ examples: ['example'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Registrant name'),
        v.metadata({ examples: ['account'] }),
      ),
    }),
  ),
  v.description('List Inbox Registrations'),
)

export type InboxRegistrationEntity = v.InferOutput<typeof InboxRegistrationEntitySchema>

export const InboxUploadEntitySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Upload date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      inbox_registration: InboxRegistrationEntitySchema,
      path: v.pipe(
        v.string(),
        v.description('Upload path'),
        v.metadata({ examples: ['a/b/test.txt'] }),
      ),
    }),
  ),
  v.description('List Inbox Uploads'),
)

export type InboxUploadEntity = v.InferOutput<typeof InboxUploadEntitySchema>

export const IpAddressEntitySchema = v.pipe(
  v.partial(
    v.object({
      associated_with: v.pipe(
        v.string(),
        v.description('The object that this public IP address list is associated with.'),
        v.metadata({ examples: ['Site'] }),
      ),
      group_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Group ID'),
        v.metadata({ examples: [1] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique label for list; used by Zapier and other integrations.'),
        v.metadata({ examples: ['Site'] }),
      ),
      ip_addresses: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [['127.0.0.1']] }))),
        v.description('A list of IP addresses.'),
        v.metadata({ examples: [['127.0.0.1']] }),
      ),
    }),
  ),
  v.description('List IP Addresses associated with the current site'),
)

export type IpAddressEntity = v.InferOutput<typeof IpAddressEntitySchema>

export const LockEntitySchema = v.pipe(
  v.partial(
    v.object({
      allow_access_by_any_user: v.pipe(
        v.boolean(),
        v.description('Can lock be modified by users other than its creator?'),
      ),
      depth: v.pipe(
        v.string(),
        v.description('DEPRECATED: Lock depth'),
        v.metadata({ examples: ['infinity'] }),
      ),
      exclusive: v.pipe(v.boolean(), v.description('Is lock exclusive?')),
      owner: v.pipe(
        v.string(),
        v.description('Owner of the lock.  This can be any arbitrary string.'),
        v.metadata({ examples: ['user'] }),
      ),
      path: v.pipe(v.string(), v.description('Path'), v.metadata({ examples: ['locked_file'] })),
      recursive: v.pipe(
        v.boolean(),
        v.description('Does lock apply to subfolders?'),
        v.metadata({ examples: [true] }),
      ),
      scope: v.pipe(
        v.string(),
        v.description('DEPRECATED: Lock scope'),
        v.metadata({ examples: ['shared'] }),
      ),
      timeout: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Lock timeout in seconds'),
        v.metadata({ examples: [1] }),
      ),
      token: v.pipe(
        v.string(),
        v.description('Lock token.  Use to release lock.'),
        v.metadata({ examples: ['17c54824e9931a4688ca032d03f6663c'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('DEPRECATED: Lock type'),
        v.metadata({ examples: ['write'] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Lock creator user ID'),
        v.metadata({ examples: [1] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('Lock creator username'),
        v.metadata({ examples: ['username'] }),
      ),
    }),
  ),
  v.description('List Locks by path'),
)

export type LockEntity = v.InferOutput<typeof LockEntitySchema>

export const MessageCommentReactionEntitySchema = v.pipe(
  v.partial(
    v.object({
      emoji: v.pipe(
        v.string(),
        v.description('Emoji used in the reaction.'),
        v.metadata({ examples: ['👍'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Reaction ID'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List Message Comment Reactions'),
)

export type MessageCommentReactionEntity = v.InferOutput<typeof MessageCommentReactionEntitySchema>

export const MessageCommentEntitySchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('Comment body.'),
        v.metadata({ examples: ['What a great idea, thank you!'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Message Comment ID'),
        v.metadata({ examples: [1] }),
      ),
      reactions: v.pipe(
        v.array(MessageCommentReactionEntitySchema),
        v.description('Reactions to this comment.'),
        v.metadata({ examples: [[null]] }),
      ),
    }),
  ),
  v.description('List Message Comments'),
)

export type MessageCommentEntity = v.InferOutput<typeof MessageCommentEntitySchema>

export const MessageEntitySchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('Message body.'),
        v.metadata({ examples: ['We should upgrade our Files.com account!'] }),
      ),
      comments: v.pipe(
        v.array(MessageCommentEntitySchema),
        v.description('Comments.'),
        v.metadata({ examples: [[null]] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Message ID'),
        v.metadata({ examples: [1] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('Message subject.'),
        v.metadata({ examples: ['Files.com Account Upgrade'] }),
      ),
    }),
  ),
  v.description('List Messages'),
)

export type MessageEntity = v.InferOutput<typeof MessageEntitySchema>

export const MessageReactionEntitySchema = v.pipe(
  v.partial(
    v.object({
      emoji: v.pipe(
        v.string(),
        v.description('Emoji used in the reaction.'),
        v.metadata({ examples: ['👍'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Reaction ID'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List Message Reactions'),
)

export type MessageReactionEntity = v.InferOutput<typeof MessageReactionEntitySchema>

export const NotificationEntitySchema = v.pipe(
  v.partial(
    v.object({
      group_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Notification group id'),
        v.metadata({ examples: [0] }),
      ),
      group_name: v.pipe(
        v.string(),
        v.description('Group name if applicable'),
        v.metadata({ examples: ['example'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Notification ID'),
        v.metadata({ examples: [1] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Custom message to include in notification emails.'),
        v.metadata({ examples: ['custom notification email message'] }),
      ),
      notify_on_copy: v.pipe(
        v.boolean(),
        v.description('Triggers notification when copying files to this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_delete: v.pipe(
        v.boolean(),
        v.description('Triggers notification when deleting files from this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_download: v.pipe(
        v.boolean(),
        v.description('Triggers notification when downloading files from this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_move: v.pipe(
        v.boolean(),
        v.description('Triggers notification when moving files to this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_upload: v.pipe(
        v.boolean(),
        v.description('Triggers notification when uploading new files to this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_user_actions: v.pipe(
        v.boolean(),
        v.description('Trigger notification on notification user actions?'),
        v.metadata({ examples: [true] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('Folder path to notify on'),
        v.metadata({ examples: ['path'] }),
      ),
      recursive: v.pipe(
        v.boolean(),
        v.description('Enable notifications for each subfolder in this path'),
        v.metadata({ examples: [true] }),
      ),
      send_interval: v.pipe(
        v.picklist(['five_minutes', 'fifteen_minutes', 'hourly', 'daily']),
        v.description('The time interval that notifications are aggregated to'),
        v.metadata({ examples: ['fifteen_minutes'] }),
      ),
      suppressed_email: v.pipe(
        v.boolean(),
        v.description(
          'If true, it means that the recipient at this user\'s email address has manually unsubscribed from all emails, or had their email "hard bounce", which means that we are unable to send mail to this user\'s current email address. Notifications will resume if the user changes their email address.',
        ),
        v.metadata({ examples: [true] }),
      ),
      trigger_by_share_recipients: v.pipe(
        v.boolean(),
        v.description('Notify when actions are performed by a share recipient?'),
        v.metadata({ examples: [true] }),
      ),
      triggering_filenames: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [['*.jpg', 'notify_file.txt']] }))),
        v.description('Array of filenames (possibly with wildcards) to match for action path'),
        v.metadata({ examples: [['*.jpg', 'notify_file.txt']] }),
      ),
      triggering_group_ids: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [[1]] }),
          ),
        ),
        v.description('Only notify on actions made by a member of one of the specified groups'),
        v.metadata({ examples: [[1]] }),
      ),
      triggering_user_ids: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [[1]] }),
          ),
        ),
        v.description('Only notify on actions made one of the specified users'),
        v.metadata({ examples: [[1]] }),
      ),
      unsubscribed: v.pipe(
        v.boolean(),
        v.description('Is the user unsubscribed from this notification?'),
        v.metadata({ examples: [true] }),
      ),
      unsubscribed_reason: v.pipe(
        v.picklist(['none', 'unsubscribe_link_clicked', 'mail_bounced', 'mail_marked_as_spam']),
        v.description('The reason that the user unsubscribed'),
        v.metadata({ examples: ['example'] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Notification user ID'),
        v.metadata({ examples: [1] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('Notification username'),
        v.metadata({ examples: ['User'] }),
      ),
    }),
  ),
  v.description('List Notifications'),
)

export type NotificationEntity = v.InferOutput<typeof NotificationEntitySchema>

export const PermissionEntitySchema = v.pipe(
  v.partial(
    v.object({
      group_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Group ID'),
        v.metadata({ examples: [0] }),
      ),
      group_name: v.pipe(
        v.string(),
        v.description('Group name if applicable'),
        v.metadata({ examples: ['example'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Permission ID'),
        v.metadata({ examples: [1] }),
      ),
      path: v.pipe(v.string(), v.description('Folder path'), v.metadata({ examples: ['example'] })),
      permission: v.pipe(
        v.picklist(['full', 'readonly', 'writeonly', 'list', 'history', 'admin', 'bundle']),
        v.description('Permission type'),
        v.metadata({ examples: ['full'] }),
      ),
      recursive: v.pipe(
        v.boolean(),
        v.description('Does this permission apply to subfolders?'),
        v.metadata({ examples: [true] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('User ID'),
        v.metadata({ examples: [1] }),
      ),
      username: v.pipe(
        v.string(),
        v.description("User's username"),
        v.metadata({ examples: ['Sser'] }),
      ),
    }),
  ),
  v.description('List Permissions'),
)

export type PermissionEntity = v.InferOutput<typeof PermissionEntitySchema>

export const PriorityEntitySchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(
        v.string(),
        v.description('The priority color'),
        v.metadata({ examples: ['pink'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('The path corresponding to the priority color'),
        v.metadata({ examples: ['foo/bar'] }),
      ),
    }),
  ),
  v.description('List Priorities'),
)

export type PriorityEntity = v.InferOutput<typeof PriorityEntitySchema>

export const ProjectEntitySchema = v.pipe(
  v.partial(
    v.object({
      global_access: v.pipe(
        v.picklist(['none', 'anyone_with_read', 'anyone_with_full']),
        v.description('Global access settings'),
        v.metadata({ examples: ['none'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Project ID'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List Projects'),
)

export type ProjectEntity = v.InferOutput<typeof ProjectEntitySchema>

export const PublicIpAddressEntitySchema = v.pipe(
  v.partial(
    v.object({
      ftp_enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      ip_address: v.pipe(
        v.string(),
        v.description('The public IP address.'),
        v.metadata({ examples: ['1.1.1.1'] }),
      ),
      server_name: v.pipe(
        v.string(),
        v.description('The name of the frontend server.'),
        v.metadata({ examples: ['server-1'] }),
      ),
      sftp_enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
  v.description('List all possible public IP addresses'),
)

export type PublicIpAddressEntity = v.InferOutput<typeof PublicIpAddressEntitySchema>

export const PublicKeyEntitySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Public key created at date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description('Public key fingerprint'),
        v.metadata({ examples: ['43:51:43:a1:b5:fc:8b:b7:0a:3a:a9:b1:0f:66:73:a8'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Public key ID'),
        v.metadata({ examples: [1] }),
      ),
      title: v.pipe(
        v.string(),
        v.description('Public key title'),
        v.metadata({ examples: ['My public key'] }),
      ),
    }),
  ),
  v.description('List Public Keys'),
)

export type PublicKeyEntity = v.InferOutput<typeof PublicKeyEntitySchema>

export const RemoteBandwidthSnapshotEntitySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Site bandwidth ID'),
        v.metadata({ examples: [1] }),
      ),
      logged_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the site bandwidth report was logged'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      remote_server_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of related Remote Server'),
        v.metadata({ examples: [1] }),
      ),
      sync_bytes_received: v.pipe(
        v.number(),
        v.description('Site sync bandwidth report bytes received'),
        v.metadata({ examples: [1] }),
      ),
      sync_bytes_sent: v.pipe(
        v.number(),
        v.description('Site sync bandwidth report bytes sent'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List Remote Bandwidth Snapshots'),
)

export type RemoteBandwidthSnapshotEntity = v.InferOutput<
  typeof RemoteBandwidthSnapshotEntitySchema
>

export const RemoteServerConfigurationFileEntitySchema = v.pipe(
  v.partial(
    v.object({
      api_token: v.pipe(
        v.string(),
        v.description('Files Agent API Token'),
        v.metadata({ examples: ['example'] }),
      ),
      config_version: v.pipe(
        v.string(),
        v.description('agent config version'),
        v.metadata({ examples: ['example'] }),
      ),
      hostname: v.pipe(v.string(), v.metadata({ examples: ['example'] })),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Agent ID'),
        v.metadata({ examples: [1] }),
      ),
      permission_set: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['full'] })),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Incoming port for files agent connections'),
        v.metadata({ examples: [1] }),
      ),
      private_key: v.pipe(
        v.string(),
        v.description('private key'),
        v.metadata({ examples: ['example'] }),
      ),
      public_key: v.pipe(
        v.string(),
        v.description('public key'),
        v.metadata({ examples: ['example'] }),
      ),
      root: v.pipe(
        v.string(),
        v.description('Agent local root path'),
        v.metadata({ examples: ['example'] }),
      ),
      server_host_key: v.pipe(v.string(), v.metadata({ examples: ['example'] })),
      status: v.pipe(
        v.string(),
        v.description('either running or shutdown'),
        v.metadata({ examples: ['example'] }),
      ),
      subdomain: v.pipe(v.string(), v.metadata({ examples: ['example'] })),
    }),
  ),
  v.description(
    'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
  ),
)

export type RemoteServerConfigurationFileEntity = v.InferOutput<
  typeof RemoteServerConfigurationFileEntitySchema
>

export const RemoteServerEntitySchema = v.pipe(
  v.partial(
    v.object({
      auth_account_name: v.pipe(
        v.string(),
        v.description('Describes the authorized account'),
        v.metadata({ examples: ['me@example.com'] }),
      ),
      auth_setup_link: v.pipe(
        v.string(),
        v.description('Returns link to login with an Oauth provider'),
        v.metadata({ examples: ['auth/:provider'] }),
      ),
      auth_status: v.pipe(
        v.picklist(['not_applicable', 'in_setup', 'complete', 'reauthenticate']),
        v.description('Either `in_setup` or `complete`'),
        v.metadata({ examples: ['in_setup'] }),
      ),
      authentication_method: v.pipe(
        v.string(),
        v.description('Type of authentication method'),
        v.metadata({ examples: ['password'] }),
      ),
      aws_access_key: v.pipe(
        v.string(),
        v.description('AWS Access Key.'),
        v.metadata({ examples: ['example'] }),
      ),
      azure_blob_storage_account: v.pipe(
        v.string(),
        v.description('Azure Blob Storage Account name'),
        v.metadata({ examples: ['storage-account-name'] }),
      ),
      azure_blob_storage_container: v.pipe(
        v.string(),
        v.description('Azure Blob Storage Container name'),
        v.metadata({ examples: ['container-name'] }),
      ),
      azure_blob_storage_sas_token: v.pipe(
        v.string(),
        v.description('Shared Access Signature (SAS) token'),
        v.metadata({ examples: ['storage-sas-token'] }),
      ),
      azure_files_storage_account: v.pipe(
        v.string(),
        v.description('Azure File Storage Account name'),
        v.metadata({ examples: ['storage-account-name'] }),
      ),
      azure_files_storage_sas_token: v.pipe(
        v.string(),
        v.description('Shared Access Signature (SAS) token'),
        v.metadata({ examples: ['storage-sas-token'] }),
      ),
      azure_files_storage_share_name: v.pipe(
        v.string(),
        v.description('Azure File Storage Share name'),
        v.metadata({ examples: ['share-name'] }),
      ),
      backblaze_b2_bucket: v.pipe(
        v.string(),
        v.description('Backblaze B2 Cloud Storage Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      backblaze_b2_s3_endpoint: v.pipe(
        v.string(),
        v.description('Backblaze B2 Cloud Storage S3 Endpoint'),
        v.metadata({ examples: ['s3.us-west-001.backblazeb2.com'] }),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description(
          'If true, this server has been disabled due to failures.  Make any change or set disabled to false to clear this flag.',
        ),
        v.metadata({ examples: [true] }),
      ),
      enable_dedicated_ips: v.pipe(
        v.boolean(),
        v.description('`true` if remote server only accepts connections from dedicated IPs'),
        v.metadata({ examples: [true] }),
      ),
      filebase_access_key: v.pipe(
        v.string(),
        v.description('Filebase Access Key.'),
        v.metadata({ examples: ['example'] }),
      ),
      filebase_bucket: v.pipe(
        v.string(),
        v.description('Filebase Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      files_agent_api_token: v.pipe(
        v.string(),
        v.description('Files Agent API Token'),
        v.metadata({ examples: ['example'] }),
      ),
      files_agent_permission_set: v.pipe(
        v.picklist(['read_write', 'read_only', 'write_only']),
        v.description('Local permissions for files agent. read_only, write_only, or read_write'),
        v.metadata({ examples: ['read_write'] }),
      ),
      files_agent_root: v.pipe(
        v.string(),
        v.description('Agent local root path'),
        v.metadata({ examples: ['example'] }),
      ),
      google_cloud_storage_bucket: v.pipe(
        v.string(),
        v.description('Google Cloud Storage bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      google_cloud_storage_project_id: v.pipe(
        v.string(),
        v.description('Google Cloud Project ID'),
        v.metadata({ examples: ['my-project'] }),
      ),
      hostname: v.pipe(
        v.string(),
        v.description('Hostname or IP address'),
        v.metadata({ examples: ['remote-server.com'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Remote server ID'),
        v.metadata({ examples: [1] }),
      ),
      max_connections: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        ),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Internal name for your reference'),
        v.metadata({ examples: ['My Remote server'] }),
      ),
      one_drive_account_type: v.pipe(
        v.picklist(['personal', 'business_other']),
        v.description('Either personal or business_other account types'),
        v.metadata({ examples: ['personal'] }),
      ),
      pin_to_site_region: v.pipe(
        v.boolean(),
        v.description(
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        ),
        v.metadata({ examples: [true] }),
      ),
      pinned_region: v.pipe(
        v.string(),
        v.description(
          'If set, all communciations with this remote server are made through the provided region.',
        ),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Port for remote server.  Not needed for S3.'),
        v.metadata({ examples: [1] }),
      ),
      rackspace_container: v.pipe(
        v.string(),
        v.description('The name of the container (top level directory) where files will sync.'),
        v.metadata({ examples: ['my-container'] }),
      ),
      rackspace_region: v.pipe(
        v.string(),
        v.description(
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        ),
        v.metadata({ examples: ['dfw'] }),
      ),
      rackspace_username: v.pipe(
        v.string(),
        v.description('Rackspace username used to login to the Rackspace Cloud Control Panel.'),
        v.metadata({ examples: ['rackspaceuser'] }),
      ),
      remote_home_path: v.pipe(
        v.string(),
        v.description('Initial home folder on remote server'),
        v.metadata({ examples: ['/home/user1'] }),
      ),
      s3_bucket: v.pipe(
        v.string(),
        v.description('S3 bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      s3_compatible_access_key: v.pipe(
        v.string(),
        v.description('S3-compatible Access Key.'),
        v.metadata({ examples: ['example'] }),
      ),
      s3_compatible_bucket: v.pipe(
        v.string(),
        v.description('S3-compatible Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      s3_compatible_endpoint: v.pipe(
        v.string(),
        v.description('S3-compatible endpoint'),
        v.metadata({ examples: ['mys3platform.com'] }),
      ),
      s3_compatible_region: v.pipe(
        v.string(),
        v.description('S3-compatible endpoint'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      s3_region: v.pipe(
        v.string(),
        v.description('S3 region'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      server_certificate: v.pipe(
        v.picklist(['require_match', 'allow_any']),
        v.description('Remote server certificate'),
        v.metadata({ examples: ['require_match'] }),
      ),
      server_host_key: v.pipe(
        v.string(),
        v.description(
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        ),
        v.metadata({ examples: ['[public key]'] }),
      ),
      server_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Remote server type.'),
        v.metadata({ examples: ['s3'] }),
      ),
      ssl: v.pipe(
        v.picklist(['if_available', 'require', 'require_implicit', 'never']),
        v.description('Should we require SSL?'),
        v.metadata({ examples: ['if_available'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('Remote server username.  Not needed for S3 buckets.'),
        v.metadata({ examples: ['user'] }),
      ),
      wasabi_access_key: v.pipe(
        v.string(),
        v.description('Wasabi access key.'),
        v.metadata({ examples: ['example'] }),
      ),
      wasabi_bucket: v.pipe(
        v.string(),
        v.description('Wasabi Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      wasabi_region: v.pipe(
        v.string(),
        v.description('Wasabi region'),
        v.metadata({ examples: ['us-west-1'] }),
      ),
    }),
  ),
  v.description('Create Remote Server'),
)

export type RemoteServerEntity = v.InferOutput<typeof RemoteServerEntitySchema>

export const RequestEntitySchema = v.pipe(
  v.partial(
    v.object({
      automation_id: v.pipe(
        v.string(),
        v.description('ID of automation that created request'),
        v.metadata({ examples: ['example'] }),
      ),
      destination: v.pipe(
        v.string(),
        v.description('Destination filename'),
        v.metadata({ examples: ['example'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Request ID'),
        v.metadata({ examples: [1] }),
      ),
      path: v.pipe(v.string(), v.description('Folder path'), v.metadata({ examples: ['example'] })),
      source: v.pipe(
        v.string(),
        v.description('Source filename, if applicable'),
        v.metadata({ examples: ['example'] }),
      ),
      user_display_name: v.pipe(
        v.string(),
        v.description('User making the request (if applicable)'),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('List Requests'),
)

export type RequestEntity = v.InferOutput<typeof RequestEntitySchema>

export const SessionEntitySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Session ID'),
        v.metadata({ examples: ['60525f92e859c4c3d74cb02fd176b1525901b525'] }),
      ),
      language: v.pipe(
        v.string(),
        v.description('Session language'),
        v.metadata({ examples: ['en'] }),
      ),
      read_only: v.pipe(
        v.boolean(),
        v.description('Is this session read only?'),
        v.metadata({ examples: [true] }),
      ),
      sftp_insecure_ciphers: v.pipe(
        v.boolean(),
        v.description(
          'Are insecure SFTP ciphers allowed for this user? (If this is set to true, the site administrator has signaled that it is ok to use less secure SSH ciphers for this user.)',
        ),
      ),
    }),
  ),
  v.description('Create user session (log in)'),
)

export type SessionEntity = v.InferOutput<typeof SessionEntitySchema>

export const SettingsChangeEntitySchema = v.pipe(
  v.partial(
    v.object({
      changes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [['example']] }))),
        v.description('Markdown-formatted change messages.'),
        v.metadata({ examples: [['example']] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time this change was made'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The user id responsible for this change'),
        v.metadata({ examples: [1] }),
      ),
      user_is_files_support: v.pipe(
        v.boolean(),
        v.description('true if this change was performed by Files.com support.'),
      ),
      username: v.pipe(
        v.string(),
        v.description('The username of the user responsible for this change'),
        v.metadata({ examples: ['some_user'] }),
      ),
    }),
  ),
  v.description('List Settings Changes'),
)

export type SettingsChangeEntity = v.InferOutput<typeof SettingsChangeEntitySchema>

export const SftpHostKeyEntitySchema = v.pipe(
  v.partial(
    v.object({
      fingerprint_md5: v.pipe(
        v.string(),
        v.description('MD5 Fingerpint of the public key'),
        v.metadata({ examples: ['example'] }),
      ),
      fingerprint_sha256: v.pipe(
        v.string(),
        v.description('SHA256 Fingerpint of the public key'),
        v.metadata({ examples: ['example'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Sftp Host Key ID'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The friendly name of this SFTP Host Key.'),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  v.description('Create Sftp Host Key'),
)

export type SftpHostKeyEntity = v.InferOutput<typeof SftpHostKeyEntitySchema>

export const UserEntitySchema = v.pipe(
  v.partial(
    v.object({
      active_2fa: v.pipe(
        v.boolean(),
        v.description('Is 2fa active for the user?'),
        v.metadata({ examples: [true] }),
      ),
      admin_group_ids: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [[1]] }),
          ),
        ),
        v.description('List of group IDs of which this user is an administrator'),
        v.metadata({ examples: [[1]] }),
      ),
      allowed_ips: v.pipe(
        v.string(),
        v.description('A list of allowed IPs if applicable.  Newline delimited'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      api_keys_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of api keys associated with this user'),
        v.metadata({ examples: [1] }),
      ),
      attachments_permission: v.pipe(
        v.boolean(),
        v.description(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
        v.metadata({ examples: [true] }),
      ),
      authenticate_until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Scheduled Date/Time at which user will be deactivated'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      authentication_method: v.pipe(
        v.picklist([
          'password',
          'unused_former_ldap',
          'sso',
          'none',
          'email_signup',
          'password_with_imported_hash',
        ]),
        v.description('How is this user authenticated?'),
        v.metadata({ examples: ['password'] }),
      ),
      avatar_url: v.pipe(
        v.string(),
        v.description("URL holding the user's avatar"),
        v.metadata({ examples: ['example'] }),
      ),
      billing_permission: v.pipe(
        v.boolean(),
        v.description(
          'Allow this user to perform operations on the account, payments, and invoices?',
        ),
      ),
      bypass_inactive_disable: v.pipe(
        v.boolean(),
        v.description('Exempt this user from being disabled based on inactivity?'),
      ),
      bypass_site_allowed_ips: v.pipe(
        v.boolean(),
        v.description('Allow this user to skip site-wide IP blacklists?'),
      ),
      company: v.pipe(
        v.string(),
        v.description("User's company"),
        v.metadata({ examples: ['ACME Corp.'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this user was created'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      dav_permission: v.pipe(
        v.boolean(),
        v.description('Can the user connect with WebDAV?'),
        v.metadata({ examples: [true] }),
      ),
      days_remaining_until_password_expire: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days remaining until password expires'),
        v.metadata({ examples: [1] }),
      ),
      disabled: v.pipe(
        v.boolean(),
        v.description(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
        v.metadata({ examples: [true] }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('User email address'),
        v.metadata({ examples: ['example'] }),
      ),
      externally_managed: v.pipe(
        v.boolean(),
        v.description('Is this user managed by a SsoStrategy?'),
        v.metadata({ examples: [true] }),
      ),
      first_login_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's first login time"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      ftp_permission: v.pipe(
        v.boolean(),
        v.description('Can the user access with FTP/FTPS?'),
        v.metadata({ examples: [true] }),
      ),
      group_ids: v.pipe(
        v.string(),
        v.description('Comma-separated list of group IDs of which this user is a member'),
        v.metadata({ examples: ['example'] }),
      ),
      header_text: v.pipe(
        v.string(),
        v.description('Text to display to the user in the header of the UI'),
        v.metadata({ examples: ['User-specific message.'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('User ID'),
        v.metadata({ examples: [1] }),
      ),
      language: v.pipe(
        v.string(),
        v.description('Preferred language'),
        v.metadata({ examples: ['en'] }),
      ),
      last_active_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "User's most recent activity time, which is the latest of most recent login, most recent API use, enablement, or creation",
        ),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      last_api_use_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's most recent API use time"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      last_dav_login_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's most recent login time via WebDAV"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      last_desktop_login_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's most recent login time via Desktop app"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      last_ftp_login_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's most recent login time via FTP"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      last_login_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's most recent login time via any protocol"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      last_protocol_cipher: v.pipe(
        v.string(),
        v.description('The most recent protocol and cipher used'),
        v.metadata({ examples: ['example'] }),
      ),
      last_restapi_login_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's most recent login time via Rest API"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      last_sftp_login_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's most recent login time via SFTP"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      last_web_login_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("User's most recent login time via web"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      lockout_expires: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Time in the future that the user will no longer be locked out if applicable',
        ),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("User's full name"),
        v.metadata({ examples: ['John Doe'] }),
      ),
      notes: v.pipe(
        v.string(),
        v.description('Any internal notes on the user'),
        v.metadata({ examples: ['Internal notes on this user.'] }),
      ),
      notification_daily_send_time: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
        v.metadata({ examples: [18] }),
      ),
      office_integration_enabled: v.pipe(
        v.boolean(),
        v.description('Enable integration with Office for the web?'),
        v.metadata({ examples: [true] }),
      ),
      password_expire_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Password expiration datetime'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      password_expired: v.pipe(
        v.boolean(),
        v.description("Is user's password expired?"),
        v.metadata({ examples: [true] }),
      ),
      password_set_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Last time the user's password was set"),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      password_validity_days: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days to allow user to use the same password'),
        v.metadata({ examples: [1] }),
      ),
      public_keys_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of public keys associated with this user'),
        v.metadata({ examples: [1] }),
      ),
      receive_admin_alerts: v.pipe(
        v.boolean(),
        v.description(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
        v.metadata({ examples: [true] }),
      ),
      require_2fa: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('2FA required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      require_password_change: v.pipe(
        v.boolean(),
        v.description('Is a password change required upon next user login?'),
        v.metadata({ examples: [true] }),
      ),
      restapi_permission: v.pipe(
        v.boolean(),
        v.description('Can this user access the REST API?'),
        v.metadata({ examples: [true] }),
      ),
      self_managed: v.pipe(
        v.boolean(),
        v.description("Does this user manage it's own credentials or is it a shared/bot user?"),
        v.metadata({ examples: [true] }),
      ),
      sftp_permission: v.pipe(
        v.boolean(),
        v.description('Can the user access with SFTP?'),
        v.metadata({ examples: [true] }),
      ),
      site_admin: v.pipe(
        v.boolean(),
        v.description('Is the user an administrator for this site?'),
        v.metadata({ examples: [true] }),
      ),
      skip_welcome_screen: v.pipe(
        v.boolean(),
        v.description('Skip Welcome page in the UI?'),
        v.metadata({ examples: [true] }),
      ),
      ssl_required: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('SSL required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      sso_strategy_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('SSO (Single Sign On) strategy ID for the user, if applicable.'),
        v.metadata({ examples: [1] }),
      ),
      subscribe_to_newsletter: v.pipe(
        v.boolean(),
        v.description('Is the user subscribed to the newsletter?'),
        v.metadata({ examples: [true] }),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('User time zone'),
        v.metadata({ examples: ['Pacific Time (US & Canada)'] }),
      ),
      type_of_2fa: v.pipe(
        v.string(),
        v.description(
          'Type(s) of 2FA methods in use.  Will be either `sms`, `totp`, `u2f`, `yubi`, or multiple values sorted alphabetically and joined by an underscore.',
        ),
        v.metadata({ examples: ['yubi'] }),
      ),
      user_root: v.pipe(
        v.string(),
        v.description(
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description("User's username"),
        v.metadata({ examples: ['user'] }),
      ),
    }),
  ),
  v.description('Create User'),
)

export type UserEntity = v.InferOutput<typeof UserEntitySchema>

export const SiteEntitySchema = v.pipe(
  v.partial(
    v.object({
      active_sftp_host_key_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Id of the currently selected custom SFTP Host Key'),
        v.metadata({ examples: [1] }),
      ),
      admin_user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('User ID for the main site administrator'),
        v.metadata({ examples: [1] }),
      ),
      allow_bundle_names: v.pipe(
        v.boolean(),
        v.description('Are manual Bundle names allowed?'),
        v.metadata({ examples: [true] }),
      ),
      allowed_2fa_method_bypass_for_ftp_sftp_dav: v.pipe(
        v.boolean(),
        v.description(
          'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
        ),
        v.metadata({ examples: [true] }),
      ),
      allowed_2fa_method_sms: v.pipe(
        v.boolean(),
        v.description('Is SMS two factor authentication allowed?'),
        v.metadata({ examples: [true] }),
      ),
      allowed_2fa_method_totp: v.pipe(
        v.boolean(),
        v.description('Is TOTP two factor authentication allowed?'),
        v.metadata({ examples: [true] }),
      ),
      allowed_2fa_method_u2f: v.pipe(
        v.boolean(),
        v.description('Is U2F two factor authentication allowed?'),
        v.metadata({ examples: [true] }),
      ),
      allowed_2fa_method_webauthn: v.pipe(
        v.boolean(),
        v.description('Is WebAuthn two factor authentication allowed?'),
        v.metadata({ examples: [true] }),
      ),
      allowed_2fa_method_yubi: v.pipe(
        v.boolean(),
        v.description('Is yubikey two factor authentication allowed?'),
        v.metadata({ examples: [true] }),
      ),
      allowed_countries: v.pipe(
        v.string(),
        v.description('Comma seperated list of allowed Country codes'),
        v.metadata({ examples: ['US,DE'] }),
      ),
      allowed_ips: v.pipe(
        v.string(),
        v.description('List of allowed IP addresses'),
        v.metadata({ examples: ['example'] }),
      ),
      ask_about_overwrites: v.pipe(
        v.boolean(),
        v.description(
          'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
        ),
        v.metadata({ examples: [true] }),
      ),
      bundle_activity_notifications: v.pipe(
        v.picklist(['never', 'always', 'per_bundle_setting']),
        v.description('Do Bundle owners receive activity notifications?'),
        v.metadata({ examples: ['never'] }),
      ),
      bundle_expiration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Site-wide Bundle expiration in days'),
        v.metadata({ examples: [1] }),
      ),
      bundle_password_required: v.pipe(
        v.boolean(),
        v.description('Do Bundles require password protection?'),
        v.metadata({ examples: [true] }),
      ),
      bundle_registration_notifications: v.pipe(
        v.picklist(['never', 'always', 'per_bundle_setting']),
        v.description('Do Bundle owners receive registration notification?'),
        v.metadata({ examples: ['never'] }),
      ),
      bundle_require_share_recipient: v.pipe(
        v.boolean(),
        v.description('Do Bundles require recipients for sharing?'),
        v.metadata({ examples: [true] }),
      ),
      bundle_upload_receipt_notifications: v.pipe(
        v.picklist(['never', 'always', 'per_bundle_setting']),
        v.description('Do Bundle uploaders receive upload confirmation notifications?'),
        v.metadata({ examples: ['never'] }),
      ),
      bundle_watermark_attachment: ImageEntitySchema,
      bundle_watermark_value: v.pipe(
        v.object({}),
        v.description(
          'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
        ),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      color2_left: v.pipe(
        v.string(),
        v.description('Page link and button color'),
        v.metadata({ examples: ['#0066a7'] }),
      ),
      color2_link: v.pipe(
        v.string(),
        v.description('Top bar link color'),
        v.metadata({ examples: ['#d34f5d'] }),
      ),
      color2_text: v.pipe(
        v.string(),
        v.description('Page link and button color'),
        v.metadata({ examples: ['#0066a7'] }),
      ),
      color2_top: v.pipe(
        v.string(),
        v.description('Top bar background color'),
        v.metadata({ examples: ['#000000'] }),
      ),
      color2_top_text: v.pipe(
        v.string(),
        v.description('Top bar text color'),
        v.metadata({ examples: ['#ffffff'] }),
      ),
      contact_name: v.pipe(
        v.string(),
        v.description('Site main contact name'),
        v.metadata({ examples: ['John Doe'] }),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this site was created'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('Preferred currency'),
        v.metadata({ examples: ['USD'] }),
      ),
      custom_namespace: v.pipe(
        v.boolean(),
        v.description('Is this site using a custom namespace for users?'),
        v.metadata({ examples: [true] }),
      ),
      days_to_retain_backups: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days to keep deleted files'),
        v.metadata({ examples: [30] }),
      ),
      default_time_zone: v.pipe(
        v.string(),
        v.description('Site default time zone'),
        v.metadata({ examples: ['Pacific Time (US & Canada)'] }),
      ),
      desktop_app: v.pipe(
        v.boolean(),
        v.description('Is the desktop app enabled?'),
        v.metadata({ examples: [true] }),
      ),
      desktop_app_session_ip_pinning: v.pipe(
        v.boolean(),
        v.description('Is desktop app session IP pinning enabled?'),
        v.metadata({ examples: [true] }),
      ),
      desktop_app_session_lifetime: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Desktop app session lifetime (in hours)'),
        v.metadata({ examples: [1] }),
      ),
      disable_files_certificate_generation: v.pipe(
        v.boolean(),
        v.description(
          'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
        ),
        v.metadata({ examples: [true] }),
      ),
      disable_notifications: v.pipe(
        v.boolean(),
        v.description('Are notifications disabled?'),
        v.metadata({ examples: [true] }),
      ),
      disable_password_reset: v.pipe(
        v.boolean(),
        v.description('Is password reset disabled?'),
        v.metadata({ examples: [true] }),
      ),
      disable_users_from_inactivity_period_days: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'If greater than zero, users will unable to login if they do not show activity within this number of days.',
        ),
        v.metadata({ examples: [1] }),
      ),
      disallowed_countries: v.pipe(
        v.string(),
        v.description('Comma seperated list of disallowed Country codes'),
        v.metadata({ examples: ['US,DE'] }),
      ),
      domain: v.pipe(
        v.string(),
        v.description('Custom domain'),
        v.metadata({ examples: ['my-custom-domain.com'] }),
      ),
      domain_hsts_header: v.pipe(
        v.boolean(),
        v.description(
          'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
        ),
        v.metadata({ examples: [true] }),
      ),
      domain_letsencrypt_chain: v.pipe(
        v.picklist(['default', 'isrg_root_x1', 'dst_root_ca_x3']),
        v.description('Letsencrypt chain to use when registering SSL Certificate for domain.'),
        v.metadata({ examples: ['example'] }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Main email for this site'),
        v.metadata({ examples: ['example'] }),
      ),
      folder_permissions_groups_only: v.pipe(
        v.boolean(),
        v.description(
          'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
        ),
        v.metadata({ examples: [true] }),
      ),
      ftp_enabled: v.pipe(
        v.boolean(),
        v.description('Is FTP enabled?'),
        v.metadata({ examples: [true] }),
      ),
      hipaa: v.pipe(
        v.boolean(),
        v.description('Is there a signed HIPAA BAA between Files.com and this site?'),
        v.metadata({ examples: [true] }),
      ),
      icon128: ImageEntitySchema,
      icon16: ImageEntitySchema,
      icon32: ImageEntitySchema,
      icon48: ImageEntitySchema,
      immutable_files_set_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Can files be modified?'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      include_password_in_welcome_email: v.pipe(
        v.boolean(),
        v.description('Include password in emails to new users?'),
        v.metadata({ examples: [true] }),
      ),
      language: v.pipe(
        v.string(),
        v.description('Site default language'),
        v.metadata({ examples: ['en'] }),
      ),
      ldap_base_dn: v.pipe(
        v.string(),
        v.description('Base DN for looking up users in LDAP server'),
        v.metadata({ examples: ['example'] }),
      ),
      ldap_domain: v.pipe(
        v.string(),
        v.description('Domain name that will be appended to usernames'),
        v.metadata({ examples: ['mysite.com'] }),
      ),
      ldap_enabled: v.pipe(
        v.boolean(),
        v.description('Main LDAP setting: is LDAP enabled?'),
        v.metadata({ examples: [true] }),
      ),
      ldap_group_action: v.pipe(
        v.string(),
        v.description('Should we sync groups from LDAP server?'),
        v.metadata({ examples: ['disabled'] }),
      ),
      ldap_group_exclusion: v.pipe(
        v.string(),
        v.description(
          'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      ldap_group_inclusion: v.pipe(
        v.string(),
        v.description(
          'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      ldap_host: v.pipe(
        v.string(),
        v.description('LDAP host'),
        v.metadata({ examples: ['ldap.site.com'] }),
      ),
      ldap_host_2: v.pipe(
        v.string(),
        v.description('LDAP backup host'),
        v.metadata({ examples: ['ldap2.site.com'] }),
      ),
      ldap_host_3: v.pipe(
        v.string(),
        v.description('LDAP backup host'),
        v.metadata({ examples: ['ldap3.site.com'] }),
      ),
      ldap_port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('LDAP port'),
        v.metadata({ examples: [1] }),
      ),
      ldap_secure: v.pipe(
        v.boolean(),
        v.description('Use secure LDAP?'),
        v.metadata({ examples: [true] }),
      ),
      ldap_type: v.pipe(
        v.string(),
        v.description('LDAP type'),
        v.metadata({ examples: ['open_ldap'] }),
      ),
      ldap_user_action: v.pipe(
        v.string(),
        v.description('Should we sync users from LDAP server?'),
        v.metadata({ examples: ['disabled'] }),
      ),
      ldap_user_include_groups: v.pipe(
        v.string(),
        v.description(
          'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      ldap_username: v.pipe(
        v.string(),
        v.description('Username for signing in to LDAP server.'),
        v.metadata({ examples: ['[ldap username]'] }),
      ),
      ldap_username_field: v.pipe(
        v.string(),
        v.description('LDAP username field'),
        v.metadata({ examples: ['sAMAccountName'] }),
      ),
      login_help_text: v.pipe(
        v.string(),
        v.description('Login help text'),
        v.metadata({ examples: ['Login page help text.'] }),
      ),
      logo: ImageEntitySchema,
      max_prior_passwords: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of prior passwords to disallow'),
        v.metadata({ examples: [1] }),
      ),
      mobile_app: v.pipe(
        v.boolean(),
        v.description('Is the mobile app enabled?'),
        v.metadata({ examples: [true] }),
      ),
      mobile_app_session_ip_pinning: v.pipe(
        v.boolean(),
        v.description('Is mobile app session IP pinning enabled?'),
        v.metadata({ examples: [true] }),
      ),
      mobile_app_session_lifetime: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Mobile app session lifetime (in hours)'),
        v.metadata({ examples: [1] }),
      ),
      motd_text: v.pipe(
        v.string(),
        v.description('A message to show users when they connect via FTP or SFTP.'),
        v.metadata({ examples: ['example'] }),
      ),
      motd_use_for_ftp: v.pipe(
        v.boolean(),
        v.description('Show message to users connecting via FTP'),
        v.metadata({ examples: [true] }),
      ),
      motd_use_for_sftp: v.pipe(
        v.boolean(),
        v.description('Show message to users connecting via SFTP'),
        v.metadata({ examples: [true] }),
      ),
      name: v.pipe(v.string(), v.description('Site name'), v.metadata({ examples: ['My Site'] })),
      next_billing_amount: v.pipe(
        v.number(),
        v.description('Next billing amount'),
        v.metadata({ examples: [1] }),
      ),
      next_billing_date: v.pipe(
        v.string(),
        v.description('Next billing date'),
        v.metadata({ examples: ['Apr 20'] }),
      ),
      non_sso_groups_allowed: v.pipe(
        v.boolean(),
        v.description(
          'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
        ),
        v.metadata({ examples: [true] }),
      ),
      non_sso_users_allowed: v.pipe(
        v.boolean(),
        v.description(
          'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
        ),
        v.metadata({ examples: [true] }),
      ),
      office_integration_available: v.pipe(
        v.boolean(),
        v.description('Allow users to use Office for the web?'),
        v.metadata({ examples: [true] }),
      ),
      office_integration_type: v.pipe(
        v.picklist(['only_office', 'office_365', 'disabled']),
        v.description(
          'Office integration application used to edit and view the MS Office documents',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      oncehub_link: v.pipe(
        v.string(),
        v.description('Link to scheduling a meeting with our Sales team'),
        v.metadata({ examples: ['https://go.oncehub.com/files'] }),
      ),
      opt_out_global: v.pipe(
        v.boolean(),
        v.description('Use servers in the USA only?'),
        v.metadata({ examples: [true] }),
      ),
      overage_notified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last time the site was notified about an overage'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      overage_notify: v.pipe(
        v.boolean(),
        v.description('Notify site email of overages?'),
        v.metadata({ examples: [true] }),
      ),
      overdue: v.pipe(
        v.boolean(),
        v.description("Is this site's billing overdue?"),
        v.metadata({ examples: [true] }),
      ),
      password_min_length: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Shortest password length for users'),
        v.metadata({ examples: [1] }),
      ),
      password_require_letter: v.pipe(
        v.boolean(),
        v.description('Require a letter in passwords?'),
        v.metadata({ examples: [true] }),
      ),
      password_require_mixed: v.pipe(
        v.boolean(),
        v.description('Require lower and upper case letters in passwords?'),
        v.metadata({ examples: [true] }),
      ),
      password_require_number: v.pipe(
        v.boolean(),
        v.description('Require a number in passwords?'),
        v.metadata({ examples: [true] }),
      ),
      password_require_special: v.pipe(
        v.boolean(),
        v.description('Require special characters in password?'),
        v.metadata({ examples: [true] }),
      ),
      password_require_unbreached: v.pipe(
        v.boolean(),
        v.description(
          'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
        ),
        v.metadata({ examples: [true] }),
      ),
      password_requirements_apply_to_bundles: v.pipe(
        v.boolean(),
        v.description(
          "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
        ),
        v.metadata({ examples: [true] }),
      ),
      password_validity_days: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days password is valid'),
        v.metadata({ examples: [1] }),
      ),
      phone: v.pipe(
        v.string(),
        v.description('Site phone number'),
        v.metadata({ examples: ['555-555-5555'] }),
      ),
      pin_all_remote_servers_to_site_region: v.pipe(
        v.boolean(),
        v.description(
          'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
        ),
        v.metadata({ examples: [true] }),
      ),
      reply_to_email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Reply-to email for this site'),
        v.metadata({ examples: ['example'] }),
      ),
      require_2fa: v.pipe(
        v.boolean(),
        v.description('Require two-factor authentication for all users?'),
        v.metadata({ examples: [true] }),
      ),
      require_2fa_stop_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'If set, requirement for two-factor authentication has been scheduled to end on this date-time.',
        ),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      require_2fa_user_type: v.pipe(
        v.picklist(['all', 'folder_and_site_admins', 'site_admins']),
        v.description(
          'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
        ),
        v.metadata({ examples: ['`site_admins`'] }),
      ),
      session: SessionEntitySchema,
      session_expiry: v.pipe(
        v.number(),
        v.description('Session expiry in hours'),
        v.metadata({ examples: [6] }),
      ),
      session_expiry_minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Session expiry in minutes'),
        v.metadata({ examples: [360] }),
      ),
      session_pinned_by_ip: v.pipe(
        v.boolean(),
        v.description(
          'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
        ),
        v.metadata({ examples: [true] }),
      ),
      sftp_enabled: v.pipe(
        v.boolean(),
        v.description('Is SFTP enabled?'),
        v.metadata({ examples: [true] }),
      ),
      sftp_host_key_type: v.pipe(
        v.picklist(['default', 'exavault', 'custom']),
        v.description('Sftp Host Key Type'),
        v.metadata({ examples: ['default'] }),
      ),
      sftp_insecure_ciphers: v.pipe(
        v.boolean(),
        v.description(
          'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
        ),
      ),
      sftp_user_root_enabled: v.pipe(
        v.boolean(),
        v.description('Use user FTP roots also for SFTP?'),
      ),
      sharing_enabled: v.pipe(
        v.boolean(),
        v.description('Allow bundle creation'),
        v.metadata({ examples: [true] }),
      ),
      show_request_access_link: v.pipe(
        v.boolean(),
        v.description('Show request access link for users without access?  Currently unused.'),
        v.metadata({ examples: [true] }),
      ),
      site_footer: v.pipe(
        v.string(),
        v.description('Custom site footer text'),
        v.metadata({ examples: ['example'] }),
      ),
      site_header: v.pipe(
        v.string(),
        v.description('Custom site header text'),
        v.metadata({ examples: ['example'] }),
      ),
      smtp_address: v.pipe(
        v.string(),
        v.description('SMTP server hostname or IP'),
        v.metadata({ examples: ['smtp.my-mail-server.com'] }),
      ),
      smtp_authentication: v.pipe(
        v.string(),
        v.description('SMTP server authentication type'),
        v.metadata({ examples: ['plain'] }),
      ),
      smtp_from: v.pipe(
        v.string(),
        v.description('From address to use when mailing through custom SMTP'),
        v.metadata({ examples: ['me@my-mail-server.com'] }),
      ),
      smtp_port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('SMTP server port'),
        v.metadata({ examples: [25] }),
      ),
      smtp_username: v.pipe(
        v.string(),
        v.description('SMTP server username'),
        v.metadata({ examples: ['mail'] }),
      ),
      ssl_required: v.pipe(
        v.boolean(),
        v.description('Is SSL required?  Disabling this is insecure.'),
        v.metadata({ examples: [true] }),
      ),
      subdomain: v.pipe(
        v.string(),
        v.description('Site subdomain'),
        v.metadata({ examples: ['mysite'] }),
      ),
      switch_to_plan_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('If switching plans, when does the new plan take effect?'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      tls_disabled: v.pipe(
        v.boolean(),
        v.description('Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.'),
      ),
      trial_days_left: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days left in trial'),
        v.metadata({ examples: [1] }),
      ),
      trial_until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When does this Site trial expire?'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last time this Site was updated'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      uploads_via_email_authentication: v.pipe(
        v.boolean(),
        v.description('Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?'),
        v.metadata({ examples: [true] }),
      ),
      use_provided_modified_at: v.pipe(
        v.boolean(),
        v.description('Allow uploaders to set `provided_modified_at` for uploaded files?'),
        v.metadata({ examples: [true] }),
      ),
      user: UserEntitySchema,
      user_lockout: v.pipe(
        v.boolean(),
        v.description('Will users be locked out after incorrect login attempts?'),
        v.metadata({ examples: [true] }),
      ),
      user_lockout_lock_period: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('How many hours to lock user out for failed password?'),
        v.metadata({ examples: [1] }),
      ),
      user_lockout_tries: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of login tries within `user_lockout_within` hours before users are locked out',
        ),
        v.metadata({ examples: [1] }),
      ),
      user_lockout_within: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of hours for user lockout window'),
        v.metadata({ examples: [6] }),
      ),
      user_requests_enabled: v.pipe(
        v.boolean(),
        v.description('Enable User Requests feature'),
        v.metadata({ examples: [true] }),
      ),
      user_requests_notify_admins: v.pipe(
        v.boolean(),
        v.description('Send email to site admins when a user request is received?'),
        v.metadata({ examples: [true] }),
      ),
      welcome_custom_text: v.pipe(
        v.string(),
        v.description('Custom text send in user welcome email'),
        v.metadata({ examples: ['Welcome to my site!'] }),
      ),
      welcome_email_cc: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Include this email in welcome emails if enabled'),
        v.metadata({ examples: ['example'] }),
      ),
      welcome_email_enabled: v.pipe(
        v.boolean(),
        v.description('Will the welcome email be sent to new users?'),
        v.metadata({ examples: [true] }),
      ),
      welcome_email_subject: v.pipe(
        v.string(),
        v.description('Include this email subject in welcome emails if enabled'),
        v.metadata({ examples: ['example'] }),
      ),
      welcome_screen: v.pipe(
        v.picklist(['enabled', 'hidden', 'disabled']),
        v.description('Does the welcome screen appear?'),
        v.metadata({ examples: ['user_controlled'] }),
      ),
      windows_mode_ftp: v.pipe(
        v.boolean(),
        v.description('Does FTP user Windows emulation mode?'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Show site settings'),
)

export type SiteEntity = v.InferOutput<typeof SiteEntitySchema>

export const SsoStrategyEntitySchema = v.pipe(
  v.partial(
    v.object({
      deprovision_behavior: v.pipe(
        v.picklist(['disable', 'delete']),
        v.description('Method used for deprovisioning users.'),
        v.metadata({ examples: ['disable'] }),
      ),
      deprovision_groups: v.pipe(
        v.boolean(),
        v.description(
          'Auto-deprovision group membership based on group memberships on the SSO side?',
        ),
      ),
      deprovision_users: v.pipe(v.boolean(), v.description('Auto-deprovision users?')),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Is strategy enabled?  This may become automatically set to `false` after a high number and duration of failures.',
        ),
        v.metadata({ examples: [true] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID'),
        v.metadata({ examples: [1] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('Custom label for the SSO provider on the login page.'),
        v.metadata({ examples: ['My Corporate SSO Provider'] }),
      ),
      ldap_base_dn: v.pipe(
        v.string(),
        v.description('Base DN for looking up users in LDAP server'),
        v.metadata({ examples: ['example'] }),
      ),
      ldap_domain: v.pipe(
        v.string(),
        v.description('Domain name that will be appended to LDAP usernames'),
        v.metadata({ examples: ['mysite.com'] }),
      ),
      ldap_host: v.pipe(
        v.string(),
        v.description('LDAP host'),
        v.metadata({ examples: ['ldap.site.com'] }),
      ),
      ldap_host_2: v.pipe(
        v.string(),
        v.description('LDAP backup host'),
        v.metadata({ examples: ['ldap2.site.com'] }),
      ),
      ldap_host_3: v.pipe(
        v.string(),
        v.description('LDAP backup host'),
        v.metadata({ examples: ['ldap3.site.com'] }),
      ),
      ldap_port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('LDAP port'),
        v.metadata({ examples: [1] }),
      ),
      ldap_secure: v.pipe(
        v.boolean(),
        v.description('Use secure LDAP?'),
        v.metadata({ examples: [true] }),
      ),
      ldap_username: v.pipe(
        v.string(),
        v.description('Username for signing in to LDAP server.'),
        v.metadata({ examples: ['[ldap username]'] }),
      ),
      ldap_username_field: v.pipe(
        v.picklist(['sAMAccountName', 'userPrincipalName']),
        v.description('LDAP username field'),
        v.metadata({ examples: ['sAMAccountName'] }),
      ),
      logo_url: v.pipe(
        v.string(),
        v.description('URL holding a custom logo for the SSO provider on the login page.'),
        v.metadata({ examples: ['https://mysite.files.com/.../logo.png'] }),
      ),
      protocol: v.pipe(
        v.picklist(['oauth2', '_unused_openid2', 'saml', 'active_directory', 'open_ldap', 'scim']),
        v.description('SSO Protocol'),
        v.metadata({ examples: ['oauth2'] }),
      ),
      provider: v.pipe(
        v.picklist([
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
        ]),
        v.description('Provider name'),
        v.metadata({ examples: ['okta'] }),
      ),
      provision_attachments_permission: v.pipe(
        v.boolean(),
        v.description(
          'DEPRECATED: Auto-provisioned users get Sharing permission. Use a Group with the Bundle permission instead.',
        ),
        v.metadata({ examples: [true] }),
      ),
      provision_company: v.pipe(
        v.string(),
        v.description('Default company for auto provisioned users.'),
        v.metadata({ examples: ['ACME Corp.'] }),
      ),
      provision_dav_permission: v.pipe(
        v.boolean(),
        v.description('Auto-provisioned users get WebDAV permission?'),
        v.metadata({ examples: [true] }),
      ),
      provision_email_signup_groups: v.pipe(
        v.string(),
        v.description(
          'Comma-separated list of group names whose members will be created with email_signup authentication.',
        ),
        v.metadata({ examples: ['Employees'] }),
      ),
      provision_ftp_permission: v.pipe(
        v.boolean(),
        v.description('Auto-provisioned users get FTP permission?'),
        v.metadata({ examples: [true] }),
      ),
      provision_group_default: v.pipe(
        v.string(),
        v.description(
          'Comma-separated list of group names for groups to automatically add all auto-provisioned users to.',
        ),
        v.metadata({ examples: ['Employees'] }),
      ),
      provision_group_exclusion: v.pipe(
        v.string(),
        v.description(
          'Comma-separated list of group names for groups (with optional wildcards) that will be excluded from auto-provisioning.',
        ),
        v.metadata({ examples: ['Employees'] }),
      ),
      provision_group_inclusion: v.pipe(
        v.string(),
        v.description(
          'Comma-separated list of group names for groups (with optional wildcards) that will be auto-provisioned.',
        ),
        v.metadata({ examples: ['Employees'] }),
      ),
      provision_group_required: v.pipe(
        v.string(),
        v.description(
          'Comma or newline separated list of group names (with optional wildcards) to require membership for user provisioning.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      provision_groups: v.pipe(
        v.boolean(),
        v.description(
          'Auto-provision group membership based on group memberships on the SSO side?',
        ),
      ),
      provision_sftp_permission: v.pipe(
        v.boolean(),
        v.description('Auto-provisioned users get SFTP permission?'),
        v.metadata({ examples: [true] }),
      ),
      provision_site_admin_groups: v.pipe(
        v.string(),
        v.description(
          'Comma-separated list of group names whose members will be created as Site Admins.',
        ),
        v.metadata({ examples: ['Employees'] }),
      ),
      provision_time_zone: v.pipe(
        v.string(),
        v.description('Default time zone for auto provisioned users.'),
        v.metadata({ examples: ['Eastern Time (US & Canada)'] }),
      ),
      provision_users: v.pipe(v.boolean(), v.description('Auto-provision users?')),
      saml_provider_cert_fingerprint: v.pipe(
        v.string(),
        v.description(
          'Identity provider sha256 cert fingerprint if saml_provider_metadata_url is not available.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      saml_provider_issuer_url: v.pipe(
        v.string(),
        v.description('Identity provider issuer url'),
        v.metadata({ examples: ['example'] }),
      ),
      saml_provider_metadata_content: v.pipe(
        v.string(),
        v.description('Custom identity provider metadata'),
        v.metadata({ examples: ['example'] }),
      ),
      saml_provider_metadata_url: v.pipe(
        v.string(),
        v.description('Metadata URL for the SAML identity provider'),
        v.metadata({ examples: ['example'] }),
      ),
      saml_provider_slo_target_url: v.pipe(
        v.string(),
        v.description('Identity provider SLO endpoint'),
        v.metadata({ examples: ['example'] }),
      ),
      saml_provider_sso_target_url: v.pipe(
        v.string(),
        v.description(
          'Identity provider SSO endpoint if saml_provider_metadata_url is not available.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      scim_authentication_method: v.pipe(
        v.picklist(['none', 'basic', 'token']),
        v.description('SCIM authentication type.'),
        v.metadata({ examples: ['example'] }),
      ),
      scim_oauth_access_token: v.pipe(
        v.string(),
        v.description('SCIM OAuth Access Token.'),
        v.metadata({ examples: ['example'] }),
      ),
      scim_oauth_access_token_expires_at: v.pipe(
        v.string(),
        v.description('SCIM OAuth Access Token Expiration Time.'),
        v.metadata({ examples: ['example'] }),
      ),
      scim_username: v.pipe(
        v.string(),
        v.description('SCIM username.'),
        v.metadata({ examples: ['example'] }),
      ),
      subdomain: v.pipe(
        v.string(),
        v.description('Subdomain'),
        v.metadata({ examples: ['my-site'] }),
      ),
    }),
  ),
  v.description('List Sso Strategies'),
)

export type SsoStrategyEntity = v.InferOutput<typeof SsoStrategyEntitySchema>

export const StatusEntitySchema = v.pipe(
  v.partial(
    v.object({
      clickwrap_body: v.pipe(
        v.string(),
        v.description('Required Clickwrap body'),
        v.metadata({ examples: ['example'] }),
      ),
      clickwrap_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required Clickwrap id'),
        v.metadata({ examples: [1] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Status HTTP code'),
        v.metadata({ examples: [200] }),
      ),
      data: AutoEntitySchema,
      errors: v.pipe(
        v.array(ErrorsEntitySchema),
        v.description('A list of api errors'),
        v.metadata({ examples: [[null]] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Error message'),
        v.metadata({ examples: ['example'] }),
      ),
      status: v.pipe(v.string(), v.description('Status message'), v.metadata({ examples: [''] })),
    }),
  ),
  v.description('Test webhook.'),
)

export type StatusEntity = v.InferOutput<typeof StatusEntitySchema>

export const StyleEntitySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Style ID'),
        v.metadata({ examples: [1] }),
      ),
      logo: ImageEntitySchema,
      path: v.pipe(v.string(), v.description('Folder path'), v.metadata({ examples: ['example'] })),
      thumbnail: ImageEntitySchema,
    }),
  ),
  v.description('Show Style'),
)

export type StyleEntity = v.InferOutput<typeof StyleEntitySchema>

export const UsageDailySnapshotEntitySchema = v.pipe(
  v.partial(
    v.object({
      api_usage_available: v.pipe(
        v.boolean(),
        v.description(
          'True if the API usage fields `read_api_usage` and `write_api_usage` can be relied upon.  If this is false, we suggest hiding that value from any UI.',
        ),
        v.metadata({ examples: [true] }),
      ),
      current_storage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('GB of Files Native Storage used on this day.'),
        v.metadata({ examples: [1] }),
      ),
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('The date of this usage record'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      deleted_files_counted_in_minimum: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'GB of Files Native Storage used on this day for files that have been permanently deleted but were uploaded less than 30 days ago, and are still billable.',
        ),
        v.metadata({ examples: [1] }),
      ),
      deleted_files_storage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'GB of Files Native Storage used on this day for files that have been deleted and are stored as backups.',
        ),
        v.metadata({ examples: [1] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the usage record'),
        v.metadata({ examples: [1] }),
      ),
      read_api_usage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Read API Calls used on this day. Note: only updated for days before the current day.',
        ),
        v.metadata({ examples: [1] }),
      ),
      root_storage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'GB of Files Native Storage used for the root folder.  Included here because this value will not be part of `usage_by_top_level_dir`',
        ),
        v.metadata({ examples: [1] }),
      ),
      usage_by_top_level_dir: v.pipe(
        v.object({}),
        v.description('Usage broken down by each top-level folder'),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
      user_count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of billable users as of this day.'),
        v.metadata({ examples: [1] }),
      ),
      write_api_usage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Write API Calls used on this day. Note: only updated for days before the current day.',
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List Usage Daily Snapshots'),
)

export type UsageDailySnapshotEntity = v.InferOutput<typeof UsageDailySnapshotEntitySchema>

export const UsageSnapshotEntitySchema = v.pipe(
  v.partial(
    v.object({
      bytes_sent: v.pipe(
        v.number(),
        v.description('Transfer Usage for period - Outbound GB from Files Native Storage'),
        v.metadata({ examples: [1] }),
      ),
      current_storage: v.pipe(
        v.number(),
        v.description(
          'Current total Storage Usage GB as of end date (not necessarily high water mark, which is used for billing)',
        ),
        v.metadata({ examples: [1] }),
      ),
      deleted_files_counted_in_minimum: v.pipe(
        v.number(),
        v.description(
          'Storage Usage for files that are deleted but uploaded within last 30 days as of end date (not necessarily high water mark, which is used for billing)',
        ),
        v.metadata({ examples: [1] }),
      ),
      deleted_files_storage: v.pipe(
        v.number(),
        v.description(
          'Storage Usage for files that are deleted but retained as backups as of end date (not necessarily high water mark, which is used for billing)',
        ),
        v.metadata({ examples: [1] }),
      ),
      end_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Usage snapshot end date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      high_water_storage: v.pipe(
        v.number(),
        v.description('Highest Storage Usage GB recorded in time period (used for billing)'),
        v.metadata({ examples: [1] }),
      ),
      high_water_user_count: v.pipe(
        v.number(),
        v.description('Highest user count number in time period'),
        v.metadata({ examples: [1] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Usage snapshot ID'),
        v.metadata({ examples: [1] }),
      ),
      root_storage: v.pipe(
        v.number(),
        v.description(
          'Storage Usage for root folder as of end date (not necessarily high water mark, which is used for billing)',
        ),
        v.metadata({ examples: [1] }),
      ),
      start_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Usage snapshot start date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      sync_bytes_received: v.pipe(
        v.number(),
        v.description('Transfer Usage for period - Inbound GB to Remote Servers (Sync/Mount)'),
        v.metadata({ examples: [1] }),
      ),
      sync_bytes_sent: v.pipe(
        v.number(),
        v.description('Transfer Usage for period - Outbound GB from Remote Servers (Sync/Mount)'),
        v.metadata({ examples: [1] }),
      ),
      total_billable_transfer_usage: v.pipe(
        v.number(),
        v.description('Transfer usage for period - Total Billable amount'),
        v.metadata({ examples: [1] }),
      ),
      total_billable_usage: v.pipe(
        v.number(),
        v.description('Storage + Transfer Usage - Total Billable amount'),
        v.metadata({ examples: [1] }),
      ),
      usage_by_top_level_dir: v.pipe(
        v.object({}),
        v.description(
          'Storage Usage - map of root folders to their usage as of end date (not necessarily high water mark, which is used for billing)',
        ),
        v.metadata({ examples: [{ key: 'example value' }] }),
      ),
    }),
  ),
  v.description('List Usage Snapshots'),
)

export type UsageSnapshotEntity = v.InferOutput<typeof UsageSnapshotEntitySchema>

export const UserCipherUseEntitySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The earliest recorded use of this combination of interface and protocol and cipher (for this user)',
        ),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('UserCipherUse ID'),
        v.metadata({ examples: [1] }),
      ),
      interface: v.pipe(
        v.picklist(['web', 'ftp', 'sftp', 'dav', 'desktop', 'restapi', 'robot', 'jsapi']),
        v.description('The interface accessed'),
        v.metadata({ examples: ['restapi'] }),
      ),
      protocol_cipher: v.pipe(
        v.string(),
        v.description('The protocol and cipher employed'),
        v.metadata({ examples: ['TLSv1.2; ECDHE-RSA-AES256-GCM-SHA384'] }),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The most recent use of this combination of interface and protocol and cipher (for this user)',
        ),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID of the user who performed this access'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  v.description('List User Cipher Uses'),
)

export type UserCipherUseEntity = v.InferOutput<typeof UserCipherUseEntitySchema>

export const UserRequestEntitySchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        v.string(),
        v.description("Details of the user's request"),
        v.metadata({ examples: ['Changed Departments'] }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('User email address'),
        v.metadata({ examples: ['example'] }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('ID'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("User's full name"),
        v.metadata({ examples: ['John Doe'] }),
      ),
    }),
  ),
  v.description('Create User Request'),
)

export type UserRequestEntity = v.InferOutput<typeof UserRequestEntitySchema>

export const WebhookTestEntitySchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Status HTTP code'),
        v.metadata({ examples: [200] }),
      ),
      data: AutoEntitySchema,
      message: v.pipe(v.string(), v.description('Error message'), v.metadata({ examples: [''] })),
      status: v.pipe(v.string(), v.description('Status message'), v.metadata({ examples: [''] })),
      success: v.pipe(
        v.boolean(),
        v.description('The success status of the webhook test'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Create Webhook Test'),
)

export type WebhookTestEntity = v.InferOutput<typeof WebhookTestEntitySchema>

export const PatchFormFieldSetsSchema = v.pipe(
  v.partial(
    v.object({
      form_fields: v.array(
        v.partial(
          v.object({
            default_option: v.pipe(
              v.string(),
              v.description('Default option to be preselected in the dropdown or radio.'),
            ),
            field_type: v.pipe(
              v.string(),
              v.description('Type of field: text, text_area, dropdown, or radio'),
            ),
            help_text: v.pipe(v.string(), v.description('Help text of field')),
            id: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Id of existing Form Field'),
            ),
            label: v.pipe(v.string(), v.description('Label of Field')),
            options_for_select: v.pipe(
              v.string(),
              v.description('List of options for dropdown or radio'),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Is this a required field? (default true)'),
            ),
          }),
        ),
      ),
      skip_company: v.pipe(v.boolean(), v.description('Skip validating company')),
      skip_email: v.pipe(v.boolean(), v.description('Skip validating form email')),
      skip_name: v.pipe(v.boolean(), v.description('Skip validating form name')),
      title: v.pipe(v.string(), v.description('Title to be displayed')),
    }),
  ),
  v.description('Update Form Field Set'),
)

export type PatchFormFieldSets = v.InferOutput<typeof PatchFormFieldSetsSchema>

export const PostFormFieldSetsSchema = v.pipe(
  v.partial(
    v.object({
      form_fields: v.array(
        v.partial(
          v.object({
            default_option: v.pipe(
              v.string(),
              v.description('Default option to be preselected in the dropdown or radio.'),
            ),
            field_type: v.pipe(
              v.string(),
              v.description('Type of field: text, text_area, dropdown, or radio'),
            ),
            help_text: v.pipe(v.string(), v.description('Help text of field')),
            id: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Id of existing Form Field'),
            ),
            label: v.pipe(v.string(), v.description('Label of Field')),
            options_for_select: v.pipe(
              v.string(),
              v.description('List of options for dropdown or radio'),
            ),
            required: v.pipe(
              v.boolean(),
              v.description('Is this a required field? (default true)'),
            ),
          }),
        ),
      ),
      skip_company: v.pipe(v.boolean(), v.description('Skip validating company')),
      skip_email: v.pipe(v.boolean(), v.description('Skip validating form email')),
      skip_name: v.pipe(v.boolean(), v.description('Skip validating form name')),
      title: v.pipe(v.string(), v.description('Title to be displayed')),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    }),
  ),
  v.description('Create Form Field Set'),
)

export type PostFormFieldSets = v.InferOutput<typeof PostFormFieldSetsSchema>

export const ApiKeySecurityScheme = {
  description: 'API Key - supports user-based or site-wide API keys',
  in: 'header',
  name: 'X-FilesAPI-Key',
  type: 'apiKey',
}

export const PatchFileCommentsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({ body: v.pipe(v.string(), v.description('Comment body.')) }),
    },
  },
  required: true,
}
export const PatchGroupUsersIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        admin: v.optional(v.pipe(v.boolean(), v.description('Is the user a group administrator?'))),
        group_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Group ID to add user to.'),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('User ID to add to group.'),
        ),
      }),
    },
  },
  required: true,
}
export const PatchGroupsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          admin_ids: v.pipe(
            v.string(),
            v.description(
              'A list of group admin user ids. If sent as a string, should be comma-delimited.',
            ),
          ),
          name: v.pipe(v.string(), v.description('Group name.')),
          notes: v.pipe(v.string(), v.description('Group notes.')),
          user_ids: v.pipe(
            v.string(),
            v.description('A list of user ids. If sent as a string, should be comma-delimited.'),
          ),
        }),
      ),
    },
  },
}
export const PatchProjectsIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        global_access: v.pipe(
          v.string(),
          v.description(
            'Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.',
          ),
        ),
      }),
    },
  },
  required: true,
}
export const PatchUserRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          allowed_ips: v.pipe(
            v.string(),
            v.description('A list of allowed IPs if applicable.  Newline delimited'),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
          announcements_read: v.pipe(
            v.boolean(),
            v.description('Signifies that the user has read all the announcements in the UI.'),
          ),
          attachments_permission: v.pipe(
            v.boolean(),
            v.description(
              'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
            ),
            v.metadata({ examples: [true] }),
          ),
          authenticate_until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Scheduled Date/Time at which user will be deactivated'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
          authentication_method: v.pipe(
            v.picklist([
              'password',
              'unused_former_ldap',
              'sso',
              'none',
              'email_signup',
              'password_with_imported_hash',
            ]),
            v.description('How is this user authenticated?'),
            v.metadata({ examples: ['password'] }),
          ),
          avatar_delete: v.pipe(v.boolean(), v.description('If true, the avatar will be deleted.')),
          avatar_file: v.pipe(v.file(), v.description('An image file for your user avatar.')),
          billing_permission: v.pipe(
            v.boolean(),
            v.description(
              'Allow this user to perform operations on the account, payments, and invoices?',
            ),
          ),
          bypass_inactive_disable: v.pipe(
            v.boolean(),
            v.description('Exempt this user from being disabled based on inactivity?'),
          ),
          bypass_site_allowed_ips: v.pipe(
            v.boolean(),
            v.description('Allow this user to skip site-wide IP blacklists?'),
          ),
          change_password: v.pipe(
            v.string(),
            v.description('Used for changing a password on an existing user.'),
          ),
          change_password_confirmation: v.pipe(
            v.string(),
            v.description(
              'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
            ),
          ),
          company: v.pipe(
            v.string(),
            v.description("User's company"),
            v.metadata({ examples: ['ACME Corp.'] }),
          ),
          dav_permission: v.pipe(
            v.boolean(),
            v.description('Can the user connect with WebDAV?'),
            v.metadata({ examples: [true] }),
          ),
          disabled: v.pipe(
            v.boolean(),
            v.description(
              'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
            ),
            v.metadata({ examples: [true] }),
          ),
          email: v.pipe(v.string(), v.description("User's email.")),
          ftp_permission: v.pipe(
            v.boolean(),
            v.description('Can the user access with FTP/FTPS?'),
            v.metadata({ examples: [true] }),
          ),
          grant_permission: v.pipe(
            v.string(),
            v.description(
              'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
            ),
          ),
          group_id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Group ID to associate this user with.'),
          ),
          group_ids: v.pipe(
            v.string(),
            v.description('A list of group ids to associate this user with.  Comma delimited.'),
          ),
          header_text: v.pipe(
            v.string(),
            v.description('Text to display to the user in the header of the UI'),
            v.metadata({ examples: ['User-specific message.'] }),
          ),
          imported_password_hash: v.pipe(
            v.string(),
            v.description(
              "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
            ),
          ),
          language: v.pipe(
            v.string(),
            v.description('Preferred language'),
            v.metadata({ examples: ['en'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description("User's full name"),
            v.metadata({ examples: ['John Doe'] }),
          ),
          notes: v.pipe(
            v.string(),
            v.description('Any internal notes on the user'),
            v.metadata({ examples: ['Internal notes on this user.'] }),
          ),
          notification_daily_send_time: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
            ),
            v.metadata({ examples: [18] }),
          ),
          office_integration_enabled: v.pipe(
            v.boolean(),
            v.description('Enable integration with Office for the web?'),
            v.metadata({ examples: [true] }),
          ),
          password: v.pipe(v.string(), v.description('User password.')),
          password_confirmation: v.pipe(
            v.string(),
            v.description(
              'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
            ),
          ),
          password_validity_days: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of days to allow user to use the same password'),
            v.metadata({ examples: [1] }),
          ),
          receive_admin_alerts: v.pipe(
            v.boolean(),
            v.description(
              'Should the user receive admin alerts such a certificate expiration notifications and overages?',
            ),
            v.metadata({ examples: [true] }),
          ),
          require_2fa: v.pipe(
            v.picklist(['use_system_setting', 'always_require', 'never_require']),
            v.description('2FA required setting'),
            v.metadata({ examples: ['always_require'] }),
          ),
          require_password_change: v.pipe(
            v.boolean(),
            v.description('Is a password change required upon next user login?'),
            v.metadata({ examples: [true] }),
          ),
          restapi_permission: v.pipe(
            v.boolean(),
            v.description('Can this user access the REST API?'),
            v.metadata({ examples: [true] }),
          ),
          self_managed: v.pipe(
            v.boolean(),
            v.description("Does this user manage it's own credentials or is it a shared/bot user?"),
            v.metadata({ examples: [true] }),
          ),
          sftp_permission: v.pipe(
            v.boolean(),
            v.description('Can the user access with SFTP?'),
            v.metadata({ examples: [true] }),
          ),
          site_admin: v.pipe(
            v.boolean(),
            v.description('Is the user an administrator for this site?'),
            v.metadata({ examples: [true] }),
          ),
          skip_welcome_screen: v.pipe(
            v.boolean(),
            v.description('Skip Welcome page in the UI?'),
            v.metadata({ examples: [true] }),
          ),
          ssl_required: v.pipe(
            v.picklist(['use_system_setting', 'always_require', 'never_require']),
            v.description('SSL required setting'),
            v.metadata({ examples: ['always_require'] }),
          ),
          sso_strategy_id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('SSO (Single Sign On) strategy ID for the user, if applicable.'),
            v.metadata({ examples: [1] }),
          ),
          subscribe_to_newsletter: v.pipe(
            v.boolean(),
            v.description('Is the user subscribed to the newsletter?'),
            v.metadata({ examples: [true] }),
          ),
          time_zone: v.pipe(
            v.string(),
            v.description('User time zone'),
            v.metadata({ examples: ['Pacific Time (US & Canada)'] }),
          ),
          user_root: v.pipe(
            v.string(),
            v.description(
              'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description("User's username"),
            v.metadata({ examples: ['user'] }),
          ),
        }),
      ),
    },
  },
}
export const PostApiKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('User-supplied description of API key.'),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('API Key expiration date'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal name for the API Key.  For your use.'),
            v.metadata({ examples: ['My Main API Key'] }),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description('Folder path restriction for this api key.'),
            v.metadata({ examples: ['shared/docs'] }),
          ),
        ),
        permission_set: v.pipe(
          v.optional(
            v.picklist([
              'none',
              'full',
              'desktop_app',
              'sync_app',
              'office_integration',
              'mobile_app',
            ]),
            'full',
          ),
          v.description(
            'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
          ),
          v.metadata({ examples: ['full'] }),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "User ID.  Provide a value of `0` to operate the current session's user.",
            ),
          ),
        ),
      }),
    },
  },
}
export const PostClickwrapsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          body: v.pipe(
            v.string(),
            v.description('Body text of Clickwrap (supports Markdown formatting).'),
            v.metadata({ examples: ['[Legal body text]'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
            ),
            v.metadata({ examples: ['Example Site NDA for Files.com Use'] }),
          ),
          use_with_bundles: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Bundles?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_inboxes: v.pipe(
            v.picklist(['none', 'available', 'require']),
            v.description('Use this Clickwrap for Inboxes?'),
            v.metadata({ examples: ['example'] }),
          ),
          use_with_users: v.pipe(
            v.picklist(['none', 'require']),
            v.description(
              'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
        }),
      ),
    },
  },
}
export const PostMessageCommentReactionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        emoji: v.pipe(v.string(), v.description('Emoji to react with.')),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "User ID.  Provide a value of `0` to operate the current session's user.",
            ),
          ),
        ),
      }),
    },
  },
}
export const PostRemoteServersRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          aws_access_key: v.pipe(
            v.string(),
            v.description('AWS Access Key.'),
            v.metadata({ examples: ['example'] }),
          ),
          aws_secret_key: v.pipe(v.string(), v.description('AWS secret key.')),
          azure_blob_storage_access_key: v.pipe(
            v.string(),
            v.description('Azure Blob Storage secret key.'),
          ),
          azure_blob_storage_account: v.pipe(
            v.string(),
            v.description('Azure Blob Storage Account name'),
            v.metadata({ examples: ['storage-account-name'] }),
          ),
          azure_blob_storage_container: v.pipe(
            v.string(),
            v.description('Azure Blob Storage Container name'),
            v.metadata({ examples: ['container-name'] }),
          ),
          azure_blob_storage_sas_token: v.pipe(
            v.string(),
            v.description('Shared Access Signature (SAS) token'),
            v.metadata({ examples: ['storage-sas-token'] }),
          ),
          azure_files_storage_access_key: v.pipe(
            v.string(),
            v.description('Azure File Storage access key.'),
          ),
          azure_files_storage_account: v.pipe(
            v.string(),
            v.description('Azure File Storage Account name'),
            v.metadata({ examples: ['storage-account-name'] }),
          ),
          azure_files_storage_sas_token: v.pipe(
            v.string(),
            v.description('Shared Access Signature (SAS) token'),
            v.metadata({ examples: ['storage-sas-token'] }),
          ),
          azure_files_storage_share_name: v.pipe(
            v.string(),
            v.description('Azure File Storage Share name'),
            v.metadata({ examples: ['share-name'] }),
          ),
          backblaze_b2_application_key: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage applicationKey.'),
          ),
          backblaze_b2_bucket: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          backblaze_b2_key_id: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage keyID.'),
          ),
          backblaze_b2_s3_endpoint: v.pipe(
            v.string(),
            v.description('Backblaze B2 Cloud Storage S3 Endpoint'),
            v.metadata({ examples: ['s3.us-west-001.backblazeb2.com'] }),
          ),
          enable_dedicated_ips: v.pipe(
            v.boolean(),
            v.description('`true` if remote server only accepts connections from dedicated IPs'),
            v.metadata({ examples: [true] }),
          ),
          filebase_access_key: v.pipe(
            v.string(),
            v.description('Filebase Access Key.'),
            v.metadata({ examples: ['example'] }),
          ),
          filebase_bucket: v.pipe(
            v.string(),
            v.description('Filebase Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          filebase_secret_key: v.pipe(v.string(), v.description('Filebase secret key')),
          files_agent_permission_set: v.pipe(
            v.picklist(['read_write', 'read_only', 'write_only']),
            v.description(
              'Local permissions for files agent. read_only, write_only, or read_write',
            ),
            v.metadata({ examples: ['read_write'] }),
          ),
          files_agent_root: v.pipe(
            v.string(),
            v.description('Agent local root path'),
            v.metadata({ examples: ['example'] }),
          ),
          google_cloud_storage_bucket: v.pipe(
            v.string(),
            v.description('Google Cloud Storage bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          google_cloud_storage_credentials_json: v.pipe(
            v.string(),
            v.description(
              'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
            ),
          ),
          google_cloud_storage_project_id: v.pipe(
            v.string(),
            v.description('Google Cloud Project ID'),
            v.metadata({ examples: ['my-project'] }),
          ),
          hostname: v.pipe(
            v.string(),
            v.description('Hostname or IP address'),
            v.metadata({ examples: ['remote-server.com'] }),
          ),
          max_connections: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
            ),
            v.metadata({ examples: [1] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Internal name for your reference'),
            v.metadata({ examples: ['My Remote server'] }),
          ),
          one_drive_account_type: v.pipe(
            v.picklist(['personal', 'business_other']),
            v.description('Either personal or business_other account types'),
            v.metadata({ examples: ['personal'] }),
          ),
          password: v.pipe(v.string(), v.description('Password if needed.')),
          pin_to_site_region: v.pipe(
            v.boolean(),
            v.description(
              'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
            ),
            v.metadata({ examples: [true] }),
          ),
          port: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Port for remote server.  Not needed for S3.'),
            v.metadata({ examples: [1] }),
          ),
          private_key: v.pipe(v.string(), v.description('Private key if needed.')),
          private_key_passphrase: v.pipe(
            v.string(),
            v.description('Passphrase for private key if needed.'),
          ),
          rackspace_api_key: v.pipe(
            v.string(),
            v.description('Rackspace API key from the Rackspace Cloud Control Panel.'),
          ),
          rackspace_container: v.pipe(
            v.string(),
            v.description('The name of the container (top level directory) where files will sync.'),
            v.metadata({ examples: ['my-container'] }),
          ),
          rackspace_region: v.pipe(
            v.string(),
            v.description(
              'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
            ),
            v.metadata({ examples: ['dfw'] }),
          ),
          rackspace_username: v.pipe(
            v.string(),
            v.description('Rackspace username used to login to the Rackspace Cloud Control Panel.'),
            v.metadata({ examples: ['rackspaceuser'] }),
          ),
          reset_authentication: v.pipe(v.boolean(), v.description('Reset authenticated account')),
          s3_bucket: v.pipe(
            v.string(),
            v.description('S3 bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          s3_compatible_access_key: v.pipe(
            v.string(),
            v.description('S3-compatible Access Key.'),
            v.metadata({ examples: ['example'] }),
          ),
          s3_compatible_bucket: v.pipe(
            v.string(),
            v.description('S3-compatible Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          s3_compatible_endpoint: v.pipe(
            v.string(),
            v.description('S3-compatible endpoint'),
            v.metadata({ examples: ['mys3platform.com'] }),
          ),
          s3_compatible_region: v.pipe(
            v.string(),
            v.description('S3-compatible endpoint'),
            v.metadata({ examples: ['us-east-1'] }),
          ),
          s3_compatible_secret_key: v.pipe(v.string(), v.description('S3-compatible secret key')),
          s3_region: v.pipe(
            v.string(),
            v.description('S3 region'),
            v.metadata({ examples: ['us-east-1'] }),
          ),
          server_certificate: v.pipe(
            v.picklist(['require_match', 'allow_any']),
            v.description('Remote server certificate'),
            v.metadata({ examples: ['require_match'] }),
          ),
          server_host_key: v.pipe(
            v.string(),
            v.description(
              'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
            ),
            v.metadata({ examples: ['[public key]'] }),
          ),
          server_type: v.pipe(
            v.picklist([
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
            ]),
            v.description('Remote server type.'),
            v.metadata({ examples: ['s3'] }),
          ),
          ssl: v.pipe(
            v.picklist(['if_available', 'require', 'require_implicit', 'never']),
            v.description('Should we require SSL?'),
            v.metadata({ examples: ['if_available'] }),
          ),
          ssl_certificate: v.pipe(v.string(), v.description('SSL client certificate.')),
          username: v.pipe(
            v.string(),
            v.description('Remote server username.  Not needed for S3 buckets.'),
            v.metadata({ examples: ['user'] }),
          ),
          wasabi_access_key: v.pipe(
            v.string(),
            v.description('Wasabi access key.'),
            v.metadata({ examples: ['example'] }),
          ),
          wasabi_bucket: v.pipe(
            v.string(),
            v.description('Wasabi Bucket name'),
            v.metadata({ examples: ['my-bucket'] }),
          ),
          wasabi_region: v.pipe(
            v.string(),
            v.description('Wasabi region'),
            v.metadata({ examples: ['us-west-1'] }),
          ),
          wasabi_secret_key: v.pipe(v.string(), v.description('Wasabi secret key.')),
        }),
      ),
    },
  },
}
export const PostSftpHostKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('The friendly name of this SFTP Host Key.')),
          private_key: v.pipe(v.string(), v.description('The private key data.')),
        }),
      ),
    },
  },
}
export const PostSiteTestWebhookRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('action for test body'),
            v.metadata({ examples: ['test'] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.object({}),
            v.description('Additional body parameters.'),
            v.metadata({ examples: [{ 'test-param': 'testvalue' }] }),
          ),
        ),
        encoding: v.optional(
          v.pipe(
            v.string(),
            v.description('HTTP encoding method.  Can be JSON, XML, or RAW (form data).'),
            v.metadata({ examples: ['RAW'] }),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.object({}),
            v.description('Additional request headers.'),
            v.metadata({ examples: [{ 'x-test-header': 'testvalue' }] }),
          ),
        ),
        method: v.optional(
          v.pipe(
            v.string(),
            v.description('HTTP method(GET or POST).'),
            v.metadata({ examples: ['GET'] }),
          ),
        ),
        url: v.pipe(
          v.string(),
          v.description('URL for testing the webhook.'),
          v.metadata({ examples: ['https://www.site.com/...'] }),
        ),
      }),
    },
  },
  required: true,
}
export const PostUserPublicKeysRequestBody = {
  content: {
    'multipart/form-data': {
      schema: v.object({
        public_key: v.pipe(v.string(), v.description('Actual contents of SSH key.')),
        title: v.pipe(
          v.string(),
          v.description('Internal reference for key.'),
          v.metadata({ examples: ['My Main Key'] }),
        ),
        user_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "User ID.  Provide a value of `0` to operate the current session's user.",
            ),
          ),
        ),
      }),
    },
  },
}

export const getActionNotificationExportResultsHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    action_notification_export_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(ActionNotificationExportResultEntitySchema),
})

export const postActionNotificationExportsHandler = defineHandler({
  form: v.partial(
    v.object({
      end_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End date/time of export range.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      query_folder: v.pipe(
        v.string(),
        v.description('Return notifications that were triggered by actions in this folder.'),
        v.metadata({ examples: ['MyFolder'] }),
      ),
      query_message: v.pipe(
        v.string(),
        v.description('Error message associated with the request, if any.'),
        v.metadata({ examples: ['Connection Refused'] }),
      ),
      query_path: v.pipe(
        v.string(),
        v.description('Return notifications that were triggered by actions on this specific path.'),
        v.metadata({ examples: ['MyFile.txt'] }),
      ),
      query_request_method: v.pipe(
        v.string(),
        v.description('The HTTP request method used by the webhook.'),
        v.metadata({ examples: ['GET'] }),
      ),
      query_request_url: v.pipe(
        v.string(),
        v.description('The target webhook URL.'),
        v.metadata({ examples: ['http://example.com/webhook'] }),
      ),
      query_status: v.pipe(
        v.string(),
        v.description(
          'The HTTP status returned from the server in response to the webhook request.',
        ),
        v.metadata({ examples: ['200'] }),
      ),
      query_success: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
        ),
        v.metadata({ examples: [true] }),
      ),
      start_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start date/time of export range.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    }),
  ),
  response: ActionNotificationExportEntitySchema,
})

export const getActionNotificationExportsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ActionNotificationExportEntitySchema,
})

export const postActionWebhookFailuresIdRetryHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiKeyHandler = defineHandler({ response: ApiKeyEntitySchema })

export const deleteApiKeyHandler = defineHandler({})

export const patchApiKeyHandler = defineHandler({
  form: v.partial(
    v.object({
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('API Key expiration date'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Internal name for the API Key.  For your use.'),
        v.metadata({ examples: ['My Main API Key'] }),
      ),
      permission_set: v.pipe(
        v.picklist(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app']),
        v.description(
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        ),
        v.metadata({ examples: ['full'] }),
      ),
    }),
  ),
  response: ApiKeyEntitySchema,
})

export const getApiKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(ApiKeyEntitySchema),
})

export const postApiKeysHandler = defineHandler({
  form: v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('User-supplied description of API key.'),
        v.metadata({ examples: ['example'] }),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('API Key expiration date'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Internal name for the API Key.  For your use.'),
        v.metadata({ examples: ['My Main API Key'] }),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('Folder path restriction for this api key.'),
        v.metadata({ examples: ['shared/docs'] }),
      ),
    ),
    permission_set: v.pipe(
      v.optional(
        v.picklist(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app']),
        'full',
      ),
      v.description(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
      v.metadata({ examples: ['full'] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: ApiKeyEntitySchema,
})

export const getApiKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ApiKeyEntitySchema,
})

export const deleteApiKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchApiKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('User-supplied description of API key.'),
        v.metadata({ examples: ['example'] }),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('API Key expiration date'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Internal name for the API Key.  For your use.'),
        v.metadata({ examples: ['My Main API Key'] }),
      ),
      permission_set: v.pipe(
        v.picklist(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app']),
        v.description(
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        ),
        v.metadata({ examples: ['full'] }),
      ),
    }),
  ),
  response: ApiKeyEntitySchema,
})

export const getAppsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(AppEntitySchema),
})

export const getAs2IncomingMessagesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      as2_partner_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(As2IncomingMessageEntitySchema),
})

export const getAs2OutgoingMessagesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      as2_partner_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(As2OutgoingMessageEntitySchema),
})

export const getAs2PartnersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(As2PartnerEntitySchema),
})

export const postAs2PartnersHandler = defineHandler({
  form: v.object({
    as2_station_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('Id of As2Station for this partner'),
    ),
    name: v.pipe(v.string(), v.description('AS2 Name')),
    public_certificate: v.string(),
    server_certificate: v.optional(
      v.pipe(v.string(), v.description('Remote server certificate security setting')),
    ),
    uri: v.pipe(v.string(), v.description('URL base for AS2 responses')),
  }),
  response: As2PartnerEntitySchema,
})

export const getAs2PartnersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: As2PartnerEntitySchema,
})

export const deleteAs2PartnersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchAs2PartnersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('AS2 Name')),
      public_certificate: v.string(),
      server_certificate: v.pipe(
        v.string(),
        v.description('Remote server certificate security setting'),
      ),
      uri: v.pipe(v.string(), v.description('URL base for AS2 responses')),
    }),
  ),
  response: As2PartnerEntitySchema,
})

export const getAs2StationsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(As2StationEntitySchema),
})

export const postAs2StationsHandler = defineHandler({
  form: v.object({
    name: v.pipe(v.string(), v.description('AS2 Name')),
    private_key: v.string(),
    private_key_password: v.optional(v.string()),
    public_certificate: v.string(),
  }),
  response: As2StationEntitySchema,
})

export const getAs2StationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: As2StationEntitySchema,
})

export const deleteAs2StationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchAs2StationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('AS2 Name')),
      private_key: v.string(),
      private_key_password: v.string(),
      public_certificate: v.string(),
    }),
  ),
  response: As2StationEntitySchema,
})

export const getAutomationRunsHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sort_by: v.optional(v.object({})),
    filter: v.optional(v.object({})),
    filter_gt: v.optional(v.object({})),
    filter_gteq: v.optional(v.object({})),
    filter_like: v.optional(v.object({})),
    filter_lt: v.optional(v.object({})),
    filter_lteq: v.optional(v.object({})),
    automation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(AutomationRunEntitySchema),
})

export const getAutomationRunsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AutomationRunEntitySchema,
})

export const getAutomationsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      with_deleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      automation: v.string(),
    }),
  ),
  response: v.array(AutomationEntitySchema),
})

export const postAutomationsHandler = defineHandler({
  form: v.object({
    automation: v.pipe(
      v.picklist([
        'create_folder',
        'request_file',
        'request_move',
        'copy_newest_file',
        'delete_file',
        'copy_file',
        'move_file',
        'as2_send',
        'run_sync',
      ]),
      v.description('Automation type'),
      v.metadata({ examples: ['create_folder'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description for the this Automation.'),
        v.metadata({ examples: ['example'] }),
      ),
    ),
    destination: v.optional(
      v.pipe(
        v.string(),
        v.description('DEPRECATED: Destination Path. Use `destinations` instead.'),
      ),
    ),
    destination_replace_from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
        ),
      ),
    ),
    destination_replace_to: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
        ),
      ),
    ),
    destinations: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'A list of String destination paths or Hash of folder_path and optional file_path.',
        ),
        v.metadata({
          examples: [
            [
              'folder_a/file_a.txt',
              { file_path: 'file_b.txt', folder_path: 'folder_b' },
              { folder_path: 'folder_c' },
            ],
          ],
        }),
      ),
    ),
    disabled: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, this automation will not run.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    group_ids: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
      ),
    ),
    interval: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
        ),
        v.metadata({ examples: ['year'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name for this automation.'),
        v.metadata({ examples: ['example'] }),
      ),
    ),
    path: v.optional(
      v.pipe(v.string(), v.description('Path on which this Automation runs.  Supports globs.')),
    ),
    schedule: v.optional(
      v.pipe(
        v.object({}),
        v.description('Custom schedule for running this automation.'),
        v.metadata({
          examples: [
            {
              days_of_week: [0, 1, 3],
              time_zone: 'Eastern Time (US & Canada)',
              times_of_day: ['7:30', '11:30'],
            },
          ],
        }),
      ),
    ),
    source: v.optional(
      v.pipe(v.string(), v.description('Source Path'), v.metadata({ examples: ['source'] })),
    ),
    sync_ids: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
      ),
    ),
    trigger: v.optional(
      v.pipe(
        v.picklist(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action']),
        v.description(
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        ),
        v.metadata({ examples: ['realtime'] }),
      ),
    ),
    trigger_actions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
        ),
        v.metadata({ examples: [['create']] }),
      ),
    ),
    user_ids: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.object({}),
        v.description('A Hash of attributes specific to the automation type.'),
        v.metadata({ examples: [{ limit: '1' }] }),
      ),
    ),
  }),
  response: AutomationEntitySchema,
})

export const getAutomationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AutomationEntitySchema,
})

export const deleteAutomationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchAutomationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      automation: v.pipe(
        v.picklist([
          'create_folder',
          'request_file',
          'request_move',
          'copy_newest_file',
          'delete_file',
          'copy_file',
          'move_file',
          'as2_send',
          'run_sync',
        ]),
        v.description('Automation type'),
        v.metadata({ examples: ['create_folder'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description for the this Automation.'),
        v.metadata({ examples: ['example'] }),
      ),
      destination: v.pipe(
        v.string(),
        v.description('DEPRECATED: Destination Path. Use `destinations` instead.'),
      ),
      destination_replace_from: v.pipe(
        v.string(),
        v.description(
          'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
        ),
      ),
      destination_replace_to: v.pipe(
        v.string(),
        v.description(
          'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
        ),
      ),
      destinations: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'A list of String destination paths or Hash of folder_path and optional file_path.',
        ),
        v.metadata({
          examples: [
            [
              'folder_a/file_a.txt',
              { file_path: 'file_b.txt', folder_path: 'folder_b' },
              { folder_path: 'folder_c' },
            ],
          ],
        }),
      ),
      disabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, this automation will not run.'),
        v.metadata({ examples: [true] }),
      ),
      group_ids: v.pipe(
        v.string(),
        v.description(
          'A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
      ),
      interval: v.pipe(
        v.string(),
        v.description(
          'How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
        ),
        v.metadata({ examples: ['year'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name for this automation.'),
        v.metadata({ examples: ['example'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('Path on which this Automation runs.  Supports globs.'),
      ),
      schedule: v.pipe(
        v.object({}),
        v.description('Custom schedule for running this automation.'),
        v.metadata({
          examples: [
            {
              days_of_week: [0, 1, 3],
              time_zone: 'Eastern Time (US & Canada)',
              times_of_day: ['7:30', '11:30'],
            },
          ],
        }),
      ),
      source: v.pipe(
        v.string(),
        v.description('Source Path'),
        v.metadata({ examples: ['source'] }),
      ),
      sync_ids: v.pipe(
        v.string(),
        v.description(
          'A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
      ),
      trigger: v.pipe(
        v.picklist(['realtime', 'daily', 'custom_schedule', 'webhook', 'email', 'action']),
        v.description(
          'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
        ),
        v.metadata({ examples: ['realtime'] }),
      ),
      trigger_actions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
        ),
        v.metadata({ examples: [['create']] }),
      ),
      user_ids: v.pipe(
        v.string(),
        v.description(
          'A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited.',
        ),
      ),
      value: v.pipe(
        v.object({}),
        v.description('A Hash of attributes specific to the automation type.'),
        v.metadata({ examples: [{ limit: '1' }] }),
      ),
    }),
  ),
  response: AutomationEntitySchema,
})

export const getBandwidthSnapshotsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(BandwidthSnapshotEntitySchema),
})

export const getBehaviorsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      behavior: v.string(),
    }),
  ),
  response: v.array(BehaviorEntitySchema),
})

export const postBehaviorsHandler = defineHandler({
  form: v.object({
    attachment_file: v.optional(
      v.pipe(
        v.file(),
        v.description(
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
        ),
      ),
    ),
    behavior: v.pipe(
      v.string(),
      v.description('Behavior type.'),
      v.metadata({ examples: ['webhook'] }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description for this behavior.'),
        v.metadata({ examples: ['example'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name for this behavior.'),
        v.metadata({ examples: ['example'] }),
      ),
    ),
    path: v.pipe(v.string(), v.description('Folder behaviors path.')),
    value: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
        ),
        v.metadata({ examples: ['{"method": "GET"}'] }),
      ),
    ),
  }),
  response: BehaviorEntitySchema,
})

export const getBehaviorsFoldersPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      recursive: v.string(),
      behavior: v.string(),
    }),
  ),
  response: v.array(BehaviorEntitySchema),
})

export const postBehaviorsWebhookTestHandler = defineHandler({
  form: v.object({
    action: v.optional(
      v.pipe(v.string(), v.description('action for test body'), v.metadata({ examples: ['test'] })),
    ),
    body: v.optional(
      v.pipe(
        v.object({}),
        v.description('Additional body parameters.'),
        v.metadata({ examples: [{ 'test-param': 'testvalue' }] }),
      ),
    ),
    encoding: v.optional(
      v.pipe(
        v.string(),
        v.description('HTTP encoding method.  Can be JSON, XML, or RAW (form data).'),
        v.metadata({ examples: ['RAW'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.object({}),
        v.description('Additional request headers.'),
        v.metadata({ examples: [{ 'x-test-header': 'testvalue' }] }),
      ),
    ),
    method: v.optional(
      v.pipe(
        v.string(),
        v.description('HTTP method(GET or POST).'),
        v.metadata({ examples: ['GET'] }),
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('URL for testing the webhook.'),
      v.metadata({ examples: ['https://www.site.com/...'] }),
    ),
  }),
  response: StatusEntitySchema,
})

export const getBehaviorsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BehaviorEntitySchema,
})

export const deleteBehaviorsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchBehaviorsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      attachment_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, will delete the file stored in attachment'),
      ),
      attachment_file: v.pipe(
        v.file(),
        v.description(
          'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
        ),
      ),
      behavior: v.pipe(
        v.string(),
        v.description('Behavior type.'),
        v.metadata({ examples: ['webhook'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description for this behavior.'),
        v.metadata({ examples: ['example'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name for this behavior.'),
        v.metadata({ examples: ['example'] }),
      ),
      path: v.pipe(v.string(), v.description('Folder behaviors path.')),
      value: v.pipe(
        v.string(),
        v.description(
          'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
        ),
        v.metadata({ examples: ['{"method": "GET"}'] }),
      ),
    }),
  ),
  response: BehaviorEntitySchema,
})

export const getBundleDownloadsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      bundle_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bundle_registration_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(BundleDownloadEntitySchema),
})

export const getBundleNotificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bundle_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(BundleNotificationEntitySchema),
})

export const postBundleNotificationsHandler = defineHandler({
  form: v.object({
    bundle_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('Bundle ID to notify on'),
      v.metadata({ examples: [1] }),
    ),
    notify_on_registration: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers bundle notification when a registration action occurs for it.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    notify_on_upload: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers bundle notification when a upload action occurs for it.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The id of the user to notify.'),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  response: BundleNotificationEntitySchema,
})

export const getBundleNotificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BundleNotificationEntitySchema,
})

export const deleteBundleNotificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchBundleNotificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      notify_on_registration: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers bundle notification when a registration action occurs for it.'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_upload: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers bundle notification when a upload action occurs for it.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  response: BundleNotificationEntitySchema,
})

export const getBundleRecipientsHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sort_by: v.optional(v.object({})),
    filter: v.optional(v.object({})),
    filter_gt: v.optional(v.object({})),
    filter_gteq: v.optional(v.object({})),
    filter_like: v.optional(v.object({})),
    filter_lt: v.optional(v.object({})),
    filter_lteq: v.optional(v.object({})),
    bundle_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(BundleRecipientEntitySchema),
})

export const postBundleRecipientsHandler = defineHandler({
  form: v.object({
    bundle_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('Bundle to share.'),
    ),
    company: v.optional(
      v.pipe(
        v.string(),
        v.description('Company of recipient.'),
        v.metadata({ examples: ['Acme Ltd'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of recipient.'),
        v.metadata({ examples: ['John Smith'] }),
      ),
    ),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('Note to include in email.'),
        v.metadata({ examples: ['Just a note.'] }),
      ),
    ),
    recipient: v.pipe(
      v.string(),
      v.description('Email addresses to share this bundle with.'),
      v.metadata({ examples: ['johndoe@gmail.com'] }),
    ),
    share_after_create: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Set to true to share the link with the recipient upon creation.'),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: BundleRecipientEntitySchema,
})

export const getBundleRegistrationsHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      bundle_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(BundleRegistrationEntitySchema),
})

export const getBundlesHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(BundleEntitySchema),
})

export const postBundlesHandler = defineHandler({
  form: v.object({
    clickwrap_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('ID of the clickwrap to use with this bundle.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('Bundle code.  This code forms the end part of the Public URL.'),
        v.metadata({ examples: ['abc123'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Public description'),
        v.metadata({ examples: ['The public description of the bundle.'] }),
      ),
    ),
    dont_separate_submissions_by_folder: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Bundle expiration date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
    ),
    form_field_set_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of Form Field Set to use with this bundle'),
      ),
    ),
    inbox_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('ID of the associated inbox, if available.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    max_uses: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Maximum number of times bundle can be accessed'),
        v.metadata({ examples: [1] }),
      ),
    ),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('Bundle internal note'),
        v.metadata({ examples: ['The internal note on the bundle.'] }),
      ),
    ),
    password: v.optional(
      v.pipe(
        v.string(),
        v.description('Password for this bundle.'),
        v.metadata({ examples: ['Password'] }),
      ),
    ),
    path_template: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
        ),
        v.metadata({ examples: ['{{name}}_{{ip}}'] }),
      ),
    ),
    paths: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description('A list of paths to include in this bundle.'),
      v.metadata({ examples: [['file.txt']] }),
    ),
    permissions: v.optional(
      v.pipe(
        v.picklist(['read', 'write', 'read_write', 'full', 'none', 'preview_only']),
        v.description('Permissions that apply to Folders in this Share Link.'),
        v.metadata({ examples: ['read'] }),
      ),
    ),
    preview_only: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Restrict users to previewing files only?'),
      ),
    ),
    require_registration: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "Show a registration page that captures the downloader's name and email address?",
        ),
      ),
    ),
    require_share_recipient: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
        ),
      ),
    ),
    send_email_receipt_to_uploader: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Send delivery receipt to the uploader. Note: For writable share only'),
        v.metadata({ examples: [true] }),
      ),
    ),
    skip_company: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('BundleRegistrations can be saved without providing company?'),
        v.metadata({ examples: [true] }),
      ),
    ),
    skip_email: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('BundleRegistrations can be saved without providing email?'),
        v.metadata({ examples: [true] }),
      ),
    ),
    skip_name: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('BundleRegistrations can be saved without providing name?'),
        v.metadata({ examples: [true] }),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
    watermark_attachment_file: v.optional(
      v.pipe(v.file(), v.description('Preview watermark image applied to all bundle items.')),
    ),
  }),
  response: BundleEntitySchema,
})

export const getBundlesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: BundleEntitySchema,
})

export const deleteBundlesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchBundlesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      clickwrap_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('ID of the clickwrap to use with this bundle.'),
        v.metadata({ examples: [1] }),
      ),
      code: v.pipe(
        v.string(),
        v.description('Bundle code.  This code forms the end part of the Public URL.'),
        v.metadata({ examples: ['abc123'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Public description'),
        v.metadata({ examples: ['The public description of the bundle.'] }),
      ),
      dont_separate_submissions_by_folder: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
        ),
        v.metadata({ examples: [true] }),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Bundle expiration date/time'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      form_field_set_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of Form Field Set to use with this bundle'),
      ),
      inbox_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('ID of the associated inbox, if available.'),
        v.metadata({ examples: [1] }),
      ),
      max_uses: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Maximum number of times bundle can be accessed'),
        v.metadata({ examples: [1] }),
      ),
      note: v.pipe(
        v.string(),
        v.description('Bundle internal note'),
        v.metadata({ examples: ['The internal note on the bundle.'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('Password for this bundle.'),
        v.metadata({ examples: ['Password'] }),
      ),
      path_template: v.pipe(
        v.string(),
        v.description(
          "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
        ),
        v.metadata({ examples: ['{{name}}_{{ip}}'] }),
      ),
      paths: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('A list of paths to include in this bundle.'),
        v.metadata({ examples: [['file.txt']] }),
      ),
      permissions: v.pipe(
        v.picklist(['read', 'write', 'read_write', 'full', 'none', 'preview_only']),
        v.description('Permissions that apply to Folders in this Share Link.'),
        v.metadata({ examples: ['read'] }),
      ),
      preview_only: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Restrict users to previewing files only?'),
      ),
      require_registration: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "Show a registration page that captures the downloader's name and email address?",
        ),
      ),
      require_share_recipient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
        ),
      ),
      send_email_receipt_to_uploader: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Send delivery receipt to the uploader. Note: For writable share only'),
        v.metadata({ examples: [true] }),
      ),
      skip_company: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('BundleRegistrations can be saved without providing company?'),
        v.metadata({ examples: [true] }),
      ),
      skip_email: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('BundleRegistrations can be saved without providing email?'),
        v.metadata({ examples: [true] }),
      ),
      skip_name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('BundleRegistrations can be saved without providing name?'),
        v.metadata({ examples: [true] }),
      ),
      watermark_attachment_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, will delete the file stored in watermark_attachment'),
      ),
      watermark_attachment_file: v.pipe(
        v.file(),
        v.description('Preview watermark image applied to all bundle items.'),
      ),
    }),
  ),
  response: BundleEntitySchema,
})

export const postBundlesIdShareHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      note: v.pipe(
        v.string(),
        v.description('Note to include in email.'),
        v.metadata({ examples: ['Just a note.'] }),
      ),
      recipients: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.object({})),
        ),
        v.description(
          'A list of recipients to share this bundle with. Required unless `to` is used.',
        ),
        v.metadata({
          examples: [[{ company: 'Acme Ltd', name: 'John Doe', recipient: 'johndoe@gmail.com' }]],
        }),
      ),
      to: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'A list of email addresses to share this bundle with. Required unless `recipients` is used.',
        ),
        v.metadata({ examples: [['johndoe@gmail.com']] }),
      ),
    }),
  ),
})

export const getClickwrapsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(ClickwrapEntitySchema),
})

export const postClickwrapsHandler = defineHandler({
  form: v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('Body text of Clickwrap (supports Markdown formatting).'),
        v.metadata({ examples: ['[Legal body text]'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        ),
        v.metadata({ examples: ['Example Site NDA for Files.com Use'] }),
      ),
      use_with_bundles: v.pipe(
        v.picklist(['none', 'available', 'require']),
        v.description('Use this Clickwrap for Bundles?'),
        v.metadata({ examples: ['example'] }),
      ),
      use_with_inboxes: v.pipe(
        v.picklist(['none', 'available', 'require']),
        v.description('Use this Clickwrap for Inboxes?'),
        v.metadata({ examples: ['example'] }),
      ),
      use_with_users: v.pipe(
        v.picklist(['none', 'require']),
        v.description(
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  response: ClickwrapEntitySchema,
})

export const getClickwrapsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ClickwrapEntitySchema,
})

export const deleteClickwrapsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchClickwrapsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('Body text of Clickwrap (supports Markdown formatting).'),
        v.metadata({ examples: ['[Legal body text]'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
        ),
        v.metadata({ examples: ['Example Site NDA for Files.com Use'] }),
      ),
      use_with_bundles: v.pipe(
        v.picklist(['none', 'available', 'require']),
        v.description('Use this Clickwrap for Bundles?'),
        v.metadata({ examples: ['example'] }),
      ),
      use_with_inboxes: v.pipe(
        v.picklist(['none', 'available', 'require']),
        v.description('Use this Clickwrap for Inboxes?'),
        v.metadata({ examples: ['example'] }),
      ),
      use_with_users: v.pipe(
        v.picklist(['none', 'require']),
        v.description(
          'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
    }),
  ),
  response: ClickwrapEntitySchema,
})

export const getDnsRecordsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(DnsRecordEntitySchema),
})

export const getExternalEventsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(ExternalEventEntitySchema),
})

export const postExternalEventsHandler = defineHandler({
  form: v.object({
    body: v.pipe(v.string(), v.description('Event body'), v.metadata({ examples: ['example'] })),
    status: v.pipe(
      v.picklist(['success', 'failure', 'partial_failure', 'in_progress', 'skipped']),
      v.description('Status of event.'),
      v.metadata({ examples: ['example'] }),
    ),
  }),
  response: ExternalEventEntitySchema,
})

export const getExternalEventsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ExternalEventEntitySchema,
})

export const postFileActionsBeginUploadPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  form: v.partial(
    v.object({
      mkdir_parents: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Create parent directories if they do not exist?'),
      ),
      part: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Part if uploading a part.'),
      ),
      parts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('How many parts to fetch?'),
      ),
      ref: v.string(),
      restart: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('File byte offset to restart from.'),
      ),
      size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Total bytes of file being uploaded (include bytes being retained if appending/restarting).',
        ),
      ),
      with_rename: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow file rename instead of overwrite?'),
      ),
    }),
  ),
  response: v.array(FileUploadPartEntitySchema),
})

export const postFileActionsCopyPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  form: v.object({
    destination: v.pipe(v.string(), v.description('Copy destination path.')),
    structure: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Copy structure only?'),
      ),
    ),
  }),
  response: FileActionEntitySchema,
})

export const getFileActionsMetadataPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      preview_size: v.string(),
      with_previews: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      with_priority_color: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: FileEntitySchema,
})

export const postFileActionsMovePathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  form: v.object({ destination: v.pipe(v.string(), v.description('Move destination path.')) }),
  response: FileActionEntitySchema,
})

export const postFileCommentReactionsHandler = defineHandler({
  form: v.object({
    emoji: v.pipe(v.string(), v.description('Emoji to react with.')),
    file_comment_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('ID of file comment to attach reaction to.'),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: FileCommentReactionEntitySchema,
})

export const deleteFileCommentReactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postFileCommentsHandler = defineHandler({
  form: v.object({
    body: v.pipe(v.string(), v.description('Comment body.')),
    path: v.pipe(v.string(), v.description('File path.')),
  }),
  response: FileCommentEntitySchema,
})

export const getFileCommentsFilesPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(FileCommentEntitySchema),
})

export const deleteFileCommentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchFileCommentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.object({ body: v.pipe(v.string(), v.description('Comment body.')) }),
  response: FileCommentEntitySchema,
})

export const getFileMigrationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: FileMigrationEntitySchema,
})

export const getFilesPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      action: v.string(),
      preview_size: v.string(),
      with_previews: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      with_priority_color: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: FileEntitySchema,
})

export const postFilesPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  form: v.object({
    action: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The action to perform.  Can be `append`, `attachment`, `end`, `upload`, `put`, or may not exist',
        ),
      ),
    ),
    'etags[etag]': v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      v.description('etag identifier.'),
    ),
    'etags[part]': v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      v.description('Part number.'),
    ),
    length: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Length of file.'),
      ),
    ),
    mkdir_parents: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Create parent directories if they do not exist?'),
      ),
    ),
    part: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Part if uploading a part.'),
      ),
    ),
    parts: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('How many parts to fetch?'),
      ),
    ),
    provided_mtime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('User provided modification time.'),
      ),
    ),
    ref: v.optional(v.string()),
    restart: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('File byte offset to restart from.'),
      ),
    ),
    size: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Size of file.'),
      ),
    ),
    structure: v.optional(
      v.pipe(v.string(), v.description('If copying folder, copy just the structure?')),
    ),
    with_rename: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow file rename instead of overwrite?'),
      ),
    ),
  }),
  response: FileEntitySchema,
})

export const deleteFilesPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      recursive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const patchFilesPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  form: v.partial(
    v.object({
      priority_color: v.pipe(
        v.string(),
        v.description('Priority/Bookmark color of file.'),
        v.metadata({ examples: ['red'] }),
      ),
      provided_mtime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Modified time of file.'),
      ),
    }),
  ),
  response: FileEntitySchema,
})

export const getFoldersPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filter: v.string(),
      preview_size: v.string(),
      search: v.string(),
      search_all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      with_previews: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      with_priority_color: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(FileEntitySchema),
})

export const postFoldersPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  form: v.partial(
    v.object({
      mkdir_parents: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Create parent directories if they do not exist?'),
      ),
      provided_mtime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('User provided modification time.'),
      ),
    }),
  ),
  response: FileEntitySchema,
})

export const getFormFieldSetsHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(FormFieldSetEntitySchema),
})

export const postFormFieldSetsHandler = defineHandler({
  form: v.pipe(
    v.partial(
      v.object({
        form_fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                default_option: v.pipe(
                  v.string(),
                  v.description('Default option to be preselected in the dropdown or radio.'),
                ),
                field_type: v.pipe(
                  v.string(),
                  v.description('Type of field: text, text_area, dropdown, or radio'),
                ),
                help_text: v.pipe(v.string(), v.description('Help text of field')),
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Id of existing Form Field'),
                ),
                label: v.pipe(v.string(), v.description('Label of Field')),
                options_for_select: v.pipe(
                  v.string(),
                  v.description('List of options for dropdown or radio'),
                ),
                required: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Is this a required field? (default true)'),
                ),
              }),
            ),
          ),
        ),
        skip_company: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Skip validating company'),
        ),
        skip_email: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Skip validating form email'),
        ),
        skip_name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Skip validating form name'),
        ),
        title: v.pipe(v.string(), v.description('Title to be displayed')),
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description("User ID.  Provide a value of `0` to operate the current session's user."),
        ),
      }),
    ),
    v.description('Create Form Field Set'),
  ),
  json: PostFormFieldSetsSchema,
  response: FormFieldSetEntitySchema,
})

export const getFormFieldSetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: FormFieldSetEntitySchema,
})

export const deleteFormFieldSetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchFormFieldSetsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.pipe(
    v.partial(
      v.object({
        form_fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                default_option: v.pipe(
                  v.string(),
                  v.description('Default option to be preselected in the dropdown or radio.'),
                ),
                field_type: v.pipe(
                  v.string(),
                  v.description('Type of field: text, text_area, dropdown, or radio'),
                ),
                help_text: v.pipe(v.string(), v.description('Help text of field')),
                id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Id of existing Form Field'),
                ),
                label: v.pipe(v.string(), v.description('Label of Field')),
                options_for_select: v.pipe(
                  v.string(),
                  v.description('List of options for dropdown or radio'),
                ),
                required: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Is this a required field? (default true)'),
                ),
              }),
            ),
          ),
        ),
        skip_company: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Skip validating company'),
        ),
        skip_email: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Skip validating form email'),
        ),
        skip_name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Skip validating form name'),
        ),
        title: v.pipe(v.string(), v.description('Title to be displayed')),
      }),
    ),
    v.description('Update Form Field Set'),
  ),
  json: PatchFormFieldSetsSchema,
  response: FormFieldSetEntitySchema,
})

export const getGroupUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(GroupUserEntitySchema),
})

export const postGroupUsersHandler = defineHandler({
  form: v.object({
    admin: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user a group administrator?'),
      ),
    ),
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('Group ID to add user to.'),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('User ID to add to group.'),
    ),
  }),
  response: GroupUserEntitySchema,
})

export const deleteGroupUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchGroupUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.object({
    admin: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user a group administrator?'),
      ),
    ),
    group_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('Group ID to add user to.'),
    ),
    user_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('User ID to add to group.'),
    ),
  }),
  response: GroupUserEntitySchema,
})

export const getGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      ids: v.string(),
    }),
  ),
  response: v.array(GroupEntitySchema),
})

export const postGroupsHandler = defineHandler({
  form: v.partial(
    v.object({
      admin_ids: v.pipe(
        v.string(),
        v.description(
          'A list of group admin user ids. If sent as a string, should be comma-delimited.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Group name.')),
      notes: v.pipe(v.string(), v.description('Group notes.')),
      user_ids: v.pipe(
        v.string(),
        v.description('A list of user ids. If sent as a string, should be comma-delimited.'),
      ),
    }),
  ),
  response: GroupEntitySchema,
})

export const deleteGroupsGroupIdMembershipsUserIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchGroupsGroupIdMembershipsUserIdHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      admin: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user a group administrator?'),
      ),
    }),
  ),
  response: GroupUserEntitySchema,
})

export const getGroupsGroupIdPermissionsHandler = defineHandler({
  param: v.object({ group_id: v.string() }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      path: v.string(),
      user_id: v.string(),
      include_groups: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(PermissionEntitySchema),
})

export const getGroupsGroupIdUsersHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(GroupUserEntitySchema),
})

export const postGroupsGroupIdUsersHandler = defineHandler({
  param: v.object({
    group_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      allowed_ips: v.pipe(
        v.string(),
        v.description('A list of allowed IPs if applicable.  Newline delimited'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      announcements_read: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Signifies that the user has read all the announcements in the UI.'),
      ),
      attachments_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
        v.metadata({ examples: [true] }),
      ),
      authenticate_until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Scheduled Date/Time at which user will be deactivated'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      authentication_method: v.pipe(
        v.picklist([
          'password',
          'unused_former_ldap',
          'sso',
          'none',
          'email_signup',
          'password_with_imported_hash',
        ]),
        v.description('How is this user authenticated?'),
        v.metadata({ examples: ['password'] }),
      ),
      avatar_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, the avatar will be deleted.'),
      ),
      avatar_file: v.pipe(v.file(), v.description('An image file for your user avatar.')),
      billing_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Allow this user to perform operations on the account, payments, and invoices?',
        ),
      ),
      bypass_inactive_disable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Exempt this user from being disabled based on inactivity?'),
      ),
      bypass_site_allowed_ips: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow this user to skip site-wide IP blacklists?'),
      ),
      change_password: v.pipe(
        v.string(),
        v.description('Used for changing a password on an existing user.'),
      ),
      change_password_confirmation: v.pipe(
        v.string(),
        v.description(
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
        ),
      ),
      company: v.pipe(
        v.string(),
        v.description("User's company"),
        v.metadata({ examples: ['ACME Corp.'] }),
      ),
      dav_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user connect with WebDAV?'),
        v.metadata({ examples: [true] }),
      ),
      disabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
        v.metadata({ examples: [true] }),
      ),
      email: v.pipe(v.string(), v.description("User's email.")),
      ftp_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user access with FTP/FTPS?'),
        v.metadata({ examples: [true] }),
      ),
      grant_permission: v.pipe(
        v.string(),
        v.description(
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
        ),
      ),
      group_ids: v.pipe(
        v.string(),
        v.description('A list of group ids to associate this user with.  Comma delimited.'),
      ),
      header_text: v.pipe(
        v.string(),
        v.description('Text to display to the user in the header of the UI'),
        v.metadata({ examples: ['User-specific message.'] }),
      ),
      imported_password_hash: v.pipe(
        v.string(),
        v.description(
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description('Preferred language'),
        v.metadata({ examples: ['en'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("User's full name"),
        v.metadata({ examples: ['John Doe'] }),
      ),
      notes: v.pipe(
        v.string(),
        v.description('Any internal notes on the user'),
        v.metadata({ examples: ['Internal notes on this user.'] }),
      ),
      notification_daily_send_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
        v.metadata({ examples: [18] }),
      ),
      office_integration_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable integration with Office for the web?'),
        v.metadata({ examples: [true] }),
      ),
      password: v.pipe(v.string(), v.description('User password.')),
      password_confirmation: v.pipe(
        v.string(),
        v.description(
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
        ),
      ),
      password_validity_days: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Number of days to allow user to use the same password'),
        v.metadata({ examples: [1] }),
      ),
      receive_admin_alerts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
        v.metadata({ examples: [true] }),
      ),
      require_2fa: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('2FA required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      require_password_change: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is a password change required upon next user login?'),
        v.metadata({ examples: [true] }),
      ),
      restapi_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can this user access the REST API?'),
        v.metadata({ examples: [true] }),
      ),
      self_managed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description("Does this user manage it's own credentials or is it a shared/bot user?"),
        v.metadata({ examples: [true] }),
      ),
      sftp_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user access with SFTP?'),
        v.metadata({ examples: [true] }),
      ),
      site_admin: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user an administrator for this site?'),
        v.metadata({ examples: [true] }),
      ),
      skip_welcome_screen: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Skip Welcome page in the UI?'),
        v.metadata({ examples: [true] }),
      ),
      ssl_required: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('SSL required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      sso_strategy_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('SSO (Single Sign On) strategy ID for the user, if applicable.'),
        v.metadata({ examples: [1] }),
      ),
      subscribe_to_newsletter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user subscribed to the newsletter?'),
        v.metadata({ examples: [true] }),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('User time zone'),
        v.metadata({ examples: ['Pacific Time (US & Canada)'] }),
      ),
      user_root: v.pipe(
        v.string(),
        v.description(
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description("User's username"),
        v.metadata({ examples: ['user'] }),
      ),
    }),
  ),
  response: UserEntitySchema,
})

export const getGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: GroupEntitySchema,
})

export const deleteGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchGroupsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      admin_ids: v.pipe(
        v.string(),
        v.description(
          'A list of group admin user ids. If sent as a string, should be comma-delimited.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Group name.')),
      notes: v.pipe(v.string(), v.description('Group notes.')),
      user_ids: v.pipe(
        v.string(),
        v.description('A list of user ids. If sent as a string, should be comma-delimited.'),
      ),
    }),
  ),
  response: GroupEntitySchema,
})

export const getHistoryHandler = defineHandler({
  query: v.partial(
    v.object({
      start_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      display: v.string(),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(ActionEntitySchema),
})

export const getHistoryFilesPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      start_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      display: v.string(),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
    }),
  ),
  response: v.array(ActionEntitySchema),
})

export const getHistoryFoldersPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      start_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      display: v.string(),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
    }),
  ),
  response: v.array(ActionEntitySchema),
})

export const getHistoryLoginHandler = defineHandler({
  query: v.partial(
    v.object({
      start_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      display: v.string(),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
    }),
  ),
  response: v.array(ActionEntitySchema),
})

export const getHistoryUsersUserIdHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      start_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      display: v.string(),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
    }),
  ),
  response: v.array(ActionEntitySchema),
})

export const getHistoryExportResultsHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    history_export_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(HistoryExportResultEntitySchema),
})

export const postHistoryExportsHandler = defineHandler({
  form: v.partial(
    v.object({
      end_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End date/time of export range.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      query_action: v.pipe(
        v.string(),
        v.description(
          'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
        ),
        v.metadata({ examples: ['read'] }),
      ),
      query_destination: v.pipe(
        v.string(),
        v.description('Return results that are file moves with this path as destination.'),
        v.metadata({ examples: ['DestFolder'] }),
      ),
      query_failure_type: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
        ),
        v.metadata({ examples: ['bad_password'] }),
      ),
      query_file_id: v.pipe(
        v.string(),
        v.description(
          'Return results that are file actions related to the file indicated by this File ID',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_folder: v.pipe(
        v.string(),
        v.description(
          'Return results that are file actions related to files or folders inside this folder path.',
        ),
        v.metadata({ examples: ['Folder'] }),
      ),
      query_interface: v.pipe(
        v.string(),
        v.description(
          'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
        ),
        v.metadata({ examples: ['ftp'] }),
      ),
      query_ip: v.pipe(
        v.string(),
        v.description('Filter results by this IP address.'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      query_parent_id: v.pipe(
        v.string(),
        v.description(
          'Return results that are file actions inside the parent folder specified by this folder ID',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_path: v.pipe(
        v.string(),
        v.description('Return results that are file actions related to this path.'),
        v.metadata({ examples: ['MyFile.txt'] }),
      ),
      query_src: v.pipe(
        v.string(),
        v.description('Return results that are file moves originating from this path.'),
        v.metadata({ examples: ['SrcFolder'] }),
      ),
      query_target_id: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_target_name: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
        ),
        v.metadata({ examples: ['full'] }),
      ),
      query_target_permission: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
        ),
        v.metadata({ examples: ['full'] }),
      ),
      query_target_permission_set: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
        ),
        v.metadata({ examples: ['desktop_app'] }),
      ),
      query_target_platform: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
        ),
        v.metadata({ examples: ['windows'] }),
      ),
      query_target_user_id: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_target_username: v.pipe(
        v.string(),
        v.description(
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
        ),
        v.metadata({ examples: ['jerry'] }),
      ),
      query_user_id: v.pipe(
        v.string(),
        v.description(
          'Return results that are actions performed by the user indiciated by this User ID',
        ),
        v.metadata({ examples: ['1'] }),
      ),
      query_username: v.pipe(
        v.string(),
        v.description('Filter results by this username.'),
        v.metadata({ examples: ['jerry'] }),
      ),
      start_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Start date/time of export range.'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    }),
  ),
  response: HistoryExportEntitySchema,
})

export const getHistoryExportsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: HistoryExportEntitySchema,
})

export const getInboxRecipientsHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sort_by: v.optional(v.object({})),
    filter: v.optional(v.object({})),
    filter_gt: v.optional(v.object({})),
    filter_gteq: v.optional(v.object({})),
    filter_like: v.optional(v.object({})),
    filter_lt: v.optional(v.object({})),
    filter_lteq: v.optional(v.object({})),
    inbox_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(InboxRecipientEntitySchema),
})

export const postInboxRecipientsHandler = defineHandler({
  form: v.object({
    company: v.optional(
      v.pipe(
        v.string(),
        v.description('Company of recipient.'),
        v.metadata({ examples: ['Acme Ltd'] }),
      ),
    ),
    inbox_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('Inbox to share.'),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of recipient.'),
        v.metadata({ examples: ['John Smith'] }),
      ),
    ),
    note: v.optional(
      v.pipe(
        v.string(),
        v.description('Note to include in email.'),
        v.metadata({ examples: ['Just a note.'] }),
      ),
    ),
    recipient: v.pipe(
      v.string(),
      v.description('Email address to share this inbox with.'),
      v.metadata({ examples: ['johndoe@gmail.com'] }),
    ),
    share_after_create: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Set to true to share the link with the recipient upon creation.'),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: InboxRecipientEntitySchema,
})

export const getInboxRegistrationsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      folder_behavior_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(InboxRegistrationEntitySchema),
})

export const getInboxUploadsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      inbox_registration_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      inbox_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(InboxUploadEntitySchema),
})

export const getInvoicesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(AccountLineItemEntitySchema),
})

export const getInvoicesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AccountLineItemEntitySchema,
})

export const getIpAddressesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(IpAddressEntitySchema),
})

export const getIpAddressesExavaultReservedHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(PublicIpAddressEntitySchema),
})

export const getIpAddressesReservedHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(PublicIpAddressEntitySchema),
})

export const getLocksPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      include_children: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(LockEntitySchema),
})

export const postLocksPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  form: v.partial(
    v.object({
      allow_access_by_any_user: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow lock to be updated by any user?'),
      ),
      exclusive: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is lock exclusive?'),
      ),
      recursive: v.pipe(v.string(), v.description('Does lock apply to subfolders?')),
      timeout: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Lock timeout length'),
      ),
    }),
  ),
  response: LockEntitySchema,
})

export const deleteLocksPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.object({ token: v.string() }),
})

export const getMessageCommentReactionsHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    message_comment_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(MessageCommentReactionEntitySchema),
})

export const postMessageCommentReactionsHandler = defineHandler({
  form: v.object({
    emoji: v.pipe(v.string(), v.description('Emoji to react with.')),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: MessageCommentReactionEntitySchema,
})

export const getMessageCommentReactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MessageCommentReactionEntitySchema,
})

export const deleteMessageCommentReactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getMessageCommentsHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    message_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(MessageCommentEntitySchema),
})

export const postMessageCommentsHandler = defineHandler({
  form: v.object({
    body: v.pipe(v.string(), v.description('Comment body.')),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: MessageCommentEntitySchema,
})

export const getMessageCommentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MessageCommentEntitySchema,
})

export const deleteMessageCommentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchMessageCommentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.object({ body: v.pipe(v.string(), v.description('Comment body.')) }),
  response: MessageCommentEntitySchema,
})

export const getMessageReactionsHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    message_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(MessageReactionEntitySchema),
})

export const postMessageReactionsHandler = defineHandler({
  form: v.object({
    emoji: v.pipe(v.string(), v.description('Emoji to react with.')),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: MessageReactionEntitySchema,
})

export const getMessageReactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MessageReactionEntitySchema,
})

export const deleteMessageReactionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getMessagesHandler = defineHandler({
  query: v.object({
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    project_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: v.array(MessageEntitySchema),
})

export const postMessagesHandler = defineHandler({
  form: v.object({
    body: v.pipe(
      v.string(),
      v.description('Message body.'),
      v.metadata({ examples: ['We should upgrade our Files.com account!'] }),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('Project to which the message should be attached.'),
    ),
    subject: v.pipe(
      v.string(),
      v.description('Message subject.'),
      v.metadata({ examples: ['Files.com Account Upgrade'] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: MessageEntitySchema,
})

export const getMessagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: MessageEntitySchema,
})

export const deleteMessagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchMessagesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.object({
    body: v.pipe(
      v.string(),
      v.description('Message body.'),
      v.metadata({ examples: ['We should upgrade our Files.com account!'] }),
    ),
    project_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('Project to which the message should be attached.'),
    ),
    subject: v.pipe(
      v.string(),
      v.description('Message subject.'),
      v.metadata({ examples: ['Files.com Account Upgrade'] }),
    ),
  }),
  response: MessageEntitySchema,
})

export const getNotificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      path: v.string(),
      include_ancestors: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(NotificationEntitySchema),
})

export const postNotificationsHandler = defineHandler({
  form: v.partial(
    v.object({
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'The ID of the group to notify.  Provide `user_id`, `username` or `group_id`.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('Custom message to include in notification emails.'),
        v.metadata({ examples: ['custom notification email message'] }),
      ),
      notify_on_copy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
        ),
      ),
      notify_on_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers notification when deleting files from this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_download: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers notification when downloading files from this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_move: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers notification when moving files to this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_upload: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers notification when uploading new files to this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_user_actions: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If `true` actions initiated by the user will still result in a notification',
        ),
      ),
      path: v.pipe(v.string(), v.description('Path')),
      recursive: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If `true`, enable notifications for each subfolder in this path'),
      ),
      send_interval: v.pipe(
        v.string(),
        v.description(
          'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
        ),
        v.metadata({ examples: ['daily'] }),
      ),
      trigger_by_share_recipients: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Notify when actions are performed by a share recipient?'),
        v.metadata({ examples: [true] }),
      ),
      triggering_filenames: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('Array of filenames (possibly with wildcards) to match for action path'),
        v.metadata({ examples: [['*.jpg', 'notify_file.txt']] }),
      ),
      triggering_group_ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description('Only notify on actions made by a member of one of the specified groups'),
        v.metadata({ examples: [[1]] }),
      ),
      triggering_user_ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description('Only notify on actions made one of the specified users'),
        v.metadata({ examples: [[1]] }),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The id of the user to notify. Provide `user_id`, `username` or `group_id`.'),
      ),
      username: v.pipe(
        v.string(),
        v.description(
          'The username of the user to notify.  Provide `user_id`, `username` or `group_id`.',
        ),
      ),
    }),
  ),
  response: NotificationEntitySchema,
})

export const getNotificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: NotificationEntitySchema,
})

export const deleteNotificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchNotificationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('Custom message to include in notification emails.'),
        v.metadata({ examples: ['custom notification email message'] }),
      ),
      notify_on_copy: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
        ),
      ),
      notify_on_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers notification when deleting files from this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_download: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers notification when downloading files from this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_move: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers notification when moving files to this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_on_upload: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Triggers notification when uploading new files to this path'),
        v.metadata({ examples: [true] }),
      ),
      notify_user_actions: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If `true` actions initiated by the user will still result in a notification',
        ),
      ),
      recursive: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If `true`, enable notifications for each subfolder in this path'),
      ),
      send_interval: v.pipe(
        v.string(),
        v.description(
          'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
        ),
        v.metadata({ examples: ['daily'] }),
      ),
      trigger_by_share_recipients: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Notify when actions are performed by a share recipient?'),
        v.metadata({ examples: [true] }),
      ),
      triggering_filenames: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description('Array of filenames (possibly with wildcards) to match for action path'),
        v.metadata({ examples: [['*.jpg', 'notify_file.txt']] }),
      ),
      triggering_group_ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description('Only notify on actions made by a member of one of the specified groups'),
        v.metadata({ examples: [[1]] }),
      ),
      triggering_user_ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description('Only notify on actions made one of the specified users'),
        v.metadata({ examples: [[1]] }),
      ),
    }),
  ),
  response: NotificationEntitySchema,
})

export const getPaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(AccountLineItemEntitySchema),
})

export const getPaymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AccountLineItemEntitySchema,
})

export const getPermissionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      path: v.string(),
      group_id: v.string(),
      user_id: v.string(),
      include_groups: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(PermissionEntitySchema),
})

export const postPermissionsHandler = defineHandler({
  form: v.partial(
    v.object({
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Group ID'),
      ),
      path: v.pipe(v.string(), v.description('Folder path')),
      permission: v.pipe(
        v.string(),
        v.description(
          ' Permission type.  Can be `admin`, `full`, `readonly`, `writeonly`, `list`, or `history`',
        ),
      ),
      recursive: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Apply to subfolders recursively?'),
      ),
      user_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('User ID.  Provide `username` or `user_id`'),
      ),
      username: v.pipe(
        v.string(),
        v.description('User username.  Provide `username` or `user_id`'),
      ),
    }),
  ),
  response: PermissionEntitySchema,
})

export const deletePermissionsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getPrioritiesHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    path: v.string(),
  }),
  response: v.array(PriorityEntitySchema),
})

export const getProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(ProjectEntitySchema),
})

export const postProjectsHandler = defineHandler({
  form: v.object({
    global_access: v.pipe(
      v.string(),
      v.description('Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.'),
    ),
  }),
  response: ProjectEntitySchema,
})

export const getProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ProjectEntitySchema,
})

export const deleteProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.object({
    global_access: v.pipe(
      v.string(),
      v.description('Global permissions.  Can be: `none`, `anyone_with_read`, `anyone_with_full`.'),
    ),
  }),
  response: ProjectEntitySchema,
})

export const getPublicKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(PublicKeyEntitySchema),
})

export const postPublicKeysHandler = defineHandler({
  form: v.object({
    public_key: v.pipe(v.string(), v.description('Actual contents of SSH key.')),
    title: v.pipe(
      v.string(),
      v.description('Internal reference for key.'),
      v.metadata({ examples: ['My Main Key'] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: PublicKeyEntitySchema,
})

export const getPublicKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: PublicKeyEntitySchema,
})

export const deletePublicKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchPublicKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.object({
    title: v.pipe(
      v.string(),
      v.description('Internal reference for key.'),
      v.metadata({ examples: ['My Main Key'] }),
    ),
  }),
  response: PublicKeyEntitySchema,
})

export const getRemoteBandwidthSnapshotsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(RemoteBandwidthSnapshotEntitySchema),
})

export const getRemoteServersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(RemoteServerEntitySchema),
})

export const postRemoteServersHandler = defineHandler({
  form: v.partial(
    v.object({
      aws_access_key: v.pipe(
        v.string(),
        v.description('AWS Access Key.'),
        v.metadata({ examples: ['example'] }),
      ),
      aws_secret_key: v.pipe(v.string(), v.description('AWS secret key.')),
      azure_blob_storage_access_key: v.pipe(
        v.string(),
        v.description('Azure Blob Storage secret key.'),
      ),
      azure_blob_storage_account: v.pipe(
        v.string(),
        v.description('Azure Blob Storage Account name'),
        v.metadata({ examples: ['storage-account-name'] }),
      ),
      azure_blob_storage_container: v.pipe(
        v.string(),
        v.description('Azure Blob Storage Container name'),
        v.metadata({ examples: ['container-name'] }),
      ),
      azure_blob_storage_sas_token: v.pipe(
        v.string(),
        v.description('Shared Access Signature (SAS) token'),
        v.metadata({ examples: ['storage-sas-token'] }),
      ),
      azure_files_storage_access_key: v.pipe(
        v.string(),
        v.description('Azure File Storage access key.'),
      ),
      azure_files_storage_account: v.pipe(
        v.string(),
        v.description('Azure File Storage Account name'),
        v.metadata({ examples: ['storage-account-name'] }),
      ),
      azure_files_storage_sas_token: v.pipe(
        v.string(),
        v.description('Shared Access Signature (SAS) token'),
        v.metadata({ examples: ['storage-sas-token'] }),
      ),
      azure_files_storage_share_name: v.pipe(
        v.string(),
        v.description('Azure File Storage Share name'),
        v.metadata({ examples: ['share-name'] }),
      ),
      backblaze_b2_application_key: v.pipe(
        v.string(),
        v.description('Backblaze B2 Cloud Storage applicationKey.'),
      ),
      backblaze_b2_bucket: v.pipe(
        v.string(),
        v.description('Backblaze B2 Cloud Storage Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      backblaze_b2_key_id: v.pipe(v.string(), v.description('Backblaze B2 Cloud Storage keyID.')),
      backblaze_b2_s3_endpoint: v.pipe(
        v.string(),
        v.description('Backblaze B2 Cloud Storage S3 Endpoint'),
        v.metadata({ examples: ['s3.us-west-001.backblazeb2.com'] }),
      ),
      enable_dedicated_ips: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('`true` if remote server only accepts connections from dedicated IPs'),
        v.metadata({ examples: [true] }),
      ),
      filebase_access_key: v.pipe(
        v.string(),
        v.description('Filebase Access Key.'),
        v.metadata({ examples: ['example'] }),
      ),
      filebase_bucket: v.pipe(
        v.string(),
        v.description('Filebase Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      filebase_secret_key: v.pipe(v.string(), v.description('Filebase secret key')),
      files_agent_permission_set: v.pipe(
        v.picklist(['read_write', 'read_only', 'write_only']),
        v.description('Local permissions for files agent. read_only, write_only, or read_write'),
        v.metadata({ examples: ['read_write'] }),
      ),
      files_agent_root: v.pipe(
        v.string(),
        v.description('Agent local root path'),
        v.metadata({ examples: ['example'] }),
      ),
      google_cloud_storage_bucket: v.pipe(
        v.string(),
        v.description('Google Cloud Storage bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      google_cloud_storage_credentials_json: v.pipe(
        v.string(),
        v.description(
          'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
        ),
      ),
      google_cloud_storage_project_id: v.pipe(
        v.string(),
        v.description('Google Cloud Project ID'),
        v.metadata({ examples: ['my-project'] }),
      ),
      hostname: v.pipe(
        v.string(),
        v.description('Hostname or IP address'),
        v.metadata({ examples: ['remote-server.com'] }),
      ),
      max_connections: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        ),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Internal name for your reference'),
        v.metadata({ examples: ['My Remote server'] }),
      ),
      one_drive_account_type: v.pipe(
        v.picklist(['personal', 'business_other']),
        v.description('Either personal or business_other account types'),
        v.metadata({ examples: ['personal'] }),
      ),
      password: v.pipe(v.string(), v.description('Password if needed.')),
      pin_to_site_region: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        ),
        v.metadata({ examples: [true] }),
      ),
      port: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Port for remote server.  Not needed for S3.'),
        v.metadata({ examples: [1] }),
      ),
      private_key: v.pipe(v.string(), v.description('Private key if needed.')),
      private_key_passphrase: v.pipe(
        v.string(),
        v.description('Passphrase for private key if needed.'),
      ),
      rackspace_api_key: v.pipe(
        v.string(),
        v.description('Rackspace API key from the Rackspace Cloud Control Panel.'),
      ),
      rackspace_container: v.pipe(
        v.string(),
        v.description('The name of the container (top level directory) where files will sync.'),
        v.metadata({ examples: ['my-container'] }),
      ),
      rackspace_region: v.pipe(
        v.string(),
        v.description(
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        ),
        v.metadata({ examples: ['dfw'] }),
      ),
      rackspace_username: v.pipe(
        v.string(),
        v.description('Rackspace username used to login to the Rackspace Cloud Control Panel.'),
        v.metadata({ examples: ['rackspaceuser'] }),
      ),
      reset_authentication: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Reset authenticated account'),
      ),
      s3_bucket: v.pipe(
        v.string(),
        v.description('S3 bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      s3_compatible_access_key: v.pipe(
        v.string(),
        v.description('S3-compatible Access Key.'),
        v.metadata({ examples: ['example'] }),
      ),
      s3_compatible_bucket: v.pipe(
        v.string(),
        v.description('S3-compatible Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      s3_compatible_endpoint: v.pipe(
        v.string(),
        v.description('S3-compatible endpoint'),
        v.metadata({ examples: ['mys3platform.com'] }),
      ),
      s3_compatible_region: v.pipe(
        v.string(),
        v.description('S3-compatible endpoint'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      s3_compatible_secret_key: v.pipe(v.string(), v.description('S3-compatible secret key')),
      s3_region: v.pipe(
        v.string(),
        v.description('S3 region'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      server_certificate: v.pipe(
        v.picklist(['require_match', 'allow_any']),
        v.description('Remote server certificate'),
        v.metadata({ examples: ['require_match'] }),
      ),
      server_host_key: v.pipe(
        v.string(),
        v.description(
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        ),
        v.metadata({ examples: ['[public key]'] }),
      ),
      server_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Remote server type.'),
        v.metadata({ examples: ['s3'] }),
      ),
      ssl: v.pipe(
        v.picklist(['if_available', 'require', 'require_implicit', 'never']),
        v.description('Should we require SSL?'),
        v.metadata({ examples: ['if_available'] }),
      ),
      ssl_certificate: v.pipe(v.string(), v.description('SSL client certificate.')),
      username: v.pipe(
        v.string(),
        v.description('Remote server username.  Not needed for S3 buckets.'),
        v.metadata({ examples: ['user'] }),
      ),
      wasabi_access_key: v.pipe(
        v.string(),
        v.description('Wasabi access key.'),
        v.metadata({ examples: ['example'] }),
      ),
      wasabi_bucket: v.pipe(
        v.string(),
        v.description('Wasabi Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      wasabi_region: v.pipe(
        v.string(),
        v.description('Wasabi region'),
        v.metadata({ examples: ['us-west-1'] }),
      ),
      wasabi_secret_key: v.pipe(v.string(), v.description('Wasabi secret key.')),
    }),
  ),
  response: RemoteServerEntitySchema,
})

export const getRemoteServersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: RemoteServerEntitySchema,
})

export const deleteRemoteServersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchRemoteServersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      aws_access_key: v.pipe(
        v.string(),
        v.description('AWS Access Key.'),
        v.metadata({ examples: ['example'] }),
      ),
      aws_secret_key: v.pipe(v.string(), v.description('AWS secret key.')),
      azure_blob_storage_access_key: v.pipe(
        v.string(),
        v.description('Azure Blob Storage secret key.'),
      ),
      azure_blob_storage_account: v.pipe(
        v.string(),
        v.description('Azure Blob Storage Account name'),
        v.metadata({ examples: ['storage-account-name'] }),
      ),
      azure_blob_storage_container: v.pipe(
        v.string(),
        v.description('Azure Blob Storage Container name'),
        v.metadata({ examples: ['container-name'] }),
      ),
      azure_blob_storage_sas_token: v.pipe(
        v.string(),
        v.description('Shared Access Signature (SAS) token'),
        v.metadata({ examples: ['storage-sas-token'] }),
      ),
      azure_files_storage_access_key: v.pipe(
        v.string(),
        v.description('Azure File Storage access key.'),
      ),
      azure_files_storage_account: v.pipe(
        v.string(),
        v.description('Azure File Storage Account name'),
        v.metadata({ examples: ['storage-account-name'] }),
      ),
      azure_files_storage_sas_token: v.pipe(
        v.string(),
        v.description('Shared Access Signature (SAS) token'),
        v.metadata({ examples: ['storage-sas-token'] }),
      ),
      azure_files_storage_share_name: v.pipe(
        v.string(),
        v.description('Azure File Storage Share name'),
        v.metadata({ examples: ['share-name'] }),
      ),
      backblaze_b2_application_key: v.pipe(
        v.string(),
        v.description('Backblaze B2 Cloud Storage applicationKey.'),
      ),
      backblaze_b2_bucket: v.pipe(
        v.string(),
        v.description('Backblaze B2 Cloud Storage Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      backblaze_b2_key_id: v.pipe(v.string(), v.description('Backblaze B2 Cloud Storage keyID.')),
      backblaze_b2_s3_endpoint: v.pipe(
        v.string(),
        v.description('Backblaze B2 Cloud Storage S3 Endpoint'),
        v.metadata({ examples: ['s3.us-west-001.backblazeb2.com'] }),
      ),
      enable_dedicated_ips: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('`true` if remote server only accepts connections from dedicated IPs'),
        v.metadata({ examples: [true] }),
      ),
      filebase_access_key: v.pipe(
        v.string(),
        v.description('Filebase Access Key.'),
        v.metadata({ examples: ['example'] }),
      ),
      filebase_bucket: v.pipe(
        v.string(),
        v.description('Filebase Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      filebase_secret_key: v.pipe(v.string(), v.description('Filebase secret key')),
      files_agent_permission_set: v.pipe(
        v.picklist(['read_write', 'read_only', 'write_only']),
        v.description('Local permissions for files agent. read_only, write_only, or read_write'),
        v.metadata({ examples: ['read_write'] }),
      ),
      files_agent_root: v.pipe(
        v.string(),
        v.description('Agent local root path'),
        v.metadata({ examples: ['example'] }),
      ),
      google_cloud_storage_bucket: v.pipe(
        v.string(),
        v.description('Google Cloud Storage bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      google_cloud_storage_credentials_json: v.pipe(
        v.string(),
        v.description(
          'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
        ),
      ),
      google_cloud_storage_project_id: v.pipe(
        v.string(),
        v.description('Google Cloud Project ID'),
        v.metadata({ examples: ['my-project'] }),
      ),
      hostname: v.pipe(
        v.string(),
        v.description('Hostname or IP address'),
        v.metadata({ examples: ['remote-server.com'] }),
      ),
      max_connections: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
        ),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Internal name for your reference'),
        v.metadata({ examples: ['My Remote server'] }),
      ),
      one_drive_account_type: v.pipe(
        v.picklist(['personal', 'business_other']),
        v.description('Either personal or business_other account types'),
        v.metadata({ examples: ['personal'] }),
      ),
      password: v.pipe(v.string(), v.description('Password if needed.')),
      pin_to_site_region: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
        ),
        v.metadata({ examples: [true] }),
      ),
      port: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Port for remote server.  Not needed for S3.'),
        v.metadata({ examples: [1] }),
      ),
      private_key: v.pipe(v.string(), v.description('Private key if needed.')),
      private_key_passphrase: v.pipe(
        v.string(),
        v.description('Passphrase for private key if needed.'),
      ),
      rackspace_api_key: v.pipe(
        v.string(),
        v.description('Rackspace API key from the Rackspace Cloud Control Panel.'),
      ),
      rackspace_container: v.pipe(
        v.string(),
        v.description('The name of the container (top level directory) where files will sync.'),
        v.metadata({ examples: ['my-container'] }),
      ),
      rackspace_region: v.pipe(
        v.string(),
        v.description(
          'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
        ),
        v.metadata({ examples: ['dfw'] }),
      ),
      rackspace_username: v.pipe(
        v.string(),
        v.description('Rackspace username used to login to the Rackspace Cloud Control Panel.'),
        v.metadata({ examples: ['rackspaceuser'] }),
      ),
      reset_authentication: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Reset authenticated account'),
      ),
      s3_bucket: v.pipe(
        v.string(),
        v.description('S3 bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      s3_compatible_access_key: v.pipe(
        v.string(),
        v.description('S3-compatible Access Key.'),
        v.metadata({ examples: ['example'] }),
      ),
      s3_compatible_bucket: v.pipe(
        v.string(),
        v.description('S3-compatible Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      s3_compatible_endpoint: v.pipe(
        v.string(),
        v.description('S3-compatible endpoint'),
        v.metadata({ examples: ['mys3platform.com'] }),
      ),
      s3_compatible_region: v.pipe(
        v.string(),
        v.description('S3-compatible endpoint'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      s3_compatible_secret_key: v.pipe(v.string(), v.description('S3-compatible secret key')),
      s3_region: v.pipe(
        v.string(),
        v.description('S3 region'),
        v.metadata({ examples: ['us-east-1'] }),
      ),
      server_certificate: v.pipe(
        v.picklist(['require_match', 'allow_any']),
        v.description('Remote server certificate'),
        v.metadata({ examples: ['require_match'] }),
      ),
      server_host_key: v.pipe(
        v.string(),
        v.description(
          'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
        ),
        v.metadata({ examples: ['[public key]'] }),
      ),
      server_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Remote server type.'),
        v.metadata({ examples: ['s3'] }),
      ),
      ssl: v.pipe(
        v.picklist(['if_available', 'require', 'require_implicit', 'never']),
        v.description('Should we require SSL?'),
        v.metadata({ examples: ['if_available'] }),
      ),
      ssl_certificate: v.pipe(v.string(), v.description('SSL client certificate.')),
      username: v.pipe(
        v.string(),
        v.description('Remote server username.  Not needed for S3 buckets.'),
        v.metadata({ examples: ['user'] }),
      ),
      wasabi_access_key: v.pipe(
        v.string(),
        v.description('Wasabi access key.'),
        v.metadata({ examples: ['example'] }),
      ),
      wasabi_bucket: v.pipe(
        v.string(),
        v.description('Wasabi Bucket name'),
        v.metadata({ examples: ['my-bucket'] }),
      ),
      wasabi_region: v.pipe(
        v.string(),
        v.description('Wasabi region'),
        v.metadata({ examples: ['us-west-1'] }),
      ),
      wasabi_secret_key: v.pipe(v.string(), v.description('Wasabi secret key.')),
    }),
  ),
  response: RemoteServerEntitySchema,
})

export const getRemoteServersIdConfigurationFileHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: RemoteServerConfigurationFileEntitySchema,
})

export const postRemoteServersIdConfigurationFileHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      api_token: v.pipe(
        v.string(),
        v.description('Files Agent API Token'),
        v.metadata({ examples: ['example'] }),
      ),
      config_version: v.pipe(
        v.string(),
        v.description('agent config version'),
        v.metadata({ examples: ['example'] }),
      ),
      hostname: v.pipe(v.string(), v.metadata({ examples: ['example'] })),
      permission_set: v.pipe(v.string(), v.metadata({ examples: ['full'] })),
      port: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Incoming port for files agent connections'),
        v.metadata({ examples: [1] }),
      ),
      private_key: v.pipe(
        v.string(),
        v.description('private key'),
        v.metadata({ examples: ['example'] }),
      ),
      public_key: v.pipe(
        v.string(),
        v.description('public key'),
        v.metadata({ examples: ['example'] }),
      ),
      root: v.pipe(
        v.string(),
        v.description('Agent local root path'),
        v.metadata({ examples: ['example'] }),
      ),
      server_host_key: v.pipe(v.string(), v.metadata({ examples: ['example'] })),
      status: v.pipe(
        v.string(),
        v.description('either running or shutdown'),
        v.metadata({ examples: ['example'] }),
      ),
      subdomain: v.pipe(v.string(), v.metadata({ examples: ['example'] })),
    }),
  ),
  response: RemoteServerConfigurationFileEntitySchema,
})

export const getRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      mine: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      path: v.string(),
    }),
  ),
  response: v.array(RequestEntitySchema),
})

export const postRequestsHandler = defineHandler({
  form: v.object({
    destination: v.pipe(
      v.string(),
      v.description('Destination filename (without extension) to request.'),
    ),
    group_ids: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A list of group IDs to request the file from. If sent as a string, it should be comma-delimited.',
        ),
      ),
    ),
    path: v.pipe(v.string(), v.description('Folder path on which to request the file.')),
    user_ids: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A list of user IDs to request the file from. If sent as a string, it should be comma-delimited.',
        ),
      ),
    ),
  }),
  response: RequestEntitySchema,
})

export const getRequestsFoldersPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      mine: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(RequestEntitySchema),
})

export const deleteRequestsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postSessionsHandler = defineHandler({
  form: v.partial(
    v.object({
      otp: v.pipe(
        v.string(),
        v.description('If this user has a 2FA device, provide its OTP or code here.'),
        v.metadata({ examples: ['123456'] }),
      ),
      partial_session_id: v.pipe(
        v.string(),
        v.description('Identifier for a partially-completed login'),
      ),
      password: v.pipe(
        v.string(),
        v.description('Password for sign in'),
        v.metadata({ examples: ['password'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('Username to sign in as'),
        v.metadata({ examples: ['username'] }),
      ),
    }),
  ),
  response: SessionEntitySchema,
})

export const deleteSessionsHandler = defineHandler({})

export const getSettingsChangesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(SettingsChangeEntitySchema),
})

export const getSftpHostKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(SftpHostKeyEntitySchema),
})

export const postSftpHostKeysHandler = defineHandler({
  form: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The friendly name of this SFTP Host Key.')),
      private_key: v.pipe(v.string(), v.description('The private key data.')),
    }),
  ),
  response: SftpHostKeyEntitySchema,
})

export const getSftpHostKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: SftpHostKeyEntitySchema,
})

export const deleteSftpHostKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchSftpHostKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The friendly name of this SFTP Host Key.')),
      private_key: v.pipe(v.string(), v.description('The private key data.')),
    }),
  ),
  response: SftpHostKeyEntitySchema,
})

export const getSiteHandler = defineHandler({ response: SiteEntitySchema })

export const patchSiteHandler = defineHandler({
  form: v.partial(
    v.object({
      active_sftp_host_key_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the currently selected custom SFTP Host Key'),
      ),
      allow_bundle_names: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Are manual Bundle names allowed?'),
      ),
      allowed_2fa_method_bypass_for_ftp_sftp_dav: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
        ),
      ),
      allowed_2fa_method_sms: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is SMS two factor authentication allowed?'),
      ),
      allowed_2fa_method_totp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is TOTP two factor authentication allowed?'),
      ),
      allowed_2fa_method_u2f: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is U2F two factor authentication allowed?'),
      ),
      allowed_2fa_method_webauthn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is WebAuthn two factor authentication allowed?'),
      ),
      allowed_2fa_method_yubi: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is yubikey two factor authentication allowed?'),
      ),
      allowed_countries: v.pipe(
        v.string(),
        v.description('Comma seperated list of allowed Country codes'),
      ),
      allowed_ips: v.pipe(v.string(), v.description('List of allowed IP addresses')),
      ask_about_overwrites: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
        ),
      ),
      bundle_activity_notifications: v.pipe(
        v.string(),
        v.description('Do Bundle owners receive activity notifications?'),
      ),
      bundle_expiration: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Site-wide Bundle expiration in days'),
      ),
      bundle_password_required: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Do Bundles require password protection?'),
      ),
      bundle_registration_notifications: v.pipe(
        v.string(),
        v.description('Do Bundle owners receive registration notification?'),
      ),
      bundle_require_share_recipient: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Do Bundles require recipients for sharing?'),
      ),
      bundle_upload_receipt_notifications: v.pipe(
        v.string(),
        v.description('Do Bundle uploaders receive upload confirmation notifications?'),
      ),
      bundle_watermark_attachment_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, will delete the file stored in bundle_watermark_attachment'),
      ),
      bundle_watermark_attachment_file: v.file(),
      bundle_watermark_value: v.pipe(
        v.object({}),
        v.description(
          'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
        ),
      ),
      color2_left: v.pipe(v.string(), v.description('Page link and button color')),
      color2_link: v.pipe(v.string(), v.description('Top bar link color')),
      color2_text: v.pipe(v.string(), v.description('Page link and button color')),
      color2_top: v.pipe(v.string(), v.description('Top bar background color')),
      color2_top_text: v.pipe(v.string(), v.description('Top bar text color')),
      custom_namespace: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is this site using a custom namespace for users?'),
      ),
      days_to_retain_backups: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Number of days to keep deleted files'),
      ),
      default_time_zone: v.pipe(v.string(), v.description('Site default time zone')),
      desktop_app: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the desktop app enabled?'),
      ),
      desktop_app_session_ip_pinning: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is desktop app session IP pinning enabled?'),
      ),
      desktop_app_session_lifetime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Desktop app session lifetime (in hours)'),
      ),
      disable_2fa_with_delay: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If set to true, we will begin the process of disabling 2FA on this site.'),
      ),
      disable_files_certificate_generation: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
        ),
      ),
      disable_password_reset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is password reset disabled?'),
      ),
      disable_users_from_inactivity_period_days: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'If greater than zero, users will unable to login if they do not show activity within this number of days.',
        ),
      ),
      disallowed_countries: v.pipe(
        v.string(),
        v.description('Comma seperated list of disallowed Country codes'),
      ),
      domain: v.pipe(v.string(), v.description('Custom domain')),
      domain_hsts_header: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
        ),
      ),
      domain_letsencrypt_chain: v.pipe(
        v.string(),
        v.description('Letsencrypt chain to use when registering SSL Certificate for domain.'),
      ),
      email: v.pipe(v.string(), v.description('Main email for this site')),
      folder_permissions_groups_only: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
        ),
      ),
      ftp_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is FTP enabled?'),
      ),
      icon128_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, will delete the file stored in icon128'),
      ),
      icon128_file: v.file(),
      icon16_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, will delete the file stored in icon16'),
      ),
      icon16_file: v.file(),
      icon32_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, will delete the file stored in icon32'),
      ),
      icon32_file: v.file(),
      icon48_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, will delete the file stored in icon48'),
      ),
      icon48_file: v.file(),
      immutable_files: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Are files protected from modification?'),
      ),
      include_password_in_welcome_email: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Include password in emails to new users?'),
      ),
      language: v.pipe(v.string(), v.description('Site default language')),
      ldap_base_dn: v.pipe(
        v.string(),
        v.description('Base DN for looking up users in LDAP server'),
      ),
      ldap_domain: v.pipe(
        v.string(),
        v.description('Domain name that will be appended to usernames'),
      ),
      ldap_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Main LDAP setting: is LDAP enabled?'),
      ),
      ldap_group_action: v.pipe(
        v.string(),
        v.description('Should we sync groups from LDAP server?'),
      ),
      ldap_group_exclusion: v.pipe(
        v.string(),
        v.description(
          'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
        ),
      ),
      ldap_group_inclusion: v.pipe(
        v.string(),
        v.description(
          'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
        ),
      ),
      ldap_host: v.pipe(v.string(), v.description('LDAP host')),
      ldap_host_2: v.pipe(v.string(), v.description('LDAP backup host')),
      ldap_host_3: v.pipe(v.string(), v.description('LDAP backup host')),
      ldap_password_change: v.pipe(v.string(), v.description('New LDAP password.')),
      ldap_password_change_confirmation: v.pipe(
        v.string(),
        v.description('Confirm new LDAP password.'),
      ),
      ldap_port: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('LDAP port'),
      ),
      ldap_secure: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Use secure LDAP?'),
      ),
      ldap_type: v.pipe(v.string(), v.description('LDAP type')),
      ldap_user_action: v.pipe(v.string(), v.description('Should we sync users from LDAP server?')),
      ldap_user_include_groups: v.pipe(
        v.string(),
        v.description(
          'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
        ),
      ),
      ldap_username: v.pipe(v.string(), v.description('Username for signing in to LDAP server.')),
      ldap_username_field: v.pipe(v.string(), v.description('LDAP username field')),
      login_help_text: v.pipe(v.string(), v.description('Login help text')),
      logo_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, will delete the file stored in logo'),
      ),
      logo_file: v.file(),
      max_prior_passwords: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Number of prior passwords to disallow'),
      ),
      mobile_app: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the mobile app enabled?'),
      ),
      mobile_app_session_ip_pinning: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is mobile app session IP pinning enabled?'),
      ),
      mobile_app_session_lifetime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Mobile app session lifetime (in hours)'),
      ),
      motd_text: v.pipe(
        v.string(),
        v.description('A message to show users when they connect via FTP or SFTP.'),
      ),
      motd_use_for_ftp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Show message to users connecting via FTP'),
      ),
      motd_use_for_sftp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Show message to users connecting via SFTP'),
      ),
      name: v.pipe(v.string(), v.description('Site name')),
      non_sso_groups_allowed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
        ),
      ),
      non_sso_users_allowed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
        ),
      ),
      office_integration_available: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow users to use Office for the web?'),
      ),
      office_integration_type: v.pipe(
        v.string(),
        v.description(
          'Office integration application used to edit and view the MS Office documents',
        ),
      ),
      opt_out_global: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Use servers in the USA only?'),
      ),
      overage_notify: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Notify site email of overages?'),
      ),
      password_min_length: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Shortest password length for users'),
      ),
      password_require_letter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Require a letter in passwords?'),
      ),
      password_require_mixed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Require lower and upper case letters in passwords?'),
      ),
      password_require_number: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Require a number in passwords?'),
      ),
      password_require_special: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Require special characters in password?'),
      ),
      password_require_unbreached: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
        ),
      ),
      password_requirements_apply_to_bundles: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
        ),
      ),
      password_validity_days: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Number of days password is valid'),
      ),
      pin_all_remote_servers_to_site_region: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
        ),
      ),
      reply_to_email: v.pipe(v.string(), v.description('Reply-to email for this site')),
      require_2fa: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Require two-factor authentication for all users?'),
      ),
      require_2fa_user_type: v.pipe(
        v.string(),
        v.description(
          'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
        ),
      ),
      session_expiry: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Session expiry in hours'),
      ),
      session_expiry_minutes: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Session expiry in minutes'),
      ),
      session_pinned_by_ip: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
        ),
      ),
      sftp_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is SFTP enabled?'),
      ),
      sftp_host_key_type: v.pipe(v.string(), v.description('Sftp Host Key Type')),
      sftp_insecure_ciphers: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
        ),
      ),
      sftp_user_root_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Use user FTP roots also for SFTP?'),
      ),
      sharing_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow bundle creation'),
      ),
      show_request_access_link: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Show request access link for users without access?  Currently unused.'),
      ),
      site_footer: v.pipe(v.string(), v.description('Custom site footer text')),
      site_header: v.pipe(v.string(), v.description('Custom site header text')),
      smtp_address: v.pipe(v.string(), v.description('SMTP server hostname or IP')),
      smtp_authentication: v.pipe(v.string(), v.description('SMTP server authentication type')),
      smtp_from: v.pipe(
        v.string(),
        v.description('From address to use when mailing through custom SMTP'),
      ),
      smtp_password: v.pipe(v.string(), v.description('Password for SMTP server.')),
      smtp_port: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('SMTP server port'),
      ),
      smtp_username: v.pipe(v.string(), v.description('SMTP server username')),
      ssl_required: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is SSL required?  Disabling this is insecure.'),
      ),
      subdomain: v.pipe(v.string(), v.description('Site subdomain')),
      tls_disabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.'),
      ),
      uploads_via_email_authentication: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?'),
      ),
      use_provided_modified_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow uploaders to set `provided_modified_at` for uploaded files?'),
      ),
      user_lockout: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Will users be locked out after incorrect login attempts?'),
      ),
      user_lockout_lock_period: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('How many hours to lock user out for failed password?'),
      ),
      user_lockout_tries: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Number of login tries within `user_lockout_within` hours before users are locked out',
        ),
      ),
      user_lockout_within: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Number of hours for user lockout window'),
      ),
      user_requests_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable User Requests feature'),
      ),
      user_requests_notify_admins: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Send email to site admins when a user request is received?'),
      ),
      welcome_custom_text: v.pipe(
        v.string(),
        v.description('Custom text send in user welcome email'),
      ),
      welcome_email_cc: v.pipe(
        v.string(),
        v.description('Include this email in welcome emails if enabled'),
      ),
      welcome_email_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Will the welcome email be sent to new users?'),
      ),
      welcome_email_subject: v.pipe(
        v.string(),
        v.description('Include this email subject in welcome emails if enabled'),
      ),
      welcome_screen: v.pipe(v.string(), v.description('Does the welcome screen appear?')),
      windows_mode_ftp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Does FTP user Windows emulation mode?'),
      ),
    }),
  ),
  response: SiteEntitySchema,
})

export const getSiteApiKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(ApiKeyEntitySchema),
})

export const postSiteApiKeysHandler = defineHandler({
  form: v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('User-supplied description of API key.'),
        v.metadata({ examples: ['example'] }),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('API Key expiration date'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Internal name for the API Key.  For your use.'),
        v.metadata({ examples: ['My Main API Key'] }),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('Folder path restriction for this api key.'),
        v.metadata({ examples: ['shared/docs'] }),
      ),
    ),
    permission_set: v.pipe(
      v.optional(
        v.picklist(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app']),
        'full',
      ),
      v.description(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
      v.metadata({ examples: ['full'] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: ApiKeyEntitySchema,
})

export const getSiteDnsRecordsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(DnsRecordEntitySchema),
})

export const getSiteIpAddressesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(IpAddressEntitySchema),
})

export const postSiteTestWebhookHandler = defineHandler({
  form: v.object({
    action: v.optional(
      v.pipe(v.string(), v.description('action for test body'), v.metadata({ examples: ['test'] })),
    ),
    body: v.optional(
      v.pipe(
        v.object({}),
        v.description('Additional body parameters.'),
        v.metadata({ examples: [{ 'test-param': 'testvalue' }] }),
      ),
    ),
    encoding: v.optional(
      v.pipe(
        v.string(),
        v.description('HTTP encoding method.  Can be JSON, XML, or RAW (form data).'),
        v.metadata({ examples: ['RAW'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.object({}),
        v.description('Additional request headers.'),
        v.metadata({ examples: [{ 'x-test-header': 'testvalue' }] }),
      ),
    ),
    method: v.optional(
      v.pipe(
        v.string(),
        v.description('HTTP method(GET or POST).'),
        v.metadata({ examples: ['GET'] }),
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description('URL for testing the webhook.'),
      v.metadata({ examples: ['https://www.site.com/...'] }),
    ),
  }),
  response: StatusEntitySchema,
})

export const getSiteUsageHandler = defineHandler({ response: UsageSnapshotEntitySchema })

export const getSsoStrategiesHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(SsoStrategyEntitySchema),
})

export const getSsoStrategiesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: SsoStrategyEntitySchema,
})

export const postSsoStrategiesIdSyncHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getStylesPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  response: StyleEntitySchema,
})

export const deleteStylesPathHandler = defineHandler({ param: v.object({ path: v.string() }) })

export const patchStylesPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  form: v.object({ file: v.pipe(v.file(), v.description('Logo for custom branding.')) }),
  response: StyleEntitySchema,
})

export const getUsageDailySnapshotsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(UsageDailySnapshotEntitySchema),
})

export const getUsageSnapshotsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(UsageSnapshotEntitySchema),
})

export const patchUserHandler = defineHandler({
  form: v.partial(
    v.object({
      allowed_ips: v.pipe(
        v.string(),
        v.description('A list of allowed IPs if applicable.  Newline delimited'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      announcements_read: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Signifies that the user has read all the announcements in the UI.'),
      ),
      attachments_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
        v.metadata({ examples: [true] }),
      ),
      authenticate_until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Scheduled Date/Time at which user will be deactivated'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      authentication_method: v.pipe(
        v.picklist([
          'password',
          'unused_former_ldap',
          'sso',
          'none',
          'email_signup',
          'password_with_imported_hash',
        ]),
        v.description('How is this user authenticated?'),
        v.metadata({ examples: ['password'] }),
      ),
      avatar_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, the avatar will be deleted.'),
      ),
      avatar_file: v.pipe(v.file(), v.description('An image file for your user avatar.')),
      billing_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Allow this user to perform operations on the account, payments, and invoices?',
        ),
      ),
      bypass_inactive_disable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Exempt this user from being disabled based on inactivity?'),
      ),
      bypass_site_allowed_ips: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow this user to skip site-wide IP blacklists?'),
      ),
      change_password: v.pipe(
        v.string(),
        v.description('Used for changing a password on an existing user.'),
      ),
      change_password_confirmation: v.pipe(
        v.string(),
        v.description(
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
        ),
      ),
      company: v.pipe(
        v.string(),
        v.description("User's company"),
        v.metadata({ examples: ['ACME Corp.'] }),
      ),
      dav_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user connect with WebDAV?'),
        v.metadata({ examples: [true] }),
      ),
      disabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
        v.metadata({ examples: [true] }),
      ),
      email: v.pipe(v.string(), v.description("User's email.")),
      ftp_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user access with FTP/FTPS?'),
        v.metadata({ examples: [true] }),
      ),
      grant_permission: v.pipe(
        v.string(),
        v.description(
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
        ),
      ),
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Group ID to associate this user with.'),
      ),
      group_ids: v.pipe(
        v.string(),
        v.description('A list of group ids to associate this user with.  Comma delimited.'),
      ),
      header_text: v.pipe(
        v.string(),
        v.description('Text to display to the user in the header of the UI'),
        v.metadata({ examples: ['User-specific message.'] }),
      ),
      imported_password_hash: v.pipe(
        v.string(),
        v.description(
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description('Preferred language'),
        v.metadata({ examples: ['en'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("User's full name"),
        v.metadata({ examples: ['John Doe'] }),
      ),
      notes: v.pipe(
        v.string(),
        v.description('Any internal notes on the user'),
        v.metadata({ examples: ['Internal notes on this user.'] }),
      ),
      notification_daily_send_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
        v.metadata({ examples: [18] }),
      ),
      office_integration_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable integration with Office for the web?'),
        v.metadata({ examples: [true] }),
      ),
      password: v.pipe(v.string(), v.description('User password.')),
      password_confirmation: v.pipe(
        v.string(),
        v.description(
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
        ),
      ),
      password_validity_days: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Number of days to allow user to use the same password'),
        v.metadata({ examples: [1] }),
      ),
      receive_admin_alerts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
        v.metadata({ examples: [true] }),
      ),
      require_2fa: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('2FA required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      require_password_change: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is a password change required upon next user login?'),
        v.metadata({ examples: [true] }),
      ),
      restapi_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can this user access the REST API?'),
        v.metadata({ examples: [true] }),
      ),
      self_managed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description("Does this user manage it's own credentials or is it a shared/bot user?"),
        v.metadata({ examples: [true] }),
      ),
      sftp_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user access with SFTP?'),
        v.metadata({ examples: [true] }),
      ),
      site_admin: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user an administrator for this site?'),
        v.metadata({ examples: [true] }),
      ),
      skip_welcome_screen: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Skip Welcome page in the UI?'),
        v.metadata({ examples: [true] }),
      ),
      ssl_required: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('SSL required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      sso_strategy_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('SSO (Single Sign On) strategy ID for the user, if applicable.'),
        v.metadata({ examples: [1] }),
      ),
      subscribe_to_newsletter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user subscribed to the newsletter?'),
        v.metadata({ examples: [true] }),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('User time zone'),
        v.metadata({ examples: ['Pacific Time (US & Canada)'] }),
      ),
      user_root: v.pipe(
        v.string(),
        v.description(
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description("User's username"),
        v.metadata({ examples: ['user'] }),
      ),
    }),
  ),
  response: UserEntitySchema,
})

export const getUserApiKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(ApiKeyEntitySchema),
})

export const postUserApiKeysHandler = defineHandler({
  form: v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('User-supplied description of API key.'),
        v.metadata({ examples: ['example'] }),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('API Key expiration date'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Internal name for the API Key.  For your use.'),
        v.metadata({ examples: ['My Main API Key'] }),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('Folder path restriction for this api key.'),
        v.metadata({ examples: ['shared/docs'] }),
      ),
    ),
    permission_set: v.pipe(
      v.optional(
        v.picklist(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app']),
        'full',
      ),
      v.description(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
      v.metadata({ examples: ['full'] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: ApiKeyEntitySchema,
})

export const getUserGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(GroupUserEntitySchema),
})

export const getUserPublicKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(PublicKeyEntitySchema),
})

export const postUserPublicKeysHandler = defineHandler({
  form: v.object({
    public_key: v.pipe(v.string(), v.description('Actual contents of SSH key.')),
    title: v.pipe(
      v.string(),
      v.description('Internal reference for key.'),
      v.metadata({ examples: ['My Main Key'] }),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description("User ID.  Provide a value of `0` to operate the current session's user."),
      ),
    ),
  }),
  response: PublicKeyEntitySchema,
})

export const getUserCipherUsesHandler = defineHandler({
  query: v.partial(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(UserCipherUseEntitySchema),
})

export const getUserRequestsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(UserRequestEntitySchema),
})

export const postUserRequestsHandler = defineHandler({
  form: v.object({
    details: v.pipe(v.string(), v.description('Details of the user request')),
    email: v.pipe(v.string(), v.description('Email of user requested')),
    name: v.pipe(v.string(), v.description('Name of user requested')),
  }),
  response: UserRequestEntitySchema,
})

export const getUserRequestsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: UserRequestEntitySchema,
})

export const deleteUserRequestsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      ids: v.string(),
      'q[username]': v.string(),
      'q[email]': v.string(),
      'q[notes]': v.string(),
      'q[admin]': v.string(),
      'q[allowed_ips]': v.string(),
      'q[password_validity_days]': v.string(),
      'q[ssl_required]': v.string(),
      search: v.string(),
    }),
  ),
  response: v.array(UserEntitySchema),
})

export const postUsersHandler = defineHandler({
  form: v.partial(
    v.object({
      allowed_ips: v.pipe(
        v.string(),
        v.description('A list of allowed IPs if applicable.  Newline delimited'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      announcements_read: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Signifies that the user has read all the announcements in the UI.'),
      ),
      attachments_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
        v.metadata({ examples: [true] }),
      ),
      authenticate_until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Scheduled Date/Time at which user will be deactivated'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      authentication_method: v.pipe(
        v.picklist([
          'password',
          'unused_former_ldap',
          'sso',
          'none',
          'email_signup',
          'password_with_imported_hash',
        ]),
        v.description('How is this user authenticated?'),
        v.metadata({ examples: ['password'] }),
      ),
      avatar_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, the avatar will be deleted.'),
      ),
      avatar_file: v.pipe(v.file(), v.description('An image file for your user avatar.')),
      billing_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Allow this user to perform operations on the account, payments, and invoices?',
        ),
      ),
      bypass_inactive_disable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Exempt this user from being disabled based on inactivity?'),
      ),
      bypass_site_allowed_ips: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow this user to skip site-wide IP blacklists?'),
      ),
      change_password: v.pipe(
        v.string(),
        v.description('Used for changing a password on an existing user.'),
      ),
      change_password_confirmation: v.pipe(
        v.string(),
        v.description(
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
        ),
      ),
      company: v.pipe(
        v.string(),
        v.description("User's company"),
        v.metadata({ examples: ['ACME Corp.'] }),
      ),
      dav_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user connect with WebDAV?'),
        v.metadata({ examples: [true] }),
      ),
      disabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
        v.metadata({ examples: [true] }),
      ),
      email: v.pipe(v.string(), v.description("User's email.")),
      ftp_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user access with FTP/FTPS?'),
        v.metadata({ examples: [true] }),
      ),
      grant_permission: v.pipe(
        v.string(),
        v.description(
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
        ),
      ),
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Group ID to associate this user with.'),
      ),
      group_ids: v.pipe(
        v.string(),
        v.description('A list of group ids to associate this user with.  Comma delimited.'),
      ),
      header_text: v.pipe(
        v.string(),
        v.description('Text to display to the user in the header of the UI'),
        v.metadata({ examples: ['User-specific message.'] }),
      ),
      imported_password_hash: v.pipe(
        v.string(),
        v.description(
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description('Preferred language'),
        v.metadata({ examples: ['en'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("User's full name"),
        v.metadata({ examples: ['John Doe'] }),
      ),
      notes: v.pipe(
        v.string(),
        v.description('Any internal notes on the user'),
        v.metadata({ examples: ['Internal notes on this user.'] }),
      ),
      notification_daily_send_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
        v.metadata({ examples: [18] }),
      ),
      office_integration_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable integration with Office for the web?'),
        v.metadata({ examples: [true] }),
      ),
      password: v.pipe(v.string(), v.description('User password.')),
      password_confirmation: v.pipe(
        v.string(),
        v.description(
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
        ),
      ),
      password_validity_days: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Number of days to allow user to use the same password'),
        v.metadata({ examples: [1] }),
      ),
      receive_admin_alerts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
        v.metadata({ examples: [true] }),
      ),
      require_2fa: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('2FA required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      require_password_change: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is a password change required upon next user login?'),
        v.metadata({ examples: [true] }),
      ),
      restapi_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can this user access the REST API?'),
        v.metadata({ examples: [true] }),
      ),
      self_managed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description("Does this user manage it's own credentials or is it a shared/bot user?"),
        v.metadata({ examples: [true] }),
      ),
      sftp_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user access with SFTP?'),
        v.metadata({ examples: [true] }),
      ),
      site_admin: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user an administrator for this site?'),
        v.metadata({ examples: [true] }),
      ),
      skip_welcome_screen: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Skip Welcome page in the UI?'),
        v.metadata({ examples: [true] }),
      ),
      ssl_required: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('SSL required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      sso_strategy_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('SSO (Single Sign On) strategy ID for the user, if applicable.'),
        v.metadata({ examples: [1] }),
      ),
      subscribe_to_newsletter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user subscribed to the newsletter?'),
        v.metadata({ examples: [true] }),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('User time zone'),
        v.metadata({ examples: ['Pacific Time (US & Canada)'] }),
      ),
      user_root: v.pipe(
        v.string(),
        v.description(
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description("User's username"),
        v.metadata({ examples: ['user'] }),
      ),
    }),
  ),
  response: UserEntitySchema,
})

export const getUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: UserEntitySchema,
})

export const deleteUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const patchUsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.partial(
    v.object({
      allowed_ips: v.pipe(
        v.string(),
        v.description('A list of allowed IPs if applicable.  Newline delimited'),
        v.metadata({ examples: ['127.0.0.1'] }),
      ),
      announcements_read: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Signifies that the user has read all the announcements in the UI.'),
      ),
      attachments_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
        ),
        v.metadata({ examples: [true] }),
      ),
      authenticate_until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Scheduled Date/Time at which user will be deactivated'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
      authentication_method: v.pipe(
        v.picklist([
          'password',
          'unused_former_ldap',
          'sso',
          'none',
          'email_signup',
          'password_with_imported_hash',
        ]),
        v.description('How is this user authenticated?'),
        v.metadata({ examples: ['password'] }),
      ),
      avatar_delete: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('If true, the avatar will be deleted.'),
      ),
      avatar_file: v.pipe(v.file(), v.description('An image file for your user avatar.')),
      billing_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Allow this user to perform operations on the account, payments, and invoices?',
        ),
      ),
      bypass_inactive_disable: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Exempt this user from being disabled based on inactivity?'),
      ),
      bypass_site_allowed_ips: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allow this user to skip site-wide IP blacklists?'),
      ),
      change_password: v.pipe(
        v.string(),
        v.description('Used for changing a password on an existing user.'),
      ),
      change_password_confirmation: v.pipe(
        v.string(),
        v.description(
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
        ),
      ),
      company: v.pipe(
        v.string(),
        v.description("User's company"),
        v.metadata({ examples: ['ACME Corp.'] }),
      ),
      dav_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user connect with WebDAV?'),
        v.metadata({ examples: [true] }),
      ),
      disabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
        ),
        v.metadata({ examples: [true] }),
      ),
      email: v.pipe(v.string(), v.description("User's email.")),
      ftp_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user access with FTP/FTPS?'),
        v.metadata({ examples: [true] }),
      ),
      grant_permission: v.pipe(
        v.string(),
        v.description(
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
        ),
      ),
      group_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Group ID to associate this user with.'),
      ),
      group_ids: v.pipe(
        v.string(),
        v.description('A list of group ids to associate this user with.  Comma delimited.'),
      ),
      header_text: v.pipe(
        v.string(),
        v.description('Text to display to the user in the header of the UI'),
        v.metadata({ examples: ['User-specific message.'] }),
      ),
      imported_password_hash: v.pipe(
        v.string(),
        v.description(
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
        ),
      ),
      language: v.pipe(
        v.string(),
        v.description('Preferred language'),
        v.metadata({ examples: ['en'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("User's full name"),
        v.metadata({ examples: ['John Doe'] }),
      ),
      notes: v.pipe(
        v.string(),
        v.description('Any internal notes on the user'),
        v.metadata({ examples: ['Internal notes on this user.'] }),
      ),
      notification_daily_send_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description(
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
        ),
        v.metadata({ examples: [18] }),
      ),
      office_integration_enabled: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Enable integration with Office for the web?'),
        v.metadata({ examples: [true] }),
      ),
      password: v.pipe(v.string(), v.description('User password.')),
      password_confirmation: v.pipe(
        v.string(),
        v.description(
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
        ),
      ),
      password_validity_days: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Number of days to allow user to use the same password'),
        v.metadata({ examples: [1] }),
      ),
      receive_admin_alerts: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
        ),
        v.metadata({ examples: [true] }),
      ),
      require_2fa: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('2FA required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      require_password_change: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is a password change required upon next user login?'),
        v.metadata({ examples: [true] }),
      ),
      restapi_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can this user access the REST API?'),
        v.metadata({ examples: [true] }),
      ),
      self_managed: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description("Does this user manage it's own credentials or is it a shared/bot user?"),
        v.metadata({ examples: [true] }),
      ),
      sftp_permission: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Can the user access with SFTP?'),
        v.metadata({ examples: [true] }),
      ),
      site_admin: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user an administrator for this site?'),
        v.metadata({ examples: [true] }),
      ),
      skip_welcome_screen: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Skip Welcome page in the UI?'),
        v.metadata({ examples: [true] }),
      ),
      ssl_required: v.pipe(
        v.picklist(['use_system_setting', 'always_require', 'never_require']),
        v.description('SSL required setting'),
        v.metadata({ examples: ['always_require'] }),
      ),
      sso_strategy_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('SSO (Single Sign On) strategy ID for the user, if applicable.'),
        v.metadata({ examples: [1] }),
      ),
      subscribe_to_newsletter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Is the user subscribed to the newsletter?'),
        v.metadata({ examples: [true] }),
      ),
      time_zone: v.pipe(
        v.string(),
        v.description('User time zone'),
        v.metadata({ examples: ['Pacific Time (US & Canada)'] }),
      ),
      user_root: v.pipe(
        v.string(),
        v.description(
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
        ),
        v.metadata({ examples: ['example'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description("User's username"),
        v.metadata({ examples: ['user'] }),
      ),
    }),
  ),
  response: UserEntitySchema,
})

export const postUsersId2faResetHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postUsersIdResendWelcomeEmailHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const postUsersIdUnlockHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getUsersUserIdApiKeysHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
    }),
  ),
  response: v.array(ApiKeyEntitySchema),
})

export const postUsersUserIdApiKeysHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('User-supplied description of API key.'),
        v.metadata({ examples: ['example'] }),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('API Key expiration date'),
        v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Internal name for the API Key.  For your use.'),
        v.metadata({ examples: ['My Main API Key'] }),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('Folder path restriction for this api key.'),
        v.metadata({ examples: ['shared/docs'] }),
      ),
    ),
    permission_set: v.pipe(
      v.optional(
        v.picklist(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app']),
        'full',
      ),
      v.description(
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      ),
      v.metadata({ examples: ['full'] }),
    ),
  }),
  response: ApiKeyEntitySchema,
})

export const getUsersUserIdCipherUsesHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(UserCipherUseEntitySchema),
})

export const getUsersUserIdGroupsHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      group_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(GroupUserEntitySchema),
})

export const getUsersUserIdPermissionsHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sort_by: v.object({}),
      filter: v.object({}),
      filter_gt: v.object({}),
      filter_gteq: v.object({}),
      filter_like: v.object({}),
      filter_lt: v.object({}),
      filter_lteq: v.object({}),
      path: v.string(),
      group_id: v.string(),
      include_groups: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(PermissionEntitySchema),
})

export const getUsersUserIdPublicKeysHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(PublicKeyEntitySchema),
})

export const postUsersUserIdPublicKeysHandler = defineHandler({
  param: v.object({
    user_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  form: v.object({
    public_key: v.pipe(v.string(), v.description('Actual contents of SSH key.')),
    title: v.pipe(
      v.string(),
      v.description('Internal reference for key.'),
      v.metadata({ examples: ['My Main Key'] }),
    ),
  }),
  response: PublicKeyEntitySchema,
})

export const postWebhookTestsHandler = defineHandler({
  form: v.object({
    action: v.optional(
      v.pipe(v.string(), v.description('action for test body'), v.metadata({ examples: ['test'] })),
    ),
    body: v.optional(
      v.pipe(
        v.object({}),
        v.description('Additional body parameters.'),
        v.metadata({ examples: [{ 'test-param': 'testvalue' }] }),
      ),
    ),
    encoding: v.optional(
      v.pipe(
        v.string(),
        v.description('HTTP encoding method.  Can be JSON, XML, or RAW (form data).'),
        v.metadata({ examples: ['RAW'] }),
      ),
    ),
    file_as_body: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Send the file data as the request body?'),
      ),
    ),
    file_form_field: v.optional(
      v.pipe(
        v.string(),
        v.description('Send the file data as a named parameter in the request POST body'),
        v.metadata({ examples: ['upload_file_data'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.object({}),
        v.description('Additional request headers.'),
        v.metadata({ examples: [{ 'x-test-header': 'testvalue' }] }),
      ),
    ),
    method: v.optional(
      v.pipe(
        v.string(),
        v.description('HTTP method(GET or POST).'),
        v.metadata({ examples: ['GET'] }),
      ),
    ),
    raw_body: v.optional(
      v.pipe(v.string(), v.description('raw body text'), v.metadata({ examples: ['test body'] })),
    ),
    url: v.pipe(
      v.string(),
      v.description('URL for testing the webhook.'),
      v.metadata({ examples: ['https://www.site.com/...'] }),
    ),
  }),
  response: WebhookTestEntitySchema,
})
