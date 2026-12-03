import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema = v.pipe(
  v.partial(
    v.object({
      disableDefaultIamRecipients: v.pipe(
        v.boolean(),
        v.description(
          'Optional. When set to true, disables default notifications sent when a threshold is exceeded. Default notifications are sent to those with Billing Account Administrator and Billing Account User IAM roles for the target account.',
        ),
      ),
      monitoringNotificationChannels: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Targets to send notifications to when a threshold is exceeded. This is in addition to default recipients who have billing account IAM roles. The value is the full REST resource name of a monitoring notification channel with the form `projects/{project_id}/notificationChannels/{channel_id}`. A maximum of 5 channels are allowed. See https://cloud.google.com/billing/docs/how-to/budgets-notification-recipients for more details.',
        ),
      ),
      pubsubTopic: v.pipe(
        v.string(),
        v.description(
          "Optional. The name of the Pub/Sub topic where budget related messages will be published, in the form `projects/{project_id}/topics/{topic_id}`. Updates are sent at regular intervals to the topic. The topic needs to be created before the budget is created; see https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications for more details. Caller is expected to have `pubsub.topics.setIamPolicy` permission on the topic when it's set for a budget, otherwise, the API call will fail with PERMISSION_DENIED. See https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#permissions_required_for_this_task for more details on Pub/Sub roles and permissions.",
        ),
      ),
      schemaVersion: v.pipe(
        v.string(),
        v.description(
          'Optional. Required when AllUpdatesRule.pubsub_topic is set. The schema version of the notification sent to AllUpdatesRule.pubsub_topic. Only "1.0" is accepted. It represents the JSON schema as defined in https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#notification_format.',
        ),
      ),
    }),
  ),
  v.description(
    'AllUpdatesRule defines notifications that are sent based on budget spend and thresholds.',
  ),
)

export type GoogleCloudBillingBudgetsV1beta1AllUpdatesRule = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema
>

export const GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "Describes a budget amount targeted to the last Filter.calendar_period spend. At this time, the amount is automatically 100% of the last calendar period's spend; that is, there are no other options yet. Future configuration options will be described here (for example, configuring a percentage of last period's spend). LastPeriodAmount cannot be set for a budget configured with a Filter.custom_period.",
  ),
)

export type GoogleCloudBillingBudgetsV1beta1LastPeriodAmount = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema
>

export const GoogleTypeMoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type GoogleTypeMoney = v.InferOutput<typeof GoogleTypeMoneySchema>

export const GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema = v.pipe(
  v.partial(
    v.object({
      lastPeriodAmount: v.pipe(
        GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema,
        v.description(
          "Use the last period's actual spend as the budget for the present period. LastPeriodAmount can only be set when the budget's time period is a Filter.calendar_period. It cannot be set in combination with Filter.custom_period.",
        ),
      ),
      specifiedAmount: v.pipe(
        GoogleTypeMoneySchema,
        v.description(
          'A specified amount to use as the budget. `currency_code` is optional. If specified when creating a budget, it must match the currency of the billing account. If specified when updating a budget, it must match the currency_code of the existing budget. The `currency_code` is provided on output.',
        ),
      ),
    }),
  ),
  v.description('The budgeted amount for each usage period.'),
)

export type GoogleCloudBillingBudgetsV1beta1BudgetAmount = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema
>

export const GoogleTypeDateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type GoogleTypeDate = v.InferOutput<typeof GoogleTypeDateSchema>

export const GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema = v.pipe(
  v.partial(
    v.object({
      endDate: v.pipe(
        GoogleTypeDateSchema,
        v.description(
          "Optional. The end date of the time period. Budgets with elapsed end date won't be processed. If unset, specifies to track all usage incurred since the start_date.",
        ),
      ),
      startDate: v.pipe(
        GoogleTypeDateSchema,
        v.description('Required. The start date must be after January 1, 2017.'),
      ),
    }),
  ),
  v.description('All date times begin at 12 AM US and Canadian Pacific Time (UTC-8).'),
)

export type GoogleCloudBillingBudgetsV1beta1CustomPeriod = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema
>

export const GoogleCloudBillingBudgetsV1beta1FilterSchema = v.pipe(
  v.partial(
    v.object({
      calendarPeriod: v.pipe(
        v.picklist(['CALENDAR_PERIOD_UNSPECIFIED', 'MONTH', 'QUARTER', 'YEAR']),
        v.description(
          'Optional. Specifies to track usage for recurring calendar period. For example, assume that CalendarPeriod.QUARTER is set. The budget will track usage from April 1 to June 30, when the current calendar month is April, May, June. After that, it will track usage from July 1 to September 30 when the current calendar month is July, August, September, so on.',
        ),
      ),
      creditTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. If Filter.credit_types_treatment is INCLUDE_SPECIFIED_CREDITS, this is a list of credit types to be subtracted from gross cost to determine the spend for threshold calculations. See [a list of acceptable credit type values](https://cloud.google.com/billing/docs/how-to/export-data-bigquery-tables#credits-type). If Filter.credit_types_treatment is **not** INCLUDE_SPECIFIED_CREDITS, this field must be empty.',
        ),
      ),
      creditTypesTreatment: v.pipe(
        v.picklist([
          'CREDIT_TYPES_TREATMENT_UNSPECIFIED',
          'INCLUDE_ALL_CREDITS',
          'EXCLUDE_ALL_CREDITS',
          'INCLUDE_SPECIFIED_CREDITS',
        ]),
        v.description('Optional. If not set, default behavior is `INCLUDE_ALL_CREDITS`.'),
      ),
      customPeriod: v.pipe(
        GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema,
        v.description(
          'Optional. Specifies to track usage from any start date (required) to any end date (optional). This time period is static, it does not recur.',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.array(v.any())),
        v.description(
          'Optional. A single label and value pair specifying that usage from only this set of labeled resources should be included in the budget. If omitted, the report will include all labeled and unlabeled usage. An object containing a single `"key": value` pair. Example: `{ "name": "wrench" }`. _Currently, multiple entries or multiple values per entry are not allowed._',
        ),
      ),
      projects: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A set of projects of the form `projects/{project}`, specifying that usage from only this set of projects should be included in the budget. If omitted, the report will include all usage for the billing account, regardless of which project the usage occurred on.',
        ),
      ),
      services: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A set of services of the form `services/{service_id}`, specifying that usage from only this set of services should be included in the budget. If omitted, the report will include usage for all the services. The service names are available through the Catalog API: https://cloud.google.com/billing/v1/how-tos/catalog-api.',
        ),
      ),
      subaccounts: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. A set of subaccounts of the form `billingAccounts/{account_id}`, specifying that usage from only this set of subaccounts should be included in the budget. If a subaccount is set to the name of the parent account, usage from the parent account will be included. If omitted, the report will include usage from the parent account and all subaccounts, if they exist.',
        ),
      ),
    }),
  ),
  v.description('A filter for a budget, limiting the scope of the cost to calculate.'),
)

export type GoogleCloudBillingBudgetsV1beta1Filter = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1FilterSchema
>

export const GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema = v.pipe(
  v.partial(
    v.object({
      spendBasis: v.pipe(
        v.picklist(['BASIS_UNSPECIFIED', 'CURRENT_SPEND', 'FORECASTED_SPEND']),
        v.description(
          'Optional. The type of basis used to determine if spend has passed the threshold. Behavior defaults to CURRENT_SPEND if not set.',
        ),
      ),
      thresholdPercent: v.pipe(
        v.number(),
        v.description(
          'Required. Send an alert when this threshold is exceeded. This is a 1.0-based percentage, so 0.5 = 50%. Validation: non-negative number.',
        ),
      ),
    }),
  ),
  v.description(
    'ThresholdRule contains the definition of a threshold. Threshold rules define the triggering events used to generate a budget notification email. When a threshold is crossed (spend exceeds the specified percentages of the budget), budget alert emails are sent to the email recipients you specify in the [NotificationsRule](#notificationsrule). Threshold rules also affect the fields included in the [JSON data object](https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#notification_format) sent to a Pub/Sub topic. Threshold rules are _required_ if using email notifications. Threshold rules are _optional_ if only setting a [`pubsubTopic` NotificationsRule](#NotificationsRule), unless you want your JSON data object to include data about the thresholds you set. For more information, see [set budget threshold rules and actions](https://cloud.google.com/billing/docs/how-to/budgets#budget-actions).',
  ),
)

export type GoogleCloudBillingBudgetsV1beta1ThresholdRule = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema
>

export const GoogleCloudBillingBudgetsV1beta1BudgetSchema = v.pipe(
  v.partial(
    v.object({
      allUpdatesRule: v.pipe(
        GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema,
        v.description(
          'Optional. Rules to apply to notifications sent based on budget spend and thresholds.',
        ),
      ),
      amount: v.pipe(
        GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema,
        v.description('Required. Budgeted amount.'),
      ),
      budgetFilter: v.pipe(
        GoogleCloudBillingBudgetsV1beta1FilterSchema,
        v.description(
          "Optional. Filters that define which resources are used to compute the actual spend against the budget amount, such as projects, services, and the budget's time period, as well as other filters.",
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('User data for display name in UI. Validation: <= 60 chars.'),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Optional. Etag to validate that the object is unchanged for a read-modify-write operation. An empty etag will cause an update to overwrite other changes.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the budget. The resource name implies the scope of a budget. Values are of the form `billingAccounts/{billingAccountId}/budgets/{budgetId}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      thresholdRules: v.pipe(
        v.array(GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema),
        v.description(
          'Optional. Rules that trigger alerts (notifications of thresholds being crossed) when spend exceeds the specified percentages of the budget. Optional for `pubsubTopic` notifications. Required if using email notifications.',
        ),
      ),
    }),
  ),
  v.description(
    'A budget is a plan that describes what you expect to spend on Cloud projects, plus the rules to execute as spend is tracked against that plan, (for example, send an alert when 90% of the target spend is met). The budget time period is configurable, with options such as month (default), quarter, year, or custom time period.',
  ),
)

export type GoogleCloudBillingBudgetsV1beta1Budget = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1BudgetSchema
>

export const GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema = v.pipe(
  v.partial(
    v.object({
      budget: v.pipe(
        GoogleCloudBillingBudgetsV1beta1BudgetSchema,
        v.description('Required. Budget to create.'),
      ),
    }),
  ),
  v.description('Request for CreateBudget'),
)

export type GoogleCloudBillingBudgetsV1beta1CreateBudgetRequest = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema
>

export const GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      budgets: v.pipe(
        v.array(GoogleCloudBillingBudgetsV1beta1BudgetSchema),
        v.description('List of the budgets owned by the requested billing account.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If not empty, indicates that there may be more budgets that match the request; this value should be passed in a new `ListBudgetsRequest`.',
        ),
      ),
    }),
  ),
  v.description('Response for ListBudgets'),
)

export type GoogleCloudBillingBudgetsV1beta1ListBudgetsResponse = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema
>

export const GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema = v.pipe(
  v.partial(
    v.object({
      budget: v.pipe(
        GoogleCloudBillingBudgetsV1beta1BudgetSchema,
        v.description(
          'Required. The updated budget object. The budget to update is specified by the budget name in the budget.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Optional. Indicates which fields in the provided budget to update. Read-only fields (such as `name`) cannot be changed. If this is not provided, then only fields with non-default values from the request are updated. See https://developers.google.com/protocol-buffers/docs/proto3#default for more details about default values.',
        ),
      ),
    }),
  ),
  v.description('Request for UpdateBudget'),
)

export type GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequest = v.InferOutput<
  typeof GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-billing':
          'View and manage your Google Cloud Platform billing accounts',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-billing':
          'View and manage your Google Cloud Platform billing accounts',
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudBillingBudgetsV1beta1BudgetSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema,
  response: GoogleCloudBillingBudgetsV1beta1BudgetSchema,
})

export const getV1beta1ParentBudgetsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema,
})

export const postV1beta1ParentBudgetsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema,
  response: GoogleCloudBillingBudgetsV1beta1BudgetSchema,
})
