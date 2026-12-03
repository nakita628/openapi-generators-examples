import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema = Schema.Struct({
  disableDefaultIamRecipients: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. When set to true, disables default notifications sent when a threshold is exceeded. Default notifications are sent to those with Billing Account Administrator and Billing Account User IAM roles for the target account.',
    }),
  ),
  monitoringNotificationChannels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Targets to send notifications to when a threshold is exceeded. This is in addition to default recipients who have billing account IAM roles. The value is the full REST resource name of a monitoring notification channel with the form `projects/{project_id}/notificationChannels/{channel_id}`. A maximum of 5 channels are allowed. See https://cloud.google.com/billing/docs/how-to/budgets-notification-recipients for more details.',
    }),
  ),
  pubsubTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The name of the Pub/Sub topic where budget related messages will be published, in the form `projects/{project_id}/topics/{topic_id}`. Updates are sent at regular intervals to the topic. The topic needs to be created before the budget is created; see https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications for more details. Caller is expected to have `pubsub.topics.setIamPolicy` permission on the topic when it's set for a budget, otherwise, the API call will fail with PERMISSION_DENIED. See https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#permissions_required_for_this_task for more details on Pub/Sub roles and permissions.",
    }),
  ),
  schemaVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Required when AllUpdatesRule.pubsub_topic is set. The schema version of the notification sent to AllUpdatesRule.pubsub_topic. Only "1.0" is accepted. It represents the JSON schema as defined in https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#notification_format.',
    }),
  ),
}).annotate({
  description:
    'AllUpdatesRule defines notifications that are sent based on budget spend and thresholds.',
})

export type GoogleCloudBillingBudgetsV1beta1AllUpdatesRule = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema
>

export const GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema = Schema.Struct({}).annotate({
  description:
    "Describes a budget amount targeted to the last Filter.calendar_period spend. At this time, the amount is automatically 100% of the last calendar period's spend; that is, there are no other options yet. Future configuration options will be described here (for example, configuring a percentage of last period's spend). LastPeriodAmount cannot be set for a budget configured with a Filter.custom_period.",
})

export type GoogleCloudBillingBudgetsV1beta1LastPeriodAmount = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema
>

export const GoogleTypeMoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type GoogleTypeMoney = Schema.Schema.Type<typeof GoogleTypeMoneySchema>

export const GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema = Schema.Struct({
  lastPeriodAmount: Schema.optionalKey(
    GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema.annotate({
      description:
        "Use the last period's actual spend as the budget for the present period. LastPeriodAmount can only be set when the budget's time period is a Filter.calendar_period. It cannot be set in combination with Filter.custom_period.",
    }),
  ),
  specifiedAmount: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description:
        'A specified amount to use as the budget. `currency_code` is optional. If specified when creating a budget, it must match the currency of the billing account. If specified when updating a budget, it must match the currency_code of the existing budget. The `currency_code` is provided on output.',
    }),
  ),
}).annotate({ description: 'The budgeted amount for each usage period.' })

export type GoogleCloudBillingBudgetsV1beta1BudgetAmount = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema
>

export const GoogleTypeDateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type GoogleTypeDate = Schema.Schema.Type<typeof GoogleTypeDateSchema>

export const GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema = Schema.Struct({
  endDate: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description:
        "Optional. The end date of the time period. Budgets with elapsed end date won't be processed. If unset, specifies to track all usage incurred since the start_date.",
    }),
  ),
  startDate: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description: 'Required. The start date must be after January 1, 2017.',
    }),
  ),
}).annotate({ description: 'All date times begin at 12 AM US and Canadian Pacific Time (UTC-8).' })

export type GoogleCloudBillingBudgetsV1beta1CustomPeriod = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema
>

export const GoogleCloudBillingBudgetsV1beta1FilterSchema = Schema.Struct({
  calendarPeriod: Schema.optionalKey(
    Schema.Literals(['CALENDAR_PERIOD_UNSPECIFIED', 'MONTH', 'QUARTER', 'YEAR']).annotate({
      description:
        'Optional. Specifies to track usage for recurring calendar period. For example, assume that CalendarPeriod.QUARTER is set. The budget will track usage from April 1 to June 30, when the current calendar month is April, May, June. After that, it will track usage from July 1 to September 30 when the current calendar month is July, August, September, so on.',
    }),
  ),
  creditTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. If Filter.credit_types_treatment is INCLUDE_SPECIFIED_CREDITS, this is a list of credit types to be subtracted from gross cost to determine the spend for threshold calculations. See [a list of acceptable credit type values](https://cloud.google.com/billing/docs/how-to/export-data-bigquery-tables#credits-type). If Filter.credit_types_treatment is **not** INCLUDE_SPECIFIED_CREDITS, this field must be empty.',
    }),
  ),
  creditTypesTreatment: Schema.optionalKey(
    Schema.Literals([
      'CREDIT_TYPES_TREATMENT_UNSPECIFIED',
      'INCLUDE_ALL_CREDITS',
      'EXCLUDE_ALL_CREDITS',
      'INCLUDE_SPECIFIED_CREDITS',
    ]).annotate({
      description: 'Optional. If not set, default behavior is `INCLUDE_ALL_CREDITS`.',
    }),
  ),
  customPeriod: Schema.optionalKey(
    GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema.annotate({
      description:
        'Optional. Specifies to track usage from any start date (required) to any end date (optional). This time period is static, it does not recur.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.Unknown)).annotate({
      description:
        'Optional. A single label and value pair specifying that usage from only this set of labeled resources should be included in the budget. If omitted, the report will include all labeled and unlabeled usage. An object containing a single `"key": value` pair. Example: `{ "name": "wrench" }`. _Currently, multiple entries or multiple values per entry are not allowed._',
    }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A set of projects of the form `projects/{project}`, specifying that usage from only this set of projects should be included in the budget. If omitted, the report will include all usage for the billing account, regardless of which project the usage occurred on.',
    }),
  ),
  services: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A set of services of the form `services/{service_id}`, specifying that usage from only this set of services should be included in the budget. If omitted, the report will include usage for all the services. The service names are available through the Catalog API: https://cloud.google.com/billing/v1/how-tos/catalog-api.',
    }),
  ),
  subaccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. A set of subaccounts of the form `billingAccounts/{account_id}`, specifying that usage from only this set of subaccounts should be included in the budget. If a subaccount is set to the name of the parent account, usage from the parent account will be included. If omitted, the report will include usage from the parent account and all subaccounts, if they exist.',
    }),
  ),
}).annotate({ description: 'A filter for a budget, limiting the scope of the cost to calculate.' })

export type GoogleCloudBillingBudgetsV1beta1Filter = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1FilterSchema
>

export const GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema = Schema.Struct({
  spendBasis: Schema.optionalKey(
    Schema.Literals(['BASIS_UNSPECIFIED', 'CURRENT_SPEND', 'FORECASTED_SPEND']).annotate({
      description:
        'Optional. The type of basis used to determine if spend has passed the threshold. Behavior defaults to CURRENT_SPEND if not set.',
    }),
  ),
  thresholdPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Required. Send an alert when this threshold is exceeded. This is a 1.0-based percentage, so 0.5 = 50%. Validation: non-negative number.',
    }),
  ),
}).annotate({
  description:
    'ThresholdRule contains the definition of a threshold. Threshold rules define the triggering events used to generate a budget notification email. When a threshold is crossed (spend exceeds the specified percentages of the budget), budget alert emails are sent to the email recipients you specify in the [NotificationsRule](#notificationsrule). Threshold rules also affect the fields included in the [JSON data object](https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#notification_format) sent to a Pub/Sub topic. Threshold rules are _required_ if using email notifications. Threshold rules are _optional_ if only setting a [`pubsubTopic` NotificationsRule](#NotificationsRule), unless you want your JSON data object to include data about the thresholds you set. For more information, see [set budget threshold rules and actions](https://cloud.google.com/billing/docs/how-to/budgets#budget-actions).',
})

export type GoogleCloudBillingBudgetsV1beta1ThresholdRule = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema
>

export const GoogleCloudBillingBudgetsV1beta1BudgetSchema = Schema.Struct({
  allUpdatesRule: Schema.optionalKey(
    GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema.annotate({
      description:
        'Optional. Rules to apply to notifications sent based on budget spend and thresholds.',
    }),
  ),
  amount: Schema.optionalKey(
    GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema.annotate({
      description: 'Required. Budgeted amount.',
    }),
  ),
  budgetFilter: Schema.optionalKey(
    GoogleCloudBillingBudgetsV1beta1FilterSchema.annotate({
      description:
        "Optional. Filters that define which resources are used to compute the actual spend against the budget amount, such as projects, services, and the budget's time period, as well as other filters.",
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User data for display name in UI. Validation: <= 60 chars.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Etag to validate that the object is unchanged for a read-modify-write operation. An empty etag will cause an update to overwrite other changes.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the budget. The resource name implies the scope of a budget. Values are of the form `billingAccounts/{billingAccountId}/budgets/{budgetId}`.',
      readOnly: true,
    }),
  ),
  thresholdRules: Schema.optionalKey(
    Schema.Array(GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema).annotate({
      description:
        'Optional. Rules that trigger alerts (notifications of thresholds being crossed) when spend exceeds the specified percentages of the budget. Optional for `pubsubTopic` notifications. Required if using email notifications.',
    }),
  ),
}).annotate({
  description:
    'A budget is a plan that describes what you expect to spend on Cloud projects, plus the rules to execute as spend is tracked against that plan, (for example, send an alert when 90% of the target spend is met). The budget time period is configurable, with options such as month (default), quarter, year, or custom time period.',
})

export type GoogleCloudBillingBudgetsV1beta1Budget = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1BudgetSchema
>

export const GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema = Schema.Struct({
  budget: Schema.optionalKey(
    GoogleCloudBillingBudgetsV1beta1BudgetSchema.annotate({
      description: 'Required. Budget to create.',
    }),
  ),
}).annotate({ description: 'Request for CreateBudget' })

export type GoogleCloudBillingBudgetsV1beta1CreateBudgetRequest = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema
>

export const GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema = Schema.Struct({
  budgets: Schema.optionalKey(
    Schema.Array(GoogleCloudBillingBudgetsV1beta1BudgetSchema).annotate({
      description: 'List of the budgets owned by the requested billing account.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If not empty, indicates that there may be more budgets that match the request; this value should be passed in a new `ListBudgetsRequest`.',
    }),
  ),
}).annotate({ description: 'Response for ListBudgets' })

export type GoogleCloudBillingBudgetsV1beta1ListBudgetsResponse = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema
>

export const GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema = Schema.Struct({
  budget: Schema.optionalKey(
    GoogleCloudBillingBudgetsV1beta1BudgetSchema.annotate({
      description:
        'Required. The updated budget object. The budget to update is specified by the budget name in the budget.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Indicates which fields in the provided budget to update. Read-only fields (such as `name`) cannot be changed. If this is not provided, then only fields with non-default values from the request are updated. See https://developers.google.com/protocol-buffers/docs/proto3#default for more details about default values.',
    }),
  ),
}).annotate({ description: 'Request for UpdateBudget' })

export type GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequest = Schema.Schema.Type<
  typeof GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudBillingBudgetsV1beta1BudgetSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudBillingBudgetsV1beta1BudgetSchema),
})

export const getV1beta1ParentBudgetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema),
})

export const postV1beta1ParentBudgetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudBillingBudgetsV1beta1BudgetSchema),
})
