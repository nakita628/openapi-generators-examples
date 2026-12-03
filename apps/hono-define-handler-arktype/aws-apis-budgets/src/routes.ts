import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CreateBudgetResponseSchema = type({}).describe(' Response of CreateBudget ')

export type CreateBudgetResponse = typeof CreateBudgetResponseSchema.infer

export const AccountIdSchema = type('string')
  .and(/\d{12}/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .describe("The account ID of the user. It's a 12-digit number.")

export type AccountId = typeof AccountIdSchema.infer

export const BudgetNameSchema = type('string')
  .and(/[^:\\]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .describe(
    ' A string that represents the budget name. The ":" and "\\" characters aren\'t allowed.',
  )

export type BudgetName = typeof BudgetNameSchema.infer

export const NumericValueSchema = type('string')
  .and(/([0-9]*\.)?[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
  .describe(' A string that represents a numeric value.')

export type NumericValue = typeof NumericValueSchema.infer

export const UnitValueSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
  .describe(" A string that represents the spend unit of a budget. It can't be null or empty.")

export type UnitValue = typeof UnitValueSchema.infer

export const SpendSchema = type({
  Amount: type(NumericValueSchema).and(
    type('unknown').describe(
      "The cost or usage amount that's associated with a budget forecast, actual spend, or budget threshold.",
    ),
  ),
  Unit: type(UnitValueSchema).and(
    type('unknown').describe(
      "The unit of measurement that's used for the budget forecast, actual spend, or budget threshold, such as USD or GBP.",
    ),
  ),
}).describe(
  "<p>The amount of cost or usage that's measured for a budget.</p> <p>For example, a <code>Spend</code> for <code>3 GB</code> of S3 usage has the following parameters:</p> <ul> <li> <p>An <code>Amount</code> of <code>3</code> </p> </li> <li> <p>A <code>unit</code> of <code>GB</code> </p> </li> </ul>",
)

export type Spend = typeof SpendSchema.infer

export const PlannedBudgetLimitsSchema = type({ '[string]': SpendSchema })

export type PlannedBudgetLimits = typeof PlannedBudgetLimitsSchema.infer

export const DimensionValueSchema = type('string')
  .and(/[\S\s]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )

export type DimensionValue = typeof DimensionValueSchema.infer

export const DimensionValuesSchema = type(DimensionValueSchema).array()

export type DimensionValues = typeof DimensionValuesSchema.infer

export const CostFiltersSchema = type({ '[string]': DimensionValuesSchema }).describe(
  ' A map that represents the cost filters that are applied to the budget.',
)

export type CostFilters = typeof CostFiltersSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBoolean = typeof NullableBooleanSchema.infer

export const CostTypesSchema = type({
  'IncludeTax?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget includes taxes.</p> <p>The default value is <code>true</code>.</p>',
    ),
  ),
  'IncludeSubscription?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget includes subscriptions.</p> <p>The default value is <code>true</code>.</p>',
    ),
  ),
  'UseBlended?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget uses a blended rate.</p> <p>The default value is <code>false</code>.</p>',
    ),
  ),
  'IncludeRefund?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget includes refunds.</p> <p>The default value is <code>true</code>.</p>',
    ),
  ),
  'IncludeCredit?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget includes credits.</p> <p>The default value is <code>true</code>.</p>',
    ),
  ),
  'IncludeUpfront?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget includes upfront RI costs.</p> <p>The default value is <code>true</code>.</p>',
    ),
  ),
  'IncludeRecurring?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget includes recurring fees such as monthly RI fees.</p> <p>The default value is <code>true</code>.</p>',
    ),
  ),
  'IncludeOtherSubscription?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget includes non-RI subscription costs.</p> <p>The default value is <code>true</code>.</p>',
    ),
  ),
  'IncludeSupport?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget includes support subscription fees.</p> <p>The default value is <code>true</code>.</p>',
    ),
  ),
  'IncludeDiscount?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget includes discounts.</p> <p>The default value is <code>true</code>.</p>',
    ),
  ),
  'UseAmortized?': type(NullableBooleanSchema).and(
    type('unknown').describe(
      '<p>Specifies whether a budget uses the amortized rate.</p> <p>The default value is <code>false</code>.</p>',
    ),
  ),
}).describe(
  "<p>The types of cost that are included in a <code>COST</code> budget, such as tax and subscriptions.</p> <p> <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, and <code>SAVINGS_PLANS_COVERAGE</code> budgets don't have <code>CostTypes</code>.</p>",
)

export type CostTypes = typeof CostTypesSchema.infer

export const TimeUnitSchema = type("'DAILY' | 'MONTHLY' | 'QUARTERLY' | 'ANNUALLY'").describe(
  ' The time unit of the budget, such as MONTHLY or QUARTERLY.',
)

export type TimeUnit = typeof TimeUnitSchema.infer

export const GenericTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(" A generic time stamp. In Java, it's transformed to a <code>Date</code> object.")

export type GenericTimestamp = typeof GenericTimestampSchema.infer

export const TimePeriodSchema = type({
  'Start?': type(GenericTimestampSchema).and(
    type('unknown').describe(
      "<p>The start date for a budget. If you created your budget and didn't specify a start date, Amazon Web Services defaults to the start of your chosen time period (DAILY, MONTHLY, QUARTERLY, or ANNUALLY). For example, if you created your budget on January 24, 2018, chose <code>DAILY</code>, and didn't set a start date, Amazon Web Services set your start date to <code>01/24/18 00:00 UTC</code>. If you chose <code>MONTHLY</code>, Amazon Web Services set your start date to <code>01/01/18 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API.</p> <p>You can change your start date with the <code>UpdateBudget</code> operation.</p>",
    ),
  ),
  'End?': type(GenericTimestampSchema).and(
    type('unknown').describe(
      "<p>The end date for a budget. If you didn't specify an end date, Amazon Web Services set your end date to <code>06/15/87 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API.</p> <p>After the end date, Amazon Web Services deletes the budget and all the associated notifications and subscribers. You can change your end date with the <code>UpdateBudget</code> operation.</p>",
    ),
  ),
}).describe(
  "The period of time that's covered by a budget. The period has a start date and an end date. The start date must come before the end date. There are no restrictions on the end date. ",
)

export type TimePeriod = typeof TimePeriodSchema.infer

export const CalculatedSpendSchema = type({
  ActualSpend: type(SpendSchema).and(
    type('unknown').describe(
      'The amount of cost, usage, RI units, or Savings Plans units that you used.',
    ),
  ),
  'ForecastedSpend?': type(SpendSchema).and(
    type('unknown').describe(
      "The amount of cost, usage, RI units, or Savings Plans units that you're forecasted to use.",
    ),
  ),
}).describe(
  "<p>The spend objects that are associated with this budget. The <code>actualSpend</code> tracks how much you've used, cost, usage, RI units, or Savings Plans units and the <code>forecastedSpend</code> tracks how much that you're predicted to spend based on your historical usage profile.</p> <p>For example, if it's the 20th of the month and you have spent <code>50</code> dollars on Amazon EC2, your <code>actualSpend</code> is <code>50 USD</code>, and your <code>forecastedSpend</code> is <code>75 USD</code>.</p>",
)

export type CalculatedSpend = typeof CalculatedSpendSchema.infer

export const BudgetTypeSchema = type(
  "'USAGE' | 'COST' | 'RI_UTILIZATION' | 'RI_COVERAGE' | 'SAVINGS_PLANS_UTILIZATION' | 'SAVINGS_PLANS_COVERAGE'",
).describe(
  '<p> The type of a budget. It must be one of the following types: </p> <p> <code>COST</code>, <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, or <code>SAVINGS_PLANS_COVERAGE</code>.</p>',
)

export type BudgetType = typeof BudgetTypeSchema.infer

export const AutoAdjustTypeSchema = type("'HISTORICAL' | 'FORECAST'")

export type AutoAdjustType = typeof AutoAdjustTypeSchema.infer

export const AdjustmentPeriodSchema = type('number.integer >= 1 & number.integer <= 60')

export type AdjustmentPeriod = typeof AdjustmentPeriodSchema.infer

export const HistoricalOptionsSchema = type({
  BudgetAdjustmentPeriod: type(AdjustmentPeriodSchema).and(
    type('unknown').describe(
      '<p>The number of budget periods included in the moving-average calculation that determines your auto-adjusted budget amount. The maximum value depends on the <code>TimeUnit</code> granularity of the budget:</p> <ul> <li> <p>For the <code>DAILY</code> granularity, the maximum value is <code>60</code>.</p> </li> <li> <p>For the <code>MONTHLY</code> granularity, the maximum value is <code>12</code>.</p> </li> <li> <p>For the <code>QUARTERLY</code> granularity, the maximum value is <code>4</code>.</p> </li> <li> <p>For the <code>ANNUALLY</code> granularity, the maximum value is <code>1</code>.</p> </li> </ul>',
    ),
  ),
  'LookBackAvailablePeriods?': type(AdjustmentPeriodSchema).and(
    type('unknown').describe(
      '<p>The integer that describes how many budget periods in your <code>BudgetAdjustmentPeriod</code> are included in the calculation of your current <code>BudgetLimit</code>. If the first budget period in your <code>BudgetAdjustmentPeriod</code> has no cost data, then that budget period isn’t included in the average that determines your budget limit. </p> <p>For example, if you set <code>BudgetAdjustmentPeriod</code> as <code>4</code> quarters, but your account had no cost data in the first quarter, then only the last three quarters are included in the calculation. In this scenario, <code>LookBackAvailablePeriods</code> returns <code>3</code>. </p> <p>You can’t set your own <code>LookBackAvailablePeriods</code>. The value is automatically calculated from the <code>BudgetAdjustmentPeriod</code> and your historical cost data.</p>',
    ),
  ),
}).describe(
  'The parameters that define or describe the historical data that your auto-adjusting budget is based on.',
)

export type HistoricalOptions = typeof HistoricalOptionsSchema.infer

export const AutoAdjustDataSchema = type({
  AutoAdjustType: type(AutoAdjustTypeSchema).and(
    type('unknown').describe(
      'The string that defines whether your budget auto-adjusts based on historical or forecasted data.',
    ),
  ),
  'HistoricalOptions?': type(HistoricalOptionsSchema).and(
    type('unknown').describe(
      'The parameters that define or describe the historical data that your auto-adjusting budget is based on.',
    ),
  ),
  'LastAutoAdjustTime?': type(GenericTimestampSchema).and(
    type('unknown').describe('The last time that your budget was auto-adjusted.'),
  ),
}).describe('The parameters that determine the budget amount for an auto-adjusting budget.')

export type AutoAdjustData = typeof AutoAdjustDataSchema.infer

export const BudgetSchema = type({
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe(
      "The name of a budget. The name must be unique within an account. The <code>:</code> and <code>\\</code> characters aren't allowed in <code>BudgetName</code>.",
    ),
  ),
  'BudgetLimit?': type(SpendSchema).and(
    type('unknown').describe(
      "<p>The total amount of cost, usage, RI utilization, RI coverage, Savings Plans utilization, or Savings Plans coverage that you want to track with your budget.</p> <p> <code>BudgetLimit</code> is required for cost or usage budgets, but optional for RI or Savings Plans utilization or coverage budgets. RI and Savings Plans utilization or coverage budgets default to <code>100</code>. This is the only valid value for RI or Savings Plans utilization or coverage budgets. You can't use <code>BudgetLimit</code> with <code>PlannedBudgetLimits</code> for <code>CreateBudget</code> and <code>UpdateBudget</code> actions. </p>",
    ),
  ),
  'PlannedBudgetLimits?': type(PlannedBudgetLimitsSchema).and(
    type('unknown').describe(
      "<p>A map containing multiple <code>BudgetLimit</code>, including current or future limits.</p> <p> <code>PlannedBudgetLimits</code> is available for cost or usage budget and supports both monthly and quarterly <code>TimeUnit</code>. </p> <p>For monthly budgets, provide 12 months of <code>PlannedBudgetLimits</code> values. This must start from the current month and include the next 11 months. The <code>key</code> is the start of the month, <code>UTC</code> in epoch seconds. </p> <p>For quarterly budgets, provide four quarters of <code>PlannedBudgetLimits</code> value entries in standard calendar quarter increments. This must start from the current quarter and include the next three quarters. The <code>key</code> is the start of the quarter, <code>UTC</code> in epoch seconds. </p> <p>If the planned budget expires before 12 months for monthly or four quarters for quarterly, provide the <code>PlannedBudgetLimits</code> values only for the remaining periods.</p> <p>If the budget begins at a date in the future, provide <code>PlannedBudgetLimits</code> values from the start date of the budget. </p> <p>After all of the <code>BudgetLimit</code> values in <code>PlannedBudgetLimits</code> are used, the budget continues to use the last limit as the <code>BudgetLimit</code>. At that point, the planned budget provides the same experience as a fixed budget. </p> <p> <code>DescribeBudget</code> and <code>DescribeBudgets</code> response along with <code>PlannedBudgetLimits</code> also contain <code>BudgetLimit</code> representing the current month or quarter limit present in <code>PlannedBudgetLimits</code>. This only applies to budgets that are created with <code>PlannedBudgetLimits</code>. Budgets that are created without <code>PlannedBudgetLimits</code> only contain <code>BudgetLimit</code>. They don't contain <code>PlannedBudgetLimits</code>.</p>",
    ),
  ),
  'CostFilters?': type(CostFiltersSchema).and(
    type('unknown').describe(
      '<p>The cost filters, such as <code>Region</code>, <code>Service</code>, <code>member account</code>, <code>Tag</code>, or <code>Cost Category</code>, that are applied to a budget.</p> <p>Amazon Web Services Budgets supports the following services as a <code>Service</code> filter for RI budgets:</p> <ul> <li> <p>Amazon EC2</p> </li> <li> <p>Amazon Redshift</p> </li> <li> <p>Amazon Relational Database Service</p> </li> <li> <p>Amazon ElastiCache</p> </li> <li> <p>Amazon OpenSearch Service</p> </li> </ul>',
    ),
  ),
  'CostTypes?': type(CostTypesSchema).and(
    type('unknown').describe(
      '<p>The types of costs that are included in this <code>COST</code> budget.</p> <p> <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, and <code>SAVINGS_PLANS_COVERAGE</code> budgets do not have <code>CostTypes</code>.</p>',
    ),
  ),
  TimeUnit: type(TimeUnitSchema).and(
    type('unknown').describe(
      'The length of time until a budget resets the actual and forecasted spend.',
    ),
  ),
  'TimePeriod?': type(TimePeriodSchema).and(
    type('unknown').describe(
      "<p>The period of time that's covered by a budget. You setthe start date and end date. The start date must come before the end date. The end date must come before <code>06/15/87 00:00 UTC</code>. </p> <p>If you create your budget and don't specify a start date, Amazon Web Services defaults to the start of your chosen time period (DAILY, MONTHLY, QUARTERLY, or ANNUALLY). For example, if you created your budget on January 24, 2018, chose <code>DAILY</code>, and didn't set a start date, Amazon Web Services set your start date to <code>01/24/18 00:00 UTC</code>. If you chose <code>MONTHLY</code>, Amazon Web Services set your start date to <code>01/01/18 00:00 UTC</code>. If you didn't specify an end date, Amazon Web Services set your end date to <code>06/15/87 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API. </p> <p>You can change either date with the <code>UpdateBudget</code> operation.</p> <p>After the end date, Amazon Web Services deletes the budget and all the associated notifications and subscribers.</p>",
    ),
  ),
  'CalculatedSpend?': type(CalculatedSpendSchema).and(
    type('unknown').describe('The actual and forecasted cost or usage that the budget tracks.'),
  ),
  BudgetType: type(BudgetTypeSchema).and(
    type('unknown').describe(
      'Specifies whether this budget tracks costs, usage, RI utilization, RI coverage, Savings Plans utilization, or Savings Plans coverage.',
    ),
  ),
  'LastUpdatedTime?': type(GenericTimestampSchema).and(
    type('unknown').describe('The last time that you updated this budget.'),
  ),
  'AutoAdjustData?': type(AutoAdjustDataSchema).and(
    type('unknown').describe(
      'The parameters that determine the budget amount for an auto-adjusting budget.',
    ),
  ),
}).describe(
  '<p>Represents the output of the <code>CreateBudget</code> operation. The content consists of the detailed metadata and data file information, and the current status of the <code>budget</code> object.</p> <p>This is the Amazon Resource Name (ARN) pattern for a budget: </p> <p> <code>arn:aws:budgets::AccountId:budget/budgetName</code> </p>',
)

export type Budget = typeof BudgetSchema.infer

export const NotificationTypeSchema = type("'ACTUAL' | 'FORECASTED'").describe(
  ' The type of a notification. It must be ACTUAL or FORECASTED.',
)

export type NotificationType = typeof NotificationTypeSchema.infer

export const ComparisonOperatorSchema = type("'GREATER_THAN' | 'LESS_THAN' | 'EQUAL_TO'").describe(
  '<p> The comparison operator of a notification. Currently, the service supports the following operators:</p> <p> <code>GREATER_THAN</code>, <code>LESS_THAN</code>, <code>EQUAL_TO</code> </p>',
)

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const NotificationThresholdSchema = type('number >= 0 & number <= 15000000000000').describe(
  ' The threshold of a notification.',
)

export type NotificationThreshold = typeof NotificationThresholdSchema.infer

export const ThresholdTypeSchema = type("'PERCENTAGE' | 'ABSOLUTE_VALUE'").describe(
  ' The type of threshold for a notification.',
)

export type ThresholdType = typeof ThresholdTypeSchema.infer

export const NotificationStateSchema = type("'OK' | 'ALARM'")

export type NotificationState = typeof NotificationStateSchema.infer

export const NotificationSchema = type({
  NotificationType: type(NotificationTypeSchema).and(
    type('unknown').describe(
      "Specifies whether the notification is for how much you have spent (<code>ACTUAL</code>) or for how much that you're forecasted to spend (<code>FORECASTED</code>).",
    ),
  ),
  ComparisonOperator: type(ComparisonOperatorSchema).and(
    type('unknown').describe("The comparison that's used for this notification."),
  ),
  Threshold: type(NotificationThresholdSchema).and(
    type('unknown').describe(
      "The threshold that's associated with a notification. Thresholds are always a percentage, and many customers find value being alerted between 50% - 200% of the budgeted amount. The maximum limit for your threshold is 1,000,000% above the budgeted amount.",
    ),
  ),
  'ThresholdType?': type(ThresholdTypeSchema).and(
    type('unknown').describe(
      'The type of threshold for a notification. For <code>ABSOLUTE_VALUE</code> thresholds, Amazon Web Services notifies you when you go over or are forecasted to go over your total cost threshold. For <code>PERCENTAGE</code> thresholds, Amazon Web Services notifies you when you go over or are forecasted to go over a certain percentage of your forecasted spend. For example, if you have a budget for 200 dollars and you have a <code>PERCENTAGE</code> threshold of 80%, Amazon Web Services notifies you when you go over 160 dollars.',
    ),
  ),
  'NotificationState?': type(NotificationStateSchema).and(
    type('unknown').describe(
      'Specifies whether this notification is in alarm. If a budget notification is in the <code>ALARM</code> state, you passed the set threshold for the budget.',
    ),
  ),
}).describe(
  "<p>A notification that's associated with a budget. A budget can have up to ten notifications. </p> <p>Each notification must have at least one subscriber. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.</p> <p>For example, if you have a budget for 200 dollars and you want to be notified when you go over 160 dollars, create a notification with the following parameters:</p> <ul> <li> <p>A notificationType of <code>ACTUAL</code> </p> </li> <li> <p>A <code>thresholdType</code> of <code>PERCENTAGE</code> </p> </li> <li> <p>A <code>comparisonOperator</code> of <code>GREATER_THAN</code> </p> </li> <li> <p>A notification <code>threshold</code> of <code>80</code> </p> </li> </ul>",
)

export type Notification = typeof NotificationSchema.infer

export const SubscriptionTypeSchema = type("'SNS' | 'EMAIL'").describe(
  ' The subscription type of the subscriber. It can be SMS or EMAIL.',
)

export type SubscriptionType = typeof SubscriptionTypeSchema.infer

export const SubscriberAddressSchema = type('string')
  .and(/(.*[\n\r\t\f\ ]?)*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
  .describe(" A string that contains an email address or SNS topic for the subscriber's address.")

export type SubscriberAddress = typeof SubscriberAddressSchema.infer

export const SubscriberSchema = type({
  SubscriptionType: type(SubscriptionTypeSchema).and(
    type('unknown').describe(
      'The type of notification that Amazon Web Services sends to a subscriber.',
    ),
  ),
  Address: type(SubscriberAddressSchema).and(
    type('unknown').describe(
      "<p>The address that Amazon Web Services sends budget notifications to, either an SNS topic or an email.</p> <p>When you create a subscriber, the value of <code>Address</code> can't contain line breaks.</p>",
    ),
  ),
}).describe(
  '<p>The subscriber to a budget notification. The subscriber consists of a subscription type and either an Amazon SNS topic or an email address.</p> <p>For example, an email subscriber has the following parameters:</p> <ul> <li> <p>A <code>subscriptionType</code> of <code>EMAIL</code> </p> </li> <li> <p>An <code>address</code> of <code>example@example.com</code> </p> </li> </ul>',
)

export type Subscriber = typeof SubscriberSchema.infer

export const SubscribersSchema = type(type(SubscriberSchema).array())
  .and(type('1 <= unknown[] <= 11'))
  .describe(' A list of subscribers.')

export type Subscribers = typeof SubscribersSchema.infer

export const NotificationWithSubscribersSchema = type({
  Notification: type(NotificationSchema).and(
    type('unknown').describe("The notification that's associated with a budget."),
  ),
  Subscribers: type(SubscribersSchema).and(
    type('unknown').describe('A list of subscribers who are subscribed to this notification.'),
  ),
}).describe(
  'A notification with subscribers. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.',
)

export type NotificationWithSubscribers = typeof NotificationWithSubscribersSchema.infer

export const NotificationWithSubscribersListSchema = type(
  type(NotificationWithSubscribersSchema).array(),
)
  .and(type('unknown[] <= 10'))
  .describe(' A list of notifications, each with a list of subscribers.')

export type NotificationWithSubscribersList = typeof NotificationWithSubscribersListSchema.infer

export const CreateBudgetRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe('The <code>accountId</code> that is associated with the budget.'),
  ),
  Budget: type(BudgetSchema).and(
    type('unknown').describe('The budget object that you want to create.'),
  ),
  'NotificationsWithSubscribers?': type(NotificationWithSubscribersListSchema).and(
    type('unknown').describe(
      'A notification that you want to associate with a budget. A budget can have up to five notifications, and each notification can have one SNS subscriber and up to 10 email subscribers. If you include notifications and subscribers in your <code>CreateBudget</code> call, Amazon Web Services creates the notifications and subscribers for you.',
    ),
  ),
}).describe(' Request of CreateBudget ')

export type CreateBudgetRequest = typeof CreateBudgetRequestSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterException = typeof InvalidParameterExceptionSchema.infer

export const InternalErrorExceptionSchema = type('unknown')

export type InternalErrorException = typeof InternalErrorExceptionSchema.infer

export const CreationLimitExceededExceptionSchema = type('unknown')

export type CreationLimitExceededException = typeof CreationLimitExceededExceptionSchema.infer

export const DuplicateRecordExceptionSchema = type('unknown')

export type DuplicateRecordException = typeof DuplicateRecordExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ActionIdSchema = type('string')
  .and(/^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type ActionId = typeof ActionIdSchema.infer

export const CreateBudgetActionResponseSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: type(ActionIdSchema).and(
    type('unknown').describe(
      ' A system-generated universally unique identifier (UUID) for the action. ',
    ),
  ),
})

export type CreateBudgetActionResponse = typeof CreateBudgetActionResponseSchema.infer

export const ActionTypeSchema = type(
  "'APPLY_IAM_POLICY' | 'APPLY_SCP_POLICY' | 'RUN_SSM_DOCUMENTS'",
)

export type ActionType = typeof ActionTypeSchema.infer

export const ActionThresholdSchema = type({
  ActionThresholdValue: NotificationThresholdSchema,
  ActionThresholdType: ThresholdTypeSchema,
}).describe('The trigger threshold of the action. ')

export type ActionThreshold = typeof ActionThresholdSchema.infer

export const PolicyArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::(\d{12}|aws):policy(\u002F[\u0021-\u007F]+\u002F|\u002F)[\w+=,.@-]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 25 || ctx.mustBe('at least 25 characters'))
  .narrow((data, ctx) => [...data].length <= 684 || ctx.mustBe('at most 684 characters'))

export type PolicyArn = typeof PolicyArnSchema.infer

export const RoleSchema = type('string')
  .and(/^([\u0021-\u007F]+\u002F)?[\w+=,.@-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 576 || ctx.mustBe('at most 576 characters'))

export type Role = typeof RoleSchema.infer

export const RolesSchema = type(type(RoleSchema).array()).and(type('1 <= unknown[] <= 100'))

export type Roles = typeof RolesSchema.infer

export const GroupSchema = type('string')
  .and(/^([\u0021-\u007F]+\u002F)?[\w+=,.@-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 640 || ctx.mustBe('at most 640 characters'))

export type Group = typeof GroupSchema.infer

export const GroupsSchema = type(type(GroupSchema).array()).and(type('1 <= unknown[] <= 100'))

export type Groups = typeof GroupsSchema.infer

export const UserSchema = type('string')
  .and(/^([\u0021-\u007F]+\u002F)?[\w+=,.@-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 576 || ctx.mustBe('at most 576 characters'))

export type User = typeof UserSchema.infer

export const UsersSchema = type(type(UserSchema).array()).and(type('1 <= unknown[] <= 100'))

export type Users = typeof UsersSchema.infer

export const IamActionDefinitionSchema = type({
  PolicyArn: type(PolicyArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the policy to be attached. '),
  ),
  'Roles?': type(RolesSchema).and(
    type('unknown').describe('A list of roles to be attached. There must be at least one role. '),
  ),
  'Groups?': type(GroupsSchema).and(
    type('unknown').describe('A list of groups to be attached. There must be at least one group. '),
  ),
  'Users?': type(UsersSchema).and(
    type('unknown').describe('A list of users to be attached. There must be at least one user. '),
  ),
}).describe('The Identity and Access Management (IAM) action definition details. ')

export type IamActionDefinition = typeof IamActionDefinitionSchema.infer

export const PolicyIdSchema = type('string')
  .and(/^p-[0-9a-zA-Z_]{8,128}$/)
  .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
  .narrow((data, ctx) => [...data].length <= 130 || ctx.mustBe('at most 130 characters'))

export type PolicyId = typeof PolicyIdSchema.infer

export const TargetIdSchema = type('string')
  .and(/^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)|(\d{12})/)
  .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
  .narrow((data, ctx) => [...data].length <= 68 || ctx.mustBe('at most 68 characters'))

export type TargetId = typeof TargetIdSchema.infer

export const TargetIdsSchema = type(type(TargetIdSchema).array()).and(type('1 <= unknown[] <= 100'))

export type TargetIds = typeof TargetIdsSchema.infer

export const ScpActionDefinitionSchema = type({
  PolicyId: type(PolicyIdSchema).and(type('unknown').describe('The policy ID attached. ')),
  TargetIds: type(TargetIdsSchema).and(type('unknown').describe('A list of target IDs. ')),
}).describe('The service control policies (SCP) action definition details. ')

export type ScpActionDefinition = typeof ScpActionDefinitionSchema.infer

export const ActionSubTypeSchema = type("'STOP_EC2_INSTANCES' | 'STOP_RDS_INSTANCES'")

export type ActionSubType = typeof ActionSubTypeSchema.infer

export const RegionSchema = type('string')
  .and(/^\w{2}-\w+(-\w+)?-\d$/)
  .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type Region = typeof RegionSchema.infer

export const InstanceIdSchema = type('string')
  .and(/^i-(\w{8}|\w{17})$|^[a-zA-Z]([\w-]{0,61}\w)?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type InstanceId = typeof InstanceIdSchema.infer

export const InstanceIdsSchema = type(type(InstanceIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type InstanceIds = typeof InstanceIdsSchema.infer

export const SsmActionDefinitionSchema = type({
  ActionSubType: type(ActionSubTypeSchema).and(type('unknown').describe('The action subType. ')),
  Region: type(RegionSchema).and(type('unknown').describe('The Region to run the SSM document. ')),
  InstanceIds: type(InstanceIdsSchema).and(
    type('unknown').describe('The EC2 and RDS instance IDs. '),
  ),
}).describe('The Amazon Web Services Systems Manager (SSM) action definition details. ')

export type SsmActionDefinition = typeof SsmActionDefinitionSchema.infer

export const DefinitionSchema = type({
  'IamActionDefinition?': type(IamActionDefinitionSchema).and(
    type('unknown').describe(
      'The Identity and Access Management (IAM) action definition details. ',
    ),
  ),
  'ScpActionDefinition?': type(ScpActionDefinitionSchema).and(
    type('unknown').describe('The service control policies (SCPs) action definition details. '),
  ),
  'SsmActionDefinition?': type(SsmActionDefinitionSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Systems Manager (SSM) action definition details. ',
    ),
  ),
}).describe('Specifies all of the type-specific parameters. ')

export type Definition = typeof DefinitionSchema.infer

export const RoleArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::\d{12}:role(\u002F[\u0021-\u007F]+\u002F|\u002F)[\w+=,.@-]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 618 || ctx.mustBe('at most 618 characters'))

export type RoleArn = typeof RoleArnSchema.infer

export const ApprovalModelSchema = type("'AUTOMATIC' | 'MANUAL'")

export type ApprovalModel = typeof ApprovalModelSchema.infer

export const CreateBudgetActionRequestSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  NotificationType: NotificationTypeSchema,
  ActionType: type(ActionTypeSchema).and(
    type('unknown').describe(
      ' The type of action. This defines the type of tasks that can be carried out by this action. This field also determines the format for definition. ',
    ),
  ),
  ActionThreshold: ActionThresholdSchema,
  Definition: DefinitionSchema,
  ExecutionRoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      ' The role passed for action execution and reversion. Roles and actions must be in the same account. ',
    ),
  ),
  ApprovalModel: type(ApprovalModelSchema).and(
    type('unknown').describe(' This specifies if the action needs manual or automatic approval. '),
  ),
  Subscribers: SubscribersSchema,
})

export type CreateBudgetActionRequest = typeof CreateBudgetActionRequestSchema.infer

export const NotFoundExceptionSchema = type('unknown')

export type NotFoundException = typeof NotFoundExceptionSchema.infer

export const CreateNotificationResponseSchema = type({}).describe(
  ' Response of CreateNotification ',
)

export type CreateNotificationResponse = typeof CreateNotificationResponseSchema.infer

export const CreateNotificationRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget that you want to create a notification for.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe(
      'The name of the budget that you want Amazon Web Services to notify you about. Budget names must be unique within an account.',
    ),
  ),
  Notification: type(NotificationSchema).and(
    type('unknown').describe('The notification that you want to create.'),
  ),
  Subscribers: type(SubscribersSchema).and(
    type('unknown').describe(
      'A list of subscribers that you want to associate with the notification. Each notification can have one SNS subscriber and up to 10 email subscribers.',
    ),
  ),
}).describe(' Request of CreateNotification ')

export type CreateNotificationRequest = typeof CreateNotificationRequestSchema.infer

export const CreateSubscriberResponseSchema = type({}).describe(' Response of CreateSubscriber ')

export type CreateSubscriberResponse = typeof CreateSubscriberResponseSchema.infer

export const CreateSubscriberRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget that you want to create a subscriber for.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe(
      'The name of the budget that you want to subscribe to. Budget names must be unique within an account.',
    ),
  ),
  Notification: type(NotificationSchema).and(
    type('unknown').describe('The notification that you want to create a subscriber for.'),
  ),
  Subscriber: type(SubscriberSchema).and(
    type('unknown').describe(
      'The subscriber that you want to associate with a budget notification.',
    ),
  ),
}).describe(' Request of CreateSubscriber ')

export type CreateSubscriberRequest = typeof CreateSubscriberRequestSchema.infer

export const DeleteBudgetResponseSchema = type({}).describe(' Response of DeleteBudget ')

export type DeleteBudgetResponse = typeof DeleteBudgetResponseSchema.infer

export const DeleteBudgetRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget that you want to delete.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget that you want to delete.'),
  ),
}).describe(' Request of DeleteBudget ')

export type DeleteBudgetRequest = typeof DeleteBudgetRequestSchema.infer

export const ActionStatusSchema = type(
  "'STANDBY' | 'PENDING' | 'EXECUTION_IN_PROGRESS' | 'EXECUTION_SUCCESS' | 'EXECUTION_FAILURE' | 'REVERSE_IN_PROGRESS' | 'REVERSE_SUCCESS' | 'REVERSE_FAILURE' | 'RESET_IN_PROGRESS' | 'RESET_FAILURE'",
)

export type ActionStatus = typeof ActionStatusSchema.infer

export const ActionSchema = type({
  ActionId: type(ActionIdSchema).and(
    type('unknown').describe(
      'A system-generated universally unique identifier (UUID) for the action. ',
    ),
  ),
  BudgetName: BudgetNameSchema,
  NotificationType: NotificationTypeSchema,
  ActionType: type(ActionTypeSchema).and(
    type('unknown').describe(
      'The type of action. This defines the type of tasks that can be carried out by this action. This field also determines the format for definition. ',
    ),
  ),
  ActionThreshold: type(ActionThresholdSchema).and(
    type('unknown').describe('The trigger threshold of the action. '),
  ),
  Definition: type(DefinitionSchema).and(
    type('unknown').describe('Where you specify all of the type-specific parameters. '),
  ),
  ExecutionRoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The role passed for action execution and reversion. Roles and actions must be in the same account. ',
    ),
  ),
  ApprovalModel: type(ApprovalModelSchema).and(
    type('unknown').describe('This specifies if the action needs manual or automatic approval. '),
  ),
  Status: type(ActionStatusSchema).and(type('unknown').describe('The status of the action. ')),
  Subscribers: SubscribersSchema,
}).describe('A budget action resource. ')

export type Action = typeof ActionSchema.infer

export const DeleteBudgetActionResponseSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  Action: ActionSchema,
})

export type DeleteBudgetActionResponse = typeof DeleteBudgetActionResponseSchema.infer

export const DeleteBudgetActionRequestSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: type(ActionIdSchema).and(
    type('unknown').describe(
      ' A system-generated universally unique identifier (UUID) for the action. ',
    ),
  ),
})

export type DeleteBudgetActionRequest = typeof DeleteBudgetActionRequestSchema.infer

export const ResourceLockedExceptionSchema = type('unknown')

export type ResourceLockedException = typeof ResourceLockedExceptionSchema.infer

export const DeleteNotificationResponseSchema = type({}).describe(
  ' Response of DeleteNotification ',
)

export type DeleteNotificationResponse = typeof DeleteNotificationResponseSchema.infer

export const DeleteNotificationRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget whose notification you want to delete.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget whose notification you want to delete.'),
  ),
  Notification: type(NotificationSchema).and(
    type('unknown').describe('The notification that you want to delete.'),
  ),
}).describe(' Request of DeleteNotification ')

export type DeleteNotificationRequest = typeof DeleteNotificationRequestSchema.infer

export const DeleteSubscriberResponseSchema = type({}).describe(' Response of DeleteSubscriber ')

export type DeleteSubscriberResponse = typeof DeleteSubscriberResponseSchema.infer

export const DeleteSubscriberRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget whose subscriber you want to delete.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget whose subscriber you want to delete.'),
  ),
  Notification: type(NotificationSchema).and(
    type('unknown').describe('The notification whose subscriber you want to delete.'),
  ),
  Subscriber: type(SubscriberSchema).and(
    type('unknown').describe('The subscriber that you want to delete.'),
  ),
}).describe(' Request of DeleteSubscriber ')

export type DeleteSubscriberRequest = typeof DeleteSubscriberRequestSchema.infer

export const DescribeBudgetResponseSchema = type({
  'Budget?': type(BudgetSchema).and(type('unknown').describe('The description of the budget.')),
}).describe(' Response of DescribeBudget ')

export type DescribeBudgetResponse = typeof DescribeBudgetResponseSchema.infer

export const DescribeBudgetRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget that you want a description of.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget that you want a description of.'),
  ),
}).describe(' Request of DescribeBudget ')

export type DescribeBudgetRequest = typeof DescribeBudgetRequestSchema.infer

export const DescribeBudgetActionResponseSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  Action: type(ActionSchema).and(type('unknown').describe(' A budget action resource. ')),
})

export type DescribeBudgetActionResponse = typeof DescribeBudgetActionResponseSchema.infer

export const DescribeBudgetActionRequestSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: type(ActionIdSchema).and(
    type('unknown').describe(
      ' A system-generated universally unique identifier (UUID) for the action. ',
    ),
  ),
})

export type DescribeBudgetActionRequest = typeof DescribeBudgetActionRequestSchema.infer

export const EventTypeSchema = type(
  "'SYSTEM' | 'CREATE_ACTION' | 'DELETE_ACTION' | 'UPDATE_ACTION' | 'EXECUTE_ACTION'",
)

export type EventType = typeof EventTypeSchema.infer

export const GenericStringSchema = type('string')
  .and(/.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
  .describe(' A generic string.')

export type GenericString = typeof GenericStringSchema.infer

export const ActionHistoryDetailsSchema = type({
  Message: GenericStringSchema,
  Action: type(ActionSchema).and(type('unknown').describe('The budget action resource. ')),
}).describe('The description of the details for the event. ')

export type ActionHistoryDetails = typeof ActionHistoryDetailsSchema.infer

export const ActionHistorySchema = type({
  Timestamp: GenericTimestampSchema,
  Status: type(ActionStatusSchema).and(
    type('unknown').describe('The status of action at the time of the event. '),
  ),
  EventType: type(EventTypeSchema).and(
    type('unknown').describe(
      'This distinguishes between whether the events are triggered by the user or are generated by the system. ',
    ),
  ),
  ActionHistoryDetails: type(ActionHistoryDetailsSchema).and(
    type('unknown').describe('The description of the details for the event. '),
  ),
}).describe('The historical records for a budget action. ')

export type ActionHistory = typeof ActionHistorySchema.infer

export const ActionHistoriesSchema = type(type(ActionHistorySchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type ActionHistories = typeof ActionHistoriesSchema.infer

export const DescribeBudgetActionHistoriesResponseSchema = type({
  ActionHistories: type(ActionHistoriesSchema).and(
    type('unknown').describe(' The historical record of the budget action resource. '),
  ),
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetActionHistoriesResponse =
  typeof DescribeBudgetActionHistoriesResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100').describe(
  ' An integer that represents how many entries a paginated response contains. The maximum is 100.',
)

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeBudgetActionHistoriesRequestSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: type(ActionIdSchema).and(
    type('unknown').describe(
      ' A system-generated universally unique identifier (UUID) for the action. ',
    ),
  ),
  'TimePeriod?': TimePeriodSchema,
  'MaxResults?': MaxResultsSchema,
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetActionHistoriesRequest =
  typeof DescribeBudgetActionHistoriesRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ActionsSchema = type(type(ActionSchema).array()).and(type('0 <= unknown[] <= 100'))

export type Actions = typeof ActionsSchema.infer

export const DescribeBudgetActionsForAccountResponseSchema = type({
  Actions: type(ActionsSchema).and(
    type('unknown').describe(' A list of the budget action resources information. '),
  ),
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetActionsForAccountResponse =
  typeof DescribeBudgetActionsForAccountResponseSchema.infer

export const DescribeBudgetActionsForAccountRequestSchema = type({
  AccountId: AccountIdSchema,
  'MaxResults?': MaxResultsSchema,
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetActionsForAccountRequest =
  typeof DescribeBudgetActionsForAccountRequestSchema.infer

export const DescribeBudgetActionsForBudgetResponseSchema = type({
  Actions: type(ActionsSchema).and(
    type('unknown').describe(' A list of the budget action resources information. '),
  ),
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetActionsForBudgetResponse =
  typeof DescribeBudgetActionsForBudgetResponseSchema.infer

export const DescribeBudgetActionsForBudgetRequestSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  'MaxResults?': MaxResultsSchema,
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetActionsForBudgetRequest =
  typeof DescribeBudgetActionsForBudgetRequestSchema.infer

export const NotificationsSchema = type(NotificationSchema)
  .array()
  .describe(' A list of notifications.')

export type Notifications = typeof NotificationsSchema.infer

export const BudgetNotificationsForAccountSchema = type({
  'Notifications?': NotificationsSchema,
  'BudgetName?': BudgetNameSchema,
}).describe(' The budget name and associated notifications for an account. ')

export type BudgetNotificationsForAccount = typeof BudgetNotificationsForAccountSchema.infer

export const BudgetNotificationsForAccountListSchema = type(
  type(BudgetNotificationsForAccountSchema).array(),
).and(type('unknown[] <= 50'))

export type BudgetNotificationsForAccountList = typeof BudgetNotificationsForAccountListSchema.infer

export const DescribeBudgetNotificationsForAccountResponseSchema = type({
  'BudgetNotificationsForAccount?': type(BudgetNotificationsForAccountListSchema).and(
    type('unknown').describe(
      ' A list of budget names and associated notifications for an account. ',
    ),
  ),
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetNotificationsForAccountResponse =
  typeof DescribeBudgetNotificationsForAccountResponseSchema.infer

export const MaxResultsBudgetNotificationsSchema = type(
  'number.integer >= 1 & number.integer <= 50',
)

export type MaxResultsBudgetNotifications = typeof MaxResultsBudgetNotificationsSchema.infer

export const DescribeBudgetNotificationsForAccountRequestSchema = type({
  AccountId: AccountIdSchema,
  'MaxResults?': type(MaxResultsBudgetNotificationsSchema).and(
    type('unknown').describe(
      ' An integer that shows how many budget name entries a paginated response contains. ',
    ),
  ),
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetNotificationsForAccountRequest =
  typeof DescribeBudgetNotificationsForAccountRequestSchema.infer

export const ExpiredNextTokenExceptionSchema = type('unknown')

export type ExpiredNextTokenException = typeof ExpiredNextTokenExceptionSchema.infer

export const BudgetedAndActualAmountsSchema = type({
  'BudgetedAmount?': type(SpendSchema).and(
    type('unknown').describe('The amount of cost or usage that you created the budget for.'),
  ),
  'ActualAmount?': type(SpendSchema).and(
    type('unknown').describe('Your actual costs or usage for a budget period.'),
  ),
  'TimePeriod?': type(TimePeriodSchema).and(
    type('unknown').describe("The time period that's covered by this budget comparison."),
  ),
}).describe(
  'The amount of cost or usage that you created the budget for, compared to your actual costs or usage.',
)

export type BudgetedAndActualAmounts = typeof BudgetedAndActualAmountsSchema.infer

export const BudgetedAndActualAmountsListSchema = type(BudgetedAndActualAmountsSchema).array()

export type BudgetedAndActualAmountsList = typeof BudgetedAndActualAmountsListSchema.infer

export const BudgetPerformanceHistorySchema = type({
  'BudgetName?': BudgetNameSchema,
  'BudgetType?': BudgetTypeSchema,
  'CostFilters?': type(CostFiltersSchema).and(
    type('unknown').describe(
      'The history of the cost filters for a budget during the specified time period.',
    ),
  ),
  'CostTypes?': type(CostTypesSchema).and(
    type('unknown').describe(
      'The history of the cost types for a budget during the specified time period.',
    ),
  ),
  'TimeUnit?': TimeUnitSchema,
  'BudgetedAndActualAmountsList?': type(BudgetedAndActualAmountsListSchema).and(
    type('unknown').describe(
      'A list of amounts of cost or usage that you created budgets for, which are compared to your actual costs or usage.',
    ),
  ),
}).describe("A history of the state of a budget at the end of the budget's specified time period.")

export type BudgetPerformanceHistory = typeof BudgetPerformanceHistorySchema.infer

export const DescribeBudgetPerformanceHistoryResponseSchema = type({
  'BudgetPerformanceHistory?': type(BudgetPerformanceHistorySchema).and(
    type('unknown').describe(
      '<p>The history of how often the budget has gone into an <code>ALARM</code> state.</p> <p>For <code>DAILY</code> budgets, the history saves the state of the budget for the last 60 days. For <code>MONTHLY</code> budgets, the history saves the state of the budget for the current month plus the last 12 months. For <code>QUARTERLY</code> budgets, the history saves the state of the budget for the last four quarters.</p>',
    ),
  ),
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetPerformanceHistoryResponse =
  typeof DescribeBudgetPerformanceHistoryResponseSchema.infer

export const DescribeBudgetPerformanceHistoryRequestSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  'TimePeriod?': type(TimePeriodSchema).and(
    type('unknown').describe(
      'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
    ),
  ),
  'MaxResults?': MaxResultsSchema,
  'NextToken?': GenericStringSchema,
})

export type DescribeBudgetPerformanceHistoryRequest =
  typeof DescribeBudgetPerformanceHistoryRequestSchema.infer

export const BudgetsSchema = type(BudgetSchema).array().describe(' A list of budgets.')

export type Budgets = typeof BudgetsSchema.infer

export const DescribeBudgetsResponseSchema = type({
  'Budgets?': type(BudgetsSchema).and(type('unknown').describe('A list of budgets.')),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The pagination token in the service response that indicates the next set of results that you can retrieve.',
    ),
  ),
}).describe(' Response of DescribeBudgets ')

export type DescribeBudgetsResponse = typeof DescribeBudgetsResponseSchema.infer

export const DescribeBudgetsRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budgets that you want descriptions of.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
    ),
  ),
}).describe(' Request of DescribeBudgets ')

export type DescribeBudgetsRequest = typeof DescribeBudgetsRequestSchema.infer

export const DescribeNotificationsForBudgetResponseSchema = type({
  'Notifications?': type(NotificationsSchema).and(
    type('unknown').describe('A list of notifications that are associated with a budget.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The pagination token in the service response that indicates the next set of results that you can retrieve.',
    ),
  ),
}).describe(' Response of GetNotificationsForBudget ')

export type DescribeNotificationsForBudgetResponse =
  typeof DescribeNotificationsForBudgetResponseSchema.infer

export const DescribeNotificationsForBudgetRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget whose notifications you want descriptions of.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe(
      'The name of the budget whose notifications you want descriptions of.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
    ),
  ),
}).describe(' Request of DescribeNotificationsForBudget ')

export type DescribeNotificationsForBudgetRequest =
  typeof DescribeNotificationsForBudgetRequestSchema.infer

export const DescribeSubscribersForNotificationResponseSchema = type({
  'Subscribers?': type(SubscribersSchema).and(
    type('unknown').describe('A list of subscribers that are associated with a notification.'),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The pagination token in the service response that indicates the next set of results that you can retrieve.',
    ),
  ),
}).describe(' Response of DescribeSubscribersForNotification ')

export type DescribeSubscribersForNotificationResponse =
  typeof DescribeSubscribersForNotificationResponseSchema.infer

export const DescribeSubscribersForNotificationRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget whose subscribers you want descriptions of.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget whose subscribers you want descriptions of.'),
  ),
  Notification: type(NotificationSchema).and(
    type('unknown').describe('The notification whose subscribers you want to list.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
    ),
  ),
  'NextToken?': type(GenericStringSchema).and(
    type('unknown').describe(
      'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
    ),
  ),
}).describe(' Request of DescribeSubscribersForNotification ')

export type DescribeSubscribersForNotificationRequest =
  typeof DescribeSubscribersForNotificationRequestSchema.infer

export const ExecutionTypeSchema = type(
  "'APPROVE_BUDGET_ACTION' | 'RETRY_BUDGET_ACTION' | 'REVERSE_BUDGET_ACTION' | 'RESET_BUDGET_ACTION'",
)

export type ExecutionType = typeof ExecutionTypeSchema.infer

export const ExecuteBudgetActionResponseSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: type(ActionIdSchema).and(
    type('unknown').describe(
      ' A system-generated universally unique identifier (UUID) for the action. ',
    ),
  ),
  ExecutionType: type(ExecutionTypeSchema).and(
    type('unknown').describe(' The type of execution. '),
  ),
})

export type ExecuteBudgetActionResponse = typeof ExecuteBudgetActionResponseSchema.infer

export const ExecuteBudgetActionRequestSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: type(ActionIdSchema).and(
    type('unknown').describe(
      ' A system-generated universally unique identifier (UUID) for the action. ',
    ),
  ),
  ExecutionType: type(ExecutionTypeSchema).and(
    type('unknown').describe(' The type of execution. '),
  ),
})

export type ExecuteBudgetActionRequest = typeof ExecuteBudgetActionRequestSchema.infer

export const UpdateBudgetResponseSchema = type({}).describe(' Response of UpdateBudget ')

export type UpdateBudgetResponse = typeof UpdateBudgetResponseSchema.infer

export const UpdateBudgetRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget that you want to update.',
    ),
  ),
  NewBudget: type(BudgetSchema).and(
    type('unknown').describe('The budget that you want to update your budget to.'),
  ),
}).describe(' Request of UpdateBudget ')

export type UpdateBudgetRequest = typeof UpdateBudgetRequestSchema.infer

export const UpdateBudgetActionResponseSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  OldAction: type(ActionSchema).and(
    type('unknown').describe(' The previous action resource information. '),
  ),
  NewAction: type(ActionSchema).and(
    type('unknown').describe(' The updated action resource information. '),
  ),
})

export type UpdateBudgetActionResponse = typeof UpdateBudgetActionResponseSchema.infer

export const UpdateBudgetActionRequestSchema = type({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: type(ActionIdSchema).and(
    type('unknown').describe(
      ' A system-generated universally unique identifier (UUID) for the action. ',
    ),
  ),
  'NotificationType?': NotificationTypeSchema,
  'ActionThreshold?': ActionThresholdSchema,
  'Definition?': DefinitionSchema,
  'ExecutionRoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      ' The role passed for action execution and reversion. Roles and actions must be in the same account. ',
    ),
  ),
  'ApprovalModel?': type(ApprovalModelSchema).and(
    type('unknown').describe(' This specifies if the action needs manual or automatic approval. '),
  ),
  'Subscribers?': SubscribersSchema,
})

export type UpdateBudgetActionRequest = typeof UpdateBudgetActionRequestSchema.infer

export const UpdateNotificationResponseSchema = type({}).describe(
  ' Response of UpdateNotification ',
)

export type UpdateNotificationResponse = typeof UpdateNotificationResponseSchema.infer

export const UpdateNotificationRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget whose notification you want to update.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget whose notification you want to update.'),
  ),
  OldNotification: type(NotificationSchema).and(
    type('unknown').describe('The previous notification that is associated with a budget.'),
  ),
  NewNotification: type(NotificationSchema).and(
    type('unknown').describe('The updated notification to be associated with a budget.'),
  ),
}).describe(' Request of UpdateNotification ')

export type UpdateNotificationRequest = typeof UpdateNotificationRequestSchema.infer

export const UpdateSubscriberResponseSchema = type({}).describe(' Response of UpdateSubscriber ')

export type UpdateSubscriberResponse = typeof UpdateSubscriberResponseSchema.infer

export const UpdateSubscriberRequestSchema = type({
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The <code>accountId</code> that is associated with the budget whose subscriber you want to update.',
    ),
  ),
  BudgetName: type(BudgetNameSchema).and(
    type('unknown').describe('The name of the budget whose subscriber you want to update.'),
  ),
  Notification: type(NotificationSchema).and(
    type('unknown').describe('The notification whose subscriber you want to update.'),
  ),
  OldSubscriber: type(SubscriberSchema).and(
    type('unknown').describe(
      'The previous subscriber that is associated with a budget notification.',
    ),
  ),
  NewSubscriber: type(SubscriberSchema).and(
    type('unknown').describe(
      'The updated subscriber that is associated with a budget notification.',
    ),
  ),
}).describe(' Request of UpdateSubscriber ')

export type UpdateSubscriberRequest = typeof UpdateSubscriberRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSBudgetServiceGatewayCreateBudgetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.CreateBudget'",
    })['~standard'],
  },
  json: { '~standard': CreateBudgetRequestSchema['~standard'] },
  response: { '~standard': CreateBudgetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.CreateBudgetAction'",
    })['~standard'],
  },
  json: { '~standard': CreateBudgetActionRequestSchema['~standard'] },
  response: { '~standard': CreateBudgetActionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayCreateNotificationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.CreateNotification'",
    })['~standard'],
  },
  json: { '~standard': CreateNotificationRequestSchema['~standard'] },
  response: { '~standard': CreateNotificationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayCreateSubscriberHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.CreateSubscriber'",
    })['~standard'],
  },
  json: { '~standard': CreateSubscriberRequestSchema['~standard'] },
  response: { '~standard': CreateSubscriberResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.DeleteBudget'",
    })['~standard'],
  },
  json: { '~standard': DeleteBudgetRequestSchema['~standard'] },
  response: { '~standard': DeleteBudgetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.DeleteBudgetAction'",
    })['~standard'],
  },
  json: { '~standard': DeleteBudgetActionRequestSchema['~standard'] },
  response: { '~standard': DeleteBudgetActionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteNotificationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.DeleteNotification'",
    })['~standard'],
  },
  json: { '~standard': DeleteNotificationRequestSchema['~standard'] },
  response: { '~standard': DeleteNotificationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.DeleteSubscriber'",
    })['~standard'],
  },
  json: { '~standard': DeleteSubscriberRequestSchema['~standard'] },
  response: { '~standard': DeleteSubscriberResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudget'",
    })['~standard'],
  },
  json: { '~standard': DescribeBudgetRequestSchema['~standard'] },
  response: { '~standard': DescribeBudgetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudgetAction'",
    })['~standard'],
  },
  json: { '~standard': DescribeBudgetActionRequestSchema['~standard'] },
  response: { '~standard': DescribeBudgetActionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudgetActionHistories'",
      })['~standard'],
    },
    json: { '~standard': DescribeBudgetActionHistoriesRequestSchema['~standard'] },
    response: { '~standard': DescribeBudgetActionHistoriesResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudgetActionsForAccount'",
      })['~standard'],
    },
    json: { '~standard': DescribeBudgetActionsForAccountRequestSchema['~standard'] },
    response: { '~standard': DescribeBudgetActionsForAccountResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudgetActionsForBudget'",
      })['~standard'],
    },
    json: { '~standard': DescribeBudgetActionsForBudgetRequestSchema['~standard'] },
    response: { '~standard': DescribeBudgetActionsForBudgetResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount'",
      })['~standard'],
    },
    json: { '~standard': DescribeBudgetNotificationsForAccountRequestSchema['~standard'] },
    response: { '~standard': DescribeBudgetNotificationsForAccountResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory'",
      })['~standard'],
    },
    json: { '~standard': DescribeBudgetPerformanceHistoryRequestSchema['~standard'] },
    response: { '~standard': DescribeBudgetPerformanceHistoryResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.DescribeBudgets'",
    })['~standard'],
  },
  json: { '~standard': DescribeBudgetsRequestSchema['~standard'] },
  response: { '~standard': DescribeBudgetsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSBudgetServiceGateway.DescribeNotificationsForBudget'",
      })['~standard'],
    },
    json: { '~standard': DescribeNotificationsForBudgetRequestSchema['~standard'] },
    response: { '~standard': DescribeNotificationsForBudgetResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSBudgetServiceGateway.DescribeSubscribersForNotification'",
      })['~standard'],
    },
    json: { '~standard': DescribeSubscribersForNotificationRequestSchema['~standard'] },
    response: { '~standard': DescribeSubscribersForNotificationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.ExecuteBudgetAction'",
    })['~standard'],
  },
  json: { '~standard': ExecuteBudgetActionRequestSchema['~standard'] },
  response: { '~standard': ExecuteBudgetActionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.UpdateBudget'",
    })['~standard'],
  },
  json: { '~standard': UpdateBudgetRequestSchema['~standard'] },
  response: { '~standard': UpdateBudgetResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.UpdateBudgetAction'",
    })['~standard'],
  },
  json: { '~standard': UpdateBudgetActionRequestSchema['~standard'] },
  response: { '~standard': UpdateBudgetActionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateNotificationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.UpdateNotification'",
    })['~standard'],
  },
  json: { '~standard': UpdateNotificationRequestSchema['~standard'] },
  response: { '~standard': UpdateNotificationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.UpdateSubscriber'",
    })['~standard'],
  },
  json: { '~standard': UpdateSubscriberRequestSchema['~standard'] },
  response: { '~standard': UpdateSubscriberResponseSchema['~standard'] },
})
