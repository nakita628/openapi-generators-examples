import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CreateBudgetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Response of CreateBudget '),
)

export type CreateBudgetResponse = v.InferOutput<typeof CreateBudgetResponseSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{12}/), v.codePoints(12)),
  v.description("The account ID of the user. It's a 12-digit number."),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const BudgetNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^:\\]+/), v.minCodePoints(1), v.maxCodePoints(100)),
  v.description(
    ' A string that represents the budget name. The ":" and "\\" characters aren\'t allowed.',
  ),
)

export type BudgetName = v.InferOutput<typeof BudgetNameSchema>

export const NumericValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/([0-9]*\.)?[0-9]+/), v.minCodePoints(1), v.maxCodePoints(2147483647)),
  v.description(' A string that represents a numeric value.'),
)

export type NumericValue = v.InferOutput<typeof NumericValueSchema>

export const UnitValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(2147483647)),
  v.description(" A string that represents the spend unit of a budget. It can't be null or empty."),
)

export type UnitValue = v.InferOutput<typeof UnitValueSchema>

export const SpendSchema = v.pipe(
  v.object({
    Amount: v.intersect([
      NumericValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "The cost or usage amount that's associated with a budget forecast, actual spend, or budget threshold.",
        ),
      ),
    ]),
    Unit: v.intersect([
      UnitValueSchema,
      v.pipe(
        v.any(),
        v.description(
          "The unit of measurement that's used for the budget forecast, actual spend, or budget threshold, such as USD or GBP.",
        ),
      ),
    ]),
  }),
  v.description(
    "<p>The amount of cost or usage that's measured for a budget.</p> <p>For example, a <code>Spend</code> for <code>3 GB</code> of S3 usage has the following parameters:</p> <ul> <li> <p>An <code>Amount</code> of <code>3</code> </p> </li> <li> <p>A <code>unit</code> of <code>GB</code> </p> </li> </ul>",
  ),
)

export type Spend = v.InferOutput<typeof SpendSchema>

export const PlannedBudgetLimitsSchema = v.record(v.string(), SpendSchema)

export type PlannedBudgetLimits = v.InferOutput<typeof PlannedBudgetLimitsSchema>

export const DimensionValueSchema = v.pipe(
  v.string(),
  v.regex(/[\S\s]*/),
  v.minCodePoints(0),
  v.maxCodePoints(2147483647),
)

export type DimensionValue = v.InferOutput<typeof DimensionValueSchema>

export const DimensionValuesSchema = v.array(DimensionValueSchema)

export type DimensionValues = v.InferOutput<typeof DimensionValuesSchema>

export const CostFiltersSchema = v.pipe(
  v.record(v.string(), DimensionValuesSchema),
  v.description(' A map that represents the cost filters that are applied to the budget.'),
)

export type CostFilters = v.InferOutput<typeof CostFiltersSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBoolean = v.InferOutput<typeof NullableBooleanSchema>

export const CostTypesSchema = v.pipe(
  v.partial(
    v.object({
      IncludeTax: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget includes taxes.</p> <p>The default value is <code>true</code>.</p>',
          ),
        ),
      ]),
      IncludeSubscription: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget includes subscriptions.</p> <p>The default value is <code>true</code>.</p>',
          ),
        ),
      ]),
      UseBlended: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget uses a blended rate.</p> <p>The default value is <code>false</code>.</p>',
          ),
        ),
      ]),
      IncludeRefund: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget includes refunds.</p> <p>The default value is <code>true</code>.</p>',
          ),
        ),
      ]),
      IncludeCredit: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget includes credits.</p> <p>The default value is <code>true</code>.</p>',
          ),
        ),
      ]),
      IncludeUpfront: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget includes upfront RI costs.</p> <p>The default value is <code>true</code>.</p>',
          ),
        ),
      ]),
      IncludeRecurring: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget includes recurring fees such as monthly RI fees.</p> <p>The default value is <code>true</code>.</p>',
          ),
        ),
      ]),
      IncludeOtherSubscription: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget includes non-RI subscription costs.</p> <p>The default value is <code>true</code>.</p>',
          ),
        ),
      ]),
      IncludeSupport: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget includes support subscription fees.</p> <p>The default value is <code>true</code>.</p>',
          ),
        ),
      ]),
      IncludeDiscount: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget includes discounts.</p> <p>The default value is <code>true</code>.</p>',
          ),
        ),
      ]),
      UseAmortized: v.intersect([
        NullableBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether a budget uses the amortized rate.</p> <p>The default value is <code>false</code>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>The types of cost that are included in a <code>COST</code> budget, such as tax and subscriptions.</p> <p> <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, and <code>SAVINGS_PLANS_COVERAGE</code> budgets don't have <code>CostTypes</code>.</p>",
  ),
)

export type CostTypes = v.InferOutput<typeof CostTypesSchema>

export const TimeUnitSchema = v.pipe(
  v.picklist(['DAILY', 'MONTHLY', 'QUARTERLY', 'ANNUALLY']),
  v.description(' The time unit of the budget, such as MONTHLY or QUARTERLY.'),
)

export type TimeUnit = v.InferOutput<typeof TimeUnitSchema>

export const GenericTimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(" A generic time stamp. In Java, it's transformed to a <code>Date</code> object."),
)

export type GenericTimestamp = v.InferOutput<typeof GenericTimestampSchema>

export const TimePeriodSchema = v.pipe(
  v.partial(
    v.object({
      Start: v.intersect([
        GenericTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The start date for a budget. If you created your budget and didn't specify a start date, Amazon Web Services defaults to the start of your chosen time period (DAILY, MONTHLY, QUARTERLY, or ANNUALLY). For example, if you created your budget on January 24, 2018, chose <code>DAILY</code>, and didn't set a start date, Amazon Web Services set your start date to <code>01/24/18 00:00 UTC</code>. If you chose <code>MONTHLY</code>, Amazon Web Services set your start date to <code>01/01/18 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API.</p> <p>You can change your start date with the <code>UpdateBudget</code> operation.</p>",
          ),
        ),
      ]),
      End: v.intersect([
        GenericTimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The end date for a budget. If you didn't specify an end date, Amazon Web Services set your end date to <code>06/15/87 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API.</p> <p>After the end date, Amazon Web Services deletes the budget and all the associated notifications and subscribers. You can change your end date with the <code>UpdateBudget</code> operation.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The period of time that's covered by a budget. The period has a start date and an end date. The start date must come before the end date. There are no restrictions on the end date. ",
  ),
)

export type TimePeriod = v.InferOutput<typeof TimePeriodSchema>

export const CalculatedSpendSchema = v.pipe(
  v.object({
    ActualSpend: v.intersect([
      SpendSchema,
      v.pipe(
        v.any(),
        v.description('The amount of cost, usage, RI units, or Savings Plans units that you used.'),
      ),
    ]),
    ForecastedSpend: v.optional(
      v.intersect([
        SpendSchema,
        v.pipe(
          v.any(),
          v.description(
            "The amount of cost, usage, RI units, or Savings Plans units that you're forecasted to use.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "<p>The spend objects that are associated with this budget. The <code>actualSpend</code> tracks how much you've used, cost, usage, RI units, or Savings Plans units and the <code>forecastedSpend</code> tracks how much that you're predicted to spend based on your historical usage profile.</p> <p>For example, if it's the 20th of the month and you have spent <code>50</code> dollars on Amazon EC2, your <code>actualSpend</code> is <code>50 USD</code>, and your <code>forecastedSpend</code> is <code>75 USD</code>.</p>",
  ),
)

export type CalculatedSpend = v.InferOutput<typeof CalculatedSpendSchema>

export const BudgetTypeSchema = v.pipe(
  v.picklist([
    'USAGE',
    'COST',
    'RI_UTILIZATION',
    'RI_COVERAGE',
    'SAVINGS_PLANS_UTILIZATION',
    'SAVINGS_PLANS_COVERAGE',
  ]),
  v.description(
    '<p> The type of a budget. It must be one of the following types: </p> <p> <code>COST</code>, <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, or <code>SAVINGS_PLANS_COVERAGE</code>.</p>',
  ),
)

export type BudgetType = v.InferOutput<typeof BudgetTypeSchema>

export const AutoAdjustTypeSchema = v.picklist(['HISTORICAL', 'FORECAST'])

export type AutoAdjustType = v.InferOutput<typeof AutoAdjustTypeSchema>

export const AdjustmentPeriodSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(60))

export type AdjustmentPeriod = v.InferOutput<typeof AdjustmentPeriodSchema>

export const HistoricalOptionsSchema = v.pipe(
  v.object({
    BudgetAdjustmentPeriod: v.intersect([
      AdjustmentPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of budget periods included in the moving-average calculation that determines your auto-adjusted budget amount. The maximum value depends on the <code>TimeUnit</code> granularity of the budget:</p> <ul> <li> <p>For the <code>DAILY</code> granularity, the maximum value is <code>60</code>.</p> </li> <li> <p>For the <code>MONTHLY</code> granularity, the maximum value is <code>12</code>.</p> </li> <li> <p>For the <code>QUARTERLY</code> granularity, the maximum value is <code>4</code>.</p> </li> <li> <p>For the <code>ANNUALLY</code> granularity, the maximum value is <code>1</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    LookBackAvailablePeriods: v.optional(
      v.intersect([
        AdjustmentPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The integer that describes how many budget periods in your <code>BudgetAdjustmentPeriod</code> are included in the calculation of your current <code>BudgetLimit</code>. If the first budget period in your <code>BudgetAdjustmentPeriod</code> has no cost data, then that budget period isn’t included in the average that determines your budget limit. </p> <p>For example, if you set <code>BudgetAdjustmentPeriod</code> as <code>4</code> quarters, but your account had no cost data in the first quarter, then only the last three quarters are included in the calculation. In this scenario, <code>LookBackAvailablePeriods</code> returns <code>3</code>. </p> <p>You can’t set your own <code>LookBackAvailablePeriods</code>. The value is automatically calculated from the <code>BudgetAdjustmentPeriod</code> and your historical cost data.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The parameters that define or describe the historical data that your auto-adjusting budget is based on.',
  ),
)

export type HistoricalOptions = v.InferOutput<typeof HistoricalOptionsSchema>

export const AutoAdjustDataSchema = v.pipe(
  v.object({
    AutoAdjustType: v.intersect([
      AutoAdjustTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string that defines whether your budget auto-adjusts based on historical or forecasted data.',
        ),
      ),
    ]),
    HistoricalOptions: v.optional(
      v.intersect([
        HistoricalOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The parameters that define or describe the historical data that your auto-adjusting budget is based on.',
          ),
        ),
      ]),
    ),
    LastAutoAdjustTime: v.optional(
      v.intersect([
        GenericTimestampSchema,
        v.pipe(v.any(), v.description('The last time that your budget was auto-adjusted.')),
      ]),
    ),
  }),
  v.description('The parameters that determine the budget amount for an auto-adjusting budget.'),
)

export type AutoAdjustData = v.InferOutput<typeof AutoAdjustDataSchema>

export const BudgetSchema = v.pipe(
  v.object({
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The name of a budget. The name must be unique within an account. The <code>:</code> and <code>\\</code> characters aren't allowed in <code>BudgetName</code>.",
        ),
      ),
    ]),
    BudgetLimit: v.optional(
      v.intersect([
        SpendSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The total amount of cost, usage, RI utilization, RI coverage, Savings Plans utilization, or Savings Plans coverage that you want to track with your budget.</p> <p> <code>BudgetLimit</code> is required for cost or usage budgets, but optional for RI or Savings Plans utilization or coverage budgets. RI and Savings Plans utilization or coverage budgets default to <code>100</code>. This is the only valid value for RI or Savings Plans utilization or coverage budgets. You can't use <code>BudgetLimit</code> with <code>PlannedBudgetLimits</code> for <code>CreateBudget</code> and <code>UpdateBudget</code> actions. </p>",
          ),
        ),
      ]),
    ),
    PlannedBudgetLimits: v.optional(
      v.intersect([
        PlannedBudgetLimitsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A map containing multiple <code>BudgetLimit</code>, including current or future limits.</p> <p> <code>PlannedBudgetLimits</code> is available for cost or usage budget and supports both monthly and quarterly <code>TimeUnit</code>. </p> <p>For monthly budgets, provide 12 months of <code>PlannedBudgetLimits</code> values. This must start from the current month and include the next 11 months. The <code>key</code> is the start of the month, <code>UTC</code> in epoch seconds. </p> <p>For quarterly budgets, provide four quarters of <code>PlannedBudgetLimits</code> value entries in standard calendar quarter increments. This must start from the current quarter and include the next three quarters. The <code>key</code> is the start of the quarter, <code>UTC</code> in epoch seconds. </p> <p>If the planned budget expires before 12 months for monthly or four quarters for quarterly, provide the <code>PlannedBudgetLimits</code> values only for the remaining periods.</p> <p>If the budget begins at a date in the future, provide <code>PlannedBudgetLimits</code> values from the start date of the budget. </p> <p>After all of the <code>BudgetLimit</code> values in <code>PlannedBudgetLimits</code> are used, the budget continues to use the last limit as the <code>BudgetLimit</code>. At that point, the planned budget provides the same experience as a fixed budget. </p> <p> <code>DescribeBudget</code> and <code>DescribeBudgets</code> response along with <code>PlannedBudgetLimits</code> also contain <code>BudgetLimit</code> representing the current month or quarter limit present in <code>PlannedBudgetLimits</code>. This only applies to budgets that are created with <code>PlannedBudgetLimits</code>. Budgets that are created without <code>PlannedBudgetLimits</code> only contain <code>BudgetLimit</code>. They don't contain <code>PlannedBudgetLimits</code>.</p>",
          ),
        ),
      ]),
    ),
    CostFilters: v.optional(
      v.intersect([
        CostFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cost filters, such as <code>Region</code>, <code>Service</code>, <code>member account</code>, <code>Tag</code>, or <code>Cost Category</code>, that are applied to a budget.</p> <p>Amazon Web Services Budgets supports the following services as a <code>Service</code> filter for RI budgets:</p> <ul> <li> <p>Amazon EC2</p> </li> <li> <p>Amazon Redshift</p> </li> <li> <p>Amazon Relational Database Service</p> </li> <li> <p>Amazon ElastiCache</p> </li> <li> <p>Amazon OpenSearch Service</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    CostTypes: v.optional(
      v.intersect([
        CostTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The types of costs that are included in this <code>COST</code> budget.</p> <p> <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, and <code>SAVINGS_PLANS_COVERAGE</code> budgets do not have <code>CostTypes</code>.</p>',
          ),
        ),
      ]),
    ),
    TimeUnit: v.intersect([
      TimeUnitSchema,
      v.pipe(
        v.any(),
        v.description('The length of time until a budget resets the actual and forecasted spend.'),
      ),
    ]),
    TimePeriod: v.optional(
      v.intersect([
        TimePeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The period of time that's covered by a budget. You setthe start date and end date. The start date must come before the end date. The end date must come before <code>06/15/87 00:00 UTC</code>. </p> <p>If you create your budget and don't specify a start date, Amazon Web Services defaults to the start of your chosen time period (DAILY, MONTHLY, QUARTERLY, or ANNUALLY). For example, if you created your budget on January 24, 2018, chose <code>DAILY</code>, and didn't set a start date, Amazon Web Services set your start date to <code>01/24/18 00:00 UTC</code>. If you chose <code>MONTHLY</code>, Amazon Web Services set your start date to <code>01/01/18 00:00 UTC</code>. If you didn't specify an end date, Amazon Web Services set your end date to <code>06/15/87 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API. </p> <p>You can change either date with the <code>UpdateBudget</code> operation.</p> <p>After the end date, Amazon Web Services deletes the budget and all the associated notifications and subscribers.</p>",
          ),
        ),
      ]),
    ),
    CalculatedSpend: v.optional(
      v.intersect([
        CalculatedSpendSchema,
        v.pipe(
          v.any(),
          v.description('The actual and forecasted cost or usage that the budget tracks.'),
        ),
      ]),
    ),
    BudgetType: v.intersect([
      BudgetTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies whether this budget tracks costs, usage, RI utilization, RI coverage, Savings Plans utilization, or Savings Plans coverage.',
        ),
      ),
    ]),
    LastUpdatedTime: v.optional(
      v.intersect([
        GenericTimestampSchema,
        v.pipe(v.any(), v.description('The last time that you updated this budget.')),
      ]),
    ),
    AutoAdjustData: v.optional(
      v.intersect([
        AutoAdjustDataSchema,
        v.pipe(
          v.any(),
          v.description(
            'The parameters that determine the budget amount for an auto-adjusting budget.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Represents the output of the <code>CreateBudget</code> operation. The content consists of the detailed metadata and data file information, and the current status of the <code>budget</code> object.</p> <p>This is the Amazon Resource Name (ARN) pattern for a budget: </p> <p> <code>arn:aws:budgets::AccountId:budget/budgetName</code> </p>',
  ),
)

export type Budget = v.InferOutput<typeof BudgetSchema>

export const NotificationTypeSchema = v.pipe(
  v.picklist(['ACTUAL', 'FORECASTED']),
  v.description(' The type of a notification. It must be ACTUAL or FORECASTED.'),
)

export type NotificationType = v.InferOutput<typeof NotificationTypeSchema>

export const ComparisonOperatorSchema = v.pipe(
  v.picklist(['GREATER_THAN', 'LESS_THAN', 'EQUAL_TO']),
  v.description(
    '<p> The comparison operator of a notification. Currently, the service supports the following operators:</p> <p> <code>GREATER_THAN</code>, <code>LESS_THAN</code>, <code>EQUAL_TO</code> </p>',
  ),
)

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const NotificationThresholdSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(15000000000000)),
  v.description(' The threshold of a notification.'),
)

export type NotificationThreshold = v.InferOutput<typeof NotificationThresholdSchema>

export const ThresholdTypeSchema = v.pipe(
  v.picklist(['PERCENTAGE', 'ABSOLUTE_VALUE']),
  v.description(' The type of threshold for a notification.'),
)

export type ThresholdType = v.InferOutput<typeof ThresholdTypeSchema>

export const NotificationStateSchema = v.picklist(['OK', 'ALARM'])

export type NotificationState = v.InferOutput<typeof NotificationStateSchema>

export const NotificationSchema = v.pipe(
  v.object({
    NotificationType: v.intersect([
      NotificationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies whether the notification is for how much you have spent (<code>ACTUAL</code>) or for how much that you're forecasted to spend (<code>FORECASTED</code>).",
        ),
      ),
    ]),
    ComparisonOperator: v.intersect([
      ComparisonOperatorSchema,
      v.pipe(v.any(), v.description("The comparison that's used for this notification.")),
    ]),
    Threshold: v.intersect([
      NotificationThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The threshold that's associated with a notification. Thresholds are always a percentage, and many customers find value being alerted between 50% - 200% of the budgeted amount. The maximum limit for your threshold is 1,000,000% above the budgeted amount.",
        ),
      ),
    ]),
    ThresholdType: v.optional(
      v.intersect([
        ThresholdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of threshold for a notification. For <code>ABSOLUTE_VALUE</code> thresholds, Amazon Web Services notifies you when you go over or are forecasted to go over your total cost threshold. For <code>PERCENTAGE</code> thresholds, Amazon Web Services notifies you when you go over or are forecasted to go over a certain percentage of your forecasted spend. For example, if you have a budget for 200 dollars and you have a <code>PERCENTAGE</code> threshold of 80%, Amazon Web Services notifies you when you go over 160 dollars.',
          ),
        ),
      ]),
    ),
    NotificationState: v.optional(
      v.intersect([
        NotificationStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether this notification is in alarm. If a budget notification is in the <code>ALARM</code> state, you passed the set threshold for the budget.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "<p>A notification that's associated with a budget. A budget can have up to ten notifications. </p> <p>Each notification must have at least one subscriber. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.</p> <p>For example, if you have a budget for 200 dollars and you want to be notified when you go over 160 dollars, create a notification with the following parameters:</p> <ul> <li> <p>A notificationType of <code>ACTUAL</code> </p> </li> <li> <p>A <code>thresholdType</code> of <code>PERCENTAGE</code> </p> </li> <li> <p>A <code>comparisonOperator</code> of <code>GREATER_THAN</code> </p> </li> <li> <p>A notification <code>threshold</code> of <code>80</code> </p> </li> </ul>",
  ),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const SubscriptionTypeSchema = v.pipe(
  v.picklist(['SNS', 'EMAIL']),
  v.description(' The subscription type of the subscriber. It can be SMS or EMAIL.'),
)

export type SubscriptionType = v.InferOutput<typeof SubscriptionTypeSchema>

export const SubscriberAddressSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/(.*[\n\r\t\f\ ]?)*/),
    v.minCodePoints(1),
    v.maxCodePoints(2147483647),
  ),
  v.description(
    " A string that contains an email address or SNS topic for the subscriber's address.",
  ),
)

export type SubscriberAddress = v.InferOutput<typeof SubscriberAddressSchema>

export const SubscriberSchema = v.pipe(
  v.object({
    SubscriptionType: v.intersect([
      SubscriptionTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of notification that Amazon Web Services sends to a subscriber.'),
      ),
    ]),
    Address: v.intersect([
      SubscriberAddressSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The address that Amazon Web Services sends budget notifications to, either an SNS topic or an email.</p> <p>When you create a subscriber, the value of <code>Address</code> can't contain line breaks.</p>",
        ),
      ),
    ]),
  }),
  v.description(
    '<p>The subscriber to a budget notification. The subscriber consists of a subscription type and either an Amazon SNS topic or an email address.</p> <p>For example, an email subscriber has the following parameters:</p> <ul> <li> <p>A <code>subscriptionType</code> of <code>EMAIL</code> </p> </li> <li> <p>An <code>address</code> of <code>example@example.com</code> </p> </li> </ul>',
  ),
)

export type Subscriber = v.InferOutput<typeof SubscriberSchema>

export const SubscribersSchema = v.pipe(
  v.pipe(v.array(SubscriberSchema), v.minLength(1), v.maxLength(11)),
  v.description(' A list of subscribers.'),
)

export type Subscribers = v.InferOutput<typeof SubscribersSchema>

export const NotificationWithSubscribersSchema = v.pipe(
  v.object({
    Notification: v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description("The notification that's associated with a budget.")),
    ]),
    Subscribers: v.intersect([
      SubscribersSchema,
      v.pipe(
        v.any(),
        v.description('A list of subscribers who are subscribed to this notification.'),
      ),
    ]),
  }),
  v.description(
    'A notification with subscribers. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.',
  ),
)

export type NotificationWithSubscribers = v.InferOutput<typeof NotificationWithSubscribersSchema>

export const NotificationWithSubscribersListSchema = v.pipe(
  v.pipe(v.array(NotificationWithSubscribersSchema), v.maxLength(10)),
  v.description(' A list of notifications, each with a list of subscribers.'),
)

export type NotificationWithSubscribersList = v.InferOutput<
  typeof NotificationWithSubscribersListSchema
>

export const CreateBudgetRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The <code>accountId</code> that is associated with the budget.'),
      ),
    ]),
    Budget: v.intersect([
      BudgetSchema,
      v.pipe(v.any(), v.description('The budget object that you want to create.')),
    ]),
    NotificationsWithSubscribers: v.optional(
      v.intersect([
        NotificationWithSubscribersListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A notification that you want to associate with a budget. A budget can have up to five notifications, and each notification can have one SNS subscriber and up to 10 email subscribers. If you include notifications and subscribers in your <code>CreateBudget</code> call, Amazon Web Services creates the notifications and subscribers for you.',
          ),
        ),
      ]),
    ),
  }),
  v.description(' Request of CreateBudget '),
)

export type CreateBudgetRequest = v.InferOutput<typeof CreateBudgetRequestSchema>

export const InvalidParameterExceptionSchema = v.any()

export type InvalidParameterException = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const InternalErrorExceptionSchema = v.any()

export type InternalErrorException = v.InferOutput<typeof InternalErrorExceptionSchema>

export const CreationLimitExceededExceptionSchema = v.any()

export type CreationLimitExceededException = v.InferOutput<
  typeof CreationLimitExceededExceptionSchema
>

export const DuplicateRecordExceptionSchema = v.any()

export type DuplicateRecordException = v.InferOutput<typeof DuplicateRecordExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ActionIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$/),
  v.codePoints(36),
)

export type ActionId = v.InferOutput<typeof ActionIdSchema>

export const CreateBudgetActionResponseSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: v.intersect([
    ActionIdSchema,
    v.pipe(
      v.any(),
      v.description(' A system-generated universally unique identifier (UUID) for the action. '),
    ),
  ]),
})

export type CreateBudgetActionResponse = v.InferOutput<typeof CreateBudgetActionResponseSchema>

export const ActionTypeSchema = v.picklist([
  'APPLY_IAM_POLICY',
  'APPLY_SCP_POLICY',
  'RUN_SSM_DOCUMENTS',
])

export type ActionType = v.InferOutput<typeof ActionTypeSchema>

export const ActionThresholdSchema = v.pipe(
  v.object({
    ActionThresholdValue: NotificationThresholdSchema,
    ActionThresholdType: ThresholdTypeSchema,
  }),
  v.description('The trigger threshold of the action. '),
)

export type ActionThreshold = v.InferOutput<typeof ActionThresholdSchema>

export const PolicyArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::(\d{12}|aws):policy(\u002F[\u0021-\u007F]+\u002F|\u002F)[\w+=,.@-]+$/,
  ),
  v.minCodePoints(25),
  v.maxCodePoints(684),
)

export type PolicyArn = v.InferOutput<typeof PolicyArnSchema>

export const RoleSchema = v.pipe(
  v.string(),
  v.regex(/^([\u0021-\u007F]+\u002F)?[\w+=,.@-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(576),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RolesSchema = v.pipe(v.array(RoleSchema), v.minLength(1), v.maxLength(100))

export type Roles = v.InferOutput<typeof RolesSchema>

export const GroupSchema = v.pipe(
  v.string(),
  v.regex(/^([\u0021-\u007F]+\u002F)?[\w+=,.@-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(640),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const GroupsSchema = v.pipe(v.array(GroupSchema), v.minLength(1), v.maxLength(100))

export type Groups = v.InferOutput<typeof GroupsSchema>

export const UserSchema = v.pipe(
  v.string(),
  v.regex(/^([\u0021-\u007F]+\u002F)?[\w+=,.@-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(576),
)

export type User = v.InferOutput<typeof UserSchema>

export const UsersSchema = v.pipe(v.array(UserSchema), v.minLength(1), v.maxLength(100))

export type Users = v.InferOutput<typeof UsersSchema>

export const IamActionDefinitionSchema = v.pipe(
  v.object({
    PolicyArn: v.intersect([
      PolicyArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the policy to be attached. '),
      ),
    ]),
    Roles: v.optional(
      v.intersect([
        RolesSchema,
        v.pipe(
          v.any(),
          v.description('A list of roles to be attached. There must be at least one role. '),
        ),
      ]),
    ),
    Groups: v.optional(
      v.intersect([
        GroupsSchema,
        v.pipe(
          v.any(),
          v.description('A list of groups to be attached. There must be at least one group. '),
        ),
      ]),
    ),
    Users: v.optional(
      v.intersect([
        UsersSchema,
        v.pipe(
          v.any(),
          v.description('A list of users to be attached. There must be at least one user. '),
        ),
      ]),
    ),
  }),
  v.description('The Identity and Access Management (IAM) action definition details. '),
)

export type IamActionDefinition = v.InferOutput<typeof IamActionDefinitionSchema>

export const PolicyIdSchema = v.pipe(
  v.string(),
  v.regex(/^p-[0-9a-zA-Z_]{8,128}$/),
  v.minCodePoints(10),
  v.maxCodePoints(130),
)

export type PolicyId = v.InferOutput<typeof PolicyIdSchema>

export const TargetIdSchema = v.pipe(
  v.string(),
  v.regex(/^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)|(\d{12})/),
  v.minCodePoints(12),
  v.maxCodePoints(68),
)

export type TargetId = v.InferOutput<typeof TargetIdSchema>

export const TargetIdsSchema = v.pipe(v.array(TargetIdSchema), v.minLength(1), v.maxLength(100))

export type TargetIds = v.InferOutput<typeof TargetIdsSchema>

export const ScpActionDefinitionSchema = v.pipe(
  v.object({
    PolicyId: v.intersect([
      PolicyIdSchema,
      v.pipe(v.any(), v.description('The policy ID attached. ')),
    ]),
    TargetIds: v.intersect([
      TargetIdsSchema,
      v.pipe(v.any(), v.description('A list of target IDs. ')),
    ]),
  }),
  v.description('The service control policies (SCP) action definition details. '),
)

export type ScpActionDefinition = v.InferOutput<typeof ScpActionDefinitionSchema>

export const ActionSubTypeSchema = v.picklist(['STOP_EC2_INSTANCES', 'STOP_RDS_INSTANCES'])

export type ActionSubType = v.InferOutput<typeof ActionSubTypeSchema>

export const RegionSchema = v.pipe(
  v.string(),
  v.regex(/^\w{2}-\w+(-\w+)?-\d$/),
  v.minCodePoints(9),
  v.maxCodePoints(20),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const InstanceIdSchema = v.pipe(
  v.string(),
  v.regex(/^i-(\w{8}|\w{17})$|^[a-zA-Z]([\w-]{0,61}\w)?$/),
  v.minCodePoints(1),
  v.maxCodePoints(63),
)

export type InstanceId = v.InferOutput<typeof InstanceIdSchema>

export const InstanceIdsSchema = v.pipe(v.array(InstanceIdSchema), v.minLength(1), v.maxLength(100))

export type InstanceIds = v.InferOutput<typeof InstanceIdsSchema>

export const SsmActionDefinitionSchema = v.pipe(
  v.object({
    ActionSubType: v.intersect([
      ActionSubTypeSchema,
      v.pipe(v.any(), v.description('The action subType. ')),
    ]),
    Region: v.intersect([
      RegionSchema,
      v.pipe(v.any(), v.description('The Region to run the SSM document. ')),
    ]),
    InstanceIds: v.intersect([
      InstanceIdsSchema,
      v.pipe(v.any(), v.description('The EC2 and RDS instance IDs. ')),
    ]),
  }),
  v.description('The Amazon Web Services Systems Manager (SSM) action definition details. '),
)

export type SsmActionDefinition = v.InferOutput<typeof SsmActionDefinitionSchema>

export const DefinitionSchema = v.pipe(
  v.partial(
    v.object({
      IamActionDefinition: v.intersect([
        IamActionDefinitionSchema,
        v.pipe(
          v.any(),
          v.description('The Identity and Access Management (IAM) action definition details. '),
        ),
      ]),
      ScpActionDefinition: v.intersect([
        ScpActionDefinitionSchema,
        v.pipe(
          v.any(),
          v.description('The service control policies (SCPs) action definition details. '),
        ),
      ]),
      SsmActionDefinition: v.intersect([
        SsmActionDefinitionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Systems Manager (SSM) action definition details. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies all of the type-specific parameters. '),
)

export type Definition = v.InferOutput<typeof DefinitionSchema>

export const RoleArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::\d{12}:role(\u002F[\u0021-\u007F]+\u002F|\u002F)[\w+=,.@-]+$/,
  ),
  v.minCodePoints(32),
  v.maxCodePoints(618),
)

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const ApprovalModelSchema = v.picklist(['AUTOMATIC', 'MANUAL'])

export type ApprovalModel = v.InferOutput<typeof ApprovalModelSchema>

export const CreateBudgetActionRequestSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  NotificationType: NotificationTypeSchema,
  ActionType: v.intersect([
    ActionTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The type of action. This defines the type of tasks that can be carried out by this action. This field also determines the format for definition. ',
      ),
    ),
  ]),
  ActionThreshold: ActionThresholdSchema,
  Definition: DefinitionSchema,
  ExecutionRoleArn: v.intersect([
    RoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The role passed for action execution and reversion. Roles and actions must be in the same account. ',
      ),
    ),
  ]),
  ApprovalModel: v.intersect([
    ApprovalModelSchema,
    v.pipe(
      v.any(),
      v.description(' This specifies if the action needs manual or automatic approval. '),
    ),
  ]),
  Subscribers: SubscribersSchema,
})

export type CreateBudgetActionRequest = v.InferOutput<typeof CreateBudgetActionRequestSchema>

export const NotFoundExceptionSchema = v.any()

export type NotFoundException = v.InferOutput<typeof NotFoundExceptionSchema>

export const CreateNotificationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Response of CreateNotification '),
)

export type CreateNotificationResponse = v.InferOutput<typeof CreateNotificationResponseSchema>

export const CreateNotificationRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget that you want to create a notification for.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the budget that you want Amazon Web Services to notify you about. Budget names must be unique within an account.',
        ),
      ),
    ]),
    Notification: v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The notification that you want to create.')),
    ]),
    Subscribers: v.intersect([
      SubscribersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of subscribers that you want to associate with the notification. Each notification can have one SNS subscriber and up to 10 email subscribers.',
        ),
      ),
    ]),
  }),
  v.description(' Request of CreateNotification '),
)

export type CreateNotificationRequest = v.InferOutput<typeof CreateNotificationRequestSchema>

export const CreateSubscriberResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Response of CreateSubscriber '),
)

export type CreateSubscriberResponse = v.InferOutput<typeof CreateSubscriberResponseSchema>

export const CreateSubscriberRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget that you want to create a subscriber for.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the budget that you want to subscribe to. Budget names must be unique within an account.',
        ),
      ),
    ]),
    Notification: v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The notification that you want to create a subscriber for.')),
    ]),
    Subscriber: v.intersect([
      SubscriberSchema,
      v.pipe(
        v.any(),
        v.description('The subscriber that you want to associate with a budget notification.'),
      ),
    ]),
  }),
  v.description(' Request of CreateSubscriber '),
)

export type CreateSubscriberRequest = v.InferOutput<typeof CreateSubscriberRequestSchema>

export const DeleteBudgetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Response of DeleteBudget '),
)

export type DeleteBudgetResponse = v.InferOutput<typeof DeleteBudgetResponseSchema>

export const DeleteBudgetRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget that you want to delete.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(v.any(), v.description('The name of the budget that you want to delete.')),
    ]),
  }),
  v.description(' Request of DeleteBudget '),
)

export type DeleteBudgetRequest = v.InferOutput<typeof DeleteBudgetRequestSchema>

export const ActionStatusSchema = v.picklist([
  'STANDBY',
  'PENDING',
  'EXECUTION_IN_PROGRESS',
  'EXECUTION_SUCCESS',
  'EXECUTION_FAILURE',
  'REVERSE_IN_PROGRESS',
  'REVERSE_SUCCESS',
  'REVERSE_FAILURE',
  'RESET_IN_PROGRESS',
  'RESET_FAILURE',
])

export type ActionStatus = v.InferOutput<typeof ActionStatusSchema>

export const ActionSchema = v.pipe(
  v.object({
    ActionId: v.intersect([
      ActionIdSchema,
      v.pipe(
        v.any(),
        v.description('A system-generated universally unique identifier (UUID) for the action. '),
      ),
    ]),
    BudgetName: BudgetNameSchema,
    NotificationType: NotificationTypeSchema,
    ActionType: v.intersect([
      ActionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of action. This defines the type of tasks that can be carried out by this action. This field also determines the format for definition. ',
        ),
      ),
    ]),
    ActionThreshold: v.intersect([
      ActionThresholdSchema,
      v.pipe(v.any(), v.description('The trigger threshold of the action. ')),
    ]),
    Definition: v.intersect([
      DefinitionSchema,
      v.pipe(v.any(), v.description('Where you specify all of the type-specific parameters. ')),
    ]),
    ExecutionRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The role passed for action execution and reversion. Roles and actions must be in the same account. ',
        ),
      ),
    ]),
    ApprovalModel: v.intersect([
      ApprovalModelSchema,
      v.pipe(
        v.any(),
        v.description('This specifies if the action needs manual or automatic approval. '),
      ),
    ]),
    Status: v.intersect([
      ActionStatusSchema,
      v.pipe(v.any(), v.description('The status of the action. ')),
    ]),
    Subscribers: SubscribersSchema,
  }),
  v.description('A budget action resource. '),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const DeleteBudgetActionResponseSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  Action: ActionSchema,
})

export type DeleteBudgetActionResponse = v.InferOutput<typeof DeleteBudgetActionResponseSchema>

export const DeleteBudgetActionRequestSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: v.intersect([
    ActionIdSchema,
    v.pipe(
      v.any(),
      v.description(' A system-generated universally unique identifier (UUID) for the action. '),
    ),
  ]),
})

export type DeleteBudgetActionRequest = v.InferOutput<typeof DeleteBudgetActionRequestSchema>

export const ResourceLockedExceptionSchema = v.any()

export type ResourceLockedException = v.InferOutput<typeof ResourceLockedExceptionSchema>

export const DeleteNotificationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Response of DeleteNotification '),
)

export type DeleteNotificationResponse = v.InferOutput<typeof DeleteNotificationResponseSchema>

export const DeleteNotificationRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget whose notification you want to delete.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the budget whose notification you want to delete.'),
      ),
    ]),
    Notification: v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The notification that you want to delete.')),
    ]),
  }),
  v.description(' Request of DeleteNotification '),
)

export type DeleteNotificationRequest = v.InferOutput<typeof DeleteNotificationRequestSchema>

export const DeleteSubscriberResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Response of DeleteSubscriber '),
)

export type DeleteSubscriberResponse = v.InferOutput<typeof DeleteSubscriberResponseSchema>

export const DeleteSubscriberRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget whose subscriber you want to delete.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(v.any(), v.description('The name of the budget whose subscriber you want to delete.')),
    ]),
    Notification: v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The notification whose subscriber you want to delete.')),
    ]),
    Subscriber: v.intersect([
      SubscriberSchema,
      v.pipe(v.any(), v.description('The subscriber that you want to delete.')),
    ]),
  }),
  v.description(' Request of DeleteSubscriber '),
)

export type DeleteSubscriberRequest = v.InferOutput<typeof DeleteSubscriberRequestSchema>

export const DescribeBudgetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Budget: v.intersect([
        BudgetSchema,
        v.pipe(v.any(), v.description('The description of the budget.')),
      ]),
    }),
  ),
  v.description(' Response of DescribeBudget '),
)

export type DescribeBudgetResponse = v.InferOutput<typeof DescribeBudgetResponseSchema>

export const DescribeBudgetRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget that you want a description of.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(v.any(), v.description('The name of the budget that you want a description of.')),
    ]),
  }),
  v.description(' Request of DescribeBudget '),
)

export type DescribeBudgetRequest = v.InferOutput<typeof DescribeBudgetRequestSchema>

export const DescribeBudgetActionResponseSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  Action: v.intersect([
    ActionSchema,
    v.pipe(v.any(), v.description(' A budget action resource. ')),
  ]),
})

export type DescribeBudgetActionResponse = v.InferOutput<typeof DescribeBudgetActionResponseSchema>

export const DescribeBudgetActionRequestSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: v.intersect([
    ActionIdSchema,
    v.pipe(
      v.any(),
      v.description(' A system-generated universally unique identifier (UUID) for the action. '),
    ),
  ]),
})

export type DescribeBudgetActionRequest = v.InferOutput<typeof DescribeBudgetActionRequestSchema>

export const EventTypeSchema = v.picklist([
  'SYSTEM',
  'CREATE_ACTION',
  'DELETE_ACTION',
  'UPDATE_ACTION',
  'EXECUTE_ACTION',
])

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const GenericStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
  v.description(' A generic string.'),
)

export type GenericString = v.InferOutput<typeof GenericStringSchema>

export const ActionHistoryDetailsSchema = v.pipe(
  v.object({
    Message: GenericStringSchema,
    Action: v.intersect([
      ActionSchema,
      v.pipe(v.any(), v.description('The budget action resource. ')),
    ]),
  }),
  v.description('The description of the details for the event. '),
)

export type ActionHistoryDetails = v.InferOutput<typeof ActionHistoryDetailsSchema>

export const ActionHistorySchema = v.pipe(
  v.object({
    Timestamp: GenericTimestampSchema,
    Status: v.intersect([
      ActionStatusSchema,
      v.pipe(v.any(), v.description('The status of action at the time of the event. ')),
    ]),
    EventType: v.intersect([
      EventTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'This distinguishes between whether the events are triggered by the user or are generated by the system. ',
        ),
      ),
    ]),
    ActionHistoryDetails: v.intersect([
      ActionHistoryDetailsSchema,
      v.pipe(v.any(), v.description('The description of the details for the event. ')),
    ]),
  }),
  v.description('The historical records for a budget action. '),
)

export type ActionHistory = v.InferOutput<typeof ActionHistorySchema>

export const ActionHistoriesSchema = v.pipe(
  v.array(ActionHistorySchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ActionHistories = v.InferOutput<typeof ActionHistoriesSchema>

export const DescribeBudgetActionHistoriesResponseSchema = v.object({
  ActionHistories: v.intersect([
    ActionHistoriesSchema,
    v.pipe(v.any(), v.description(' The historical record of the budget action resource. ')),
  ]),
  NextToken: v.optional(GenericStringSchema),
})

export type DescribeBudgetActionHistoriesResponse = v.InferOutput<
  typeof DescribeBudgetActionHistoriesResponseSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.description(
    ' An integer that represents how many entries a paginated response contains. The maximum is 100.',
  ),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeBudgetActionHistoriesRequestSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: v.intersect([
    ActionIdSchema,
    v.pipe(
      v.any(),
      v.description(' A system-generated universally unique identifier (UUID) for the action. '),
    ),
  ]),
  TimePeriod: v.optional(TimePeriodSchema),
  MaxResults: v.optional(MaxResultsSchema),
  NextToken: v.optional(GenericStringSchema),
})

export type DescribeBudgetActionHistoriesRequest = v.InferOutput<
  typeof DescribeBudgetActionHistoriesRequestSchema
>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ActionsSchema = v.pipe(v.array(ActionSchema), v.minLength(0), v.maxLength(100))

export type Actions = v.InferOutput<typeof ActionsSchema>

export const DescribeBudgetActionsForAccountResponseSchema = v.object({
  Actions: v.intersect([
    ActionsSchema,
    v.pipe(v.any(), v.description(' A list of the budget action resources information. ')),
  ]),
  NextToken: v.optional(GenericStringSchema),
})

export type DescribeBudgetActionsForAccountResponse = v.InferOutput<
  typeof DescribeBudgetActionsForAccountResponseSchema
>

export const DescribeBudgetActionsForAccountRequestSchema = v.object({
  AccountId: AccountIdSchema,
  MaxResults: v.optional(MaxResultsSchema),
  NextToken: v.optional(GenericStringSchema),
})

export type DescribeBudgetActionsForAccountRequest = v.InferOutput<
  typeof DescribeBudgetActionsForAccountRequestSchema
>

export const DescribeBudgetActionsForBudgetResponseSchema = v.object({
  Actions: v.intersect([
    ActionsSchema,
    v.pipe(v.any(), v.description(' A list of the budget action resources information. ')),
  ]),
  NextToken: v.optional(GenericStringSchema),
})

export type DescribeBudgetActionsForBudgetResponse = v.InferOutput<
  typeof DescribeBudgetActionsForBudgetResponseSchema
>

export const DescribeBudgetActionsForBudgetRequestSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  MaxResults: v.optional(MaxResultsSchema),
  NextToken: v.optional(GenericStringSchema),
})

export type DescribeBudgetActionsForBudgetRequest = v.InferOutput<
  typeof DescribeBudgetActionsForBudgetRequestSchema
>

export const NotificationsSchema = v.pipe(
  v.array(NotificationSchema),
  v.description(' A list of notifications.'),
)

export type Notifications = v.InferOutput<typeof NotificationsSchema>

export const BudgetNotificationsForAccountSchema = v.pipe(
  v.partial(v.object({ Notifications: NotificationsSchema, BudgetName: BudgetNameSchema })),
  v.description(' The budget name and associated notifications for an account. '),
)

export type BudgetNotificationsForAccount = v.InferOutput<
  typeof BudgetNotificationsForAccountSchema
>

export const BudgetNotificationsForAccountListSchema = v.pipe(
  v.array(BudgetNotificationsForAccountSchema),
  v.maxLength(50),
)

export type BudgetNotificationsForAccountList = v.InferOutput<
  typeof BudgetNotificationsForAccountListSchema
>

export const DescribeBudgetNotificationsForAccountResponseSchema = v.partial(
  v.object({
    BudgetNotificationsForAccount: v.intersect([
      BudgetNotificationsForAccountListSchema,
      v.pipe(
        v.any(),
        v.description(' A list of budget names and associated notifications for an account. '),
      ),
    ]),
    NextToken: GenericStringSchema,
  }),
)

export type DescribeBudgetNotificationsForAccountResponse = v.InferOutput<
  typeof DescribeBudgetNotificationsForAccountResponseSchema
>

export const MaxResultsBudgetNotificationsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(50),
)

export type MaxResultsBudgetNotifications = v.InferOutput<
  typeof MaxResultsBudgetNotificationsSchema
>

export const DescribeBudgetNotificationsForAccountRequestSchema = v.object({
  AccountId: AccountIdSchema,
  MaxResults: v.optional(
    v.intersect([
      MaxResultsBudgetNotificationsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An integer that shows how many budget name entries a paginated response contains. ',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(GenericStringSchema),
})

export type DescribeBudgetNotificationsForAccountRequest = v.InferOutput<
  typeof DescribeBudgetNotificationsForAccountRequestSchema
>

export const ExpiredNextTokenExceptionSchema = v.any()

export type ExpiredNextTokenException = v.InferOutput<typeof ExpiredNextTokenExceptionSchema>

export const BudgetedAndActualAmountsSchema = v.pipe(
  v.partial(
    v.object({
      BudgetedAmount: v.intersect([
        SpendSchema,
        v.pipe(
          v.any(),
          v.description('The amount of cost or usage that you created the budget for.'),
        ),
      ]),
      ActualAmount: v.intersect([
        SpendSchema,
        v.pipe(v.any(), v.description('Your actual costs or usage for a budget period.')),
      ]),
      TimePeriod: v.intersect([
        TimePeriodSchema,
        v.pipe(v.any(), v.description("The time period that's covered by this budget comparison.")),
      ]),
    }),
  ),
  v.description(
    'The amount of cost or usage that you created the budget for, compared to your actual costs or usage.',
  ),
)

export type BudgetedAndActualAmounts = v.InferOutput<typeof BudgetedAndActualAmountsSchema>

export const BudgetedAndActualAmountsListSchema = v.array(BudgetedAndActualAmountsSchema)

export type BudgetedAndActualAmountsList = v.InferOutput<typeof BudgetedAndActualAmountsListSchema>

export const BudgetPerformanceHistorySchema = v.pipe(
  v.partial(
    v.object({
      BudgetName: BudgetNameSchema,
      BudgetType: BudgetTypeSchema,
      CostFilters: v.intersect([
        CostFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The history of the cost filters for a budget during the specified time period.',
          ),
        ),
      ]),
      CostTypes: v.intersect([
        CostTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The history of the cost types for a budget during the specified time period.',
          ),
        ),
      ]),
      TimeUnit: TimeUnitSchema,
      BudgetedAndActualAmountsList: v.intersect([
        BudgetedAndActualAmountsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of amounts of cost or usage that you created budgets for, which are compared to your actual costs or usage.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A history of the state of a budget at the end of the budget's specified time period.",
  ),
)

export type BudgetPerformanceHistory = v.InferOutput<typeof BudgetPerformanceHistorySchema>

export const DescribeBudgetPerformanceHistoryResponseSchema = v.partial(
  v.object({
    BudgetPerformanceHistory: v.intersect([
      BudgetPerformanceHistorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The history of how often the budget has gone into an <code>ALARM</code> state.</p> <p>For <code>DAILY</code> budgets, the history saves the state of the budget for the last 60 days. For <code>MONTHLY</code> budgets, the history saves the state of the budget for the current month plus the last 12 months. For <code>QUARTERLY</code> budgets, the history saves the state of the budget for the last four quarters.</p>',
        ),
      ),
    ]),
    NextToken: GenericStringSchema,
  }),
)

export type DescribeBudgetPerformanceHistoryResponse = v.InferOutput<
  typeof DescribeBudgetPerformanceHistoryResponseSchema
>

export const DescribeBudgetPerformanceHistoryRequestSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  TimePeriod: v.optional(
    v.intersect([
      TimePeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(MaxResultsSchema),
  NextToken: v.optional(GenericStringSchema),
})

export type DescribeBudgetPerformanceHistoryRequest = v.InferOutput<
  typeof DescribeBudgetPerformanceHistoryRequestSchema
>

export const BudgetsSchema = v.pipe(v.array(BudgetSchema), v.description(' A list of budgets.'))

export type Budgets = v.InferOutput<typeof BudgetsSchema>

export const DescribeBudgetsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Budgets: v.intersect([BudgetsSchema, v.pipe(v.any(), v.description('A list of budgets.'))]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token in the service response that indicates the next set of results that you can retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Response of DescribeBudgets '),
)

export type DescribeBudgetsResponse = v.InferOutput<typeof DescribeBudgetsResponseSchema>

export const DescribeBudgetsRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budgets that you want descriptions of.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
          ),
        ),
      ]),
    ),
  }),
  v.description(' Request of DescribeBudgets '),
)

export type DescribeBudgetsRequest = v.InferOutput<typeof DescribeBudgetsRequestSchema>

export const DescribeNotificationsForBudgetResponseSchema = v.pipe(
  v.partial(
    v.object({
      Notifications: v.intersect([
        NotificationsSchema,
        v.pipe(
          v.any(),
          v.description('A list of notifications that are associated with a budget.'),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token in the service response that indicates the next set of results that you can retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Response of GetNotificationsForBudget '),
)

export type DescribeNotificationsForBudgetResponse = v.InferOutput<
  typeof DescribeNotificationsForBudgetResponseSchema
>

export const DescribeNotificationsForBudgetRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget whose notifications you want descriptions of.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the budget whose notifications you want descriptions of.'),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
          ),
        ),
      ]),
    ),
  }),
  v.description(' Request of DescribeNotificationsForBudget '),
)

export type DescribeNotificationsForBudgetRequest = v.InferOutput<
  typeof DescribeNotificationsForBudgetRequestSchema
>

export const DescribeSubscribersForNotificationResponseSchema = v.pipe(
  v.partial(
    v.object({
      Subscribers: v.intersect([
        SubscribersSchema,
        v.pipe(
          v.any(),
          v.description('A list of subscribers that are associated with a notification.'),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token in the service response that indicates the next set of results that you can retrieve.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' Response of DescribeSubscribersForNotification '),
)

export type DescribeSubscribersForNotificationResponse = v.InferOutput<
  typeof DescribeSubscribersForNotificationResponseSchema
>

export const DescribeSubscribersForNotificationRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget whose subscribers you want descriptions of.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the budget whose subscribers you want descriptions of.'),
      ),
    ]),
    Notification: v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The notification whose subscribers you want to list.')),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
          ),
        ),
      ]),
    ),
  }),
  v.description(' Request of DescribeSubscribersForNotification '),
)

export type DescribeSubscribersForNotificationRequest = v.InferOutput<
  typeof DescribeSubscribersForNotificationRequestSchema
>

export const ExecutionTypeSchema = v.picklist([
  'APPROVE_BUDGET_ACTION',
  'RETRY_BUDGET_ACTION',
  'REVERSE_BUDGET_ACTION',
  'RESET_BUDGET_ACTION',
])

export type ExecutionType = v.InferOutput<typeof ExecutionTypeSchema>

export const ExecuteBudgetActionResponseSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: v.intersect([
    ActionIdSchema,
    v.pipe(
      v.any(),
      v.description(' A system-generated universally unique identifier (UUID) for the action. '),
    ),
  ]),
  ExecutionType: v.intersect([
    ExecutionTypeSchema,
    v.pipe(v.any(), v.description(' The type of execution. ')),
  ]),
})

export type ExecuteBudgetActionResponse = v.InferOutput<typeof ExecuteBudgetActionResponseSchema>

export const ExecuteBudgetActionRequestSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: v.intersect([
    ActionIdSchema,
    v.pipe(
      v.any(),
      v.description(' A system-generated universally unique identifier (UUID) for the action. '),
    ),
  ]),
  ExecutionType: v.intersect([
    ExecutionTypeSchema,
    v.pipe(v.any(), v.description(' The type of execution. ')),
  ]),
})

export type ExecuteBudgetActionRequest = v.InferOutput<typeof ExecuteBudgetActionRequestSchema>

export const UpdateBudgetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Response of UpdateBudget '),
)

export type UpdateBudgetResponse = v.InferOutput<typeof UpdateBudgetResponseSchema>

export const UpdateBudgetRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget that you want to update.',
        ),
      ),
    ]),
    NewBudget: v.intersect([
      BudgetSchema,
      v.pipe(v.any(), v.description('The budget that you want to update your budget to.')),
    ]),
  }),
  v.description(' Request of UpdateBudget '),
)

export type UpdateBudgetRequest = v.InferOutput<typeof UpdateBudgetRequestSchema>

export const UpdateBudgetActionResponseSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  OldAction: v.intersect([
    ActionSchema,
    v.pipe(v.any(), v.description(' The previous action resource information. ')),
  ]),
  NewAction: v.intersect([
    ActionSchema,
    v.pipe(v.any(), v.description(' The updated action resource information. ')),
  ]),
})

export type UpdateBudgetActionResponse = v.InferOutput<typeof UpdateBudgetActionResponseSchema>

export const UpdateBudgetActionRequestSchema = v.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: v.intersect([
    ActionIdSchema,
    v.pipe(
      v.any(),
      v.description(' A system-generated universally unique identifier (UUID) for the action. '),
    ),
  ]),
  NotificationType: v.optional(NotificationTypeSchema),
  ActionThreshold: v.optional(ActionThresholdSchema),
  Definition: v.optional(DefinitionSchema),
  ExecutionRoleArn: v.optional(
    v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The role passed for action execution and reversion. Roles and actions must be in the same account. ',
        ),
      ),
    ]),
  ),
  ApprovalModel: v.optional(
    v.intersect([
      ApprovalModelSchema,
      v.pipe(
        v.any(),
        v.description(' This specifies if the action needs manual or automatic approval. '),
      ),
    ]),
  ),
  Subscribers: v.optional(SubscribersSchema),
})

export type UpdateBudgetActionRequest = v.InferOutput<typeof UpdateBudgetActionRequestSchema>

export const UpdateNotificationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Response of UpdateNotification '),
)

export type UpdateNotificationResponse = v.InferOutput<typeof UpdateNotificationResponseSchema>

export const UpdateNotificationRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget whose notification you want to update.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the budget whose notification you want to update.'),
      ),
    ]),
    OldNotification: v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The previous notification that is associated with a budget.')),
    ]),
    NewNotification: v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The updated notification to be associated with a budget.')),
    ]),
  }),
  v.description(' Request of UpdateNotification '),
)

export type UpdateNotificationRequest = v.InferOutput<typeof UpdateNotificationRequestSchema>

export const UpdateSubscriberResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description(' Response of UpdateSubscriber '),
)

export type UpdateSubscriberResponse = v.InferOutput<typeof UpdateSubscriberResponseSchema>

export const UpdateSubscriberRequestSchema = v.pipe(
  v.object({
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>accountId</code> that is associated with the budget whose subscriber you want to update.',
        ),
      ),
    ]),
    BudgetName: v.intersect([
      BudgetNameSchema,
      v.pipe(v.any(), v.description('The name of the budget whose subscriber you want to update.')),
    ]),
    Notification: v.intersect([
      NotificationSchema,
      v.pipe(v.any(), v.description('The notification whose subscriber you want to update.')),
    ]),
    OldSubscriber: v.intersect([
      SubscriberSchema,
      v.pipe(
        v.any(),
        v.description('The previous subscriber that is associated with a budget notification.'),
      ),
    ]),
    NewSubscriber: v.intersect([
      SubscriberSchema,
      v.pipe(
        v.any(),
        v.description('The updated subscriber that is associated with a budget notification.'),
      ),
    ]),
  }),
  v.description(' Request of UpdateSubscriber '),
)

export type UpdateSubscriberRequest = v.InferOutput<typeof UpdateSubscriberRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSBudgetServiceGatewayCreateBudgetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.CreateBudget'),
  }),
  json: CreateBudgetRequestSchema,
  response: CreateBudgetResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.CreateBudgetAction'),
  }),
  json: CreateBudgetActionRequestSchema,
  response: CreateBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayCreateNotificationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.CreateNotification'),
  }),
  json: CreateNotificationRequestSchema,
  response: CreateNotificationResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayCreateSubscriberHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.CreateSubscriber'),
  }),
  json: CreateSubscriberRequestSchema,
  response: CreateSubscriberResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.DeleteBudget'),
  }),
  json: DeleteBudgetRequestSchema,
  response: DeleteBudgetResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.DeleteBudgetAction'),
  }),
  json: DeleteBudgetActionRequestSchema,
  response: DeleteBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteNotificationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.DeleteNotification'),
  }),
  json: DeleteNotificationRequestSchema,
  response: DeleteNotificationResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.DeleteSubscriber'),
  }),
  json: DeleteSubscriberRequestSchema,
  response: DeleteSubscriberResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeBudget'),
  }),
  json: DescribeBudgetRequestSchema,
  response: DescribeBudgetResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeBudgetAction'),
  }),
  json: DescribeBudgetActionRequestSchema,
  response: DescribeBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeBudgetActionHistories'),
    }),
    json: DescribeBudgetActionHistoriesRequestSchema,
    response: DescribeBudgetActionHistoriesResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeBudgetActionsForAccount'),
    }),
    json: DescribeBudgetActionsForAccountRequestSchema,
    response: DescribeBudgetActionsForAccountResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeBudgetActionsForBudget'),
    }),
    json: DescribeBudgetActionsForBudgetRequestSchema,
    response: DescribeBudgetActionsForBudgetResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount'),
    }),
    json: DescribeBudgetNotificationsForAccountRequestSchema,
    response: DescribeBudgetNotificationsForAccountResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory'),
    }),
    json: DescribeBudgetPerformanceHistoryRequestSchema,
    response: DescribeBudgetPerformanceHistoryResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeBudgets'),
  }),
  json: DescribeBudgetsRequestSchema,
  response: DescribeBudgetsResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeNotificationsForBudget'),
    }),
    json: DescribeNotificationsForBudgetRequestSchema,
    response: DescribeNotificationsForBudgetResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSBudgetServiceGateway.DescribeSubscribersForNotification'),
    }),
    json: DescribeSubscribersForNotificationRequestSchema,
    response: DescribeSubscribersForNotificationResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.ExecuteBudgetAction'),
  }),
  json: ExecuteBudgetActionRequestSchema,
  response: ExecuteBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.UpdateBudget'),
  }),
  json: UpdateBudgetRequestSchema,
  response: UpdateBudgetResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.UpdateBudgetAction'),
  }),
  json: UpdateBudgetActionRequestSchema,
  response: UpdateBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateNotificationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.UpdateNotification'),
  }),
  json: UpdateNotificationRequestSchema,
  response: UpdateNotificationResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSBudgetServiceGateway.UpdateSubscriber'),
  }),
  json: UpdateSubscriberRequestSchema,
  response: UpdateSubscriberResponseSchema,
})
