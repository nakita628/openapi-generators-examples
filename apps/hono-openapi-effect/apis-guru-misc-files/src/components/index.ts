import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const InvoiceLineItemEntitySchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Invoice line item amount', jsonSchemaExamples: [1] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Invoice line item created at date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Invoice line item description',
      jsonSchemaExamples: ['Service from 2019-01-01 through 2019-12-31'],
    }),
  ),
  plan: Schema.optionalKey(
    Schema.String.annotate({ description: 'Plan name', jsonSchemaExamples: ['Premier'] }),
  ),
  service_end_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Invoice line item service end date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  service_start_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Invoice line item service start date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  site: Schema.optionalKey(
    Schema.String.annotate({ description: 'Site name', jsonSchemaExamples: ['My site'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Invoice line item type', jsonSchemaExamples: ['invoice'] }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Invoice line item updated date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
}).annotate({ identifier: 'InvoiceLineItemEntity' })

export type InvoiceLineItemEntity = Schema.Schema.Type<typeof InvoiceLineItemEntitySchema>

export const PaymentLineItemEntitySchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Payment line item amount', jsonSchemaExamples: [1] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Payment line item created at date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Invoice ID',
      jsonSchemaExamples: [1],
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Payment ID',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({ identifier: 'PaymentLineItemEntity' })

export type PaymentLineItemEntity = Schema.Schema.Type<typeof PaymentLineItemEntitySchema>

export const AccountLineItemEntitySchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Line item amount', jsonSchemaExamples: [1] }),
  ),
  balance: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Line item balance', jsonSchemaExamples: [1] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Line item created at',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Line item currency', jsonSchemaExamples: ['USD'] }),
  ),
  download_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Line item download uri',
      jsonSchemaExamples: ['https://url...'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Line item Id',
      jsonSchemaExamples: [1],
    }),
  ),
  invoice_line_items: Schema.optionalKey(
    Schema.Array(InvoiceLineItemEntitySchema).annotate({
      description: 'Associated invoice line items',
      jsonSchemaExamples: [[null]],
    }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Line item payment method',
      jsonSchemaExamples: ['paypal'],
    }),
  ),
  payment_line_items: Schema.optionalKey(
    Schema.Array(PaymentLineItemEntitySchema).annotate({
      description: 'Associated payment line items',
      jsonSchemaExamples: [[null]],
    }),
  ),
  payment_reversed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date/time payment was reversed if applicable',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  payment_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of payment if applicable',
      jsonSchemaExamples: ['example'],
    }),
  ),
  site_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Site name this line item is for',
      jsonSchemaExamples: ['My Site'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of line item, either payment or invoice',
      jsonSchemaExamples: ['invoice'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Line item updated at',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
})
  .annotate({ description: 'List Payments' })
  .annotate({ identifier: 'AccountLineItemEntity' })

export type AccountLineItemEntity = Schema.Schema.Type<typeof AccountLineItemEntitySchema>

export const ActionEntitySchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of action', jsonSchemaExamples: ['create'] }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The destination path for this action, if applicable',
      jsonSchemaExamples: ['/to_path'],
    }),
  ),
  display: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Friendly displayed output',
      jsonSchemaExamples: ['Actual text of the action here.'],
    }),
  ),
  failure_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Failure type.  If action was a user login or session failure, why did it fail?',
      jsonSchemaExamples: ['none'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Action ID',
      jsonSchemaExamples: [1],
    }),
  ),
  interface: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Interface on which this action occurred.',
      jsonSchemaExamples: ['web'],
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IP Address that performed this action',
      jsonSchemaExamples: ['192.283.128.182'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path', jsonSchemaExamples: ['path'] }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source path for this action, if applicable',
      jsonSchemaExamples: ['/from_path'],
    }),
  ),
  targets: Schema.optionalKey(
    Schema.Array(Schema.Struct({}).annotate({ jsonSchemaExamples: [[]] })).annotate({
      description: 'Targets',
      jsonSchemaExamples: [[]],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID',
      jsonSchemaExamples: [1],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Username', jsonSchemaExamples: ['user'] }),
  ),
  when: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Action occurrence date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
})
  .annotate({ description: 'List site full action history.' })
  .annotate({ identifier: 'ActionEntity' })

export type ActionEntity = Schema.Schema.Type<typeof ActionEntitySchema>

export const ActionNotificationExportEntitySchema = Schema.Struct({
  end_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'End date/time of export range.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  export_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version of the underlying records for the export.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'History Export ID',
      jsonSchemaExamples: [1],
    }),
  ),
  query_folder: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Return notifications that were triggered by actions in this folder.',
      jsonSchemaExamples: ['MyFolder'],
    }),
  ),
  query_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error message associated with the request, if any.',
      jsonSchemaExamples: ['Connection Refused'],
    }),
  ),
  query_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Return notifications that were triggered by actions on this specific path.',
      jsonSchemaExamples: ['MyFile.txt'],
    }),
  ),
  query_request_method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP request method used by the webhook.',
      jsonSchemaExamples: ['GET'],
    }),
  ),
  query_request_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The target webhook URL.',
      jsonSchemaExamples: ['http://example.com/webhook'],
    }),
  ),
  query_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP status returned from the server in response to the webhook request.',
      jsonSchemaExamples: ['200'],
    }),
  ),
  query_success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise.',
      jsonSchemaExamples: [true],
    }),
  ),
  results_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
      jsonSchemaExamples: ['https://files.com/action_notification_results.csv'],
    }),
  ),
  start_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Start date/time of export range.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of export.  Valid values: `building`, `ready`, or `failed`',
      jsonSchemaExamples: ['ready'],
    }),
  ),
})
  .annotate({ description: 'Show Action Notification Export' })
  .annotate({ identifier: 'ActionNotificationExportEntity' })

export type ActionNotificationExportEntity = Schema.Schema.Type<
  typeof ActionNotificationExportEntitySchema
>

export const ActionNotificationExportResultEntitySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'When the notification was sent.',
      jsonSchemaExamples: [1],
    }),
  ),
  folder: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The folder associated with the triggering action for this notification.',
      jsonSchemaExamples: ['MyFolder'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Notification ID',
      jsonSchemaExamples: [1],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message indicating the overall status of the webhook notification.',
      jsonSchemaExamples: ['Success'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path to the actual file that triggered this notification.',
      jsonSchemaExamples: ['MyFolder/MyFile.txt'],
    }),
  ),
  request_headers: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A JSON-encoded string with headers that were sent with the webhook.',
      jsonSchemaExamples: ['{"User-Agent":"Files.com Webhook"}'],
    }),
  ),
  request_method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTTP verb used to perform the webhook.',
      jsonSchemaExamples: ['GET'],
    }),
  ),
  request_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The webhook request URL.',
      jsonSchemaExamples: ['www.example.com/webhook_receiver'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'HTTP status code returned in the webhook response.',
      jsonSchemaExamples: [200],
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` if the webhook succeeded by receiving a 200 or 204 response.',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'List Action Notification Export Results' })
  .annotate({ identifier: 'ActionNotificationExportResultEntity' })

export type ActionNotificationExportResultEntity = Schema.Schema.Type<
  typeof ActionNotificationExportResultEntitySchema
>

export const ApiKeyEntitySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time which API Key was created',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User-supplied description of API key.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  descriptive_label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique label that describes this API key.  Useful for external systems where you may have API keys from multiple accounts and want a human-readable label for each key.',
      jsonSchemaExamples: ['Site-wide API key for https://site.files.com/ (key ID #1)'],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'API Key expiration date',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'API Key ID',
      jsonSchemaExamples: [1],
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'API Key actual key string',
      jsonSchemaExamples: ['[key]'],
    }),
  ),
  last_use_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "API Key last used - note this value is only updated once per 3 hour period, so the 'actual' time of last use may be up to 3 hours later than this timestamp.",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal name for the API Key.  For your use.',
      jsonSchemaExamples: ['My Main API Key'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Folder path restriction for this api key.',
      jsonSchemaExamples: ['shared/docs'],
    }),
  ),
  permission_set: Schema.optionalKey(
    Schema.Literals([
      'none',
      'full',
      'desktop_app',
      'sync_app',
      'office_integration',
      'mobile_app',
    ]).annotate({
      description:
        'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
      jsonSchemaExamples: ['full'],
    }),
  ),
  platform: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this API key represents a Desktop app, what platform was it created on?',
      jsonSchemaExamples: ['win32'],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for API host.', jsonSchemaExamples: ['example'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID for the owner of this API Key.  May be blank for Site-wide API Keys.',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List Api Keys' })
  .annotate({ identifier: 'ApiKeyEntity' })

export type ApiKeyEntity = Schema.Schema.Type<typeof ApiKeyEntitySchema>

export const AppEntitySchema = Schema.Struct({
  app_type: Schema.optionalKey(
    Schema.Literals([
      'sdk',
      'sso',
      'remote_server',
      'folder_behavior',
      'client_app',
      'app_integration',
    ]).annotate({ description: 'The type of the App', jsonSchemaExamples: ['example'] }),
  ),
  documentation_links: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Collection of named links to documentation',
      jsonSchemaExamples: [{ 'Important Info': 'http://files.test/learn-more' }],
    }),
  ),
  extended_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Long form description of the App',
      jsonSchemaExamples: ['example'],
    }),
  ),
  external_homepage_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to external homepage',
      jsonSchemaExamples: ['example'],
    }),
  ),
  featured: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is featured on the App listing?',
      jsonSchemaExamples: [true],
    }),
  ),
  folder_behavior_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Associated Folder Behavior type, if any',
      jsonSchemaExamples: ['example'],
    }),
  ),
  icon_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'App icon', jsonSchemaExamples: ['example'] }),
  ),
  logo_thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Logo thumbnail for the App',
      jsonSchemaExamples: ['example'],
    }),
  ),
  logo_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full size logo for the App',
      jsonSchemaExamples: ['example'],
    }),
  ),
  marketing_youtube_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Marketing video page',
      jsonSchemaExamples: ['example'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the App', jsonSchemaExamples: ['example'] }),
  ),
  remote_server_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Associated Remote Server type, if any',
      jsonSchemaExamples: ['example'],
    }),
  ),
  screenshot_list_urls: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['example']] })).annotate({
      description: 'Screenshots of the App',
      jsonSchemaExamples: [['example']],
    }),
  ),
  short_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short description of the App',
      jsonSchemaExamples: ['example'],
    }),
  ),
  sso_strategy_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Associated SSO Strategy type, if any',
      jsonSchemaExamples: ['example'],
    }),
  ),
  tutorial_youtube_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tutorial video page', jsonSchemaExamples: ['example'] }),
  ),
})
  .annotate({ description: 'List Apps' })
  .annotate({ identifier: 'AppEntity' })

export type AppEntity = Schema.Schema.Type<typeof AppEntitySchema>

export const As2IncomingMessageEntitySchema = Schema.Struct({
  activity_log: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON Structure of the activity log.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  as2_from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AS2 FROM header of message',
      jsonSchemaExamples: ['example'],
    }),
  ),
  as2_partner_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the AS2 Partner associated with this message.',
      jsonSchemaExamples: [1],
    }),
  ),
  as2_station_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the AS2 Station associated with this message.',
      jsonSchemaExamples: [1],
    }),
  ),
  as2_to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AS2 TO header of message',
      jsonSchemaExamples: ['example'],
    }),
  ),
  attachment_filename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filename of the file being received.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  body_size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Encrypted Payload Body Size',
      jsonSchemaExamples: ['example'],
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content Type header of the incoming message.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Message creation date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date Header', jsonSchemaExamples: ['example'] }),
  ),
  encrypted_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the encrypted signed smime that is to sent as AS2 body',
      jsonSchemaExamples: ['example'],
    }),
  ),
  hex_recipient_serial: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial in hex format.",
      jsonSchemaExamples: ['A5:EB:C1:95:DC:D8:2B:E7'],
    }),
  ),
  http_headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'HTTP Headers sent with this message.',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  http_response_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HTTP Response Code sent for this message',
      jsonSchemaExamples: ['example'],
    }),
  ),
  http_response_headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'HTTP Headers sent for this message.',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the AS2 Partner.',
      jsonSchemaExamples: [1],
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IP Address of the Sender',
      jsonSchemaExamples: ['example'],
    }),
  ),
  mdn_response_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the http response body',
      jsonSchemaExamples: ['example'],
    }),
  ),
  message_decrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Message decrypted successfully?',
      jsonSchemaExamples: [true],
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'AS2 Message Id', jsonSchemaExamples: ['example'] }),
  ),
  message_mdn_returned: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'MDN returned?', jsonSchemaExamples: [true] }),
  ),
  message_processing_success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Message processed successfully?',
      jsonSchemaExamples: [true],
    }),
  ),
  message_received: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Message body received?', jsonSchemaExamples: [true] }),
  ),
  message_signature_verified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Message signature verified?',
      jsonSchemaExamples: [true],
    }),
  ),
  mic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AS2 Message Integrity Check',
      jsonSchemaExamples: ['example'],
    }),
  ),
  mic_algo: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AS2 Message Integrity Check Algorithm Used',
      jsonSchemaExamples: ['example'],
    }),
  ),
  processing_result: Schema.optionalKey(
    Schema.Literals([
      'not_started',
      'unable_to_find_station',
      'unable_to_find_partner',
      'unable_to_validate_signature',
      'decrypt_fail',
      'file_save_fail',
      'success',
    ]).annotate({ description: 'Result of processing.', jsonSchemaExamples: ['example'] }),
  ),
  processing_result_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Result of processing description.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  raw_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the original file contents',
      jsonSchemaExamples: ['example'],
    }),
  ),
  recipient_issuer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Incoming Message Recipient(the Client Cert used to encrypt this message)'s issuer",
      jsonSchemaExamples: ['example'],
    }),
  ),
  recipient_serial: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial",
      jsonSchemaExamples: ['example'],
    }),
  ),
  smime_signed_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the file contents as smime with signature',
      jsonSchemaExamples: ['example'],
    }),
  ),
  smime_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the file contents encoded as smime',
      jsonSchemaExamples: ['example'],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({ description: 'AS2 Subject Header', jsonSchemaExamples: ['example'] }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UUID assigned to this message.',
      jsonSchemaExamples: ['example'],
    }),
  ),
})
  .annotate({ description: 'List As2 Incoming Messages' })
  .annotate({ identifier: 'As2IncomingMessageEntity' })

export type As2IncomingMessageEntity = Schema.Schema.Type<typeof As2IncomingMessageEntitySchema>

export const As2OutgoingMessageEntitySchema = Schema.Struct({
  activity_log: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JSON Structure of the activity log.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  as2_from: Schema.optionalKey(
    Schema.String.annotate({ description: 'AS2 FROM', jsonSchemaExamples: ['example'] }),
  ),
  as2_partner_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the AS2 Partner associated with this message.',
      jsonSchemaExamples: [1],
    }),
  ),
  as2_station_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the AS2 Station associated with this message.',
      jsonSchemaExamples: [1],
    }),
  ),
  as2_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'AS2 TO', jsonSchemaExamples: ['example'] }),
  ),
  attachment_filename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filename of the file being sent.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  body_size: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Encrypted Payload Body Size',
      jsonSchemaExamples: ['example'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Message creation date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date Header', jsonSchemaExamples: ['example'] }),
  ),
  encrypted_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the encrypted signed smime that is to sent as AS2 body',
      jsonSchemaExamples: ['example'],
    }),
  ),
  http_headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'HTTP Headers sent with this message.',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  http_response_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HTTP Response Code received for this message',
      jsonSchemaExamples: ['example'],
    }),
  ),
  http_response_headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'HTTP Headers received for this message.',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  http_transmission_duration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'HTTP transmission duration in seceonds',
      jsonSchemaExamples: [1],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the AS2 Partner.',
      jsonSchemaExamples: [1],
    }),
  ),
  mdn_message_id_matched: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'MDN message id matched?', jsonSchemaExamples: [true] }),
  ),
  mdn_mic_matched: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'MDN MIC matched?', jsonSchemaExamples: [true] }),
  ),
  mdn_processing_success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'MDN disposition indicate a successful processing?',
      jsonSchemaExamples: [true],
    }),
  ),
  mdn_received: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Did the partner give a response body?',
      jsonSchemaExamples: [true],
    }),
  ),
  mdn_response_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the http response body',
      jsonSchemaExamples: ['example'],
    }),
  ),
  mdn_signature_verified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'MDN signature verified?', jsonSchemaExamples: [true] }),
  ),
  mdn_valid: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the response in MDN format?',
      jsonSchemaExamples: [true],
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'AS2 Message Id', jsonSchemaExamples: ['example'] }),
  ),
  mic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AS2 Message Integrity Check SHA1',
      jsonSchemaExamples: ['example'],
    }),
  ),
  mic_sha_256: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AS2 Message Integrity Check SHA256',
      jsonSchemaExamples: ['example'],
    }),
  ),
  processing_result: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Result of processing.', jsonSchemaExamples: ['example'] }),
  ),
  processing_result_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Result of processing description.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  raw_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the original file contents',
      jsonSchemaExamples: ['example'],
    }),
  ),
  smime_signed_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the file contents as smime with signature',
      jsonSchemaExamples: ['example'],
    }),
  ),
  smime_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to download the file contents encoded as smime',
      jsonSchemaExamples: ['example'],
    }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UUID assigned to this message.',
      jsonSchemaExamples: ['example'],
    }),
  ),
})
  .annotate({ description: 'List As2 Outgoing Messages' })
  .annotate({ identifier: 'As2OutgoingMessageEntity' })

export type As2OutgoingMessageEntity = Schema.Schema.Type<typeof As2OutgoingMessageEntitySchema>

export const As2PartnerEntitySchema = Schema.Struct({
  as2_station_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the AS2 Station associated with this partner.',
      jsonSchemaExamples: [1],
    }),
  ),
  hex_public_certificate_serial: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serial of public certificate used for message security in hex format.',
      jsonSchemaExamples: ['A5:EB:C1:95:DC:D8:2B:E7'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the AS2 Partner.',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The partner's formal AS2 name.",
      jsonSchemaExamples: ['AS2 Partner Name'],
    }),
  ),
  public_certificate_issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Issuer of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_md5: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MD5 hash of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_not_after: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Not after value of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_not_before: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Not before value of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_serial: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serial of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subject of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  server_certificate: Schema.optionalKey(
    Schema.Literals(['require_match', 'allow_any']).annotate({
      description: 'Remote server certificate security setting',
      jsonSchemaExamples: ['require_match'],
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public URI for sending AS2 message to.',
      jsonSchemaExamples: ['example'],
    }),
  ),
})
  .annotate({ description: 'Create As2 Partner' })
  .annotate({ identifier: 'As2PartnerEntity' })

export type As2PartnerEntity = Schema.Schema.Type<typeof As2PartnerEntitySchema>

export const As2StationEntitySchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: "The station's AS2 domain name.",
      jsonSchemaExamples: ['domain.test'],
    }),
  ),
  hex_public_certificate_serial: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serial of public certificate used for message security in hex format.',
      jsonSchemaExamples: ['A5:EB:C1:95:DC:D8:2B:E7'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the AS2 Station.',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The station's formal AS2 name.",
      jsonSchemaExamples: ['AS2 Station Name'],
    }),
  ),
  private_key_md5: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MD5 hash of private key used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  private_key_password_md5: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MD5 hash of private key password used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Issuer of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_md5: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MD5 hash of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_not_after: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Not after value of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_not_before: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Not before value of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_serial: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Serial of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  public_certificate_subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Subject of public certificate used for message security.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public URI for sending AS2 message to.',
      jsonSchemaExamples: ['example'],
    }),
  ),
})
  .annotate({ description: 'Create As2 Station' })
  .annotate({ identifier: 'As2StationEntity' })

export type As2StationEntity = Schema.Schema.Type<typeof As2StationEntitySchema>

export const AutoEntitySchema = Schema.Struct({
  dynamic: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'AutoEntity' })

export type AutoEntity = Schema.Schema.Type<typeof AutoEntitySchema>

export const AutomationEntitySchema = Schema.Struct({
  automation: Schema.optionalKey(
    Schema.Literals([
      'create_folder',
      'request_file',
      'request_move',
      'copy_newest_file',
      'delete_file',
      'copy_file',
      'move_file',
      'as2_send',
      'run_sync',
    ]).annotate({ description: 'Automation type', jsonSchemaExamples: ['create_folder'] }),
  ),
  deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the automation has been deleted.',
      jsonSchemaExamples: [true],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description for the this Automation.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  destination_replace_from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, this string in the destination path will be replaced with the value in `destination_replace_to`.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  destination_replace_to: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  destinations: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['destination']] })).annotate({
      description: 'Destination Path',
      jsonSchemaExamples: [['destination']],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this automation will not run.',
      jsonSchemaExamples: [true],
    }),
  ),
  group_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [[1, 2]] }),
    ).annotate({
      description: 'IDs of Groups for the Automation (i.e. who to Request File from)',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Automation ID',
      jsonSchemaExamples: [1],
    }),
  ),
  interval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If trigger is `daily`, this specifies how often to run this automation.  One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end`',
      jsonSchemaExamples: ['week'],
    }),
  ),
  last_modified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Time when automation was last modified. Does not change for name or description updates.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name for this automation.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path on which this Automation runs.  Supports globs.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  schedule: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'If trigger is `custom_schedule`, Custom schedule description for when the automation should be run.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source Path', jsonSchemaExamples: ['example'] }),
  ),
  sync_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [[1, 2]] }),
    ).annotate({
      description: 'IDs of remote sync folder behaviors to run by this Automation',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  trigger: Schema.optionalKey(
    Schema.Literals([
      'realtime',
      'daily',
      'custom_schedule',
      'webhook',
      'email',
      'action',
    ]).annotate({
      description:
        'How this automation is triggered to run. One of: `realtime`, `daily`, `custom_schedule`, `webhook`, `email`, or `action`.',
      jsonSchemaExamples: ['realtime'],
    }),
  ),
  trigger_actions: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['create']] })).annotate({
      description:
        'If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, read, update, destroy, move, copy',
      jsonSchemaExamples: [['create']],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "User ID of the Automation's creator.",
      jsonSchemaExamples: [1],
    }),
  ),
  user_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [[1, 2]] }),
    ).annotate({
      description: 'IDs of Users for the Automation (i.e. who to Request File from)',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A Hash of attributes specific to the automation type.',
      jsonSchemaExamples: [{ limit: '1' }],
    }),
  ),
  webhook_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If trigger is `webhook`, this is the URL of the webhook to trigger the Automation.',
      jsonSchemaExamples: ['https://app.files.com/api/webhooks/abc123'],
    }),
  ),
})
  .annotate({ description: 'List Automations' })
  .annotate({ identifier: 'AutomationEntity' })

export type AutomationEntity = Schema.Schema.Type<typeof AutomationEntitySchema>

export const AutomationRunEntitySchema = Schema.Struct({
  automation_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the associated Automation.',
      jsonSchemaExamples: [1],
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Automation run completion/failure date/time.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Automation run start date/time.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID.', jsonSchemaExamples: [1] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['running', 'success', 'partial_failure', 'failure', 'skipped']).annotate({
      description:
        'The success status of the AutomationRun. One of `running`, `success`, `partial_failure`, or `failure`.',
      jsonSchemaExamples: ['success'],
    }),
  ),
  status_messages_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to status messages log file.',
      jsonSchemaExamples: ['https://www.example.com/log_file.txt'],
    }),
  ),
})
  .annotate({ description: 'List Automation Runs' })
  .annotate({ identifier: 'AutomationRunEntity' })

export type AutomationRunEntity = Schema.Schema.Type<typeof AutomationRunEntitySchema>

export const BandwidthSnapshotEntitySchema = Schema.Struct({
  bytes_received: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Site bandwidth report bytes received',
      jsonSchemaExamples: [1],
    }),
  ),
  bytes_sent: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Site bandwidth report bytes sent',
      jsonSchemaExamples: [1],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Site bandwidth ID',
      jsonSchemaExamples: [1],
    }),
  ),
  logged_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time the site bandwidth report was logged',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  requests_get: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Site bandwidth report get requests',
      jsonSchemaExamples: [1],
    }),
  ),
  requests_other: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Site bandwidth report other requests',
      jsonSchemaExamples: [1],
    }),
  ),
  requests_put: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Site bandwidth report put requests',
      jsonSchemaExamples: [1],
    }),
  ),
  sync_bytes_received: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Site sync bandwidth report bytes received',
      jsonSchemaExamples: [1],
    }),
  ),
  sync_bytes_sent: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Site sync bandwidth report bytes sent',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List Bandwidth Snapshots' })
  .annotate({ identifier: 'BandwidthSnapshotEntity' })

export type BandwidthSnapshotEntity = Schema.Schema.Type<typeof BandwidthSnapshotEntitySchema>

export const BehaviorEntitySchema = Schema.Struct({
  attachment_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for attached file',
      jsonSchemaExamples: ['example'],
    }),
  ),
  behavior: Schema.optionalKey(
    Schema.String.annotate({ description: 'Behavior type.', jsonSchemaExamples: ['webhook'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description for this behavior.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Folder behavior ID',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name for this behavior.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Folder path', jsonSchemaExamples: ['example'] }),
  ),
  value: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Settings for this behavior.  See the section above for an example value to provide here.  Formatting is different for each Behavior type.  May be sent as nested JSON or a single JSON-encoded string.  If using XML encoding for the API call, this data must be sent as a JSON-encoded string.',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
})
  .annotate({ description: 'List Behaviors' })
  .annotate({ identifier: 'BehaviorEntity' })

export type BehaviorEntity = Schema.Schema.Type<typeof BehaviorEntitySchema>

export const BundleRegistrationEntitySchema = Schema.Struct({
  bundle_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bundle URL code', jsonSchemaExamples: ['example'] }),
  ),
  bundle_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of associated bundle',
      jsonSchemaExamples: [1],
    }),
  ),
  bundle_recipient_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of associated bundle recipient',
      jsonSchemaExamples: [1],
    }),
  ),
  clickwrap_body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Clickwrap text that was shown to the registrant',
      jsonSchemaExamples: ['example'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Registration cookie code',
      jsonSchemaExamples: ['abc123'],
    }),
  ),
  company: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Registrant company name',
      jsonSchemaExamples: ['Action Verb'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Registration creation date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Registrant email address',
      jsonSchemaExamples: ['john.doe@files.com'],
    }),
  ),
  form_field_data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Data for form field set with form field ids as keys and user data as values',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  form_field_set_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of associated form field set',
      jsonSchemaExamples: [1],
    }),
  ),
  inbox_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'InboxRegistration cookie code, if there is an associated InboxRegistration',
      jsonSchemaExamples: ['abc123'],
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Registrant IP Address',
      jsonSchemaExamples: ['10.1.1.1'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Registrant name', jsonSchemaExamples: ['account'] }),
  ),
})
  .annotate({ description: 'List Bundle Registrations' })
  .annotate({ identifier: 'BundleRegistrationEntity' })

export type BundleRegistrationEntity = Schema.Schema.Type<typeof BundleRegistrationEntitySchema>

export const BundleDownloadEntitySchema = Schema.Struct({
  bundle_registration: Schema.optionalKey(BundleRegistrationEntitySchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Download date/time', jsonSchemaExamples: ['2000-01-01T01:00:00Z'] }),
  ),
  download_method: Schema.optionalKey(
    Schema.Literals(['file', 'full_zip']).annotate({
      description: 'Download method (file or full_zip)',
      jsonSchemaExamples: ['file'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Download path', jsonSchemaExamples: ['a/b/test.txt'] }),
  ),
})
  .annotate({ description: 'List Bundle Downloads' })
  .annotate({ identifier: 'BundleDownloadEntity' })

export type BundleDownloadEntity = Schema.Schema.Type<typeof BundleDownloadEntitySchema>

export const FormFieldEntitySchema = Schema.Struct({
  default_option: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default option for radio and dropdown',
      jsonSchemaExamples: ['red'],
    }),
  ),
  field_type: Schema.optionalKey(
    Schema.Literals(['text', 'text_area', 'dropdown', 'radio']).annotate({
      description: 'Type of Field',
      jsonSchemaExamples: ['text'],
    }),
  ),
  form_field_set_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Form field set id',
      jsonSchemaExamples: [1],
    }),
  ),
  help_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Help text to be displayed',
      jsonSchemaExamples: ['Help Text'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Form field id',
      jsonSchemaExamples: [1],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label to be displayed',
      jsonSchemaExamples: ['Sample Label'],
    }),
  ),
  options_for_select: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ jsonSchemaExamples: [['red', 'green', 'blue']] }),
    ).annotate({
      description: 'Options to display for radio and dropdown',
      jsonSchemaExamples: [['red', 'green', 'blue']],
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is this a required field?',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'FormFieldEntity' })

export type FormFieldEntity = Schema.Schema.Type<typeof FormFieldEntitySchema>

export const FormFieldSetEntitySchema = Schema.Struct({
  form_fields: Schema.optionalKey(
    Schema.Array(FormFieldEntitySchema).annotate({
      description: 'Associated form fields',
      jsonSchemaExamples: [[null]],
    }),
  ),
  form_layout: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [[1, 2, 3, 4]] }),
    ).annotate({ description: 'Layout of the form', jsonSchemaExamples: [[1, 2, 3, 4]] }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Form field set id',
      jsonSchemaExamples: [1],
    }),
  ),
  skip_company: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Any associated InboxRegistrations or BundleRegistrations can be saved without providing company',
      jsonSchemaExamples: [true],
    }),
  ),
  skip_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Any associated InboxRegistrations or BundleRegistrations can be saved without providing email',
      jsonSchemaExamples: [true],
    }),
  ),
  skip_name: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Any associated InboxRegistrations or BundleRegistrations can be saved without providing name',
      jsonSchemaExamples: [true],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title to be displayed',
      jsonSchemaExamples: ['Sample Form Title'],
    }),
  ),
})
  .annotate({ description: 'List Form Field Sets' })
  .annotate({ identifier: 'FormFieldSetEntity' })

export type FormFieldSetEntity = Schema.Schema.Type<typeof FormFieldSetEntitySchema>

export const ImageEntitySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Image name', jsonSchemaExamples: ['My logo'] }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Image URI',
      jsonSchemaExamples: ['https://mysite.files.com/.../my_image.png'],
    }),
  ),
}).annotate({ identifier: 'ImageEntity' })

export type ImageEntity = Schema.Schema.Type<typeof ImageEntitySchema>

export const BundleEntitySchema = Schema.Struct({
  clickwrap_body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Legal text that must be agreed to prior to accessing Bundle.',
      jsonSchemaExamples: ['[Legal text]'],
    }),
  ),
  clickwrap_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the clickwrap to use with this bundle.',
      jsonSchemaExamples: [1],
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Bundle code.  This code forms the end part of the Public URL.',
      jsonSchemaExamples: ['abc123'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Bundle created at date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public description',
      jsonSchemaExamples: ['The public description of the bundle.'],
    }),
  ),
  dont_separate_submissions_by_folder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Do not create subfolders for files uploaded to this share. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users to live in the same folder. We strongly discourage use of this option unless absolutely required.',
      jsonSchemaExamples: [true],
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Bundle expiration date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  form_field_set: Schema.optionalKey(FormFieldSetEntitySchema),
  has_inbox: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Does this bundle have an associated inbox?',
      jsonSchemaExamples: [true],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Bundle ID',
      jsonSchemaExamples: [1],
    }),
  ),
  inbox_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the associated inbox, if available.',
      jsonSchemaExamples: [1],
    }),
  ),
  max_uses: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum number of times bundle can be accessed',
      jsonSchemaExamples: [1],
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Bundle internal note',
      jsonSchemaExamples: ['The internal note on the bundle.'],
    }),
  ),
  password_protected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is this bundle password protected?' }),
  ),
  path_template: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, and any custom form data.",
      jsonSchemaExamples: ['{{name}}_{{ip}}'],
    }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['file.txt']] })).annotate({
      description: 'A list of paths in this bundle',
      jsonSchemaExamples: [['file.txt']],
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Literals(['read', 'write', 'read_write', 'full', 'none', 'preview_only']).annotate({
      description: 'Permissions that apply to Folders in this Share Link.',
      jsonSchemaExamples: ['read'],
    }),
  ),
  preview_only: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Restrict users to previewing files only?' }),
  ),
  require_registration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Show a registration page that captures the downloader's name and email address?",
    }),
  ),
  require_share_recipient: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI?',
    }),
  ),
  send_email_receipt_to_uploader: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Send delivery receipt to the uploader. Note: For writable share only',
      jsonSchemaExamples: [true],
    }),
  ),
  skip_company: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'BundleRegistrations can be saved without providing company?',
      jsonSchemaExamples: [true],
    }),
  ),
  skip_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'BundleRegistrations can be saved without providing email?',
      jsonSchemaExamples: [true],
    }),
  ),
  skip_name: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'BundleRegistrations can be saved without providing name?',
      jsonSchemaExamples: [true],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public URL of Share Link',
      jsonSchemaExamples: ['https://subdomain.files.com/f/12345678'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Bundle creator user ID',
      jsonSchemaExamples: [1],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Bundle creator username',
      jsonSchemaExamples: ['user'],
    }),
  ),
  watermark_attachment: Schema.optionalKey(ImageEntitySchema),
  watermark_value: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
})
  .annotate({ description: 'Create Bundle' })
  .annotate({ identifier: 'BundleEntity' })

export type BundleEntity = Schema.Schema.Type<typeof BundleEntitySchema>

export const BundleNotificationEntitySchema = Schema.Struct({
  bundle_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Bundle ID to notify on',
      jsonSchemaExamples: [1],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Bundle Notification ID',
      jsonSchemaExamples: [1],
    }),
  ),
  notify_on_registration: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Triggers bundle notification when a registration action occurs for it.',
      jsonSchemaExamples: [true],
    }),
  ),
  notify_on_upload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Triggers bundle notification when a upload action occurs for it.',
      jsonSchemaExamples: [true],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The id of the user to notify.',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List Bundle Notifications' })
  .annotate({ identifier: 'BundleNotificationEntity' })

export type BundleNotificationEntity = Schema.Schema.Type<typeof BundleNotificationEntitySchema>

export const BundleRecipientEntitySchema = Schema.Struct({
  company: Schema.optionalKey(
    Schema.String.annotate({
      description: "The recipient's company.",
      jsonSchemaExamples: ['Acme Inc.'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The recipient's name.",
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note sent to the recipient with the bundle.',
      jsonSchemaExamples: ['Some note.'],
    }),
  ),
  recipient: Schema.optionalKey(
    Schema.String.annotate({
      description: "The recipient's email address.",
      jsonSchemaExamples: ['john.doe@example.com'],
    }),
  ),
  sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the Bundle was shared with this recipient.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
})
  .annotate({ description: 'List Bundle Recipients' })
  .annotate({ identifier: 'BundleRecipientEntity' })

export type BundleRecipientEntity = Schema.Schema.Type<typeof BundleRecipientEntitySchema>

export const ClickwrapEntitySchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Body text of Clickwrap (supports Markdown formatting).',
      jsonSchemaExamples: ['[Legal body text]'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Clickwrap ID',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
      jsonSchemaExamples: ['Example Site NDA for Files.com Use'],
    }),
  ),
  use_with_bundles: Schema.optionalKey(
    Schema.Literals(['none', 'available', 'require']).annotate({
      description: 'Use this Clickwrap for Bundles?',
      jsonSchemaExamples: ['example'],
    }),
  ),
  use_with_inboxes: Schema.optionalKey(
    Schema.Literals(['none', 'available', 'require']).annotate({
      description: 'Use this Clickwrap for Inboxes?',
      jsonSchemaExamples: ['example'],
    }),
  ),
  use_with_users: Schema.optionalKey(
    Schema.Literals(['none', 'require']).annotate({
      description:
        'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
      jsonSchemaExamples: ['example'],
    }),
  ),
})
  .annotate({ description: 'Create Clickwrap' })
  .annotate({ identifier: 'ClickwrapEntity' })

export type ClickwrapEntity = Schema.Schema.Type<typeof ClickwrapEntitySchema>

export const DnsRecordEntitySchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DNS record domain name',
      jsonSchemaExamples: ['my-custom-domain.com'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique label for DNS record; used by Zapier and other integrations.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  rrtype: Schema.optionalKey(
    Schema.String.annotate({ description: 'DNS record type', jsonSchemaExamples: ['CNAME'] }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DNS record value',
      jsonSchemaExamples: ['mysite.files.com'],
    }),
  ),
})
  .annotate({ description: 'Show site DNS configuration.' })
  .annotate({ identifier: 'DnsRecordEntity' })

export type DnsRecordEntity = Schema.Schema.Type<typeof DnsRecordEntitySchema>

export const ErrorsEntitySchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [[]] })).annotate({
      description: 'A list of fields where errors occur',
      jsonSchemaExamples: [[]],
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [[]] })).annotate({
      description: 'A list of error messages',
      jsonSchemaExamples: [[]],
    }),
  ),
}).annotate({ identifier: 'ErrorsEntity' })

export type ErrorsEntity = Schema.Schema.Type<typeof ErrorsEntitySchema>

export const ExternalEventEntitySchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Event body', jsonSchemaExamples: ['example'] }),
  ),
  body_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to log file.', jsonSchemaExamples: ['example'] }),
  ),
  bytes_synced: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'For sync events, the total number of bytes synced.',
      jsonSchemaExamples: [1],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'External event create date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  errored_files: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'For sync events, the number of files that encountered errors.',
      jsonSchemaExamples: [1],
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.Literals([
      'ldap_sync',
      'remote_server_sync',
      'lockout',
      'ldap_login',
      'saml_login',
      'client_log',
      'pending_work',
    ]).annotate({ description: 'Type of event being recorded.', jsonSchemaExamples: ['example'] }),
  ),
  folder_behavior_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Folder Behavior ID',
      jsonSchemaExamples: [1],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Event ID',
      jsonSchemaExamples: [1],
    }),
  ),
  remote_server_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Associated Remote Server type, if any',
      jsonSchemaExamples: ['example'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['success', 'failure', 'partial_failure', 'in_progress', 'skipped']).annotate({
      description: 'Status of event.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  successful_files: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'For sync events, the number of files handled successfully.',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List External Events' })
  .annotate({ identifier: 'ExternalEventEntity' })

export type ExternalEventEntity = Schema.Schema.Type<typeof ExternalEventEntitySchema>

export const FileActionEntitySchema = Schema.Struct({
  file_migration_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If status is pending, this is the id of the FileMigration to check for status updates.',
      jsonSchemaExamples: [1],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of file operation.',
      jsonSchemaExamples: ['pending'],
    }),
  ),
})
  .annotate({ description: 'Move file/folder' })
  .annotate({ identifier: 'FileActionEntity' })

export type FileActionEntity = Schema.Schema.Type<typeof FileActionEntitySchema>

export const FileCommentReactionEntitySchema = Schema.Struct({
  emoji: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Emoji used in the reaction.',
      jsonSchemaExamples: ['👍'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Reaction ID',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'Create File Comment Reaction' })
  .annotate({ identifier: 'FileCommentReactionEntity' })

export type FileCommentReactionEntity = Schema.Schema.Type<typeof FileCommentReactionEntitySchema>

export const FileCommentEntitySchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comment body.',
      jsonSchemaExamples: ['What a great file!'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'File Comment ID',
      jsonSchemaExamples: [1],
    }),
  ),
  reactions: Schema.optionalKey(
    Schema.Array(FileCommentReactionEntitySchema).annotate({
      description: 'Reactions to this comment.',
      jsonSchemaExamples: [[null]],
    }),
  ),
})
  .annotate({ description: 'List File Comments by path' })
  .annotate({ identifier: 'FileCommentEntity' })

export type FileCommentEntity = Schema.Schema.Type<typeof FileCommentEntitySchema>

export const PreviewEntitySchema = Schema.Struct({
  download_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to download preview',
      jsonSchemaExamples: ['https://mysite.files.com/...'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Preview ID',
      jsonSchemaExamples: [1],
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preview size', jsonSchemaExamples: ['large'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Preview status.  Can be invalid, not_generated, generating, complete, or file_too_large',
      jsonSchemaExamples: ['complete'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Preview type. Can be image, pdf, pdf_native, video, or audio',
      jsonSchemaExamples: ['image'],
    }),
  ),
}).annotate({ identifier: 'PreviewEntity' })

export type PreviewEntity = Schema.Schema.Type<typeof PreviewEntitySchema>

export const FileEntitySchema = Schema.Struct({
  crc32: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File CRC32 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
      jsonSchemaExamples: ['70976923'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'File created date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'File/Folder display name',
      jsonSchemaExamples: ['file.txt'],
    }),
  ),
  download_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to download file. Provided only in response to a download request.',
      jsonSchemaExamples: ['https://mysite.files.com/...'],
    }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is this folder locked and unable to be modified?',
      jsonSchemaExamples: [true],
    }),
  ),
  md5: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'File MD5 checksum. This is sometimes delayed, so if you get a blank response, wait and try again.',
      jsonSchemaExamples: ['17c54824e9931a4688ca032d03f6663c'],
    }),
  ),
  mime_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MIME Type.  This is determined by the filename extension and is not stored separately internally.',
      jsonSchemaExamples: ['application/octet-stream'],
    }),
  ),
  mtime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'File last modified date/time, according to the server.  This is the timestamp of the last Files.com operation of the file, regardless of what modified timestamp was sent.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'File/Folder path',
      jsonSchemaExamples: ['path/file.txt'],
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A short string representing the current user's permissions.  Can be `r`,`w`,`d`, `l` or any combination",
      jsonSchemaExamples: ['rwd'],
    }),
  ),
  preview: Schema.optionalKey(PreviewEntitySchema),
  preview_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'File preview ID',
      jsonSchemaExamples: [1],
    }),
  ),
  priority_color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Bookmark/priority color of file/folder',
      jsonSchemaExamples: ['red'],
    }),
  ),
  provided_mtime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'File last modified date/time, according to the client who set it.  Files.com allows desktop, FTP, SFTP, and WebDAV clients to set modified at times.  This allows Desktop<->Cloud syncing to preserve modified at times.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'Region location', jsonSchemaExamples: ['us-east-1'] }),
  ),
  size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'File/Folder size',
      jsonSchemaExamples: [1024],
    }),
  ),
  'subfolders_locked?': Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Are subfolders locked and unable to be modified?',
      jsonSchemaExamples: [true],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type: `directory` or `file`.',
      jsonSchemaExamples: ['file'],
    }),
  ),
})
  .annotate({ description: 'List Folders by path' })
  .annotate({ identifier: 'FileEntity' })

export type FileEntity = Schema.Schema.Type<typeof FileEntitySchema>

export const FileMigrationEntitySchema = Schema.Struct({
  dest_path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Destination path', jsonSchemaExamples: ['MyFolder'] }),
  ),
  files_moved: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of files processed',
      jsonSchemaExamples: [1],
    }),
  ),
  files_total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Deprecated: used to return a count of the applicable files.  Currently returns 0 always.  On remote servers, it is not possible to reliably determine the number of affected files for every migration operation.',
      jsonSchemaExamples: [1],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'File migration ID',
      jsonSchemaExamples: [1],
    }),
  ),
  log_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to download the log file for this migration.',
      jsonSchemaExamples: ['https://www.example.com/log_file'],
    }),
  ),
  operation: Schema.optionalKey(
    Schema.Literals(['delete', 'move', 'copy', 'regional_migration']).annotate({
      description: 'The type of operation',
      jsonSchemaExamples: ['move'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source path', jsonSchemaExamples: ['MyFolder'] }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'Region', jsonSchemaExamples: ['USA'] }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Status', jsonSchemaExamples: ['complete'] }),
  ),
})
  .annotate({ description: 'Show File Migration' })
  .annotate({ identifier: 'FileMigrationEntity' })

export type FileMigrationEntity = Schema.Schema.Type<typeof FileMigrationEntitySchema>

export const FileUploadPartEntitySchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of upload', jsonSchemaExamples: ['multipart'] }),
  ),
  ask_about_overwrites: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `true`, this file exists and you may wish to ask the user for overwrite confirmation',
      jsonSchemaExamples: [true],
    }),
  ),
  available_parts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of parts in the upload',
      jsonSchemaExamples: [1],
    }),
  ),
  expires: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date/time of when this Upload part expires and the URL cannot be used any more',
      jsonSchemaExamples: ['example'],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Additional upload headers to provide as part of the upload',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  http_method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HTTP Method to use for uploading the part, usually `PUT`',
      jsonSchemaExamples: ['PUT'],
    }),
  ),
  next_partsize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Size in bytes for this part',
      jsonSchemaExamples: [1],
    }),
  ),
  parallel_parts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `true`, multiple parts may be uploaded in parallel.  If `false`, be sure to only upload one part at a time, in order.',
      jsonSchemaExamples: [true],
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Additional HTTP parameters to send with the upload',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  part_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of this upload part',
      jsonSchemaExamples: [1],
    }),
  ),
  partsize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Size in bytes for the next upload part',
      jsonSchemaExamples: [1],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'New file path', jsonSchemaExamples: ['path'] }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reference name for this upload part',
      jsonSchemaExamples: ['upload-1'],
    }),
  ),
  send: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Content-Type and File to send',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  upload_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URI to upload this part to',
      jsonSchemaExamples: ['example'],
    }),
  ),
})
  .annotate({ description: 'Begin file upload' })
  .annotate({ identifier: 'FileUploadPartEntity' })

export type FileUploadPartEntity = Schema.Schema.Type<typeof FileUploadPartEntitySchema>

export const GroupEntitySchema = Schema.Struct({
  admin_ids: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-delimited list of user IDs who are group administrators (separated by commas)',
      jsonSchemaExamples: ['1'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Group ID',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Group name', jsonSchemaExamples: ['owners'] }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Notes about this group',
      jsonSchemaExamples: ['example'],
    }),
  ),
  user_ids: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-delimited list of user IDs who belong to this group (separated by commas)',
      jsonSchemaExamples: ['1'],
    }),
  ),
  usernames: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-delimited list of usernames who belong to this group (separated by commas)',
      jsonSchemaExamples: ['example'],
    }),
  ),
})
  .annotate({ description: 'List Groups' })
  .annotate({ identifier: 'GroupEntity' })

export type GroupEntity = Schema.Schema.Type<typeof GroupEntitySchema>

export const GroupUserEntitySchema = Schema.Struct({
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is this user an administrator of this group?',
      jsonSchemaExamples: [true],
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Group ID',
      jsonSchemaExamples: [1],
    }),
  ),
  group_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Group name', jsonSchemaExamples: ['example'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID',
      jsonSchemaExamples: [1],
    }),
  ),
  usernames: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['user']] })).annotate({
      description: 'A list of usernames for users in this group',
      jsonSchemaExamples: [['user']],
    }),
  ),
})
  .annotate({ description: 'Create Group User' })
  .annotate({ identifier: 'GroupUserEntity' })

export type GroupUserEntity = Schema.Schema.Type<typeof GroupUserEntitySchema>

export const HistoryExportEntitySchema = Schema.Struct({
  end_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'End date/time of export range.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  history_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version of the history for the export.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'History Export ID',
      jsonSchemaExamples: [1],
    }),
  ),
  query_action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
      jsonSchemaExamples: ['read'],
    }),
  ),
  query_destination: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Return results that are file moves with this path as destination.',
      jsonSchemaExamples: ['DestFolder'],
    }),
  ),
  query_failure_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
      jsonSchemaExamples: ['bad_password'],
    }),
  ),
  query_file_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Return results that are file actions related to the file indicated by this File ID',
      jsonSchemaExamples: ['1'],
    }),
  ),
  query_folder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Return results that are file actions related to files or folders inside this folder path.',
      jsonSchemaExamples: ['Folder'],
    }),
  ),
  query_interface: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
      jsonSchemaExamples: ['ftp'],
    }),
  ),
  query_ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter results by this IP address.',
      jsonSchemaExamples: ['127.0.0.1'],
    }),
  ),
  query_parent_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Return results that are file actions inside the parent folder specified by this folder ID',
      jsonSchemaExamples: ['1'],
    }),
  ),
  query_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Return results that are file actions related to this path.',
      jsonSchemaExamples: ['MyFile.txt'],
    }),
  ),
  query_src: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Return results that are file moves originating from this path.',
      jsonSchemaExamples: ['SrcFolder'],
    }),
  ),
  query_target_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  query_target_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
      jsonSchemaExamples: ['full'],
    }),
  ),
  query_target_permission: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
      jsonSchemaExamples: ['full'],
    }),
  ),
  query_target_permission_set: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
      jsonSchemaExamples: ['desktop_app'],
    }),
  ),
  query_target_platform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
      jsonSchemaExamples: ['windows'],
    }),
  ),
  query_target_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
      jsonSchemaExamples: ['1'],
    }),
  ),
  query_target_username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
      jsonSchemaExamples: ['jerry'],
    }),
  ),
  query_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Return results that are actions performed by the user indiciated by this User ID',
      jsonSchemaExamples: ['1'],
    }),
  ),
  query_username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter results by this username.',
      jsonSchemaExamples: ['jerry'],
    }),
  ),
  results_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV.',
      jsonSchemaExamples: ['https://files.com/history_results.csv'],
    }),
  ),
  start_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Start date/time of export range.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of export.  Will be: `building`, `ready`, or `failed`',
      jsonSchemaExamples: ['ready'],
    }),
  ),
})
  .annotate({ description: 'Show History Export' })
  .annotate({ identifier: 'HistoryExportEntity' })

export type HistoryExportEntity = Schema.Schema.Type<typeof HistoryExportEntitySchema>

export const HistoryExportResultEntitySchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'What action was taken. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
      jsonSchemaExamples: ['read'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'When the action happened',
      jsonSchemaExamples: [1],
    }),
  ),
  created_at_iso8601: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'When the action happened, in ISO8601 format.',
      jsonSchemaExamples: [1],
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description: 'File moved to this destination folder',
      jsonSchemaExamples: ['DestFolder'],
    }),
  ),
  failure_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of login failure, if applicable.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
      jsonSchemaExamples: ['bad_password'],
    }),
  ),
  file_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'File ID related to the action',
      jsonSchemaExamples: [1],
    }),
  ),
  folder: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Folder in which the action occurred',
      jsonSchemaExamples: ['Folder'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Action ID',
      jsonSchemaExamples: [1],
    }),
  ),
  interface: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Inteface through which the action was taken. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
      jsonSchemaExamples: ['ftp'],
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client IP that performed the action',
      jsonSchemaExamples: ['127.0.0.1'],
    }),
  ),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the parent folder',
      jsonSchemaExamples: [1],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path of the related action',
      jsonSchemaExamples: ['MyFile.txt'],
    }),
  ),
  src: Schema.optionalKey(
    Schema.String.annotate({
      description: 'File move originated from this path',
      jsonSchemaExamples: ['SrcFolder'],
    }),
  ),
  target_expires_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If searching for Histories about API keys, this is when the API key will expire',
      jsonSchemaExamples: [1],
    }),
  ),
  target_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the object (such as Users, or API Keys) on which the action was taken',
      jsonSchemaExamples: [1],
    }),
  ),
  target_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the User, Group or other object with a name related to this action',
      jsonSchemaExamples: ['full'],
    }),
  ),
  target_permission: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Permission level of the action',
      jsonSchemaExamples: ['full'],
    }),
  ),
  target_permission_set: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about API keys, this represents the permission set of the associated  API key',
      jsonSchemaExamples: ['desktop_app'],
    }),
  ),
  target_platform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about API keys, this is the platform on which the action was taken',
      jsonSchemaExamples: ['windows'],
    }),
  ),
  target_recursive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the action was recursive',
      jsonSchemaExamples: [true],
    }),
  ),
  target_user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If searching for Histories about API keys, this is the User ID on which the action was taken',
      jsonSchemaExamples: [1],
    }),
  ),
  target_username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If searching for Histories about API keys, this is the username on which the action was taken',
      jsonSchemaExamples: ['jerry'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID',
      jsonSchemaExamples: [1],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username of the user that performed the action',
      jsonSchemaExamples: ['jerry'],
    }),
  ),
})
  .annotate({ description: 'List History Export Results' })
  .annotate({ identifier: 'HistoryExportResultEntity' })

export type HistoryExportResultEntity = Schema.Schema.Type<typeof HistoryExportResultEntitySchema>

export const InboxRecipientEntitySchema = Schema.Struct({
  company: Schema.optionalKey(
    Schema.String.annotate({
      description: "The recipient's company.",
      jsonSchemaExamples: ['Acme Inc.'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The recipient's name.",
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note sent to the recipient with the inbox.',
      jsonSchemaExamples: ['Some note.'],
    }),
  ),
  recipient: Schema.optionalKey(
    Schema.String.annotate({
      description: "The recipient's email address.",
      jsonSchemaExamples: ['john.doe@example.com'],
    }),
  ),
  sent_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the Inbox was shared with this recipient.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
})
  .annotate({ description: 'List Inbox Recipients' })
  .annotate({ identifier: 'InboxRecipientEntity' })

export type InboxRecipientEntity = Schema.Schema.Type<typeof InboxRecipientEntitySchema>

export const InboxRegistrationEntitySchema = Schema.Struct({
  clickwrap_body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Clickwrap text that was shown to the registrant',
      jsonSchemaExamples: ['example'],
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Registration cookie code',
      jsonSchemaExamples: ['abc123'],
    }),
  ),
  company: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Registrant company name',
      jsonSchemaExamples: ['Action Verb'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Registration creation date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Registrant email address',
      jsonSchemaExamples: ['john.doe@files.com'],
    }),
  ),
  form_field_data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Data for form field set with form field ids as keys and user data as values',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  form_field_set_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of associated form field set',
      jsonSchemaExamples: [1],
    }),
  ),
  inbox_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of associated inbox',
      jsonSchemaExamples: [1],
    }),
  ),
  inbox_recipient_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of associated inbox recipient',
      jsonSchemaExamples: [1],
    }),
  ),
  inbox_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title of associated inbox',
      jsonSchemaExamples: ['example'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Registrant name', jsonSchemaExamples: ['account'] }),
  ),
})
  .annotate({ description: 'List Inbox Registrations' })
  .annotate({ identifier: 'InboxRegistrationEntity' })

export type InboxRegistrationEntity = Schema.Schema.Type<typeof InboxRegistrationEntitySchema>

export const InboxUploadEntitySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Upload date/time', jsonSchemaExamples: ['2000-01-01T01:00:00Z'] }),
  ),
  inbox_registration: Schema.optionalKey(InboxRegistrationEntitySchema),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Upload path', jsonSchemaExamples: ['a/b/test.txt'] }),
  ),
})
  .annotate({ description: 'List Inbox Uploads' })
  .annotate({ identifier: 'InboxUploadEntity' })

export type InboxUploadEntity = Schema.Schema.Type<typeof InboxUploadEntitySchema>

export const IpAddressEntitySchema = Schema.Struct({
  associated_with: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The object that this public IP address list is associated with.',
      jsonSchemaExamples: ['Site'],
    }),
  ),
  group_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Group ID',
      jsonSchemaExamples: [1],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique label for list; used by Zapier and other integrations.',
      jsonSchemaExamples: ['Site'],
    }),
  ),
  ip_addresses: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['127.0.0.1']] })).annotate({
      description: 'A list of IP addresses.',
      jsonSchemaExamples: [['127.0.0.1']],
    }),
  ),
})
  .annotate({ description: 'List IP Addresses associated with the current site' })
  .annotate({ identifier: 'IpAddressEntity' })

export type IpAddressEntity = Schema.Schema.Type<typeof IpAddressEntitySchema>

export const LockEntitySchema = Schema.Struct({
  allow_access_by_any_user: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can lock be modified by users other than its creator?',
    }),
  ),
  depth: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DEPRECATED: Lock depth',
      jsonSchemaExamples: ['infinity'],
    }),
  ),
  exclusive: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is lock exclusive?' })),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Owner of the lock.  This can be any arbitrary string.',
      jsonSchemaExamples: ['user'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path', jsonSchemaExamples: ['locked_file'] }),
  ),
  recursive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Does lock apply to subfolders?',
      jsonSchemaExamples: [true],
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DEPRECATED: Lock scope',
      jsonSchemaExamples: ['shared'],
    }),
  ),
  timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Lock timeout in seconds',
      jsonSchemaExamples: [1],
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Lock token.  Use to release lock.',
      jsonSchemaExamples: ['17c54824e9931a4688ca032d03f6663c'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'DEPRECATED: Lock type', jsonSchemaExamples: ['write'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Lock creator user ID',
      jsonSchemaExamples: [1],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Lock creator username',
      jsonSchemaExamples: ['username'],
    }),
  ),
})
  .annotate({ description: 'List Locks by path' })
  .annotate({ identifier: 'LockEntity' })

export type LockEntity = Schema.Schema.Type<typeof LockEntitySchema>

export const MessageCommentReactionEntitySchema = Schema.Struct({
  emoji: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Emoji used in the reaction.',
      jsonSchemaExamples: ['👍'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Reaction ID',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List Message Comment Reactions' })
  .annotate({ identifier: 'MessageCommentReactionEntity' })

export type MessageCommentReactionEntity = Schema.Schema.Type<
  typeof MessageCommentReactionEntitySchema
>

export const MessageCommentEntitySchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comment body.',
      jsonSchemaExamples: ['What a great idea, thank you!'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Message Comment ID',
      jsonSchemaExamples: [1],
    }),
  ),
  reactions: Schema.optionalKey(
    Schema.Array(MessageCommentReactionEntitySchema).annotate({
      description: 'Reactions to this comment.',
      jsonSchemaExamples: [[null]],
    }),
  ),
})
  .annotate({ description: 'List Message Comments' })
  .annotate({ identifier: 'MessageCommentEntity' })

export type MessageCommentEntity = Schema.Schema.Type<typeof MessageCommentEntitySchema>

export const MessageEntitySchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message body.',
      jsonSchemaExamples: ['We should upgrade our Files.com account!'],
    }),
  ),
  comments: Schema.optionalKey(
    Schema.Array(MessageCommentEntitySchema).annotate({
      description: 'Comments.',
      jsonSchemaExamples: [[null]],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Message ID',
      jsonSchemaExamples: [1],
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message subject.',
      jsonSchemaExamples: ['Files.com Account Upgrade'],
    }),
  ),
})
  .annotate({ description: 'List Messages' })
  .annotate({ identifier: 'MessageEntity' })

export type MessageEntity = Schema.Schema.Type<typeof MessageEntitySchema>

export const MessageReactionEntitySchema = Schema.Struct({
  emoji: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Emoji used in the reaction.',
      jsonSchemaExamples: ['👍'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Reaction ID',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List Message Reactions' })
  .annotate({ identifier: 'MessageReactionEntity' })

export type MessageReactionEntity = Schema.Schema.Type<typeof MessageReactionEntitySchema>

export const NotificationEntitySchema = Schema.Struct({
  group_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Notification group id',
      jsonSchemaExamples: [0],
    }),
  ),
  group_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group name if applicable',
      jsonSchemaExamples: ['example'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Notification ID',
      jsonSchemaExamples: [1],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom message to include in notification emails.',
      jsonSchemaExamples: ['custom notification email message'],
    }),
  ),
  notify_on_copy: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Triggers notification when copying files to this path',
      jsonSchemaExamples: [true],
    }),
  ),
  notify_on_delete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Triggers notification when deleting files from this path',
      jsonSchemaExamples: [true],
    }),
  ),
  notify_on_download: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Triggers notification when downloading files from this path',
      jsonSchemaExamples: [true],
    }),
  ),
  notify_on_move: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Triggers notification when moving files to this path',
      jsonSchemaExamples: [true],
    }),
  ),
  notify_on_upload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Triggers notification when uploading new files to this path',
      jsonSchemaExamples: [true],
    }),
  ),
  notify_user_actions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Trigger notification on notification user actions?',
      jsonSchemaExamples: [true],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Folder path to notify on',
      jsonSchemaExamples: ['path'],
    }),
  ),
  recursive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable notifications for each subfolder in this path',
      jsonSchemaExamples: [true],
    }),
  ),
  send_interval: Schema.optionalKey(
    Schema.Literals(['five_minutes', 'fifteen_minutes', 'hourly', 'daily']).annotate({
      description: 'The time interval that notifications are aggregated to',
      jsonSchemaExamples: ['fifteen_minutes'],
    }),
  ),
  suppressed_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, it means that the recipient at this user\'s email address has manually unsubscribed from all emails, or had their email "hard bounce", which means that we are unable to send mail to this user\'s current email address. Notifications will resume if the user changes their email address.',
      jsonSchemaExamples: [true],
    }),
  ),
  trigger_by_share_recipients: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Notify when actions are performed by a share recipient?',
      jsonSchemaExamples: [true],
    }),
  ),
  triggering_filenames: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ jsonSchemaExamples: [['*.jpg', 'notify_file.txt']] }),
    ).annotate({
      description: 'Array of filenames (possibly with wildcards) to match for action path',
      jsonSchemaExamples: [['*.jpg', 'notify_file.txt']],
    }),
  ),
  triggering_group_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [[1]] }),
    ).annotate({
      description: 'Only notify on actions made by a member of one of the specified groups',
      jsonSchemaExamples: [[1]],
    }),
  ),
  triggering_user_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [[1]] }),
    ).annotate({
      description: 'Only notify on actions made one of the specified users',
      jsonSchemaExamples: [[1]],
    }),
  ),
  unsubscribed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the user unsubscribed from this notification?',
      jsonSchemaExamples: [true],
    }),
  ),
  unsubscribed_reason: Schema.optionalKey(
    Schema.Literals([
      'none',
      'unsubscribe_link_clicked',
      'mail_bounced',
      'mail_marked_as_spam',
    ]).annotate({
      description: 'The reason that the user unsubscribed',
      jsonSchemaExamples: ['example'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Notification user ID',
      jsonSchemaExamples: [1],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Notification username', jsonSchemaExamples: ['User'] }),
  ),
})
  .annotate({ description: 'List Notifications' })
  .annotate({ identifier: 'NotificationEntity' })

export type NotificationEntity = Schema.Schema.Type<typeof NotificationEntitySchema>

export const PermissionEntitySchema = Schema.Struct({
  group_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Group ID',
      jsonSchemaExamples: [0],
    }),
  ),
  group_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group name if applicable',
      jsonSchemaExamples: ['example'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Permission ID',
      jsonSchemaExamples: [1],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Folder path', jsonSchemaExamples: ['example'] }),
  ),
  permission: Schema.optionalKey(
    Schema.Literals([
      'full',
      'readonly',
      'writeonly',
      'list',
      'history',
      'admin',
      'bundle',
    ]).annotate({ description: 'Permission type', jsonSchemaExamples: ['full'] }),
  ),
  recursive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Does this permission apply to subfolders?',
      jsonSchemaExamples: [true],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID',
      jsonSchemaExamples: [1],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: "User's username", jsonSchemaExamples: ['Sser'] }),
  ),
})
  .annotate({ description: 'List Permissions' })
  .annotate({ identifier: 'PermissionEntity' })

export type PermissionEntity = Schema.Schema.Type<typeof PermissionEntitySchema>

export const PriorityEntitySchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'The priority color', jsonSchemaExamples: ['pink'] }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path corresponding to the priority color',
      jsonSchemaExamples: ['foo/bar'],
    }),
  ),
})
  .annotate({ description: 'List Priorities' })
  .annotate({ identifier: 'PriorityEntity' })

export type PriorityEntity = Schema.Schema.Type<typeof PriorityEntitySchema>

export const ProjectEntitySchema = Schema.Struct({
  global_access: Schema.optionalKey(
    Schema.Literals(['none', 'anyone_with_read', 'anyone_with_full']).annotate({
      description: 'Global access settings',
      jsonSchemaExamples: ['none'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Project ID',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List Projects' })
  .annotate({ identifier: 'ProjectEntity' })

export type ProjectEntity = Schema.Schema.Type<typeof ProjectEntitySchema>

export const PublicIpAddressEntitySchema = Schema.Struct({
  ftp_enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  ip_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public IP address.',
      jsonSchemaExamples: ['1.1.1.1'],
    }),
  ),
  server_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the frontend server.',
      jsonSchemaExamples: ['server-1'],
    }),
  ),
  sftp_enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
})
  .annotate({ description: 'List all possible public IP addresses' })
  .annotate({ identifier: 'PublicIpAddressEntity' })

export type PublicIpAddressEntity = Schema.Schema.Type<typeof PublicIpAddressEntitySchema>

export const PublicKeyEntitySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Public key created at date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public key fingerprint',
      jsonSchemaExamples: ['43:51:43:a1:b5:fc:8b:b7:0a:3a:a9:b1:0f:66:73:a8'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Public key ID',
      jsonSchemaExamples: [1],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public key title',
      jsonSchemaExamples: ['My public key'],
    }),
  ),
})
  .annotate({ description: 'List Public Keys' })
  .annotate({ identifier: 'PublicKeyEntity' })

export type PublicKeyEntity = Schema.Schema.Type<typeof PublicKeyEntitySchema>

export const RemoteBandwidthSnapshotEntitySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Site bandwidth ID',
      jsonSchemaExamples: [1],
    }),
  ),
  logged_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time the site bandwidth report was logged',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  remote_server_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of related Remote Server',
      jsonSchemaExamples: [1],
    }),
  ),
  sync_bytes_received: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Site sync bandwidth report bytes received',
      jsonSchemaExamples: [1],
    }),
  ),
  sync_bytes_sent: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Site sync bandwidth report bytes sent',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List Remote Bandwidth Snapshots' })
  .annotate({ identifier: 'RemoteBandwidthSnapshotEntity' })

export type RemoteBandwidthSnapshotEntity = Schema.Schema.Type<
  typeof RemoteBandwidthSnapshotEntitySchema
>

export const RemoteServerConfigurationFileEntitySchema = Schema.Struct({
  api_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Files Agent API Token',
      jsonSchemaExamples: ['example'],
    }),
  ),
  config_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'agent config version',
      jsonSchemaExamples: ['example'],
    }),
  ),
  hostname: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example'] })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Agent ID',
      jsonSchemaExamples: [1],
    }),
  ),
  permission_set: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['full'] }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Incoming port for files agent connections',
      jsonSchemaExamples: [1],
    }),
  ),
  private_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'private key', jsonSchemaExamples: ['example'] }),
  ),
  public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'public key', jsonSchemaExamples: ['example'] }),
  ),
  root: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Agent local root path',
      jsonSchemaExamples: ['example'],
    }),
  ),
  server_host_key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example'] })),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'either running or shutdown',
      jsonSchemaExamples: ['example'],
    }),
  ),
  subdomain: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['example'] })),
})
  .annotate({
    description:
      'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
  })
  .annotate({ identifier: 'RemoteServerConfigurationFileEntity' })

export type RemoteServerConfigurationFileEntity = Schema.Schema.Type<
  typeof RemoteServerConfigurationFileEntitySchema
>

export const RemoteServerEntitySchema = Schema.Struct({
  auth_account_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Describes the authorized account',
      jsonSchemaExamples: ['me@example.com'],
    }),
  ),
  auth_setup_link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Returns link to login with an Oauth provider',
      jsonSchemaExamples: ['auth/:provider'],
    }),
  ),
  auth_status: Schema.optionalKey(
    Schema.Literals(['not_applicable', 'in_setup', 'complete', 'reauthenticate']).annotate({
      description: 'Either `in_setup` or `complete`',
      jsonSchemaExamples: ['in_setup'],
    }),
  ),
  authentication_method: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of authentication method',
      jsonSchemaExamples: ['password'],
    }),
  ),
  aws_access_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'AWS Access Key.', jsonSchemaExamples: ['example'] }),
  ),
  azure_blob_storage_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Azure Blob Storage Account name',
      jsonSchemaExamples: ['storage-account-name'],
    }),
  ),
  azure_blob_storage_container: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Azure Blob Storage Container name',
      jsonSchemaExamples: ['container-name'],
    }),
  ),
  azure_blob_storage_sas_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shared Access Signature (SAS) token',
      jsonSchemaExamples: ['storage-sas-token'],
    }),
  ),
  azure_files_storage_account: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Azure File Storage Account name',
      jsonSchemaExamples: ['storage-account-name'],
    }),
  ),
  azure_files_storage_sas_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shared Access Signature (SAS) token',
      jsonSchemaExamples: ['storage-sas-token'],
    }),
  ),
  azure_files_storage_share_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Azure File Storage Share name',
      jsonSchemaExamples: ['share-name'],
    }),
  ),
  backblaze_b2_bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Backblaze B2 Cloud Storage Bucket name',
      jsonSchemaExamples: ['my-bucket'],
    }),
  ),
  backblaze_b2_s3_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Backblaze B2 Cloud Storage S3 Endpoint',
      jsonSchemaExamples: ['s3.us-west-001.backblazeb2.com'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, this server has been disabled due to failures.  Make any change or set disabled to false to clear this flag.',
      jsonSchemaExamples: [true],
    }),
  ),
  enable_dedicated_ips: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` if remote server only accepts connections from dedicated IPs',
      jsonSchemaExamples: [true],
    }),
  ),
  filebase_access_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filebase Access Key.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  filebase_bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filebase Bucket name',
      jsonSchemaExamples: ['my-bucket'],
    }),
  ),
  files_agent_api_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Files Agent API Token',
      jsonSchemaExamples: ['example'],
    }),
  ),
  files_agent_permission_set: Schema.optionalKey(
    Schema.Literals(['read_write', 'read_only', 'write_only']).annotate({
      description: 'Local permissions for files agent. read_only, write_only, or read_write',
      jsonSchemaExamples: ['read_write'],
    }),
  ),
  files_agent_root: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Agent local root path',
      jsonSchemaExamples: ['example'],
    }),
  ),
  google_cloud_storage_bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google Cloud Storage bucket name',
      jsonSchemaExamples: ['my-bucket'],
    }),
  ),
  google_cloud_storage_project_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Google Cloud Project ID',
      jsonSchemaExamples: ['my-project'],
    }),
  ),
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hostname or IP address',
      jsonSchemaExamples: ['remote-server.com'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Remote server ID',
      jsonSchemaExamples: [1],
    }),
  ),
  max_connections: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal name for your reference',
      jsonSchemaExamples: ['My Remote server'],
    }),
  ),
  one_drive_account_type: Schema.optionalKey(
    Schema.Literals(['personal', 'business_other']).annotate({
      description: 'Either personal or business_other account types',
      jsonSchemaExamples: ['personal'],
    }),
  ),
  pin_to_site_region: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
      jsonSchemaExamples: [true],
    }),
  ),
  pinned_region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, all communciations with this remote server are made through the provided region.',
      jsonSchemaExamples: ['us-east-1'],
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Port for remote server.  Not needed for S3.',
      jsonSchemaExamples: [1],
    }),
  ),
  rackspace_container: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the container (top level directory) where files will sync.',
      jsonSchemaExamples: ['my-container'],
    }),
  ),
  rackspace_region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
      jsonSchemaExamples: ['dfw'],
    }),
  ),
  rackspace_username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rackspace username used to login to the Rackspace Cloud Control Panel.',
      jsonSchemaExamples: ['rackspaceuser'],
    }),
  ),
  remote_home_path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Initial home folder on remote server',
      jsonSchemaExamples: ['/home/user1'],
    }),
  ),
  s3_bucket: Schema.optionalKey(
    Schema.String.annotate({ description: 'S3 bucket name', jsonSchemaExamples: ['my-bucket'] }),
  ),
  s3_compatible_access_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'S3-compatible Access Key.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  s3_compatible_bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'S3-compatible Bucket name',
      jsonSchemaExamples: ['my-bucket'],
    }),
  ),
  s3_compatible_endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'S3-compatible endpoint',
      jsonSchemaExamples: ['mys3platform.com'],
    }),
  ),
  s3_compatible_region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'S3-compatible endpoint',
      jsonSchemaExamples: ['us-east-1'],
    }),
  ),
  s3_region: Schema.optionalKey(
    Schema.String.annotate({ description: 'S3 region', jsonSchemaExamples: ['us-east-1'] }),
  ),
  server_certificate: Schema.optionalKey(
    Schema.Literals(['require_match', 'allow_any']).annotate({
      description: 'Remote server certificate',
      jsonSchemaExamples: ['require_match'],
    }),
  ),
  server_host_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
      jsonSchemaExamples: ['[public key]'],
    }),
  ),
  server_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Remote server type.', jsonSchemaExamples: ['s3'] }),
  ),
  ssl: Schema.optionalKey(
    Schema.Literals(['if_available', 'require', 'require_implicit', 'never']).annotate({
      description: 'Should we require SSL?',
      jsonSchemaExamples: ['if_available'],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Remote server username.  Not needed for S3 buckets.',
      jsonSchemaExamples: ['user'],
    }),
  ),
  wasabi_access_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Wasabi access key.', jsonSchemaExamples: ['example'] }),
  ),
  wasabi_bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Wasabi Bucket name',
      jsonSchemaExamples: ['my-bucket'],
    }),
  ),
  wasabi_region: Schema.optionalKey(
    Schema.String.annotate({ description: 'Wasabi region', jsonSchemaExamples: ['us-west-1'] }),
  ),
})
  .annotate({ description: 'Create Remote Server' })
  .annotate({ identifier: 'RemoteServerEntity' })

export type RemoteServerEntity = Schema.Schema.Type<typeof RemoteServerEntitySchema>

export const RequestEntitySchema = Schema.Struct({
  automation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of automation that created request',
      jsonSchemaExamples: ['example'],
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Destination filename',
      jsonSchemaExamples: ['example'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Request ID',
      jsonSchemaExamples: [1],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Folder path', jsonSchemaExamples: ['example'] }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Source filename, if applicable',
      jsonSchemaExamples: ['example'],
    }),
  ),
  user_display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User making the request (if applicable)',
      jsonSchemaExamples: ['example'],
    }),
  ),
})
  .annotate({ description: 'List Requests' })
  .annotate({ identifier: 'RequestEntity' })

export type RequestEntity = Schema.Schema.Type<typeof RequestEntitySchema>

export const SessionEntitySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Session ID',
      jsonSchemaExamples: ['60525f92e859c4c3d74cb02fd176b1525901b525'],
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Session language', jsonSchemaExamples: ['en'] }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is this session read only?',
      jsonSchemaExamples: [true],
    }),
  ),
  sftp_insecure_ciphers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Are insecure SFTP ciphers allowed for this user? (If this is set to true, the site administrator has signaled that it is ok to use less secure SSH ciphers for this user.)',
    }),
  ),
})
  .annotate({ description: 'Create user session (log in)' })
  .annotate({ identifier: 'SessionEntity' })

export type SessionEntity = Schema.Schema.Type<typeof SessionEntitySchema>

export const SettingsChangeEntitySchema = Schema.Struct({
  changes: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['example']] })).annotate({
      description: 'Markdown-formatted change messages.',
      jsonSchemaExamples: [['example']],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time this change was made',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The user id responsible for this change',
      jsonSchemaExamples: [1],
    }),
  ),
  user_is_files_support: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'true if this change was performed by Files.com support.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username of the user responsible for this change',
      jsonSchemaExamples: ['some_user'],
    }),
  ),
})
  .annotate({ description: 'List Settings Changes' })
  .annotate({ identifier: 'SettingsChangeEntity' })

export type SettingsChangeEntity = Schema.Schema.Type<typeof SettingsChangeEntitySchema>

export const SftpHostKeyEntitySchema = Schema.Struct({
  fingerprint_md5: Schema.optionalKey(
    Schema.String.annotate({
      description: 'MD5 Fingerpint of the public key',
      jsonSchemaExamples: ['example'],
    }),
  ),
  fingerprint_sha256: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SHA256 Fingerpint of the public key',
      jsonSchemaExamples: ['example'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Sftp Host Key ID',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The friendly name of this SFTP Host Key.',
      jsonSchemaExamples: ['example'],
    }),
  ),
})
  .annotate({ description: 'Create Sftp Host Key' })
  .annotate({ identifier: 'SftpHostKeyEntity' })

export type SftpHostKeyEntity = Schema.Schema.Type<typeof SftpHostKeyEntitySchema>

export const UserEntitySchema = Schema.Struct({
  active_2fa: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is 2fa active for the user?',
      jsonSchemaExamples: [true],
    }),
  ),
  admin_group_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [[1]] }),
    ).annotate({
      description: 'List of group IDs of which this user is an administrator',
      jsonSchemaExamples: [[1]],
    }),
  ),
  allowed_ips: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A list of allowed IPs if applicable.  Newline delimited',
      jsonSchemaExamples: ['127.0.0.1'],
    }),
  ),
  api_keys_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of api keys associated with this user',
      jsonSchemaExamples: [1],
    }),
  ),
  attachments_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
      jsonSchemaExamples: [true],
    }),
  ),
  authenticate_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Scheduled Date/Time at which user will be deactivated',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  authentication_method: Schema.optionalKey(
    Schema.Literals([
      'password',
      'unused_former_ldap',
      'sso',
      'none',
      'email_signup',
      'password_with_imported_hash',
    ]).annotate({
      description: 'How is this user authenticated?',
      jsonSchemaExamples: ['password'],
    }),
  ),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "URL holding the user's avatar",
      jsonSchemaExamples: ['example'],
    }),
  ),
  billing_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow this user to perform operations on the account, payments, and invoices?',
    }),
  ),
  bypass_inactive_disable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Exempt this user from being disabled based on inactivity?',
    }),
  ),
  bypass_site_allowed_ips: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow this user to skip site-wide IP blacklists?' }),
  ),
  company: Schema.optionalKey(
    Schema.String.annotate({ description: "User's company", jsonSchemaExamples: ['ACME Corp.'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this user was created',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  dav_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can the user connect with WebDAV?',
      jsonSchemaExamples: [true],
    }),
  ),
  days_remaining_until_password_expire: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days remaining until password expires',
      jsonSchemaExamples: [1],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
      jsonSchemaExamples: [true],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'User email address', jsonSchemaExamples: ['example'] }),
  ),
  externally_managed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is this user managed by a SsoStrategy?',
      jsonSchemaExamples: [true],
    }),
  ),
  first_login_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's first login time",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  ftp_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can the user access with FTP/FTPS?',
      jsonSchemaExamples: [true],
    }),
  ),
  group_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of group IDs of which this user is a member',
      jsonSchemaExamples: ['example'],
    }),
  ),
  header_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Text to display to the user in the header of the UI',
      jsonSchemaExamples: ['User-specific message.'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID',
      jsonSchemaExamples: [1],
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preferred language', jsonSchemaExamples: ['en'] }),
  ),
  last_active_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "User's most recent activity time, which is the latest of most recent login, most recent API use, enablement, or creation",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  last_api_use_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's most recent API use time",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  last_dav_login_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's most recent login time via WebDAV",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  last_desktop_login_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's most recent login time via Desktop app",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  last_ftp_login_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's most recent login time via FTP",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  last_login_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's most recent login time via any protocol",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  last_protocol_cipher: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The most recent protocol and cipher used',
      jsonSchemaExamples: ['example'],
    }),
  ),
  last_restapi_login_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's most recent login time via Rest API",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  last_sftp_login_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's most recent login time via SFTP",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  last_web_login_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "User's most recent login time via web",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  lockout_expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time in the future that the user will no longer be locked out if applicable',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "User's full name", jsonSchemaExamples: ['John Doe'] }),
  ),
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Any internal notes on the user',
      jsonSchemaExamples: ['Internal notes on this user.'],
    }),
  ),
  notification_daily_send_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
      jsonSchemaExamples: [18],
    }),
  ),
  office_integration_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable integration with Office for the web?',
      jsonSchemaExamples: [true],
    }),
  ),
  password_expire_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Password expiration datetime',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  password_expired: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Is user's password expired?",
      jsonSchemaExamples: [true],
    }),
  ),
  password_set_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: "Last time the user's password was set",
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  password_validity_days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days to allow user to use the same password',
      jsonSchemaExamples: [1],
    }),
  ),
  public_keys_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of public keys associated with this user',
      jsonSchemaExamples: [1],
    }),
  ),
  receive_admin_alerts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Should the user receive admin alerts such a certificate expiration notifications and overages?',
      jsonSchemaExamples: [true],
    }),
  ),
  require_2fa: Schema.optionalKey(
    Schema.Literals(['use_system_setting', 'always_require', 'never_require']).annotate({
      description: '2FA required setting',
      jsonSchemaExamples: ['always_require'],
    }),
  ),
  require_password_change: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is a password change required upon next user login?',
      jsonSchemaExamples: [true],
    }),
  ),
  restapi_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can this user access the REST API?',
      jsonSchemaExamples: [true],
    }),
  ),
  self_managed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Does this user manage it's own credentials or is it a shared/bot user?",
      jsonSchemaExamples: [true],
    }),
  ),
  sftp_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Can the user access with SFTP?',
      jsonSchemaExamples: [true],
    }),
  ),
  site_admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the user an administrator for this site?',
      jsonSchemaExamples: [true],
    }),
  ),
  skip_welcome_screen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Skip Welcome page in the UI?',
      jsonSchemaExamples: [true],
    }),
  ),
  ssl_required: Schema.optionalKey(
    Schema.Literals(['use_system_setting', 'always_require', 'never_require']).annotate({
      description: 'SSL required setting',
      jsonSchemaExamples: ['always_require'],
    }),
  ),
  sso_strategy_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
      jsonSchemaExamples: [1],
    }),
  ),
  subscribe_to_newsletter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the user subscribed to the newsletter?',
      jsonSchemaExamples: [true],
    }),
  ),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User time zone',
      jsonSchemaExamples: ['Pacific Time (US & Canada)'],
    }),
  ),
  type_of_2fa: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type(s) of 2FA methods in use.  Will be either `sms`, `totp`, `u2f`, `yubi`, or multiple values sorted alphabetically and joined by an underscore.',
      jsonSchemaExamples: ['yubi'],
    }),
  ),
  user_root: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: "User's username", jsonSchemaExamples: ['user'] }),
  ),
})
  .annotate({ description: 'Create User' })
  .annotate({ identifier: 'UserEntity' })

export type UserEntity = Schema.Schema.Type<typeof UserEntitySchema>

export const SiteEntitySchema = Schema.Struct({
  active_sftp_host_key_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the currently selected custom SFTP Host Key',
      jsonSchemaExamples: [1],
    }),
  ),
  admin_user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'User ID for the main site administrator',
      jsonSchemaExamples: [1],
    }),
  ),
  allow_bundle_names: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Are manual Bundle names allowed?',
      jsonSchemaExamples: [true],
    }),
  ),
  allowed_2fa_method_bypass_for_ftp_sftp_dav: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
      jsonSchemaExamples: [true],
    }),
  ),
  allowed_2fa_method_sms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is SMS two factor authentication allowed?',
      jsonSchemaExamples: [true],
    }),
  ),
  allowed_2fa_method_totp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is TOTP two factor authentication allowed?',
      jsonSchemaExamples: [true],
    }),
  ),
  allowed_2fa_method_u2f: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is U2F two factor authentication allowed?',
      jsonSchemaExamples: [true],
    }),
  ),
  allowed_2fa_method_webauthn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is WebAuthn two factor authentication allowed?',
      jsonSchemaExamples: [true],
    }),
  ),
  allowed_2fa_method_yubi: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is yubikey two factor authentication allowed?',
      jsonSchemaExamples: [true],
    }),
  ),
  allowed_countries: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma seperated list of allowed Country codes',
      jsonSchemaExamples: ['US,DE'],
    }),
  ),
  allowed_ips: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of allowed IP addresses',
      jsonSchemaExamples: ['example'],
    }),
  ),
  ask_about_overwrites: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
      jsonSchemaExamples: [true],
    }),
  ),
  bundle_activity_notifications: Schema.optionalKey(
    Schema.Literals(['never', 'always', 'per_bundle_setting']).annotate({
      description: 'Do Bundle owners receive activity notifications?',
      jsonSchemaExamples: ['never'],
    }),
  ),
  bundle_expiration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Site-wide Bundle expiration in days',
      jsonSchemaExamples: [1],
    }),
  ),
  bundle_password_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Do Bundles require password protection?',
      jsonSchemaExamples: [true],
    }),
  ),
  bundle_registration_notifications: Schema.optionalKey(
    Schema.Literals(['never', 'always', 'per_bundle_setting']).annotate({
      description: 'Do Bundle owners receive registration notification?',
      jsonSchemaExamples: ['never'],
    }),
  ),
  bundle_require_share_recipient: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Do Bundles require recipients for sharing?',
      jsonSchemaExamples: [true],
    }),
  ),
  bundle_upload_receipt_notifications: Schema.optionalKey(
    Schema.Literals(['never', 'always', 'per_bundle_setting']).annotate({
      description: 'Do Bundle uploaders receive upload confirmation notifications?',
      jsonSchemaExamples: ['never'],
    }),
  ),
  bundle_watermark_attachment: Schema.optionalKey(ImageEntitySchema),
  bundle_watermark_value: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  color2_left: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page link and button color',
      jsonSchemaExamples: ['#0066a7'],
    }),
  ),
  color2_link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Top bar link color', jsonSchemaExamples: ['#d34f5d'] }),
  ),
  color2_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page link and button color',
      jsonSchemaExamples: ['#0066a7'],
    }),
  ),
  color2_top: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Top bar background color',
      jsonSchemaExamples: ['#000000'],
    }),
  ),
  color2_top_text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Top bar text color', jsonSchemaExamples: ['#ffffff'] }),
  ),
  contact_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Site main contact name',
      jsonSchemaExamples: ['John Doe'],
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time this site was created',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'Preferred currency', jsonSchemaExamples: ['USD'] }),
  ),
  custom_namespace: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is this site using a custom namespace for users?',
      jsonSchemaExamples: [true],
    }),
  ),
  days_to_retain_backups: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days to keep deleted files',
      jsonSchemaExamples: [30],
    }),
  ),
  default_time_zone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Site default time zone',
      jsonSchemaExamples: ['Pacific Time (US & Canada)'],
    }),
  ),
  desktop_app: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the desktop app enabled?',
      jsonSchemaExamples: [true],
    }),
  ),
  desktop_app_session_ip_pinning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is desktop app session IP pinning enabled?',
      jsonSchemaExamples: [true],
    }),
  ),
  desktop_app_session_lifetime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Desktop app session lifetime (in hours)',
      jsonSchemaExamples: [1],
    }),
  ),
  disable_files_certificate_generation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
      jsonSchemaExamples: [true],
    }),
  ),
  disable_notifications: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Are notifications disabled?',
      jsonSchemaExamples: [true],
    }),
  ),
  disable_password_reset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is password reset disabled?',
      jsonSchemaExamples: [true],
    }),
  ),
  disable_users_from_inactivity_period_days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If greater than zero, users will unable to login if they do not show activity within this number of days.',
      jsonSchemaExamples: [1],
    }),
  ),
  disallowed_countries: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma seperated list of disallowed Country codes',
      jsonSchemaExamples: ['US,DE'],
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom domain',
      jsonSchemaExamples: ['my-custom-domain.com'],
    }),
  ),
  domain_hsts_header: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
      jsonSchemaExamples: [true],
    }),
  ),
  domain_letsencrypt_chain: Schema.optionalKey(
    Schema.Literals(['default', 'isrg_root_x1', 'dst_root_ca_x3']).annotate({
      description: 'Letsencrypt chain to use when registering SSL Certificate for domain.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Main email for this site', jsonSchemaExamples: ['example'] }),
  ),
  folder_permissions_groups_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
      jsonSchemaExamples: [true],
    }),
  ),
  ftp_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is FTP enabled?', jsonSchemaExamples: [true] }),
  ),
  hipaa: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is there a signed HIPAA BAA between Files.com and this site?',
      jsonSchemaExamples: [true],
    }),
  ),
  icon128: Schema.optionalKey(ImageEntitySchema),
  icon16: Schema.optionalKey(ImageEntitySchema),
  icon32: Schema.optionalKey(ImageEntitySchema),
  icon48: Schema.optionalKey(ImageEntitySchema),
  immutable_files_set_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Can files be modified?',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  include_password_in_welcome_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Include password in emails to new users?',
      jsonSchemaExamples: [true],
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Site default language', jsonSchemaExamples: ['en'] }),
  ),
  ldap_base_dn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Base DN for looking up users in LDAP server',
      jsonSchemaExamples: ['example'],
    }),
  ),
  ldap_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Domain name that will be appended to usernames',
      jsonSchemaExamples: ['mysite.com'],
    }),
  ),
  ldap_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Main LDAP setting: is LDAP enabled?',
      jsonSchemaExamples: [true],
    }),
  ),
  ldap_group_action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Should we sync groups from LDAP server?',
      jsonSchemaExamples: ['disabled'],
    }),
  ),
  ldap_group_exclusion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  ldap_group_inclusion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  ldap_host: Schema.optionalKey(
    Schema.String.annotate({ description: 'LDAP host', jsonSchemaExamples: ['ldap.site.com'] }),
  ),
  ldap_host_2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LDAP backup host',
      jsonSchemaExamples: ['ldap2.site.com'],
    }),
  ),
  ldap_host_3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LDAP backup host',
      jsonSchemaExamples: ['ldap3.site.com'],
    }),
  ),
  ldap_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'LDAP port',
      jsonSchemaExamples: [1],
    }),
  ),
  ldap_secure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use secure LDAP?', jsonSchemaExamples: [true] }),
  ),
  ldap_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'LDAP type', jsonSchemaExamples: ['open_ldap'] }),
  ),
  ldap_user_action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Should we sync users from LDAP server?',
      jsonSchemaExamples: ['disabled'],
    }),
  ),
  ldap_user_include_groups: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  ldap_username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username for signing in to LDAP server.',
      jsonSchemaExamples: ['[ldap username]'],
    }),
  ),
  ldap_username_field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LDAP username field',
      jsonSchemaExamples: ['sAMAccountName'],
    }),
  ),
  login_help_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Login help text',
      jsonSchemaExamples: ['Login page help text.'],
    }),
  ),
  logo: Schema.optionalKey(ImageEntitySchema),
  max_prior_passwords: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of prior passwords to disallow',
      jsonSchemaExamples: [1],
    }),
  ),
  mobile_app: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is the mobile app enabled?',
      jsonSchemaExamples: [true],
    }),
  ),
  mobile_app_session_ip_pinning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is mobile app session IP pinning enabled?',
      jsonSchemaExamples: [true],
    }),
  ),
  mobile_app_session_lifetime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Mobile app session lifetime (in hours)',
      jsonSchemaExamples: [1],
    }),
  ),
  motd_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A message to show users when they connect via FTP or SFTP.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  motd_use_for_ftp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show message to users connecting via FTP',
      jsonSchemaExamples: [true],
    }),
  ),
  motd_use_for_sftp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show message to users connecting via SFTP',
      jsonSchemaExamples: [true],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Site name', jsonSchemaExamples: ['My Site'] }),
  ),
  next_billing_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Next billing amount', jsonSchemaExamples: [1] }),
  ),
  next_billing_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Next billing date', jsonSchemaExamples: ['Apr 20'] }),
  ),
  non_sso_groups_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
      jsonSchemaExamples: [true],
    }),
  ),
  non_sso_users_allowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
      jsonSchemaExamples: [true],
    }),
  ),
  office_integration_available: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow users to use Office for the web?',
      jsonSchemaExamples: [true],
    }),
  ),
  office_integration_type: Schema.optionalKey(
    Schema.Literals(['only_office', 'office_365', 'disabled']).annotate({
      description: 'Office integration application used to edit and view the MS Office documents',
      jsonSchemaExamples: ['example'],
    }),
  ),
  oncehub_link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to scheduling a meeting with our Sales team',
      jsonSchemaExamples: ['https://go.oncehub.com/files'],
    }),
  ),
  opt_out_global: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Use servers in the USA only?',
      jsonSchemaExamples: [true],
    }),
  ),
  overage_notified_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Last time the site was notified about an overage',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  overage_notify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Notify site email of overages?',
      jsonSchemaExamples: [true],
    }),
  ),
  overdue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Is this site's billing overdue?",
      jsonSchemaExamples: [true],
    }),
  ),
  password_min_length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Shortest password length for users',
      jsonSchemaExamples: [1],
    }),
  ),
  password_require_letter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require a letter in passwords?',
      jsonSchemaExamples: [true],
    }),
  ),
  password_require_mixed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require lower and upper case letters in passwords?',
      jsonSchemaExamples: [true],
    }),
  ),
  password_require_number: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require a number in passwords?',
      jsonSchemaExamples: [true],
    }),
  ),
  password_require_special: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require special characters in password?',
      jsonSchemaExamples: [true],
    }),
  ),
  password_require_unbreached: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
      jsonSchemaExamples: [true],
    }),
  ),
  password_requirements_apply_to_bundles: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
      jsonSchemaExamples: [true],
    }),
  ),
  password_validity_days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days password is valid',
      jsonSchemaExamples: [1],
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Site phone number',
      jsonSchemaExamples: ['555-555-5555'],
    }),
  ),
  pin_all_remote_servers_to_site_region: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
      jsonSchemaExamples: [true],
    }),
  ),
  reply_to_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Reply-to email for this site', jsonSchemaExamples: ['example'] }),
  ),
  require_2fa: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require two-factor authentication for all users?',
      jsonSchemaExamples: [true],
    }),
  ),
  require_2fa_stop_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'If set, requirement for two-factor authentication has been scheduled to end on this date-time.',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  require_2fa_user_type: Schema.optionalKey(
    Schema.Literals(['all', 'folder_and_site_admins', 'site_admins']).annotate({
      description:
        'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
      jsonSchemaExamples: ['`site_admins`'],
    }),
  ),
  session: Schema.optionalKey(SessionEntitySchema),
  session_expiry: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Session expiry in hours', jsonSchemaExamples: [6] }),
  ),
  session_expiry_minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Session expiry in minutes',
      jsonSchemaExamples: [360],
    }),
  ),
  session_pinned_by_ip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
      jsonSchemaExamples: [true],
    }),
  ),
  sftp_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is SFTP enabled?', jsonSchemaExamples: [true] }),
  ),
  sftp_host_key_type: Schema.optionalKey(
    Schema.Literals(['default', 'exavault', 'custom']).annotate({
      description: 'Sftp Host Key Type',
      jsonSchemaExamples: ['default'],
    }),
  ),
  sftp_insecure_ciphers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
    }),
  ),
  sftp_user_root_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use user FTP roots also for SFTP?' }),
  ),
  sharing_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Allow bundle creation', jsonSchemaExamples: [true] }),
  ),
  show_request_access_link: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Show request access link for users without access?  Currently unused.',
      jsonSchemaExamples: [true],
    }),
  ),
  site_footer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom site footer text',
      jsonSchemaExamples: ['example'],
    }),
  ),
  site_header: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom site header text',
      jsonSchemaExamples: ['example'],
    }),
  ),
  smtp_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP server hostname or IP',
      jsonSchemaExamples: ['smtp.my-mail-server.com'],
    }),
  ),
  smtp_authentication: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP server authentication type',
      jsonSchemaExamples: ['plain'],
    }),
  ),
  smtp_from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'From address to use when mailing through custom SMTP',
      jsonSchemaExamples: ['me@my-mail-server.com'],
    }),
  ),
  smtp_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'SMTP server port',
      jsonSchemaExamples: [25],
    }),
  ),
  smtp_username: Schema.optionalKey(
    Schema.String.annotate({ description: 'SMTP server username', jsonSchemaExamples: ['mail'] }),
  ),
  ssl_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is SSL required?  Disabling this is insecure.',
      jsonSchemaExamples: [true],
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Site subdomain', jsonSchemaExamples: ['mysite'] }),
  ),
  switch_to_plan_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'If switching plans, when does the new plan take effect?',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  tls_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.',
    }),
  ),
  trial_days_left: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days left in trial',
      jsonSchemaExamples: [1],
    }),
  ),
  trial_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When does this Site trial expire?',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Last time this Site was updated',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  uploads_via_email_authentication: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?',
      jsonSchemaExamples: [true],
    }),
  ),
  use_provided_modified_at: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow uploaders to set `provided_modified_at` for uploaded files?',
      jsonSchemaExamples: [true],
    }),
  ),
  user: Schema.optionalKey(UserEntitySchema),
  user_lockout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Will users be locked out after incorrect login attempts?',
      jsonSchemaExamples: [true],
    }),
  ),
  user_lockout_lock_period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'How many hours to lock user out for failed password?',
      jsonSchemaExamples: [1],
    }),
  ),
  user_lockout_tries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of login tries within `user_lockout_within` hours before users are locked out',
      jsonSchemaExamples: [1],
    }),
  ),
  user_lockout_within: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of hours for user lockout window',
      jsonSchemaExamples: [6],
    }),
  ),
  user_requests_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable User Requests feature',
      jsonSchemaExamples: [true],
    }),
  ),
  user_requests_notify_admins: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Send email to site admins when a user request is received?',
      jsonSchemaExamples: [true],
    }),
  ),
  welcome_custom_text: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom text send in user welcome email',
      jsonSchemaExamples: ['Welcome to my site!'],
    }),
  ),
  welcome_email_cc: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Include this email in welcome emails if enabled',
      jsonSchemaExamples: ['example'],
    }),
  ),
  welcome_email_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Will the welcome email be sent to new users?',
      jsonSchemaExamples: [true],
    }),
  ),
  welcome_email_subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Include this email subject in welcome emails if enabled',
      jsonSchemaExamples: ['example'],
    }),
  ),
  welcome_screen: Schema.optionalKey(
    Schema.Literals(['enabled', 'hidden', 'disabled']).annotate({
      description: 'Does the welcome screen appear?',
      jsonSchemaExamples: ['user_controlled'],
    }),
  ),
  windows_mode_ftp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Does FTP user Windows emulation mode?',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'Show site settings' })
  .annotate({ identifier: 'SiteEntity' })

export type SiteEntity = Schema.Schema.Type<typeof SiteEntitySchema>

export const SsoStrategyEntitySchema = Schema.Struct({
  deprovision_behavior: Schema.optionalKey(
    Schema.Literals(['disable', 'delete']).annotate({
      description: 'Method used for deprovisioning users.',
      jsonSchemaExamples: ['disable'],
    }),
  ),
  deprovision_groups: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Auto-deprovision group membership based on group memberships on the SSO side?',
    }),
  ),
  deprovision_users: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Auto-deprovision users?' }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Is strategy enabled?  This may become automatically set to `false` after a high number and duration of failures.',
      jsonSchemaExamples: [true],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID', jsonSchemaExamples: [1] }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom label for the SSO provider on the login page.',
      jsonSchemaExamples: ['My Corporate SSO Provider'],
    }),
  ),
  ldap_base_dn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Base DN for looking up users in LDAP server',
      jsonSchemaExamples: ['example'],
    }),
  ),
  ldap_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Domain name that will be appended to LDAP usernames',
      jsonSchemaExamples: ['mysite.com'],
    }),
  ),
  ldap_host: Schema.optionalKey(
    Schema.String.annotate({ description: 'LDAP host', jsonSchemaExamples: ['ldap.site.com'] }),
  ),
  ldap_host_2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LDAP backup host',
      jsonSchemaExamples: ['ldap2.site.com'],
    }),
  ),
  ldap_host_3: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LDAP backup host',
      jsonSchemaExamples: ['ldap3.site.com'],
    }),
  ),
  ldap_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'LDAP port',
      jsonSchemaExamples: [1],
    }),
  ),
  ldap_secure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Use secure LDAP?', jsonSchemaExamples: [true] }),
  ),
  ldap_username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username for signing in to LDAP server.',
      jsonSchemaExamples: ['[ldap username]'],
    }),
  ),
  ldap_username_field: Schema.optionalKey(
    Schema.Literals(['sAMAccountName', 'userPrincipalName']).annotate({
      description: 'LDAP username field',
      jsonSchemaExamples: ['sAMAccountName'],
    }),
  ),
  logo_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL holding a custom logo for the SSO provider on the login page.',
      jsonSchemaExamples: ['https://mysite.files.com/.../logo.png'],
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals([
      'oauth2',
      '_unused_openid2',
      'saml',
      'active_directory',
      'open_ldap',
      'scim',
    ]).annotate({ description: 'SSO Protocol', jsonSchemaExamples: ['oauth2'] }),
  ),
  provider: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Provider name', jsonSchemaExamples: ['okta'] }),
  ),
  provision_attachments_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'DEPRECATED: Auto-provisioned users get Sharing permission. Use a Group with the Bundle permission instead.',
      jsonSchemaExamples: [true],
    }),
  ),
  provision_company: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default company for auto provisioned users.',
      jsonSchemaExamples: ['ACME Corp.'],
    }),
  ),
  provision_dav_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Auto-provisioned users get WebDAV permission?',
      jsonSchemaExamples: [true],
    }),
  ),
  provision_email_signup_groups: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-separated list of group names whose members will be created with email_signup authentication.',
      jsonSchemaExamples: ['Employees'],
    }),
  ),
  provision_ftp_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Auto-provisioned users get FTP permission?',
      jsonSchemaExamples: [true],
    }),
  ),
  provision_group_default: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-separated list of group names for groups to automatically add all auto-provisioned users to.',
      jsonSchemaExamples: ['Employees'],
    }),
  ),
  provision_group_exclusion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-separated list of group names for groups (with optional wildcards) that will be excluded from auto-provisioning.',
      jsonSchemaExamples: ['Employees'],
    }),
  ),
  provision_group_inclusion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-separated list of group names for groups (with optional wildcards) that will be auto-provisioned.',
      jsonSchemaExamples: ['Employees'],
    }),
  ),
  provision_group_required: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma or newline separated list of group names (with optional wildcards) to require membership for user provisioning.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  provision_groups: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Auto-provision group membership based on group memberships on the SSO side?',
    }),
  ),
  provision_sftp_permission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Auto-provisioned users get SFTP permission?',
      jsonSchemaExamples: [true],
    }),
  ),
  provision_site_admin_groups: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-separated list of group names whose members will be created as Site Admins.',
      jsonSchemaExamples: ['Employees'],
    }),
  ),
  provision_time_zone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default time zone for auto provisioned users.',
      jsonSchemaExamples: ['Eastern Time (US & Canada)'],
    }),
  ),
  provision_users: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Auto-provision users?' }),
  ),
  saml_provider_cert_fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identity provider sha256 cert fingerprint if saml_provider_metadata_url is not available.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  saml_provider_issuer_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identity provider issuer url',
      jsonSchemaExamples: ['example'],
    }),
  ),
  saml_provider_metadata_content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom identity provider metadata',
      jsonSchemaExamples: ['example'],
    }),
  ),
  saml_provider_metadata_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Metadata URL for the SAML identity provider',
      jsonSchemaExamples: ['example'],
    }),
  ),
  saml_provider_slo_target_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identity provider SLO endpoint',
      jsonSchemaExamples: ['example'],
    }),
  ),
  saml_provider_sso_target_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identity provider SSO endpoint if saml_provider_metadata_url is not available.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  scim_authentication_method: Schema.optionalKey(
    Schema.Literals(['none', 'basic', 'token']).annotate({
      description: 'SCIM authentication type.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  scim_oauth_access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SCIM OAuth Access Token.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  scim_oauth_access_token_expires_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SCIM OAuth Access Token Expiration Time.',
      jsonSchemaExamples: ['example'],
    }),
  ),
  scim_username: Schema.optionalKey(
    Schema.String.annotate({ description: 'SCIM username.', jsonSchemaExamples: ['example'] }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subdomain', jsonSchemaExamples: ['my-site'] }),
  ),
})
  .annotate({ description: 'List Sso Strategies' })
  .annotate({ identifier: 'SsoStrategyEntity' })

export type SsoStrategyEntity = Schema.Schema.Type<typeof SsoStrategyEntitySchema>

export const StatusEntitySchema = Schema.Struct({
  clickwrap_body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required Clickwrap body',
      jsonSchemaExamples: ['example'],
    }),
  ),
  clickwrap_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required Clickwrap id',
      jsonSchemaExamples: [1],
    }),
  ),
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Status HTTP code',
      jsonSchemaExamples: [200],
    }),
  ),
  data: Schema.optionalKey(AutoEntitySchema),
  errors: Schema.optionalKey(
    Schema.Array(ErrorsEntitySchema).annotate({
      description: 'A list of api errors',
      jsonSchemaExamples: [[null]],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message', jsonSchemaExamples: ['example'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status message', jsonSchemaExamples: [''] }),
  ),
})
  .annotate({ description: 'Test webhook.' })
  .annotate({ identifier: 'StatusEntity' })

export type StatusEntity = Schema.Schema.Type<typeof StatusEntitySchema>

export const StyleEntitySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Style ID',
      jsonSchemaExamples: [1],
    }),
  ),
  logo: Schema.optionalKey(ImageEntitySchema),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Folder path', jsonSchemaExamples: ['example'] }),
  ),
  thumbnail: Schema.optionalKey(ImageEntitySchema),
})
  .annotate({ description: 'Show Style' })
  .annotate({ identifier: 'StyleEntity' })

export type StyleEntity = Schema.Schema.Type<typeof StyleEntitySchema>

export const UsageDailySnapshotEntitySchema = Schema.Struct({
  api_usage_available: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the API usage fields `read_api_usage` and `write_api_usage` can be relied upon.  If this is false, we suggest hiding that value from any UI.',
      jsonSchemaExamples: [true],
    }),
  ),
  current_storage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'GB of Files Native Storage used on this day.',
      jsonSchemaExamples: [1],
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The date of this usage record',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  deleted_files_counted_in_minimum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'GB of Files Native Storage used on this day for files that have been permanently deleted but were uploaded less than 30 days ago, and are still billable.',
      jsonSchemaExamples: [1],
    }),
  ),
  deleted_files_storage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'GB of Files Native Storage used on this day for files that have been deleted and are stored as backups.',
      jsonSchemaExamples: [1],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the usage record',
      jsonSchemaExamples: [1],
    }),
  ),
  read_api_usage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Read API Calls used on this day. Note: only updated for days before the current day.',
      jsonSchemaExamples: [1],
    }),
  ),
  root_storage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'GB of Files Native Storage used for the root folder.  Included here because this value will not be part of `usage_by_top_level_dir`',
      jsonSchemaExamples: [1],
    }),
  ),
  usage_by_top_level_dir: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Usage broken down by each top-level folder',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
  user_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of billable users as of this day.',
      jsonSchemaExamples: [1],
    }),
  ),
  write_api_usage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Write API Calls used on this day. Note: only updated for days before the current day.',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List Usage Daily Snapshots' })
  .annotate({ identifier: 'UsageDailySnapshotEntity' })

export type UsageDailySnapshotEntity = Schema.Schema.Type<typeof UsageDailySnapshotEntitySchema>

export const UsageSnapshotEntitySchema = Schema.Struct({
  bytes_sent: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Transfer Usage for period - Outbound GB from Files Native Storage',
      jsonSchemaExamples: [1],
    }),
  ),
  current_storage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Current total Storage Usage GB as of end date (not necessarily high water mark, which is used for billing)',
      jsonSchemaExamples: [1],
    }),
  ),
  deleted_files_counted_in_minimum: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Storage Usage for files that are deleted but uploaded within last 30 days as of end date (not necessarily high water mark, which is used for billing)',
      jsonSchemaExamples: [1],
    }),
  ),
  deleted_files_storage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Storage Usage for files that are deleted but retained as backups as of end date (not necessarily high water mark, which is used for billing)',
      jsonSchemaExamples: [1],
    }),
  ),
  end_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Usage snapshot end date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  high_water_storage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Highest Storage Usage GB recorded in time period (used for billing)',
      jsonSchemaExamples: [1],
    }),
  ),
  high_water_user_count: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Highest user count number in time period',
      jsonSchemaExamples: [1],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Usage snapshot ID',
      jsonSchemaExamples: [1],
    }),
  ),
  root_storage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Storage Usage for root folder as of end date (not necessarily high water mark, which is used for billing)',
      jsonSchemaExamples: [1],
    }),
  ),
  start_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Usage snapshot start date/time',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  sync_bytes_received: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Transfer Usage for period - Inbound GB to Remote Servers (Sync/Mount)',
      jsonSchemaExamples: [1],
    }),
  ),
  sync_bytes_sent: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Transfer Usage for period - Outbound GB from Remote Servers (Sync/Mount)',
      jsonSchemaExamples: [1],
    }),
  ),
  total_billable_transfer_usage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Transfer usage for period - Total Billable amount',
      jsonSchemaExamples: [1],
    }),
  ),
  total_billable_usage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Storage + Transfer Usage - Total Billable amount',
      jsonSchemaExamples: [1],
    }),
  ),
  usage_by_top_level_dir: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Storage Usage - map of root folders to their usage as of end date (not necessarily high water mark, which is used for billing)',
      jsonSchemaExamples: [{ key: 'example value' }],
    }),
  ),
})
  .annotate({ description: 'List Usage Snapshots' })
  .annotate({ identifier: 'UsageSnapshotEntity' })

export type UsageSnapshotEntity = Schema.Schema.Type<typeof UsageSnapshotEntitySchema>

export const UserCipherUseEntitySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The earliest recorded use of this combination of interface and protocol and cipher (for this user)',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'UserCipherUse ID',
      jsonSchemaExamples: [1],
    }),
  ),
  interface: Schema.optionalKey(
    Schema.Literals(['web', 'ftp', 'sftp', 'dav', 'desktop', 'restapi', 'robot', 'jsapi']).annotate(
      { description: 'The interface accessed', jsonSchemaExamples: ['restapi'] },
    ),
  ),
  protocol_cipher: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The protocol and cipher employed',
      jsonSchemaExamples: ['TLSv1.2; ECDHE-RSA-AES256-GCM-SHA384'],
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The most recent use of this combination of interface and protocol and cipher (for this user)',
      jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'ID of the user who performed this access',
      jsonSchemaExamples: [1],
    }),
  ),
})
  .annotate({ description: 'List User Cipher Uses' })
  .annotate({ identifier: 'UserCipherUseEntity' })

export type UserCipherUseEntity = Schema.Schema.Type<typeof UserCipherUseEntitySchema>

export const UserRequestEntitySchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({
      description: "Details of the user's request",
      jsonSchemaExamples: ['Changed Departments'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'User email address', jsonSchemaExamples: ['example'] }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'ID', jsonSchemaExamples: [1] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "User's full name", jsonSchemaExamples: ['John Doe'] }),
  ),
})
  .annotate({ description: 'Create User Request' })
  .annotate({ identifier: 'UserRequestEntity' })

export type UserRequestEntity = Schema.Schema.Type<typeof UserRequestEntitySchema>

export const WebhookTestEntitySchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Status HTTP code',
      jsonSchemaExamples: [200],
    }),
  ),
  data: Schema.optionalKey(AutoEntitySchema),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message', jsonSchemaExamples: [''] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status message', jsonSchemaExamples: [''] }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The success status of the webhook test',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'Create Webhook Test' })
  .annotate({ identifier: 'WebhookTestEntity' })

export type WebhookTestEntity = Schema.Schema.Type<typeof WebhookTestEntitySchema>

export const PatchFormFieldSetsSchema = Schema.Struct({
  form_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        default_option: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Default option to be preselected in the dropdown or radio.',
          }),
        ),
        field_type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Type of field: text, text_area, dropdown, or radio',
          }),
        ),
        help_text: Schema.optionalKey(
          Schema.String.annotate({ description: 'Help text of field' }),
        ),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Id of existing Form Field',
          }),
        ),
        label: Schema.optionalKey(Schema.String.annotate({ description: 'Label of Field' })),
        options_for_select: Schema.optionalKey(
          Schema.String.annotate({ description: 'List of options for dropdown or radio' }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Is this a required field? (default true)' }),
        ),
      }),
    ),
  ),
  skip_company: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skip validating company' }),
  ),
  skip_email: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skip validating form email' }),
  ),
  skip_name: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skip validating form name' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title to be displayed' })),
})
  .annotate({ description: 'Update Form Field Set' })
  .annotate({ identifier: 'patchFormFieldSets' })

export type PatchFormFieldSets = Schema.Schema.Type<typeof PatchFormFieldSetsSchema>

export const PostFormFieldSetsSchema = Schema.Struct({
  form_fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        default_option: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Default option to be preselected in the dropdown or radio.',
          }),
        ),
        field_type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Type of field: text, text_area, dropdown, or radio',
          }),
        ),
        help_text: Schema.optionalKey(
          Schema.String.annotate({ description: 'Help text of field' }),
        ),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt32()).annotate({
            description: 'Id of existing Form Field',
          }),
        ),
        label: Schema.optionalKey(Schema.String.annotate({ description: 'Label of Field' })),
        options_for_select: Schema.optionalKey(
          Schema.String.annotate({ description: 'List of options for dropdown or radio' }),
        ),
        required: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Is this a required field? (default true)' }),
        ),
      }),
    ),
  ),
  skip_company: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skip validating company' }),
  ),
  skip_email: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skip validating form email' }),
  ),
  skip_name: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Skip validating form name' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title to be displayed' })),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "User ID.  Provide a value of `0` to operate the current session's user.",
    }),
  ),
})
  .annotate({ description: 'Create Form Field Set' })
  .annotate({ identifier: 'postFormFieldSets' })

export type PostFormFieldSets = Schema.Schema.Type<typeof PostFormFieldSetsSchema>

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
        Schema.toStandardSchemaV1(
          Schema.Struct({ body: Schema.String.annotate({ description: 'Comment body.' }) }),
        ),
      ),
    },
  },
  required: true,
}
export const PatchGroupUsersIdRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            admin: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Is the user a group administrator?' }),
            ),
            group_id: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Group ID to add user to.',
            }),
            user_id: Schema.Number.check(Schema.isInt32()).annotate({
              description: 'User ID to add to group.',
            }),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            admin_ids: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A list of group admin user ids. If sent as a string, should be comma-delimited.',
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Group name.' })),
            notes: Schema.optionalKey(Schema.String.annotate({ description: 'Group notes.' })),
            user_ids: Schema.optionalKey(
              Schema.String.annotate({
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            global_access: Schema.String.annotate({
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            allowed_ips: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A list of allowed IPs if applicable.  Newline delimited',
                jsonSchemaExamples: ['127.0.0.1'],
              }),
            ),
            announcements_read: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Signifies that the user has read all the announcements in the UI.',
              }),
            ),
            attachments_permission: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
                jsonSchemaExamples: [true],
              }),
            ),
            authenticate_until: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Scheduled Date/Time at which user will be deactivated',
                jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
              }),
            ),
            authentication_method: Schema.optionalKey(
              Schema.Literals([
                'password',
                'unused_former_ldap',
                'sso',
                'none',
                'email_signup',
                'password_with_imported_hash',
              ]).annotate({
                description: 'How is this user authenticated?',
                jsonSchemaExamples: ['password'],
              }),
            ),
            avatar_delete: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'If true, the avatar will be deleted.' }),
            ),
            avatar_file: Schema.optionalKey(
              Schema.instanceOf(File).annotate({
                description: 'An image file for your user avatar.',
              }),
            ),
            billing_permission: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Allow this user to perform operations on the account, payments, and invoices?',
              }),
            ),
            bypass_inactive_disable: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Exempt this user from being disabled based on inactivity?',
              }),
            ),
            bypass_site_allowed_ips: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Allow this user to skip site-wide IP blacklists?',
              }),
            ),
            change_password: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Used for changing a password on an existing user.',
              }),
            ),
            change_password_confirmation: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
              }),
            ),
            company: Schema.optionalKey(
              Schema.String.annotate({
                description: "User's company",
                jsonSchemaExamples: ['ACME Corp.'],
              }),
            ),
            dav_permission: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Can the user connect with WebDAV?',
                jsonSchemaExamples: [true],
              }),
            ),
            disabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
                jsonSchemaExamples: [true],
              }),
            ),
            email: Schema.optionalKey(Schema.String.annotate({ description: "User's email." })),
            ftp_permission: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Can the user access with FTP/FTPS?',
                jsonSchemaExamples: [true],
              }),
            ),
            grant_permission: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
              }),
            ),
            group_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Group ID to associate this user with.',
              }),
            ),
            group_ids: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A list of group ids to associate this user with.  Comma delimited.',
              }),
            ),
            header_text: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Text to display to the user in the header of the UI',
                jsonSchemaExamples: ['User-specific message.'],
              }),
            ),
            imported_password_hash: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
              }),
            ),
            language: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Preferred language',
                jsonSchemaExamples: ['en'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: "User's full name",
                jsonSchemaExamples: ['John Doe'],
              }),
            ),
            notes: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Any internal notes on the user',
                jsonSchemaExamples: ['Internal notes on this user.'],
              }),
            ),
            notification_daily_send_time: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
                jsonSchemaExamples: [18],
              }),
            ),
            office_integration_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Enable integration with Office for the web?',
                jsonSchemaExamples: [true],
              }),
            ),
            password: Schema.optionalKey(Schema.String.annotate({ description: 'User password.' })),
            password_confirmation: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
              }),
            ),
            password_validity_days: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Number of days to allow user to use the same password',
                jsonSchemaExamples: [1],
              }),
            ),
            receive_admin_alerts: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Should the user receive admin alerts such a certificate expiration notifications and overages?',
                jsonSchemaExamples: [true],
              }),
            ),
            require_2fa: Schema.optionalKey(
              Schema.Literals(['use_system_setting', 'always_require', 'never_require']).annotate({
                description: '2FA required setting',
                jsonSchemaExamples: ['always_require'],
              }),
            ),
            require_password_change: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Is a password change required upon next user login?',
                jsonSchemaExamples: [true],
              }),
            ),
            restapi_permission: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Can this user access the REST API?',
                jsonSchemaExamples: [true],
              }),
            ),
            self_managed: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Does this user manage it's own credentials or is it a shared/bot user?",
                jsonSchemaExamples: [true],
              }),
            ),
            sftp_permission: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Can the user access with SFTP?',
                jsonSchemaExamples: [true],
              }),
            ),
            site_admin: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Is the user an administrator for this site?',
                jsonSchemaExamples: [true],
              }),
            ),
            skip_welcome_screen: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Skip Welcome page in the UI?',
                jsonSchemaExamples: [true],
              }),
            ),
            ssl_required: Schema.optionalKey(
              Schema.Literals(['use_system_setting', 'always_require', 'never_require']).annotate({
                description: 'SSL required setting',
                jsonSchemaExamples: ['always_require'],
              }),
            ),
            sso_strategy_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
                jsonSchemaExamples: [1],
              }),
            ),
            subscribe_to_newsletter: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Is the user subscribed to the newsletter?',
                jsonSchemaExamples: [true],
              }),
            ),
            time_zone: Schema.optionalKey(
              Schema.String.annotate({
                description: 'User time zone',
                jsonSchemaExamples: ['Pacific Time (US & Canada)'],
              }),
            ),
            user_root: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
                jsonSchemaExamples: ['example'],
              }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({
                description: "User's username",
                jsonSchemaExamples: ['user'],
              }),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'User-supplied description of API key.',
                jsonSchemaExamples: ['example'],
              }),
            ),
            expires_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'API Key expiration date',
                jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Internal name for the API Key.  For your use.',
                jsonSchemaExamples: ['My Main API Key'],
              }),
            ),
            path: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Folder path restriction for this api key.',
                jsonSchemaExamples: ['shared/docs'],
              }),
            ),
            permission_set: Schema.Literals([
              'none',
              'full',
              'desktop_app',
              'sync_app',
              'office_integration',
              'mobile_app',
            ])
              .pipe(Schema.withDecodingDefault(Effect.succeed('full')))
              .annotate({
                description:
                  'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
                jsonSchemaExamples: ['full'],
              }),
            user_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            body: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Body text of Clickwrap (supports Markdown formatting).',
                jsonSchemaExamples: ['[Legal body text]'],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.)',
                jsonSchemaExamples: ['Example Site NDA for Files.com Use'],
              }),
            ),
            use_with_bundles: Schema.optionalKey(
              Schema.Literals(['none', 'available', 'require']).annotate({
                description: 'Use this Clickwrap for Bundles?',
                jsonSchemaExamples: ['example'],
              }),
            ),
            use_with_inboxes: Schema.optionalKey(
              Schema.Literals(['none', 'available', 'require']).annotate({
                description: 'Use this Clickwrap for Inboxes?',
                jsonSchemaExamples: ['example'],
              }),
            ),
            use_with_users: Schema.optionalKey(
              Schema.Literals(['none', 'require']).annotate({
                description:
                  'Use this Clickwrap for User Registrations?  Note: This only applies to User Registrations where the User is invited to your Files.com site using an E-Mail invitation process where they then set their own password.',
                jsonSchemaExamples: ['example'],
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            emoji: Schema.String.annotate({ description: 'Emoji to react with.' }),
            user_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            aws_access_key: Schema.optionalKey(
              Schema.String.annotate({
                description: 'AWS Access Key.',
                jsonSchemaExamples: ['example'],
              }),
            ),
            aws_secret_key: Schema.optionalKey(
              Schema.String.annotate({ description: 'AWS secret key.' }),
            ),
            azure_blob_storage_access_key: Schema.optionalKey(
              Schema.String.annotate({ description: 'Azure Blob Storage secret key.' }),
            ),
            azure_blob_storage_account: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Azure Blob Storage Account name',
                jsonSchemaExamples: ['storage-account-name'],
              }),
            ),
            azure_blob_storage_container: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Azure Blob Storage Container name',
                jsonSchemaExamples: ['container-name'],
              }),
            ),
            azure_blob_storage_sas_token: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Shared Access Signature (SAS) token',
                jsonSchemaExamples: ['storage-sas-token'],
              }),
            ),
            azure_files_storage_access_key: Schema.optionalKey(
              Schema.String.annotate({ description: 'Azure File Storage access key.' }),
            ),
            azure_files_storage_account: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Azure File Storage Account name',
                jsonSchemaExamples: ['storage-account-name'],
              }),
            ),
            azure_files_storage_sas_token: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Shared Access Signature (SAS) token',
                jsonSchemaExamples: ['storage-sas-token'],
              }),
            ),
            azure_files_storage_share_name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Azure File Storage Share name',
                jsonSchemaExamples: ['share-name'],
              }),
            ),
            backblaze_b2_application_key: Schema.optionalKey(
              Schema.String.annotate({ description: 'Backblaze B2 Cloud Storage applicationKey.' }),
            ),
            backblaze_b2_bucket: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Backblaze B2 Cloud Storage Bucket name',
                jsonSchemaExamples: ['my-bucket'],
              }),
            ),
            backblaze_b2_key_id: Schema.optionalKey(
              Schema.String.annotate({ description: 'Backblaze B2 Cloud Storage keyID.' }),
            ),
            backblaze_b2_s3_endpoint: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Backblaze B2 Cloud Storage S3 Endpoint',
                jsonSchemaExamples: ['s3.us-west-001.backblazeb2.com'],
              }),
            ),
            enable_dedicated_ips: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: '`true` if remote server only accepts connections from dedicated IPs',
                jsonSchemaExamples: [true],
              }),
            ),
            filebase_access_key: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Filebase Access Key.',
                jsonSchemaExamples: ['example'],
              }),
            ),
            filebase_bucket: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Filebase Bucket name',
                jsonSchemaExamples: ['my-bucket'],
              }),
            ),
            filebase_secret_key: Schema.optionalKey(
              Schema.String.annotate({ description: 'Filebase secret key' }),
            ),
            files_agent_permission_set: Schema.optionalKey(
              Schema.Literals(['read_write', 'read_only', 'write_only']).annotate({
                description:
                  'Local permissions for files agent. read_only, write_only, or read_write',
                jsonSchemaExamples: ['read_write'],
              }),
            ),
            files_agent_root: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Agent local root path',
                jsonSchemaExamples: ['example'],
              }),
            ),
            google_cloud_storage_bucket: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Google Cloud Storage bucket name',
                jsonSchemaExamples: ['my-bucket'],
              }),
            ),
            google_cloud_storage_credentials_json: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey',
              }),
            ),
            google_cloud_storage_project_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Google Cloud Project ID',
                jsonSchemaExamples: ['my-project'],
              }),
            ),
            hostname: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Hostname or IP address',
                jsonSchemaExamples: ['remote-server.com'],
              }),
            ),
            max_connections: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'Max number of parallel connections.  Ignored for S3 connections (we will parallelize these as much as possible).',
                jsonSchemaExamples: [1],
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Internal name for your reference',
                jsonSchemaExamples: ['My Remote server'],
              }),
            ),
            one_drive_account_type: Schema.optionalKey(
              Schema.Literals(['personal', 'business_other']).annotate({
                description: 'Either personal or business_other account types',
                jsonSchemaExamples: ['personal'],
              }),
            ),
            password: Schema.optionalKey(
              Schema.String.annotate({ description: 'Password if needed.' }),
            ),
            pin_to_site_region: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If true, we will ensure that all communications with this remote server are made through the primary region of the site.  This setting can also be overridden by a sitewide setting which will force it to true.',
                jsonSchemaExamples: [true],
              }),
            ),
            port: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Port for remote server.  Not needed for S3.',
                jsonSchemaExamples: [1],
              }),
            ),
            private_key: Schema.optionalKey(
              Schema.String.annotate({ description: 'Private key if needed.' }),
            ),
            private_key_passphrase: Schema.optionalKey(
              Schema.String.annotate({ description: 'Passphrase for private key if needed.' }),
            ),
            rackspace_api_key: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Rackspace API key from the Rackspace Cloud Control Panel.',
              }),
            ),
            rackspace_container: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The name of the container (top level directory) where files will sync.',
                jsonSchemaExamples: ['my-container'],
              }),
            ),
            rackspace_region: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Three letter airport code for Rackspace region. See https://support.rackspace.com/how-to/about-regions/',
                jsonSchemaExamples: ['dfw'],
              }),
            ),
            rackspace_username: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Rackspace username used to login to the Rackspace Cloud Control Panel.',
                jsonSchemaExamples: ['rackspaceuser'],
              }),
            ),
            reset_authentication: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Reset authenticated account' }),
            ),
            s3_bucket: Schema.optionalKey(
              Schema.String.annotate({
                description: 'S3 bucket name',
                jsonSchemaExamples: ['my-bucket'],
              }),
            ),
            s3_compatible_access_key: Schema.optionalKey(
              Schema.String.annotate({
                description: 'S3-compatible Access Key.',
                jsonSchemaExamples: ['example'],
              }),
            ),
            s3_compatible_bucket: Schema.optionalKey(
              Schema.String.annotate({
                description: 'S3-compatible Bucket name',
                jsonSchemaExamples: ['my-bucket'],
              }),
            ),
            s3_compatible_endpoint: Schema.optionalKey(
              Schema.String.annotate({
                description: 'S3-compatible endpoint',
                jsonSchemaExamples: ['mys3platform.com'],
              }),
            ),
            s3_compatible_region: Schema.optionalKey(
              Schema.String.annotate({
                description: 'S3-compatible endpoint',
                jsonSchemaExamples: ['us-east-1'],
              }),
            ),
            s3_compatible_secret_key: Schema.optionalKey(
              Schema.String.annotate({ description: 'S3-compatible secret key' }),
            ),
            s3_region: Schema.optionalKey(
              Schema.String.annotate({
                description: 'S3 region',
                jsonSchemaExamples: ['us-east-1'],
              }),
            ),
            server_certificate: Schema.optionalKey(
              Schema.Literals(['require_match', 'allow_any']).annotate({
                description: 'Remote server certificate',
                jsonSchemaExamples: ['require_match'],
              }),
            ),
            server_host_key: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Remote server SSH Host Key. If provided, we will require that the server host key matches the provided key. Uses OpenSSH format similar to what would go into ~/.ssh/known_hosts',
                jsonSchemaExamples: ['[public key]'],
              }),
            ),
            server_type: Schema.optionalKey(
              Schema.Literals([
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
              ]).annotate({ description: 'Remote server type.', jsonSchemaExamples: ['s3'] }),
            ),
            ssl: Schema.optionalKey(
              Schema.Literals(['if_available', 'require', 'require_implicit', 'never']).annotate({
                description: 'Should we require SSL?',
                jsonSchemaExamples: ['if_available'],
              }),
            ),
            ssl_certificate: Schema.optionalKey(
              Schema.String.annotate({ description: 'SSL client certificate.' }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Remote server username.  Not needed for S3 buckets.',
                jsonSchemaExamples: ['user'],
              }),
            ),
            wasabi_access_key: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Wasabi access key.',
                jsonSchemaExamples: ['example'],
              }),
            ),
            wasabi_bucket: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Wasabi Bucket name',
                jsonSchemaExamples: ['my-bucket'],
              }),
            ),
            wasabi_region: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Wasabi region',
                jsonSchemaExamples: ['us-west-1'],
              }),
            ),
            wasabi_secret_key: Schema.optionalKey(
              Schema.String.annotate({ description: 'Wasabi secret key.' }),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The friendly name of this SFTP Host Key.' }),
            ),
            private_key: Schema.optionalKey(
              Schema.String.annotate({ description: 'The private key data.' }),
            ),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            action: Schema.optionalKey(
              Schema.String.annotate({
                description: 'action for test body',
                jsonSchemaExamples: ['test'],
              }),
            ),
            body: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'Additional body parameters.',
                jsonSchemaExamples: [{ 'test-param': 'testvalue' }],
              }),
            ),
            encoding: Schema.optionalKey(
              Schema.String.annotate({
                description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
                jsonSchemaExamples: ['RAW'],
              }),
            ),
            headers: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'Additional request headers.',
                jsonSchemaExamples: [{ 'x-test-header': 'testvalue' }],
              }),
            ),
            method: Schema.optionalKey(
              Schema.String.annotate({
                description: 'HTTP method(GET or POST).',
                jsonSchemaExamples: ['GET'],
              }),
            ),
            url: Schema.String.annotate({
              description: 'URL for testing the webhook.',
              jsonSchemaExamples: ['https://www.site.com/...'],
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            public_key: Schema.String.annotate({ description: 'Actual contents of SSH key.' }),
            title: Schema.String.annotate({
              description: 'Internal reference for key.',
              jsonSchemaExamples: ['My Main Key'],
            }),
            user_id: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({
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
