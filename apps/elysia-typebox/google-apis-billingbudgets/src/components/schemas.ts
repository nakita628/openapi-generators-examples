import { t } from 'elysia'

export const GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema = t.Object(
  {
    disableDefaultIamRecipients: t.Optional(
      t.Boolean({
        description:
          'Optional. When set to true, disables default notifications sent when a threshold is exceeded. Default notifications are sent to those with Billing Account Administrator and Billing Account User IAM roles for the target account.',
      }),
    ),
    monitoringNotificationChannels: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. Targets to send notifications to when a threshold is exceeded. This is in addition to default recipients who have billing account IAM roles. The value is the full REST resource name of a monitoring notification channel with the form `projects/{project_id}/notificationChannels/{channel_id}`. A maximum of 5 channels are allowed. See https://cloud.google.com/billing/docs/how-to/budgets-notification-recipients for more details.',
      }),
    ),
    pubsubTopic: t.Optional(
      t.String({
        description:
          "Optional. The name of the Pub/Sub topic where budget related messages will be published, in the form `projects/{project_id}/topics/{topic_id}`. Updates are sent at regular intervals to the topic. The topic needs to be created before the budget is created; see https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications for more details. Caller is expected to have `pubsub.topics.setIamPolicy` permission on the topic when it's set for a budget, otherwise, the API call will fail with PERMISSION_DENIED. See https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#permissions_required_for_this_task for more details on Pub/Sub roles and permissions.",
      }),
    ),
    schemaVersion: t.Optional(
      t.String({
        description:
          'Optional. Required when AllUpdatesRule.pubsub_topic is set. The schema version of the notification sent to AllUpdatesRule.pubsub_topic. Only "1.0" is accepted. It represents the JSON schema as defined in https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#notification_format.',
      }),
    ),
  },
  {
    description:
      'AllUpdatesRule defines notifications that are sent based on budget spend and thresholds.',
  },
)

export const GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema = t.Object(
  {},
  {
    description:
      "Describes a budget amount targeted to the last Filter.calendar_period spend. At this time, the amount is automatically 100% of the last calendar period's spend; that is, there are no other options yet. Future configuration options will be described here (for example, configuring a percentage of last period's spend). LastPeriodAmount cannot be set for a budget configured with a Filter.custom_period.",
  },
)

export const GoogleTypeMoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema = t.Object(
  {
    lastPeriodAmount: t.Optional(GoogleCloudBillingBudgetsV1beta1LastPeriodAmountSchema),
    specifiedAmount: t.Optional(GoogleTypeMoneySchema),
  },
  { description: 'The budgeted amount for each usage period.' },
)

export const GoogleTypeDateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema = t.Object(
  { endDate: t.Optional(GoogleTypeDateSchema), startDate: t.Optional(GoogleTypeDateSchema) },
  { description: 'All date times begin at 12 AM US and Canadian Pacific Time (UTC-8).' },
)

export const GoogleCloudBillingBudgetsV1beta1FilterSchema = t.Object(
  {
    calendarPeriod: t.Optional(
      t.UnionEnum(['CALENDAR_PERIOD_UNSPECIFIED', 'MONTH', 'QUARTER', 'YEAR'], {
        description:
          'Optional. Specifies to track usage for recurring calendar period. For example, assume that CalendarPeriod.QUARTER is set. The budget will track usage from April 1 to June 30, when the current calendar month is April, May, June. After that, it will track usage from July 1 to September 30 when the current calendar month is July, August, September, so on.',
        default: undefined,
      }),
    ),
    creditTypes: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. If Filter.credit_types_treatment is INCLUDE_SPECIFIED_CREDITS, this is a list of credit types to be subtracted from gross cost to determine the spend for threshold calculations. See [a list of acceptable credit type values](https://cloud.google.com/billing/docs/how-to/export-data-bigquery-tables#credits-type). If Filter.credit_types_treatment is **not** INCLUDE_SPECIFIED_CREDITS, this field must be empty.',
      }),
    ),
    creditTypesTreatment: t.Optional(
      t.UnionEnum(
        [
          'CREDIT_TYPES_TREATMENT_UNSPECIFIED',
          'INCLUDE_ALL_CREDITS',
          'EXCLUDE_ALL_CREDITS',
          'INCLUDE_SPECIFIED_CREDITS',
        ],
        {
          description: 'Optional. If not set, default behavior is `INCLUDE_ALL_CREDITS`.',
          default: undefined,
        },
      ),
    ),
    customPeriod: t.Optional(GoogleCloudBillingBudgetsV1beta1CustomPeriodSchema),
    labels: t.Optional(
      t.Record(t.String(), t.Array(t.Unknown()), {
        description:
          'Optional. A single label and value pair specifying that usage from only this set of labeled resources should be included in the budget. If omitted, the report will include all labeled and unlabeled usage. An object containing a single `"key": value` pair. Example: `{ "name": "wrench" }`. _Currently, multiple entries or multiple values per entry are not allowed._',
      }),
    ),
    projects: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A set of projects of the form `projects/{project}`, specifying that usage from only this set of projects should be included in the budget. If omitted, the report will include all usage for the billing account, regardless of which project the usage occurred on.',
      }),
    ),
    services: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A set of services of the form `services/{service_id}`, specifying that usage from only this set of services should be included in the budget. If omitted, the report will include usage for all the services. The service names are available through the Catalog API: https://cloud.google.com/billing/v1/how-tos/catalog-api.',
      }),
    ),
    subaccounts: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A set of subaccounts of the form `billingAccounts/{account_id}`, specifying that usage from only this set of subaccounts should be included in the budget. If a subaccount is set to the name of the parent account, usage from the parent account will be included. If omitted, the report will include usage from the parent account and all subaccounts, if they exist.',
      }),
    ),
  },
  { description: 'A filter for a budget, limiting the scope of the cost to calculate.' },
)

export const GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema = t.Object(
  {
    spendBasis: t.Optional(
      t.UnionEnum(['BASIS_UNSPECIFIED', 'CURRENT_SPEND', 'FORECASTED_SPEND'], {
        description:
          'Optional. The type of basis used to determine if spend has passed the threshold. Behavior defaults to CURRENT_SPEND if not set.',
        default: undefined,
      }),
    ),
    thresholdPercent: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Required. Send an alert when this threshold is exceeded. This is a 1.0-based percentage, so 0.5 = 50%. Validation: non-negative number.',
      }),
    ),
  },
  {
    description:
      'ThresholdRule contains the definition of a threshold. Threshold rules define the triggering events used to generate a budget notification email. When a threshold is crossed (spend exceeds the specified percentages of the budget), budget alert emails are sent to the email recipients you specify in the [NotificationsRule](#notificationsrule). Threshold rules also affect the fields included in the [JSON data object](https://cloud.google.com/billing/docs/how-to/budgets-programmatic-notifications#notification_format) sent to a Pub/Sub topic. Threshold rules are _required_ if using email notifications. Threshold rules are _optional_ if only setting a [`pubsubTopic` NotificationsRule](#NotificationsRule), unless you want your JSON data object to include data about the thresholds you set. For more information, see [set budget threshold rules and actions](https://cloud.google.com/billing/docs/how-to/budgets#budget-actions).',
  },
)

export const GoogleCloudBillingBudgetsV1beta1BudgetSchema = t.Object(
  {
    allUpdatesRule: t.Optional(GoogleCloudBillingBudgetsV1beta1AllUpdatesRuleSchema),
    amount: t.Optional(GoogleCloudBillingBudgetsV1beta1BudgetAmountSchema),
    budgetFilter: t.Optional(GoogleCloudBillingBudgetsV1beta1FilterSchema),
    displayName: t.Optional(
      t.String({ description: 'User data for display name in UI. Validation: <= 60 chars.' }),
    ),
    etag: t.Optional(
      t.String({
        description:
          'Optional. Etag to validate that the object is unchanged for a read-modify-write operation. An empty etag will cause an update to overwrite other changes.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of the budget. The resource name implies the scope of a budget. Values are of the form `billingAccounts/{billingAccountId}/budgets/{budgetId}`.',
        readOnly: true,
      }),
    ),
    thresholdRules: t.Optional(
      t.Array(GoogleCloudBillingBudgetsV1beta1ThresholdRuleSchema, {
        description:
          'Optional. Rules that trigger alerts (notifications of thresholds being crossed) when spend exceeds the specified percentages of the budget. Optional for `pubsubTopic` notifications. Required if using email notifications.',
      }),
    ),
  },
  {
    description:
      'A budget is a plan that describes what you expect to spend on Cloud projects, plus the rules to execute as spend is tracked against that plan, (for example, send an alert when 90% of the target spend is met). The budget time period is configurable, with options such as month (default), quarter, year, or custom time period.',
  },
)

export const GoogleCloudBillingBudgetsV1beta1CreateBudgetRequestSchema = t.Object(
  { budget: t.Optional(GoogleCloudBillingBudgetsV1beta1BudgetSchema) },
  { description: 'Request for CreateBudget' },
)

export const GoogleCloudBillingBudgetsV1beta1ListBudgetsResponseSchema = t.Object(
  {
    budgets: t.Optional(
      t.Array(GoogleCloudBillingBudgetsV1beta1BudgetSchema, {
        description: 'List of the budgets owned by the requested billing account.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If not empty, indicates that there may be more budgets that match the request; this value should be passed in a new `ListBudgetsRequest`.',
      }),
    ),
  },
  { description: 'Response for ListBudgets' },
)

export const GoogleCloudBillingBudgetsV1beta1UpdateBudgetRequestSchema = t.Object(
  {
    budget: t.Optional(GoogleCloudBillingBudgetsV1beta1BudgetSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Optional. Indicates which fields in the provided budget to update. Read-only fields (such as `name`) cannot be changed. If this is not provided, then only fields with non-default values from the request are updated. See https://developers.google.com/protocol-buffers/docs/proto3#default for more details about default values.',
      }),
    ),
  },
  { description: 'Request for UpdateBudget' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
