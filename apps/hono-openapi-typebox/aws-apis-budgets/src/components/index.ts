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

export const CreateBudgetResponseSchema = Type.Object(
  {},
  { ref: 'CreateBudgetResponse', description: ' Response of CreateBudget ' },
)

export type CreateBudgetResponse = Static<typeof CreateBudgetResponseSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '\\d{12}',
  minLength: 12,
  maxLength: 12,
  description: "The account ID of the user. It's a 12-digit number.",
})

export type AccountId = Static<typeof AccountIdSchema>

export const BudgetNameSchema = Type.String({
  ref: 'BudgetName',
  pattern: '[^:\\\\]+',
  minLength: 1,
  maxLength: 100,
  description:
    ' A string that represents the budget name. The ":" and "\\" characters aren\'t allowed.',
})

export type BudgetName = Static<typeof BudgetNameSchema>

export const NumericValueSchema = Type.String({
  ref: 'NumericValue',
  pattern: '([0-9]*\\.)?[0-9]+',
  minLength: 1,
  maxLength: 2147483647,
  description: ' A string that represents a numeric value.',
})

export type NumericValue = Static<typeof NumericValueSchema>

export const UnitValueSchema = Type.String({
  ref: 'UnitValue',
  pattern: '.*',
  minLength: 1,
  maxLength: 2147483647,
  description: " A string that represents the spend unit of a budget. It can't be null or empty.",
})

export type UnitValue = Static<typeof UnitValueSchema>

export const SpendSchema = Type.Object(
  {
    Amount: Type.Intersect([
      NumericValueSchema,
      Type.Any({
        description:
          "The cost or usage amount that's associated with a budget forecast, actual spend, or budget threshold.",
      }),
    ]),
    Unit: Type.Intersect([
      UnitValueSchema,
      Type.Any({
        description:
          "The unit of measurement that's used for the budget forecast, actual spend, or budget threshold, such as USD or GBP.",
      }),
    ]),
  },
  {
    ref: 'Spend',
    description:
      "<p>The amount of cost or usage that's measured for a budget.</p> <p>For example, a <code>Spend</code> for <code>3 GB</code> of S3 usage has the following parameters:</p> <ul> <li> <p>An <code>Amount</code> of <code>3</code> </p> </li> <li> <p>A <code>unit</code> of <code>GB</code> </p> </li> </ul>",
  },
)

export type Spend = Static<typeof SpendSchema>

export const PlannedBudgetLimitsSchema = Type.Record(Type.String(), SpendSchema, {
  ref: 'PlannedBudgetLimits',
})

export type PlannedBudgetLimits = Static<typeof PlannedBudgetLimitsSchema>

export const DimensionValueSchema = Type.String({
  ref: 'DimensionValue',
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 2147483647,
})

export type DimensionValue = Static<typeof DimensionValueSchema>

export const DimensionValuesSchema = Type.Array(DimensionValueSchema, { ref: 'DimensionValues' })

export type DimensionValues = Static<typeof DimensionValuesSchema>

export const CostFiltersSchema = Type.Record(Type.String(), DimensionValuesSchema, {
  ref: 'CostFilters',
  description: ' A map that represents the cost filters that are applied to the budget.',
})

export type CostFilters = Static<typeof CostFiltersSchema>

export const NullableBooleanSchema = Type.Boolean({ ref: 'NullableBoolean' })

export type NullableBoolean = Static<typeof NullableBooleanSchema>

export const CostTypesSchema = Type.Object(
  {
    IncludeTax: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget includes taxes.</p> <p>The default value is <code>true</code>.</p>',
        }),
      ]),
    ),
    IncludeSubscription: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget includes subscriptions.</p> <p>The default value is <code>true</code>.</p>',
        }),
      ]),
    ),
    UseBlended: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget uses a blended rate.</p> <p>The default value is <code>false</code>.</p>',
        }),
      ]),
    ),
    IncludeRefund: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget includes refunds.</p> <p>The default value is <code>true</code>.</p>',
        }),
      ]),
    ),
    IncludeCredit: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget includes credits.</p> <p>The default value is <code>true</code>.</p>',
        }),
      ]),
    ),
    IncludeUpfront: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget includes upfront RI costs.</p> <p>The default value is <code>true</code>.</p>',
        }),
      ]),
    ),
    IncludeRecurring: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget includes recurring fees such as monthly RI fees.</p> <p>The default value is <code>true</code>.</p>',
        }),
      ]),
    ),
    IncludeOtherSubscription: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget includes non-RI subscription costs.</p> <p>The default value is <code>true</code>.</p>',
        }),
      ]),
    ),
    IncludeSupport: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget includes support subscription fees.</p> <p>The default value is <code>true</code>.</p>',
        }),
      ]),
    ),
    IncludeDiscount: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget includes discounts.</p> <p>The default value is <code>true</code>.</p>',
        }),
      ]),
    ),
    UseAmortized: Type.Optional(
      Type.Intersect([
        NullableBooleanSchema,
        Type.Any({
          description:
            '<p>Specifies whether a budget uses the amortized rate.</p> <p>The default value is <code>false</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CostTypes',
    description:
      "<p>The types of cost that are included in a <code>COST</code> budget, such as tax and subscriptions.</p> <p> <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, and <code>SAVINGS_PLANS_COVERAGE</code> budgets don't have <code>CostTypes</code>.</p>",
  },
)

export type CostTypes = Static<typeof CostTypesSchema>

export const TimeUnitSchema = Type.Union(
  [
    Type.Literal('DAILY'),
    Type.Literal('MONTHLY'),
    Type.Literal('QUARTERLY'),
    Type.Literal('ANNUALLY'),
  ],
  { ref: 'TimeUnit', description: ' The time unit of the budget, such as MONTHLY or QUARTERLY.' },
)

export type TimeUnit = Static<typeof TimeUnitSchema>

export const GenericTimestampSchema = Type.String({
  ref: 'GenericTimestamp',
  format: 'date-time',
  description: " A generic time stamp. In Java, it's transformed to a <code>Date</code> object.",
})

export type GenericTimestamp = Static<typeof GenericTimestampSchema>

export const TimePeriodSchema = Type.Object(
  {
    Start: Type.Optional(
      Type.Intersect([
        GenericTimestampSchema,
        Type.Any({
          description:
            "<p>The start date for a budget. If you created your budget and didn't specify a start date, Amazon Web Services defaults to the start of your chosen time period (DAILY, MONTHLY, QUARTERLY, or ANNUALLY). For example, if you created your budget on January 24, 2018, chose <code>DAILY</code>, and didn't set a start date, Amazon Web Services set your start date to <code>01/24/18 00:00 UTC</code>. If you chose <code>MONTHLY</code>, Amazon Web Services set your start date to <code>01/01/18 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API.</p> <p>You can change your start date with the <code>UpdateBudget</code> operation.</p>",
        }),
      ]),
    ),
    End: Type.Optional(
      Type.Intersect([
        GenericTimestampSchema,
        Type.Any({
          description:
            "<p>The end date for a budget. If you didn't specify an end date, Amazon Web Services set your end date to <code>06/15/87 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API.</p> <p>After the end date, Amazon Web Services deletes the budget and all the associated notifications and subscribers. You can change your end date with the <code>UpdateBudget</code> operation.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'TimePeriod',
    description:
      "The period of time that's covered by a budget. The period has a start date and an end date. The start date must come before the end date. There are no restrictions on the end date. ",
  },
)

export type TimePeriod = Static<typeof TimePeriodSchema>

export const CalculatedSpendSchema = Type.Object(
  {
    ActualSpend: Type.Intersect([
      SpendSchema,
      Type.Any({
        description: 'The amount of cost, usage, RI units, or Savings Plans units that you used.',
      }),
    ]),
    ForecastedSpend: Type.Optional(
      Type.Intersect([
        SpendSchema,
        Type.Any({
          description:
            "The amount of cost, usage, RI units, or Savings Plans units that you're forecasted to use.",
        }),
      ]),
    ),
  },
  {
    ref: 'CalculatedSpend',
    description:
      "<p>The spend objects that are associated with this budget. The <code>actualSpend</code> tracks how much you've used, cost, usage, RI units, or Savings Plans units and the <code>forecastedSpend</code> tracks how much that you're predicted to spend based on your historical usage profile.</p> <p>For example, if it's the 20th of the month and you have spent <code>50</code> dollars on Amazon EC2, your <code>actualSpend</code> is <code>50 USD</code>, and your <code>forecastedSpend</code> is <code>75 USD</code>.</p>",
  },
)

export type CalculatedSpend = Static<typeof CalculatedSpendSchema>

export const BudgetTypeSchema = Type.Union(
  [
    Type.Literal('USAGE'),
    Type.Literal('COST'),
    Type.Literal('RI_UTILIZATION'),
    Type.Literal('RI_COVERAGE'),
    Type.Literal('SAVINGS_PLANS_UTILIZATION'),
    Type.Literal('SAVINGS_PLANS_COVERAGE'),
  ],
  {
    ref: 'BudgetType',
    description:
      '<p> The type of a budget. It must be one of the following types: </p> <p> <code>COST</code>, <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, or <code>SAVINGS_PLANS_COVERAGE</code>.</p>',
  },
)

export type BudgetType = Static<typeof BudgetTypeSchema>

export const AutoAdjustTypeSchema = Type.Union(
  [Type.Literal('HISTORICAL'), Type.Literal('FORECAST')],
  { ref: 'AutoAdjustType' },
)

export type AutoAdjustType = Static<typeof AutoAdjustTypeSchema>

export const AdjustmentPeriodSchema = Type.Integer({
  ref: 'AdjustmentPeriod',
  minimum: 1,
  maximum: 60,
})

export type AdjustmentPeriod = Static<typeof AdjustmentPeriodSchema>

export const HistoricalOptionsSchema = Type.Object(
  {
    BudgetAdjustmentPeriod: Type.Intersect([
      AdjustmentPeriodSchema,
      Type.Any({
        description:
          '<p>The number of budget periods included in the moving-average calculation that determines your auto-adjusted budget amount. The maximum value depends on the <code>TimeUnit</code> granularity of the budget:</p> <ul> <li> <p>For the <code>DAILY</code> granularity, the maximum value is <code>60</code>.</p> </li> <li> <p>For the <code>MONTHLY</code> granularity, the maximum value is <code>12</code>.</p> </li> <li> <p>For the <code>QUARTERLY</code> granularity, the maximum value is <code>4</code>.</p> </li> <li> <p>For the <code>ANNUALLY</code> granularity, the maximum value is <code>1</code>.</p> </li> </ul>',
      }),
    ]),
    LookBackAvailablePeriods: Type.Optional(
      Type.Intersect([
        AdjustmentPeriodSchema,
        Type.Any({
          description:
            '<p>The integer that describes how many budget periods in your <code>BudgetAdjustmentPeriod</code> are included in the calculation of your current <code>BudgetLimit</code>. If the first budget period in your <code>BudgetAdjustmentPeriod</code> has no cost data, then that budget period isn’t included in the average that determines your budget limit. </p> <p>For example, if you set <code>BudgetAdjustmentPeriod</code> as <code>4</code> quarters, but your account had no cost data in the first quarter, then only the last three quarters are included in the calculation. In this scenario, <code>LookBackAvailablePeriods</code> returns <code>3</code>. </p> <p>You can’t set your own <code>LookBackAvailablePeriods</code>. The value is automatically calculated from the <code>BudgetAdjustmentPeriod</code> and your historical cost data.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'HistoricalOptions',
    description:
      'The parameters that define or describe the historical data that your auto-adjusting budget is based on.',
  },
)

export type HistoricalOptions = Static<typeof HistoricalOptionsSchema>

export const AutoAdjustDataSchema = Type.Object(
  {
    AutoAdjustType: Type.Intersect([
      AutoAdjustTypeSchema,
      Type.Any({
        description:
          'The string that defines whether your budget auto-adjusts based on historical or forecasted data.',
      }),
    ]),
    HistoricalOptions: Type.Optional(
      Type.Intersect([
        HistoricalOptionsSchema,
        Type.Any({
          description:
            'The parameters that define or describe the historical data that your auto-adjusting budget is based on.',
        }),
      ]),
    ),
    LastAutoAdjustTime: Type.Optional(
      Type.Intersect([
        GenericTimestampSchema,
        Type.Any({ description: 'The last time that your budget was auto-adjusted.' }),
      ]),
    ),
  },
  {
    ref: 'AutoAdjustData',
    description: 'The parameters that determine the budget amount for an auto-adjusting budget.',
  },
)

export type AutoAdjustData = Static<typeof AutoAdjustDataSchema>

export const BudgetSchema = Type.Object(
  {
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({
        description:
          "The name of a budget. The name must be unique within an account. The <code>:</code> and <code>\\</code> characters aren't allowed in <code>BudgetName</code>.",
      }),
    ]),
    BudgetLimit: Type.Optional(
      Type.Intersect([
        SpendSchema,
        Type.Any({
          description:
            "<p>The total amount of cost, usage, RI utilization, RI coverage, Savings Plans utilization, or Savings Plans coverage that you want to track with your budget.</p> <p> <code>BudgetLimit</code> is required for cost or usage budgets, but optional for RI or Savings Plans utilization or coverage budgets. RI and Savings Plans utilization or coverage budgets default to <code>100</code>. This is the only valid value for RI or Savings Plans utilization or coverage budgets. You can't use <code>BudgetLimit</code> with <code>PlannedBudgetLimits</code> for <code>CreateBudget</code> and <code>UpdateBudget</code> actions. </p>",
        }),
      ]),
    ),
    PlannedBudgetLimits: Type.Optional(
      Type.Intersect([
        PlannedBudgetLimitsSchema,
        Type.Any({
          description:
            "<p>A map containing multiple <code>BudgetLimit</code>, including current or future limits.</p> <p> <code>PlannedBudgetLimits</code> is available for cost or usage budget and supports both monthly and quarterly <code>TimeUnit</code>. </p> <p>For monthly budgets, provide 12 months of <code>PlannedBudgetLimits</code> values. This must start from the current month and include the next 11 months. The <code>key</code> is the start of the month, <code>UTC</code> in epoch seconds. </p> <p>For quarterly budgets, provide four quarters of <code>PlannedBudgetLimits</code> value entries in standard calendar quarter increments. This must start from the current quarter and include the next three quarters. The <code>key</code> is the start of the quarter, <code>UTC</code> in epoch seconds. </p> <p>If the planned budget expires before 12 months for monthly or four quarters for quarterly, provide the <code>PlannedBudgetLimits</code> values only for the remaining periods.</p> <p>If the budget begins at a date in the future, provide <code>PlannedBudgetLimits</code> values from the start date of the budget. </p> <p>After all of the <code>BudgetLimit</code> values in <code>PlannedBudgetLimits</code> are used, the budget continues to use the last limit as the <code>BudgetLimit</code>. At that point, the planned budget provides the same experience as a fixed budget. </p> <p> <code>DescribeBudget</code> and <code>DescribeBudgets</code> response along with <code>PlannedBudgetLimits</code> also contain <code>BudgetLimit</code> representing the current month or quarter limit present in <code>PlannedBudgetLimits</code>. This only applies to budgets that are created with <code>PlannedBudgetLimits</code>. Budgets that are created without <code>PlannedBudgetLimits</code> only contain <code>BudgetLimit</code>. They don't contain <code>PlannedBudgetLimits</code>.</p>",
        }),
      ]),
    ),
    CostFilters: Type.Optional(
      Type.Intersect([
        CostFiltersSchema,
        Type.Any({
          description:
            '<p>The cost filters, such as <code>Region</code>, <code>Service</code>, <code>member account</code>, <code>Tag</code>, or <code>Cost Category</code>, that are applied to a budget.</p> <p>Amazon Web Services Budgets supports the following services as a <code>Service</code> filter for RI budgets:</p> <ul> <li> <p>Amazon EC2</p> </li> <li> <p>Amazon Redshift</p> </li> <li> <p>Amazon Relational Database Service</p> </li> <li> <p>Amazon ElastiCache</p> </li> <li> <p>Amazon OpenSearch Service</p> </li> </ul>',
        }),
      ]),
    ),
    CostTypes: Type.Optional(
      Type.Intersect([
        CostTypesSchema,
        Type.Any({
          description:
            '<p>The types of costs that are included in this <code>COST</code> budget.</p> <p> <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, and <code>SAVINGS_PLANS_COVERAGE</code> budgets do not have <code>CostTypes</code>.</p>',
        }),
      ]),
    ),
    TimeUnit: Type.Intersect([
      TimeUnitSchema,
      Type.Any({
        description: 'The length of time until a budget resets the actual and forecasted spend.',
      }),
    ]),
    TimePeriod: Type.Optional(
      Type.Intersect([
        TimePeriodSchema,
        Type.Any({
          description:
            "<p>The period of time that's covered by a budget. You setthe start date and end date. The start date must come before the end date. The end date must come before <code>06/15/87 00:00 UTC</code>. </p> <p>If you create your budget and don't specify a start date, Amazon Web Services defaults to the start of your chosen time period (DAILY, MONTHLY, QUARTERLY, or ANNUALLY). For example, if you created your budget on January 24, 2018, chose <code>DAILY</code>, and didn't set a start date, Amazon Web Services set your start date to <code>01/24/18 00:00 UTC</code>. If you chose <code>MONTHLY</code>, Amazon Web Services set your start date to <code>01/01/18 00:00 UTC</code>. If you didn't specify an end date, Amazon Web Services set your end date to <code>06/15/87 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API. </p> <p>You can change either date with the <code>UpdateBudget</code> operation.</p> <p>After the end date, Amazon Web Services deletes the budget and all the associated notifications and subscribers.</p>",
        }),
      ]),
    ),
    CalculatedSpend: Type.Optional(
      Type.Intersect([
        CalculatedSpendSchema,
        Type.Any({
          description: 'The actual and forecasted cost or usage that the budget tracks.',
        }),
      ]),
    ),
    BudgetType: Type.Intersect([
      BudgetTypeSchema,
      Type.Any({
        description:
          'Specifies whether this budget tracks costs, usage, RI utilization, RI coverage, Savings Plans utilization, or Savings Plans coverage.',
      }),
    ]),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        GenericTimestampSchema,
        Type.Any({ description: 'The last time that you updated this budget.' }),
      ]),
    ),
    AutoAdjustData: Type.Optional(
      Type.Intersect([
        AutoAdjustDataSchema,
        Type.Any({
          description:
            'The parameters that determine the budget amount for an auto-adjusting budget.',
        }),
      ]),
    ),
  },
  {
    ref: 'Budget',
    description:
      '<p>Represents the output of the <code>CreateBudget</code> operation. The content consists of the detailed metadata and data file information, and the current status of the <code>budget</code> object.</p> <p>This is the Amazon Resource Name (ARN) pattern for a budget: </p> <p> <code>arn:aws:budgets::AccountId:budget/budgetName</code> </p>',
  },
)

export type Budget = Static<typeof BudgetSchema>

export const NotificationTypeSchema = Type.Union(
  [Type.Literal('ACTUAL'), Type.Literal('FORECASTED')],
  {
    ref: 'NotificationType',
    description: ' The type of a notification. It must be ACTUAL or FORECASTED.',
  },
)

export type NotificationType = Static<typeof NotificationTypeSchema>

export const ComparisonOperatorSchema = Type.Union(
  [Type.Literal('GREATER_THAN'), Type.Literal('LESS_THAN'), Type.Literal('EQUAL_TO')],
  {
    ref: 'ComparisonOperator',
    description:
      '<p> The comparison operator of a notification. Currently, the service supports the following operators:</p> <p> <code>GREATER_THAN</code>, <code>LESS_THAN</code>, <code>EQUAL_TO</code> </p>',
  },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const NotificationThresholdSchema = Type.Number({
  ref: 'NotificationThreshold',
  minimum: 0,
  maximum: 15000000000000,
  description: ' The threshold of a notification.',
})

export type NotificationThreshold = Static<typeof NotificationThresholdSchema>

export const ThresholdTypeSchema = Type.Union(
  [Type.Literal('PERCENTAGE'), Type.Literal('ABSOLUTE_VALUE')],
  { ref: 'ThresholdType', description: ' The type of threshold for a notification.' },
)

export type ThresholdType = Static<typeof ThresholdTypeSchema>

export const NotificationStateSchema = Type.Union([Type.Literal('OK'), Type.Literal('ALARM')], {
  ref: 'NotificationState',
})

export type NotificationState = Static<typeof NotificationStateSchema>

export const NotificationSchema = Type.Object(
  {
    NotificationType: Type.Intersect([
      NotificationTypeSchema,
      Type.Any({
        description:
          "Specifies whether the notification is for how much you have spent (<code>ACTUAL</code>) or for how much that you're forecasted to spend (<code>FORECASTED</code>).",
      }),
    ]),
    ComparisonOperator: Type.Intersect([
      ComparisonOperatorSchema,
      Type.Any({ description: "The comparison that's used for this notification." }),
    ]),
    Threshold: Type.Intersect([
      NotificationThresholdSchema,
      Type.Any({
        description:
          "The threshold that's associated with a notification. Thresholds are always a percentage, and many customers find value being alerted between 50% - 200% of the budgeted amount. The maximum limit for your threshold is 1,000,000% above the budgeted amount.",
      }),
    ]),
    ThresholdType: Type.Optional(
      Type.Intersect([
        ThresholdTypeSchema,
        Type.Any({
          description:
            'The type of threshold for a notification. For <code>ABSOLUTE_VALUE</code> thresholds, Amazon Web Services notifies you when you go over or are forecasted to go over your total cost threshold. For <code>PERCENTAGE</code> thresholds, Amazon Web Services notifies you when you go over or are forecasted to go over a certain percentage of your forecasted spend. For example, if you have a budget for 200 dollars and you have a <code>PERCENTAGE</code> threshold of 80%, Amazon Web Services notifies you when you go over 160 dollars.',
        }),
      ]),
    ),
    NotificationState: Type.Optional(
      Type.Intersect([
        NotificationStateSchema,
        Type.Any({
          description:
            'Specifies whether this notification is in alarm. If a budget notification is in the <code>ALARM</code> state, you passed the set threshold for the budget.',
        }),
      ]),
    ),
  },
  {
    ref: 'Notification',
    description:
      "<p>A notification that's associated with a budget. A budget can have up to ten notifications. </p> <p>Each notification must have at least one subscriber. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.</p> <p>For example, if you have a budget for 200 dollars and you want to be notified when you go over 160 dollars, create a notification with the following parameters:</p> <ul> <li> <p>A notificationType of <code>ACTUAL</code> </p> </li> <li> <p>A <code>thresholdType</code> of <code>PERCENTAGE</code> </p> </li> <li> <p>A <code>comparisonOperator</code> of <code>GREATER_THAN</code> </p> </li> <li> <p>A notification <code>threshold</code> of <code>80</code> </p> </li> </ul>",
  },
)

export type Notification = Static<typeof NotificationSchema>

export const SubscriptionTypeSchema = Type.Union([Type.Literal('SNS'), Type.Literal('EMAIL')], {
  ref: 'SubscriptionType',
  description: ' The subscription type of the subscriber. It can be SMS or EMAIL.',
})

export type SubscriptionType = Static<typeof SubscriptionTypeSchema>

export const SubscriberAddressSchema = Type.String({
  ref: 'SubscriberAddress',
  pattern: '(.*[\\n\\r\\t\\f\\ ]?)*',
  minLength: 1,
  maxLength: 2147483647,
  description:
    " A string that contains an email address or SNS topic for the subscriber's address.",
})

export type SubscriberAddress = Static<typeof SubscriberAddressSchema>

export const SubscriberSchema = Type.Object(
  {
    SubscriptionType: Type.Intersect([
      SubscriptionTypeSchema,
      Type.Any({
        description: 'The type of notification that Amazon Web Services sends to a subscriber.',
      }),
    ]),
    Address: Type.Intersect([
      SubscriberAddressSchema,
      Type.Any({
        description:
          "<p>The address that Amazon Web Services sends budget notifications to, either an SNS topic or an email.</p> <p>When you create a subscriber, the value of <code>Address</code> can't contain line breaks.</p>",
      }),
    ]),
  },
  {
    ref: 'Subscriber',
    description:
      '<p>The subscriber to a budget notification. The subscriber consists of a subscription type and either an Amazon SNS topic or an email address.</p> <p>For example, an email subscriber has the following parameters:</p> <ul> <li> <p>A <code>subscriptionType</code> of <code>EMAIL</code> </p> </li> <li> <p>An <code>address</code> of <code>example@example.com</code> </p> </li> </ul>',
  },
)

export type Subscriber = Static<typeof SubscriberSchema>

export const SubscribersSchema = Type.Array(SubscriberSchema, {
  ref: 'Subscribers',
  minItems: 1,
  maxItems: 11,
  description: ' A list of subscribers.',
})

export type Subscribers = Static<typeof SubscribersSchema>

export const NotificationWithSubscribersSchema = Type.Object(
  {
    Notification: Type.Intersect([
      NotificationSchema,
      Type.Any({ description: "The notification that's associated with a budget." }),
    ]),
    Subscribers: Type.Intersect([
      SubscribersSchema,
      Type.Any({ description: 'A list of subscribers who are subscribed to this notification.' }),
    ]),
  },
  {
    ref: 'NotificationWithSubscribers',
    description:
      'A notification with subscribers. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.',
  },
)

export type NotificationWithSubscribers = Static<typeof NotificationWithSubscribersSchema>

export const NotificationWithSubscribersListSchema = Type.Array(NotificationWithSubscribersSchema, {
  ref: 'NotificationWithSubscribersList',
  maxItems: 10,
  description: ' A list of notifications, each with a list of subscribers.',
})

export type NotificationWithSubscribersList = Static<typeof NotificationWithSubscribersListSchema>

export const CreateBudgetRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({ description: 'The <code>accountId</code> that is associated with the budget.' }),
    ]),
    Budget: Type.Intersect([
      BudgetSchema,
      Type.Any({ description: 'The budget object that you want to create.' }),
    ]),
    NotificationsWithSubscribers: Type.Optional(
      Type.Intersect([
        NotificationWithSubscribersListSchema,
        Type.Any({
          description:
            'A notification that you want to associate with a budget. A budget can have up to five notifications, and each notification can have one SNS subscriber and up to 10 email subscribers. If you include notifications and subscribers in your <code>CreateBudget</code> call, Amazon Web Services creates the notifications and subscribers for you.',
        }),
      ]),
    ),
  },
  { ref: 'CreateBudgetRequest', description: ' Request of CreateBudget ' },
)

export type CreateBudgetRequest = Static<typeof CreateBudgetRequestSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const InternalErrorExceptionSchema = Type.Any({ ref: 'InternalErrorException' })

export type InternalErrorException = Static<typeof InternalErrorExceptionSchema>

export const CreationLimitExceededExceptionSchema = Type.Any({
  ref: 'CreationLimitExceededException',
})

export type CreationLimitExceededException = Static<typeof CreationLimitExceededExceptionSchema>

export const DuplicateRecordExceptionSchema = Type.Any({ ref: 'DuplicateRecordException' })

export type DuplicateRecordException = Static<typeof DuplicateRecordExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ActionIdSchema = Type.String({
  ref: 'ActionId',
  pattern: '^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type ActionId = Static<typeof ActionIdSchema>

export const CreateBudgetActionResponseSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: Type.Intersect([
      ActionIdSchema,
      Type.Any({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
    ]),
  },
  { ref: 'CreateBudgetActionResponse' },
)

export type CreateBudgetActionResponse = Static<typeof CreateBudgetActionResponseSchema>

export const ActionTypeSchema = Type.Union(
  [
    Type.Literal('APPLY_IAM_POLICY'),
    Type.Literal('APPLY_SCP_POLICY'),
    Type.Literal('RUN_SSM_DOCUMENTS'),
  ],
  { ref: 'ActionType' },
)

export type ActionType = Static<typeof ActionTypeSchema>

export const ActionThresholdSchema = Type.Object(
  { ActionThresholdValue: NotificationThresholdSchema, ActionThresholdType: ThresholdTypeSchema },
  { ref: 'ActionThreshold', description: 'The trigger threshold of the action. ' },
)

export type ActionThreshold = Static<typeof ActionThresholdSchema>

export const PolicyArnSchema = Type.String({
  ref: 'PolicyArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::(\\d{12}|aws):policy(\\u002F[\\u0021-\\u007F]+\\u002F|\\u002F)[\\w+=,.@-]+$',
  minLength: 25,
  maxLength: 684,
})

export type PolicyArn = Static<typeof PolicyArnSchema>

export const RoleSchema = Type.String({
  ref: 'Role',
  pattern: '^([\\u0021-\\u007F]+\\u002F)?[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 576,
})

export type Role = Static<typeof RoleSchema>

export const RolesSchema = Type.Array(RoleSchema, { ref: 'Roles', minItems: 1, maxItems: 100 })

export type Roles = Static<typeof RolesSchema>

export const GroupSchema = Type.String({
  ref: 'Group',
  pattern: '^([\\u0021-\\u007F]+\\u002F)?[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 640,
})

export type Group = Static<typeof GroupSchema>

export const GroupsSchema = Type.Array(GroupSchema, { ref: 'Groups', minItems: 1, maxItems: 100 })

export type Groups = Static<typeof GroupsSchema>

export const UserSchema = Type.String({
  ref: 'User',
  pattern: '^([\\u0021-\\u007F]+\\u002F)?[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 576,
})

export type User = Static<typeof UserSchema>

export const UsersSchema = Type.Array(UserSchema, { ref: 'Users', minItems: 1, maxItems: 100 })

export type Users = Static<typeof UsersSchema>

export const IamActionDefinitionSchema = Type.Object(
  {
    PolicyArn: Type.Intersect([
      PolicyArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the policy to be attached. ' }),
    ]),
    Roles: Type.Optional(
      Type.Intersect([
        RolesSchema,
        Type.Any({
          description: 'A list of roles to be attached. There must be at least one role. ',
        }),
      ]),
    ),
    Groups: Type.Optional(
      Type.Intersect([
        GroupsSchema,
        Type.Any({
          description: 'A list of groups to be attached. There must be at least one group. ',
        }),
      ]),
    ),
    Users: Type.Optional(
      Type.Intersect([
        UsersSchema,
        Type.Any({
          description: 'A list of users to be attached. There must be at least one user. ',
        }),
      ]),
    ),
  },
  {
    ref: 'IamActionDefinition',
    description: 'The Identity and Access Management (IAM) action definition details. ',
  },
)

export type IamActionDefinition = Static<typeof IamActionDefinitionSchema>

export const PolicyIdSchema = Type.String({
  ref: 'PolicyId',
  pattern: '^p-[0-9a-zA-Z_]{8,128}$',
  minLength: 10,
  maxLength: 130,
})

export type PolicyId = Static<typeof PolicyIdSchema>

export const TargetIdSchema = Type.String({
  ref: 'TargetId',
  pattern: '^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)|(\\d{12})',
  minLength: 12,
  maxLength: 68,
})

export type TargetId = Static<typeof TargetIdSchema>

export const TargetIdsSchema = Type.Array(TargetIdSchema, {
  ref: 'TargetIds',
  minItems: 1,
  maxItems: 100,
})

export type TargetIds = Static<typeof TargetIdsSchema>

export const ScpActionDefinitionSchema = Type.Object(
  {
    PolicyId: Type.Intersect([
      PolicyIdSchema,
      Type.Any({ description: 'The policy ID attached. ' }),
    ]),
    TargetIds: Type.Intersect([
      TargetIdsSchema,
      Type.Any({ description: 'A list of target IDs. ' }),
    ]),
  },
  {
    ref: 'ScpActionDefinition',
    description: 'The service control policies (SCP) action definition details. ',
  },
)

export type ScpActionDefinition = Static<typeof ScpActionDefinitionSchema>

export const ActionSubTypeSchema = Type.Union(
  [Type.Literal('STOP_EC2_INSTANCES'), Type.Literal('STOP_RDS_INSTANCES')],
  { ref: 'ActionSubType' },
)

export type ActionSubType = Static<typeof ActionSubTypeSchema>

export const RegionSchema = Type.String({
  ref: 'Region',
  pattern: '^\\w{2}-\\w+(-\\w+)?-\\d$',
  minLength: 9,
  maxLength: 20,
})

export type Region = Static<typeof RegionSchema>

export const InstanceIdSchema = Type.String({
  ref: 'InstanceId',
  pattern: '^i-(\\w{8}|\\w{17})$|^[a-zA-Z]([\\w-]{0,61}\\w)?$',
  minLength: 1,
  maxLength: 63,
})

export type InstanceId = Static<typeof InstanceIdSchema>

export const InstanceIdsSchema = Type.Array(InstanceIdSchema, {
  ref: 'InstanceIds',
  minItems: 1,
  maxItems: 100,
})

export type InstanceIds = Static<typeof InstanceIdsSchema>

export const SsmActionDefinitionSchema = Type.Object(
  {
    ActionSubType: Type.Intersect([
      ActionSubTypeSchema,
      Type.Any({ description: 'The action subType. ' }),
    ]),
    Region: Type.Intersect([
      RegionSchema,
      Type.Any({ description: 'The Region to run the SSM document. ' }),
    ]),
    InstanceIds: Type.Intersect([
      InstanceIdsSchema,
      Type.Any({ description: 'The EC2 and RDS instance IDs. ' }),
    ]),
  },
  {
    ref: 'SsmActionDefinition',
    description: 'The Amazon Web Services Systems Manager (SSM) action definition details. ',
  },
)

export type SsmActionDefinition = Static<typeof SsmActionDefinitionSchema>

export const DefinitionSchema = Type.Object(
  {
    IamActionDefinition: Type.Optional(
      Type.Intersect([
        IamActionDefinitionSchema,
        Type.Any({
          description: 'The Identity and Access Management (IAM) action definition details. ',
        }),
      ]),
    ),
    ScpActionDefinition: Type.Optional(
      Type.Intersect([
        ScpActionDefinitionSchema,
        Type.Any({
          description: 'The service control policies (SCPs) action definition details. ',
        }),
      ]),
    ),
    SsmActionDefinition: Type.Optional(
      Type.Intersect([
        SsmActionDefinitionSchema,
        Type.Any({
          description: 'The Amazon Web Services Systems Manager (SSM) action definition details. ',
        }),
      ]),
    ),
  },
  { ref: 'Definition', description: 'Specifies all of the type-specific parameters. ' },
)

export type Definition = Static<typeof DefinitionSchema>

export const RoleArnSchema = Type.String({
  ref: 'RoleArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::\\d{12}:role(\\u002F[\\u0021-\\u007F]+\\u002F|\\u002F)[\\w+=,.@-]+$',
  minLength: 32,
  maxLength: 618,
})

export type RoleArn = Static<typeof RoleArnSchema>

export const ApprovalModelSchema = Type.Union([Type.Literal('AUTOMATIC'), Type.Literal('MANUAL')], {
  ref: 'ApprovalModel',
})

export type ApprovalModel = Static<typeof ApprovalModelSchema>

export const CreateBudgetActionRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    NotificationType: NotificationTypeSchema,
    ActionType: Type.Intersect([
      ActionTypeSchema,
      Type.Any({
        description:
          ' The type of action. This defines the type of tasks that can be carried out by this action. This field also determines the format for definition. ',
      }),
    ]),
    ActionThreshold: ActionThresholdSchema,
    Definition: DefinitionSchema,
    ExecutionRoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          ' The role passed for action execution and reversion. Roles and actions must be in the same account. ',
      }),
    ]),
    ApprovalModel: Type.Intersect([
      ApprovalModelSchema,
      Type.Any({
        description: ' This specifies if the action needs manual or automatic approval. ',
      }),
    ]),
    Subscribers: SubscribersSchema,
  },
  { ref: 'CreateBudgetActionRequest' },
)

export type CreateBudgetActionRequest = Static<typeof CreateBudgetActionRequestSchema>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const CreateNotificationResponseSchema = Type.Object(
  {},
  { ref: 'CreateNotificationResponse', description: ' Response of CreateNotification ' },
)

export type CreateNotificationResponse = Static<typeof CreateNotificationResponseSchema>

export const CreateNotificationRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget that you want to create a notification for.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({
        description:
          'The name of the budget that you want Amazon Web Services to notify you about. Budget names must be unique within an account.',
      }),
    ]),
    Notification: Type.Intersect([
      NotificationSchema,
      Type.Any({ description: 'The notification that you want to create.' }),
    ]),
    Subscribers: Type.Intersect([
      SubscribersSchema,
      Type.Any({
        description:
          'A list of subscribers that you want to associate with the notification. Each notification can have one SNS subscriber and up to 10 email subscribers.',
      }),
    ]),
  },
  { ref: 'CreateNotificationRequest', description: ' Request of CreateNotification ' },
)

export type CreateNotificationRequest = Static<typeof CreateNotificationRequestSchema>

export const CreateSubscriberResponseSchema = Type.Object(
  {},
  { ref: 'CreateSubscriberResponse', description: ' Response of CreateSubscriber ' },
)

export type CreateSubscriberResponse = Static<typeof CreateSubscriberResponseSchema>

export const CreateSubscriberRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget that you want to create a subscriber for.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({
        description:
          'The name of the budget that you want to subscribe to. Budget names must be unique within an account.',
      }),
    ]),
    Notification: Type.Intersect([
      NotificationSchema,
      Type.Any({ description: 'The notification that you want to create a subscriber for.' }),
    ]),
    Subscriber: Type.Intersect([
      SubscriberSchema,
      Type.Any({
        description: 'The subscriber that you want to associate with a budget notification.',
      }),
    ]),
  },
  { ref: 'CreateSubscriberRequest', description: ' Request of CreateSubscriber ' },
)

export type CreateSubscriberRequest = Static<typeof CreateSubscriberRequestSchema>

export const DeleteBudgetResponseSchema = Type.Object(
  {},
  { ref: 'DeleteBudgetResponse', description: ' Response of DeleteBudget ' },
)

export type DeleteBudgetResponse = Static<typeof DeleteBudgetResponseSchema>

export const DeleteBudgetRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget that you want to delete.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({ description: 'The name of the budget that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteBudgetRequest', description: ' Request of DeleteBudget ' },
)

export type DeleteBudgetRequest = Static<typeof DeleteBudgetRequestSchema>

export const ActionStatusSchema = Type.Union(
  [
    Type.Literal('STANDBY'),
    Type.Literal('PENDING'),
    Type.Literal('EXECUTION_IN_PROGRESS'),
    Type.Literal('EXECUTION_SUCCESS'),
    Type.Literal('EXECUTION_FAILURE'),
    Type.Literal('REVERSE_IN_PROGRESS'),
    Type.Literal('REVERSE_SUCCESS'),
    Type.Literal('REVERSE_FAILURE'),
    Type.Literal('RESET_IN_PROGRESS'),
    Type.Literal('RESET_FAILURE'),
  ],
  { ref: 'ActionStatus' },
)

export type ActionStatus = Static<typeof ActionStatusSchema>

export const ActionSchema = Type.Object(
  {
    ActionId: Type.Intersect([
      ActionIdSchema,
      Type.Any({
        description: 'A system-generated universally unique identifier (UUID) for the action. ',
      }),
    ]),
    BudgetName: BudgetNameSchema,
    NotificationType: NotificationTypeSchema,
    ActionType: Type.Intersect([
      ActionTypeSchema,
      Type.Any({
        description:
          'The type of action. This defines the type of tasks that can be carried out by this action. This field also determines the format for definition. ',
      }),
    ]),
    ActionThreshold: Type.Intersect([
      ActionThresholdSchema,
      Type.Any({ description: 'The trigger threshold of the action. ' }),
    ]),
    Definition: Type.Intersect([
      DefinitionSchema,
      Type.Any({ description: 'Where you specify all of the type-specific parameters. ' }),
    ]),
    ExecutionRoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The role passed for action execution and reversion. Roles and actions must be in the same account. ',
      }),
    ]),
    ApprovalModel: Type.Intersect([
      ApprovalModelSchema,
      Type.Any({
        description: 'This specifies if the action needs manual or automatic approval. ',
      }),
    ]),
    Status: Type.Intersect([
      ActionStatusSchema,
      Type.Any({ description: 'The status of the action. ' }),
    ]),
    Subscribers: SubscribersSchema,
  },
  { ref: 'Action', description: 'A budget action resource. ' },
)

export type Action = Static<typeof ActionSchema>

export const DeleteBudgetActionResponseSchema = Type.Object(
  { AccountId: AccountIdSchema, BudgetName: BudgetNameSchema, Action: ActionSchema },
  { ref: 'DeleteBudgetActionResponse' },
)

export type DeleteBudgetActionResponse = Static<typeof DeleteBudgetActionResponseSchema>

export const DeleteBudgetActionRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: Type.Intersect([
      ActionIdSchema,
      Type.Any({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
    ]),
  },
  { ref: 'DeleteBudgetActionRequest' },
)

export type DeleteBudgetActionRequest = Static<typeof DeleteBudgetActionRequestSchema>

export const ResourceLockedExceptionSchema = Type.Any({ ref: 'ResourceLockedException' })

export type ResourceLockedException = Static<typeof ResourceLockedExceptionSchema>

export const DeleteNotificationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteNotificationResponse', description: ' Response of DeleteNotification ' },
)

export type DeleteNotificationResponse = Static<typeof DeleteNotificationResponseSchema>

export const DeleteNotificationRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget whose notification you want to delete.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({ description: 'The name of the budget whose notification you want to delete.' }),
    ]),
    Notification: Type.Intersect([
      NotificationSchema,
      Type.Any({ description: 'The notification that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteNotificationRequest', description: ' Request of DeleteNotification ' },
)

export type DeleteNotificationRequest = Static<typeof DeleteNotificationRequestSchema>

export const DeleteSubscriberResponseSchema = Type.Object(
  {},
  { ref: 'DeleteSubscriberResponse', description: ' Response of DeleteSubscriber ' },
)

export type DeleteSubscriberResponse = Static<typeof DeleteSubscriberResponseSchema>

export const DeleteSubscriberRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget whose subscriber you want to delete.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({ description: 'The name of the budget whose subscriber you want to delete.' }),
    ]),
    Notification: Type.Intersect([
      NotificationSchema,
      Type.Any({ description: 'The notification whose subscriber you want to delete.' }),
    ]),
    Subscriber: Type.Intersect([
      SubscriberSchema,
      Type.Any({ description: 'The subscriber that you want to delete.' }),
    ]),
  },
  { ref: 'DeleteSubscriberRequest', description: ' Request of DeleteSubscriber ' },
)

export type DeleteSubscriberRequest = Static<typeof DeleteSubscriberRequestSchema>

export const DescribeBudgetResponseSchema = Type.Object(
  {
    Budget: Type.Optional(
      Type.Intersect([BudgetSchema, Type.Any({ description: 'The description of the budget.' })]),
    ),
  },
  { ref: 'DescribeBudgetResponse', description: ' Response of DescribeBudget ' },
)

export type DescribeBudgetResponse = Static<typeof DescribeBudgetResponseSchema>

export const DescribeBudgetRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget that you want a description of.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({ description: 'The name of the budget that you want a description of.' }),
    ]),
  },
  { ref: 'DescribeBudgetRequest', description: ' Request of DescribeBudget ' },
)

export type DescribeBudgetRequest = Static<typeof DescribeBudgetRequestSchema>

export const DescribeBudgetActionResponseSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    Action: Type.Intersect([
      ActionSchema,
      Type.Any({ description: ' A budget action resource. ' }),
    ]),
  },
  { ref: 'DescribeBudgetActionResponse' },
)

export type DescribeBudgetActionResponse = Static<typeof DescribeBudgetActionResponseSchema>

export const DescribeBudgetActionRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: Type.Intersect([
      ActionIdSchema,
      Type.Any({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
    ]),
  },
  { ref: 'DescribeBudgetActionRequest' },
)

export type DescribeBudgetActionRequest = Static<typeof DescribeBudgetActionRequestSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('SYSTEM'),
    Type.Literal('CREATE_ACTION'),
    Type.Literal('DELETE_ACTION'),
    Type.Literal('UPDATE_ACTION'),
    Type.Literal('EXECUTE_ACTION'),
  ],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const GenericStringSchema = Type.String({
  ref: 'GenericString',
  pattern: '.*',
  minLength: 0,
  maxLength: 2147483647,
  description: ' A generic string.',
})

export type GenericString = Static<typeof GenericStringSchema>

export const ActionHistoryDetailsSchema = Type.Object(
  {
    Message: GenericStringSchema,
    Action: Type.Intersect([
      ActionSchema,
      Type.Any({ description: 'The budget action resource. ' }),
    ]),
  },
  { ref: 'ActionHistoryDetails', description: 'The description of the details for the event. ' },
)

export type ActionHistoryDetails = Static<typeof ActionHistoryDetailsSchema>

export const ActionHistorySchema = Type.Object(
  {
    Timestamp: GenericTimestampSchema,
    Status: Type.Intersect([
      ActionStatusSchema,
      Type.Any({ description: 'The status of action at the time of the event. ' }),
    ]),
    EventType: Type.Intersect([
      EventTypeSchema,
      Type.Any({
        description:
          'This distinguishes between whether the events are triggered by the user or are generated by the system. ',
      }),
    ]),
    ActionHistoryDetails: Type.Intersect([
      ActionHistoryDetailsSchema,
      Type.Any({ description: 'The description of the details for the event. ' }),
    ]),
  },
  { ref: 'ActionHistory', description: 'The historical records for a budget action. ' },
)

export type ActionHistory = Static<typeof ActionHistorySchema>

export const ActionHistoriesSchema = Type.Array(ActionHistorySchema, {
  ref: 'ActionHistories',
  minItems: 0,
  maxItems: 100,
})

export type ActionHistories = Static<typeof ActionHistoriesSchema>

export const DescribeBudgetActionHistoriesResponseSchema = Type.Object(
  {
    ActionHistories: Type.Intersect([
      ActionHistoriesSchema,
      Type.Any({ description: ' The historical record of the budget action resource. ' }),
    ]),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetActionHistoriesResponse' },
)

export type DescribeBudgetActionHistoriesResponse = Static<
  typeof DescribeBudgetActionHistoriesResponseSchema
>

export const MaxResultsSchema = Type.Integer({
  ref: 'MaxResults',
  minimum: 1,
  maximum: 100,
  description:
    ' An integer that represents how many entries a paginated response contains. The maximum is 100.',
})

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeBudgetActionHistoriesRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: Type.Intersect([
      ActionIdSchema,
      Type.Any({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
    ]),
    TimePeriod: Type.Optional(TimePeriodSchema),
    MaxResults: Type.Optional(MaxResultsSchema),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetActionHistoriesRequest' },
)

export type DescribeBudgetActionHistoriesRequest = Static<
  typeof DescribeBudgetActionHistoriesRequestSchema
>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ActionsSchema = Type.Array(ActionSchema, {
  ref: 'Actions',
  minItems: 0,
  maxItems: 100,
})

export type Actions = Static<typeof ActionsSchema>

export const DescribeBudgetActionsForAccountResponseSchema = Type.Object(
  {
    Actions: Type.Intersect([
      ActionsSchema,
      Type.Any({ description: ' A list of the budget action resources information. ' }),
    ]),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetActionsForAccountResponse' },
)

export type DescribeBudgetActionsForAccountResponse = Static<
  typeof DescribeBudgetActionsForAccountResponseSchema
>

export const DescribeBudgetActionsForAccountRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    MaxResults: Type.Optional(MaxResultsSchema),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetActionsForAccountRequest' },
)

export type DescribeBudgetActionsForAccountRequest = Static<
  typeof DescribeBudgetActionsForAccountRequestSchema
>

export const DescribeBudgetActionsForBudgetResponseSchema = Type.Object(
  {
    Actions: Type.Intersect([
      ActionsSchema,
      Type.Any({ description: ' A list of the budget action resources information. ' }),
    ]),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetActionsForBudgetResponse' },
)

export type DescribeBudgetActionsForBudgetResponse = Static<
  typeof DescribeBudgetActionsForBudgetResponseSchema
>

export const DescribeBudgetActionsForBudgetRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    MaxResults: Type.Optional(MaxResultsSchema),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetActionsForBudgetRequest' },
)

export type DescribeBudgetActionsForBudgetRequest = Static<
  typeof DescribeBudgetActionsForBudgetRequestSchema
>

export const NotificationsSchema = Type.Array(NotificationSchema, {
  ref: 'Notifications',
  description: ' A list of notifications.',
})

export type Notifications = Static<typeof NotificationsSchema>

export const BudgetNotificationsForAccountSchema = Type.Object(
  {
    Notifications: Type.Optional(NotificationsSchema),
    BudgetName: Type.Optional(BudgetNameSchema),
  },
  {
    ref: 'BudgetNotificationsForAccount',
    description: ' The budget name and associated notifications for an account. ',
  },
)

export type BudgetNotificationsForAccount = Static<typeof BudgetNotificationsForAccountSchema>

export const BudgetNotificationsForAccountListSchema = Type.Array(
  BudgetNotificationsForAccountSchema,
  { ref: 'BudgetNotificationsForAccountList', maxItems: 50 },
)

export type BudgetNotificationsForAccountList = Static<
  typeof BudgetNotificationsForAccountListSchema
>

export const DescribeBudgetNotificationsForAccountResponseSchema = Type.Object(
  {
    BudgetNotificationsForAccount: Type.Optional(
      Type.Intersect([
        BudgetNotificationsForAccountListSchema,
        Type.Any({
          description: ' A list of budget names and associated notifications for an account. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetNotificationsForAccountResponse' },
)

export type DescribeBudgetNotificationsForAccountResponse = Static<
  typeof DescribeBudgetNotificationsForAccountResponseSchema
>

export const MaxResultsBudgetNotificationsSchema = Type.Integer({
  ref: 'MaxResultsBudgetNotifications',
  minimum: 1,
  maximum: 50,
})

export type MaxResultsBudgetNotifications = Static<typeof MaxResultsBudgetNotificationsSchema>

export const DescribeBudgetNotificationsForAccountRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsBudgetNotificationsSchema,
        Type.Any({
          description:
            ' An integer that shows how many budget name entries a paginated response contains. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetNotificationsForAccountRequest' },
)

export type DescribeBudgetNotificationsForAccountRequest = Static<
  typeof DescribeBudgetNotificationsForAccountRequestSchema
>

export const ExpiredNextTokenExceptionSchema = Type.Any({ ref: 'ExpiredNextTokenException' })

export type ExpiredNextTokenException = Static<typeof ExpiredNextTokenExceptionSchema>

export const BudgetedAndActualAmountsSchema = Type.Object(
  {
    BudgetedAmount: Type.Optional(
      Type.Intersect([
        SpendSchema,
        Type.Any({ description: 'The amount of cost or usage that you created the budget for.' }),
      ]),
    ),
    ActualAmount: Type.Optional(
      Type.Intersect([
        SpendSchema,
        Type.Any({ description: 'Your actual costs or usage for a budget period.' }),
      ]),
    ),
    TimePeriod: Type.Optional(
      Type.Intersect([
        TimePeriodSchema,
        Type.Any({ description: "The time period that's covered by this budget comparison." }),
      ]),
    ),
  },
  {
    ref: 'BudgetedAndActualAmounts',
    description:
      'The amount of cost or usage that you created the budget for, compared to your actual costs or usage.',
  },
)

export type BudgetedAndActualAmounts = Static<typeof BudgetedAndActualAmountsSchema>

export const BudgetedAndActualAmountsListSchema = Type.Array(BudgetedAndActualAmountsSchema, {
  ref: 'BudgetedAndActualAmountsList',
})

export type BudgetedAndActualAmountsList = Static<typeof BudgetedAndActualAmountsListSchema>

export const BudgetPerformanceHistorySchema = Type.Object(
  {
    BudgetName: Type.Optional(BudgetNameSchema),
    BudgetType: Type.Optional(BudgetTypeSchema),
    CostFilters: Type.Optional(
      Type.Intersect([
        CostFiltersSchema,
        Type.Any({
          description:
            'The history of the cost filters for a budget during the specified time period.',
        }),
      ]),
    ),
    CostTypes: Type.Optional(
      Type.Intersect([
        CostTypesSchema,
        Type.Any({
          description:
            'The history of the cost types for a budget during the specified time period.',
        }),
      ]),
    ),
    TimeUnit: Type.Optional(TimeUnitSchema),
    BudgetedAndActualAmountsList: Type.Optional(
      Type.Intersect([
        BudgetedAndActualAmountsListSchema,
        Type.Any({
          description:
            'A list of amounts of cost or usage that you created budgets for, which are compared to your actual costs or usage.',
        }),
      ]),
    ),
  },
  {
    ref: 'BudgetPerformanceHistory',
    description:
      "A history of the state of a budget at the end of the budget's specified time period.",
  },
)

export type BudgetPerformanceHistory = Static<typeof BudgetPerformanceHistorySchema>

export const DescribeBudgetPerformanceHistoryResponseSchema = Type.Object(
  {
    BudgetPerformanceHistory: Type.Optional(
      Type.Intersect([
        BudgetPerformanceHistorySchema,
        Type.Any({
          description:
            '<p>The history of how often the budget has gone into an <code>ALARM</code> state.</p> <p>For <code>DAILY</code> budgets, the history saves the state of the budget for the last 60 days. For <code>MONTHLY</code> budgets, the history saves the state of the budget for the current month plus the last 12 months. For <code>QUARTERLY</code> budgets, the history saves the state of the budget for the last four quarters.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetPerformanceHistoryResponse' },
)

export type DescribeBudgetPerformanceHistoryResponse = Static<
  typeof DescribeBudgetPerformanceHistoryResponseSchema
>

export const DescribeBudgetPerformanceHistoryRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    TimePeriod: Type.Optional(
      Type.Intersect([
        TimePeriodSchema,
        Type.Any({
          description:
            'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(MaxResultsSchema),
    NextToken: Type.Optional(GenericStringSchema),
  },
  { ref: 'DescribeBudgetPerformanceHistoryRequest' },
)

export type DescribeBudgetPerformanceHistoryRequest = Static<
  typeof DescribeBudgetPerformanceHistoryRequestSchema
>

export const BudgetsSchema = Type.Array(BudgetSchema, {
  ref: 'Budgets',
  description: ' A list of budgets.',
})

export type Budgets = Static<typeof BudgetsSchema>

export const DescribeBudgetsResponseSchema = Type.Object(
  {
    Budgets: Type.Optional(
      Type.Intersect([BudgetsSchema, Type.Any({ description: 'A list of budgets.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The pagination token in the service response that indicates the next set of results that you can retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBudgetsResponse', description: ' Response of DescribeBudgets ' },
)

export type DescribeBudgetsResponse = Static<typeof DescribeBudgetsResponseSchema>

export const DescribeBudgetsRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budgets that you want descriptions of.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBudgetsRequest', description: ' Request of DescribeBudgets ' },
)

export type DescribeBudgetsRequest = Static<typeof DescribeBudgetsRequestSchema>

export const DescribeNotificationsForBudgetResponseSchema = Type.Object(
  {
    Notifications: Type.Optional(
      Type.Intersect([
        NotificationsSchema,
        Type.Any({ description: 'A list of notifications that are associated with a budget.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The pagination token in the service response that indicates the next set of results that you can retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeNotificationsForBudgetResponse',
    description: ' Response of GetNotificationsForBudget ',
  },
)

export type DescribeNotificationsForBudgetResponse = Static<
  typeof DescribeNotificationsForBudgetResponseSchema
>

export const DescribeNotificationsForBudgetRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget whose notifications you want descriptions of.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({
        description: 'The name of the budget whose notifications you want descriptions of.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeNotificationsForBudgetRequest',
    description: ' Request of DescribeNotificationsForBudget ',
  },
)

export type DescribeNotificationsForBudgetRequest = Static<
  typeof DescribeNotificationsForBudgetRequestSchema
>

export const DescribeSubscribersForNotificationResponseSchema = Type.Object(
  {
    Subscribers: Type.Optional(
      Type.Intersect([
        SubscribersSchema,
        Type.Any({ description: 'A list of subscribers that are associated with a notification.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The pagination token in the service response that indicates the next set of results that you can retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSubscribersForNotificationResponse',
    description: ' Response of DescribeSubscribersForNotification ',
  },
)

export type DescribeSubscribersForNotificationResponse = Static<
  typeof DescribeSubscribersForNotificationResponseSchema
>

export const DescribeSubscribersForNotificationRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget whose subscribers you want descriptions of.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({
        description: 'The name of the budget whose subscribers you want descriptions of.',
      }),
    ]),
    Notification: Type.Intersect([
      NotificationSchema,
      Type.Any({ description: 'The notification whose subscribers you want to list.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSubscribersForNotificationRequest',
    description: ' Request of DescribeSubscribersForNotification ',
  },
)

export type DescribeSubscribersForNotificationRequest = Static<
  typeof DescribeSubscribersForNotificationRequestSchema
>

export const ExecutionTypeSchema = Type.Union(
  [
    Type.Literal('APPROVE_BUDGET_ACTION'),
    Type.Literal('RETRY_BUDGET_ACTION'),
    Type.Literal('REVERSE_BUDGET_ACTION'),
    Type.Literal('RESET_BUDGET_ACTION'),
  ],
  { ref: 'ExecutionType' },
)

export type ExecutionType = Static<typeof ExecutionTypeSchema>

export const ExecuteBudgetActionResponseSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: Type.Intersect([
      ActionIdSchema,
      Type.Any({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
    ]),
    ExecutionType: Type.Intersect([
      ExecutionTypeSchema,
      Type.Any({ description: ' The type of execution. ' }),
    ]),
  },
  { ref: 'ExecuteBudgetActionResponse' },
)

export type ExecuteBudgetActionResponse = Static<typeof ExecuteBudgetActionResponseSchema>

export const ExecuteBudgetActionRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: Type.Intersect([
      ActionIdSchema,
      Type.Any({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
    ]),
    ExecutionType: Type.Intersect([
      ExecutionTypeSchema,
      Type.Any({ description: ' The type of execution. ' }),
    ]),
  },
  { ref: 'ExecuteBudgetActionRequest' },
)

export type ExecuteBudgetActionRequest = Static<typeof ExecuteBudgetActionRequestSchema>

export const UpdateBudgetResponseSchema = Type.Object(
  {},
  { ref: 'UpdateBudgetResponse', description: ' Response of UpdateBudget ' },
)

export type UpdateBudgetResponse = Static<typeof UpdateBudgetResponseSchema>

export const UpdateBudgetRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget that you want to update.',
      }),
    ]),
    NewBudget: Type.Intersect([
      BudgetSchema,
      Type.Any({ description: 'The budget that you want to update your budget to.' }),
    ]),
  },
  { ref: 'UpdateBudgetRequest', description: ' Request of UpdateBudget ' },
)

export type UpdateBudgetRequest = Static<typeof UpdateBudgetRequestSchema>

export const UpdateBudgetActionResponseSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    OldAction: Type.Intersect([
      ActionSchema,
      Type.Any({ description: ' The previous action resource information. ' }),
    ]),
    NewAction: Type.Intersect([
      ActionSchema,
      Type.Any({ description: ' The updated action resource information. ' }),
    ]),
  },
  { ref: 'UpdateBudgetActionResponse' },
)

export type UpdateBudgetActionResponse = Static<typeof UpdateBudgetActionResponseSchema>

export const UpdateBudgetActionRequestSchema = Type.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: Type.Intersect([
      ActionIdSchema,
      Type.Any({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
    ]),
    NotificationType: Type.Optional(NotificationTypeSchema),
    ActionThreshold: Type.Optional(ActionThresholdSchema),
    Definition: Type.Optional(DefinitionSchema),
    ExecutionRoleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            ' The role passed for action execution and reversion. Roles and actions must be in the same account. ',
        }),
      ]),
    ),
    ApprovalModel: Type.Optional(
      Type.Intersect([
        ApprovalModelSchema,
        Type.Any({
          description: ' This specifies if the action needs manual or automatic approval. ',
        }),
      ]),
    ),
    Subscribers: Type.Optional(SubscribersSchema),
  },
  { ref: 'UpdateBudgetActionRequest' },
)

export type UpdateBudgetActionRequest = Static<typeof UpdateBudgetActionRequestSchema>

export const UpdateNotificationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateNotificationResponse', description: ' Response of UpdateNotification ' },
)

export type UpdateNotificationResponse = Static<typeof UpdateNotificationResponseSchema>

export const UpdateNotificationRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget whose notification you want to update.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({ description: 'The name of the budget whose notification you want to update.' }),
    ]),
    OldNotification: Type.Intersect([
      NotificationSchema,
      Type.Any({ description: 'The previous notification that is associated with a budget.' }),
    ]),
    NewNotification: Type.Intersect([
      NotificationSchema,
      Type.Any({ description: 'The updated notification to be associated with a budget.' }),
    ]),
  },
  { ref: 'UpdateNotificationRequest', description: ' Request of UpdateNotification ' },
)

export type UpdateNotificationRequest = Static<typeof UpdateNotificationRequestSchema>

export const UpdateSubscriberResponseSchema = Type.Object(
  {},
  { ref: 'UpdateSubscriberResponse', description: ' Response of UpdateSubscriber ' },
)

export type UpdateSubscriberResponse = Static<typeof UpdateSubscriberResponseSchema>

export const UpdateSubscriberRequestSchema = Type.Object(
  {
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The <code>accountId</code> that is associated with the budget whose subscriber you want to update.',
      }),
    ]),
    BudgetName: Type.Intersect([
      BudgetNameSchema,
      Type.Any({ description: 'The name of the budget whose subscriber you want to update.' }),
    ]),
    Notification: Type.Intersect([
      NotificationSchema,
      Type.Any({ description: 'The notification whose subscriber you want to update.' }),
    ]),
    OldSubscriber: Type.Intersect([
      SubscriberSchema,
      Type.Any({
        description: 'The previous subscriber that is associated with a budget notification.',
      }),
    ]),
    NewSubscriber: Type.Intersect([
      SubscriberSchema,
      Type.Any({
        description: 'The updated subscriber that is associated with a budget notification.',
      }),
    ]),
  },
  { ref: 'UpdateSubscriberRequest', description: ' Request of UpdateSubscriber ' },
)

export type UpdateSubscriberRequest = Static<typeof UpdateSubscriberRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
