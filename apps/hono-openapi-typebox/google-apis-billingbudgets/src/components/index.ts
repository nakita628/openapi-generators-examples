import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema = Type.Object(
  {
    disableDefaultIamRecipients: Type.Optional(
      Type.Boolean({
        description:
          'Optional. When set to true, disables default notifications sent when a threshold is exceeded. Default notifications are sent to those with Billing Account Administrator and Billing Account User IAM roles for the target account.',
      }),
    ),
    monitoringNotificationChannels: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. Targets to send notifications to when a threshold is exceeded. This is in addition to default recipients who have billing account IAM roles. The value is the full REST resource name of a monitoring notification channel with the form `projects/{project_id}/notificationChannels/{channel_id}`. A maximum of 5 channels are allowed. See https://cloud.google.com/billing/docs/how-to/budgets-notification-recipients for more details.',
      }),
    ),
    pubsubTopic: Type.Optional(
      Type.String({
        description:
          "Optional. The name of the Pub/Sub topic where budget related messages will be published, in the form `projects/{project_id}/topics/{topic_id}`. Updates are sent at regular intervals to the topic. The topic needs to be created before the budget is created; see https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications for more details. Caller is expected to have `pubsub.topics.setIamPolicy` permission on the topic when it's set for a budget, otherwise, the API call will fail with PERMISSION_DENIED. See https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#permissions_required_for_this_task for more details on Pub/Sub roles and permissions.",
      }),
    ),
    schemaVersion: Type.Optional(
      Type.String({
        description:
          'Optional. Required when AllUpdatesRule.pubsub_topic is set. The schema version of the notification sent to AllUpdatesRule.pubsub_topic. Only "1.0" is accepted. It represents the JSON schema as defined in https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#notification_format.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1AllUpdatesRule',
    description:
      'AllUpdatesRule defines notifications that are sent based on budget spend and thresholds.',
  },
)

export type GoogleCloudBillingBudgetsV1beta1AllUpdatesRule = Static<
  typeof GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema
>

export const GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1LastPeriodAmount',
    description:
      "Describes a budget amount targeted to the last Filter.calendar_period spend. At this time, the amount is automatically 100% of the last calendar period's spend; that is, there are no other options yet. Future configuration options will be described here (for example, configuring a percentage of last period's spend). LastPeriodAmount cannot be set for a budget configured with a Filter.custom_period.",
  },
)

export type GoogleCloudBillingBudgetsV1beta1LastPeriodAmount = Static<
  typeof GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema
>

export const GoogleTypeMoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'GoogleTypeMoney', description: 'Represents an amount of money with its currency type.' },
)

export type GoogleTypeMoney = Static<typeof GoogleTypeMoneySchema>

export const GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema = Type.Object(
  {
    lastPeriodAmount: Type.Optional(GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema),
    specifiedAmount: Type.Optional(GoogleTypeMoneySchema),
  },
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1BudgetAmount',
    description: 'The budgeted amount for each usage period.',
  },
)

export type GoogleCloudBillingBudgetsV1beta1BudgetAmount = Static<
  typeof GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema
>

export const GoogleTypeDateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDate',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type GoogleTypeDate = Static<typeof GoogleTypeDateSchema>

export const GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema = Type.Object(
  { endDate: Type.Optional(GoogleTypeDateSchema), startDate: Type.Optional(GoogleTypeDateSchema) },
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1CustomPeriod',
    description: 'All date times begin at 12 AM US and Canadian Pacific Time (UTC-8).',
  },
)

export type GoogleCloudBillingBudgetsV1beta1CustomPeriod = Static<
  typeof GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema
>

export const GoogleCloudBillingBudgetsV1beta1FilterSchema = Type.Object(
  {
    calendarPeriod: Type.Optional(
      Type.Union(
        [
          Type.Literal('CALENDAR_PERIOD_UNSPECIFIED'),
          Type.Literal('MONTH'),
          Type.Literal('QUARTER'),
          Type.Literal('YEAR'),
        ],
        {
          description:
            'Optional. Specifies to track usage for recurring calendar period. For example, assume that CalendarPeriod.QUARTER is set. The budget will track usage from April 1 to June 30, when the current calendar month is April, May, June. After that, it will track usage from July 1 to September 30 when the current calendar month is July, August, September, so on.',
        },
      ),
    ),
    creditTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. If Filter.credit_types_treatment is INCLUDE_SPECIFIED_CREDITS, this is a list of credit types to be subtracted from gross cost to determine the spend for threshold calculations. See [a list of acceptable credit type values](https://cloud.google.com/billing/docs/how-to/export-data-bigquery-tables#credits-type). If Filter.credit_types_treatment is **not** INCLUDE_SPECIFIED_CREDITS, this field must be empty.',
      }),
    ),
    creditTypesTreatment: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREDIT_TYPES_TREATMENT_UNSPECIFIED'),
          Type.Literal('INCLUDE_ALL_CREDITS'),
          Type.Literal('EXCLUDE_ALL_CREDITS'),
          Type.Literal('INCLUDE_SPECIFIED_CREDITS'),
        ],
        { description: 'Optional. If not set, default behavior is `INCLUDE_ALL_CREDITS`.' },
      ),
    ),
    customPeriod: Type.Optional(GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.Any()), {
        description:
          'Optional. A single label and value pair specifying that usage from only this set of labeled resources should be included in the budget. If omitted, the report will include all labeled and unlabeled usage. An object containing a single `"key": value` pair. Example: `{ "name": "wrench" }`. _Currently, multiple entries or multiple values per entry are not allowed._',
      }),
    ),
    projects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A set of projects of the form `projects/{project}`, specifying that usage from only this set of projects should be included in the budget. If omitted, the report will include all usage for the billing account, regardless of which project the usage occurred on.',
      }),
    ),
    services: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A set of services of the form `services/{service_id}`, specifying that usage from only this set of services should be included in the budget. If omitted, the report will include usage for all the services. The service names are available through the Catalog API: https://cloud.google.com/billing/v1/how-tos/catalog-api.',
      }),
    ),
    subaccounts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. A set of subaccounts of the form `billingAccounts/{account_id}`, specifying that usage from only this set of subaccounts should be included in the budget. If a subaccount is set to the name of the parent account, usage from the parent account will be included. If omitted, the report will include usage from the parent account and all subaccounts, if they exist.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1Filter',
    description: 'A filter for a budget, limiting the scope of the cost to calculate.',
  },
)

export type GoogleCloudBillingBudgetsV1beta1Filter = Static<
  typeof GoogleCloudBillingBudgetsV1beta1FilterSchema
>

export const GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema = Type.Object(
  {
    spendBasis: Type.Optional(
      Type.Union(
        [
          Type.Literal('BASIS_UNSPECIFIED'),
          Type.Literal('CURRENT_SPEND'),
          Type.Literal('FORECASTED_SPEND'),
        ],
        {
          description:
            'Optional. The type of basis used to determine if spend has passed the threshold. Behavior defaults to CURRENT_SPEND if not set.',
        },
      ),
    ),
    thresholdPercent: Type.Optional(
      Type.Number({
        description:
          'Required. Send an alert when this threshold is exceeded. This is a 1.0-based percentage, so 0.5 = 50%. Validation: non-negative number.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1ThresholdRule',
    description:
      'ThresholdRule contains the definition of a threshold. Threshold rules define the triggering events used to generate a budget notification email. When a threshold is crossed (spend exceeds the specified percentages of the budget), budget alert emails are sent to the email recipients you specify in the [NotificationsRule](#notificationsrule). Threshold rules also affect the fields included in the [JSON data object](https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#notification_format) sent to a Pub/Sub topic. Threshold rules are _required_ if using email notifications. Threshold rules are _optional_ if only setting a [`pubsubTopic` NotificationsRule](#NotificationsRule), unless you want your JSON data object to include data about the thresholds you set. For more information, see [set budget threshold rules and actions](https://cloud.google.com/billing/docs/how-to/budgets#budget-actions).',
  },
)

export type GoogleCloudBillingBudgetsV1beta1ThresholdRule = Static<
  typeof GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema
>

export const GoogleCloudBillingBudgetsV1beta1BudgetSchema = Type.Object(
  {
    allUpdatesRule: Type.Optional(GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema),
    amount: Type.Optional(GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema),
    budgetFilter: Type.Optional(GoogleCloudBillingBudgetsV1beta1FilterSchema),
    displayName: Type.Optional(
      Type.String({ description: 'User data for display name in UI. Validation: <= 60 chars.' }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Optional. Etag to validate that the object is unchanged for a read-modify-write operation. An empty etag will cause an update to overwrite other changes.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the budget. The resource name implies the scope of a budget. Values are of the form `billingAccounts/{billingAccountId}/budgets/{budgetId}`.',
        readOnly: true,
      }),
    ),
    thresholdRules: Type.Optional(
      Type.Array(GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema, {
        description:
          'Optional. Rules that trigger alerts (notifications of thresholds being crossed) when spend exceeds the specified percentages of the budget. Optional for `pubsubTopic` notifications. Required if using email notifications.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1Budget',
    description:
      'A budget is a plan that describes what you expect to spend on Cloud projects, plus the rules to execute as spend is tracked against that plan, (for example, send an alert when 90% of the target spend is met). The budget time period is configurable, with options such as month (default), quarter, year, or custom time period.',
  },
)

export type GoogleCloudBillingBudgetsV1beta1Budget = Static<
  typeof GoogleCloudBillingBudgetsV1beta1BudgetSchema
>

export const GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema = Type.Object(
  { budget: Type.Optional(GoogleCloudBillingBudgetsV1beta1BudgetSchema) },
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1CreateBudgetRequest',
    description: 'Request for CreateBudget',
  },
)

export type GoogleCloudBillingBudgetsV1beta1CreateBudgetRequest = Static<
  typeof GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema
>

export const GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema = Type.Object(
  {
    budgets: Type.Optional(
      Type.Array(GoogleCloudBillingBudgetsV1beta1BudgetSchema, {
        description: 'List of the budgets owned by the requested billing account.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If not empty, indicates that there may be more budgets that match the request; this value should be passed in a new `ListBudgetsRequest`.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1ListBudgetsResponse',
    description: 'Response for ListBudgets',
  },
)

export type GoogleCloudBillingBudgetsV1beta1ListBudgetsResponse = Static<
  typeof GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema
>

export const GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema = Type.Object(
  {
    budget: Type.Optional(GoogleCloudBillingBudgetsV1beta1BudgetSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Optional. Indicates which fields in the provided budget to update. Read-only fields (such as `name`) cannot be changed. If this is not provided, then only fields with non-default values from the request are updated. See https://developers.google.com/protocol-buffers/docs/proto3#default for more details about default values.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequest',
    description: 'Request for UpdateBudget',
  },
)

export type GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequest = Static<
  typeof GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
