import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CreateBudgetResponseSchema = z
  .object({})
  .meta({ description: ' Response of CreateBudget ' })

export type CreateBudgetResponse = z.infer<typeof CreateBudgetResponseSchema>

export const AccountIdSchema = z
  .string()
  .regex(/\d{12}/)
  .length(12)
  .meta({ description: "The account ID of the user. It's a 12-digit number." })

export type AccountId = z.infer<typeof AccountIdSchema>

export const BudgetNameSchema = z
  .string()
  .regex(/[^:\\]+/)
  .min(1)
  .max(100)
  .meta({
    description:
      ' A string that represents the budget name. The ":" and "\\" characters aren\'t allowed.',
  })

export type BudgetName = z.infer<typeof BudgetNameSchema>

export const NumericValueSchema = z
  .string()
  .regex(/([0-9]*\.)?[0-9]+/)
  .min(1)
  .max(2147483647)
  .meta({ description: ' A string that represents a numeric value.' })

export type NumericValue = z.infer<typeof NumericValueSchema>

export const UnitValueSchema = z
  .string()
  .regex(/.*/)
  .min(1)
  .max(2147483647)
  .meta({
    description: " A string that represents the spend unit of a budget. It can't be null or empty.",
  })

export type UnitValue = z.infer<typeof UnitValueSchema>

export const SpendSchema = z
  .object({
    Amount: z.intersection(
      NumericValueSchema,
      z
        .any()
        .meta({
          description:
            "The cost or usage amount that's associated with a budget forecast, actual spend, or budget threshold.",
        }),
    ),
    Unit: z.intersection(
      UnitValueSchema,
      z
        .any()
        .meta({
          description:
            "The unit of measurement that's used for the budget forecast, actual spend, or budget threshold, such as USD or GBP.",
        }),
    ),
  })
  .meta({
    description:
      "<p>The amount of cost or usage that's measured for a budget.</p> <p>For example, a <code>Spend</code> for <code>3 GB</code> of S3 usage has the following parameters:</p> <ul> <li> <p>An <code>Amount</code> of <code>3</code> </p> </li> <li> <p>A <code>unit</code> of <code>GB</code> </p> </li> </ul>",
  })

export type Spend = z.infer<typeof SpendSchema>

export const PlannedBudgetLimitsSchema = z.record(z.string(), SpendSchema)

export type PlannedBudgetLimits = z.infer<typeof PlannedBudgetLimitsSchema>

export const DimensionValueSchema = z
  .string()
  .regex(/[\S\s]*/)
  .min(0)
  .max(2147483647)

export type DimensionValue = z.infer<typeof DimensionValueSchema>

export const DimensionValuesSchema = z.array(DimensionValueSchema)

export type DimensionValues = z.infer<typeof DimensionValuesSchema>

export const CostFiltersSchema = z
  .record(z.string(), DimensionValuesSchema)
  .meta({ description: ' A map that represents the cost filters that are applied to the budget.' })

export type CostFilters = z.infer<typeof CostFiltersSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBoolean = z.infer<typeof NullableBooleanSchema>

export const CostTypesSchema = z
  .object({
    IncludeTax: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget includes taxes.</p> <p>The default value is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    IncludeSubscription: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget includes subscriptions.</p> <p>The default value is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    UseBlended: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget uses a blended rate.</p> <p>The default value is <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
    IncludeRefund: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget includes refunds.</p> <p>The default value is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    IncludeCredit: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget includes credits.</p> <p>The default value is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    IncludeUpfront: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget includes upfront RI costs.</p> <p>The default value is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    IncludeRecurring: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget includes recurring fees such as monthly RI fees.</p> <p>The default value is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    IncludeOtherSubscription: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget includes non-RI subscription costs.</p> <p>The default value is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    IncludeSupport: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget includes support subscription fees.</p> <p>The default value is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    IncludeDiscount: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget includes discounts.</p> <p>The default value is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    UseAmortized: z
      .intersection(
        NullableBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether a budget uses the amortized rate.</p> <p>The default value is <code>false</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The types of cost that are included in a <code>COST</code> budget, such as tax and subscriptions.</p> <p> <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, and <code>SAVINGS_PLANS_COVERAGE</code> budgets don't have <code>CostTypes</code>.</p>",
  })

export type CostTypes = z.infer<typeof CostTypesSchema>

export const TimeUnitSchema = z
  .enum(['DAILY', 'MONTHLY', 'QUARTERLY', 'ANNUALLY'])
  .meta({ description: ' The time unit of the budget, such as MONTHLY or QUARTERLY.' })

export type TimeUnit = z.infer<typeof TimeUnitSchema>

export const GenericTimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: " A generic time stamp. In Java, it's transformed to a <code>Date</code> object.",
  })

export type GenericTimestamp = z.infer<typeof GenericTimestampSchema>

export const TimePeriodSchema = z
  .object({
    Start: z
      .intersection(
        GenericTimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The start date for a budget. If you created your budget and didn't specify a start date, Amazon Web Services defaults to the start of your chosen time period (DAILY, MONTHLY, QUARTERLY, or ANNUALLY). For example, if you created your budget on January 24, 2018, chose <code>DAILY</code>, and didn't set a start date, Amazon Web Services set your start date to <code>01/24/18 00:00 UTC</code>. If you chose <code>MONTHLY</code>, Amazon Web Services set your start date to <code>01/01/18 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API.</p> <p>You can change your start date with the <code>UpdateBudget</code> operation.</p>",
          }),
      )
      .exactOptional(),
    End: z
      .intersection(
        GenericTimestampSchema,
        z
          .any()
          .meta({
            description:
              "<p>The end date for a budget. If you didn't specify an end date, Amazon Web Services set your end date to <code>06/15/87 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API.</p> <p>After the end date, Amazon Web Services deletes the budget and all the associated notifications and subscribers. You can change your end date with the <code>UpdateBudget</code> operation.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The period of time that's covered by a budget. The period has a start date and an end date. The start date must come before the end date. There are no restrictions on the end date. ",
  })

export type TimePeriod = z.infer<typeof TimePeriodSchema>

export const CalculatedSpendSchema = z
  .object({
    ActualSpend: z.intersection(
      SpendSchema,
      z
        .any()
        .meta({
          description: 'The amount of cost, usage, RI units, or Savings Plans units that you used.',
        }),
    ),
    ForecastedSpend: z
      .intersection(
        SpendSchema,
        z
          .any()
          .meta({
            description:
              "The amount of cost, usage, RI units, or Savings Plans units that you're forecasted to use.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The spend objects that are associated with this budget. The <code>actualSpend</code> tracks how much you've used, cost, usage, RI units, or Savings Plans units and the <code>forecastedSpend</code> tracks how much that you're predicted to spend based on your historical usage profile.</p> <p>For example, if it's the 20th of the month and you have spent <code>50</code> dollars on Amazon EC2, your <code>actualSpend</code> is <code>50 USD</code>, and your <code>forecastedSpend</code> is <code>75 USD</code>.</p>",
  })

export type CalculatedSpend = z.infer<typeof CalculatedSpendSchema>

export const BudgetTypeSchema = z
  .enum([
    'USAGE',
    'COST',
    'RI_UTILIZATION',
    'RI_COVERAGE',
    'SAVINGS_PLANS_UTILIZATION',
    'SAVINGS_PLANS_COVERAGE',
  ])
  .meta({
    description:
      '<p> The type of a budget. It must be one of the following types: </p> <p> <code>COST</code>, <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, or <code>SAVINGS_PLANS_COVERAGE</code>.</p>',
  })

export type BudgetType = z.infer<typeof BudgetTypeSchema>

export const AutoAdjustTypeSchema = z.enum(['HISTORICAL', 'FORECAST'])

export type AutoAdjustType = z.infer<typeof AutoAdjustTypeSchema>

export const AdjustmentPeriodSchema = z.int().min(1).max(60)

export type AdjustmentPeriod = z.infer<typeof AdjustmentPeriodSchema>

export const HistoricalOptionsSchema = z
  .object({
    BudgetAdjustmentPeriod: z.intersection(
      AdjustmentPeriodSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of budget periods included in the moving-average calculation that determines your auto-adjusted budget amount. The maximum value depends on the <code>TimeUnit</code> granularity of the budget:</p> <ul> <li> <p>For the <code>DAILY</code> granularity, the maximum value is <code>60</code>.</p> </li> <li> <p>For the <code>MONTHLY</code> granularity, the maximum value is <code>12</code>.</p> </li> <li> <p>For the <code>QUARTERLY</code> granularity, the maximum value is <code>4</code>.</p> </li> <li> <p>For the <code>ANNUALLY</code> granularity, the maximum value is <code>1</code>.</p> </li> </ul>',
        }),
    ),
    LookBackAvailablePeriods: z
      .intersection(
        AdjustmentPeriodSchema,
        z
          .any()
          .meta({
            description:
              '<p>The integer that describes how many budget periods in your <code>BudgetAdjustmentPeriod</code> are included in the calculation of your current <code>BudgetLimit</code>. If the first budget period in your <code>BudgetAdjustmentPeriod</code> has no cost data, then that budget period isn’t included in the average that determines your budget limit. </p> <p>For example, if you set <code>BudgetAdjustmentPeriod</code> as <code>4</code> quarters, but your account had no cost data in the first quarter, then only the last three quarters are included in the calculation. In this scenario, <code>LookBackAvailablePeriods</code> returns <code>3</code>. </p> <p>You can’t set your own <code>LookBackAvailablePeriods</code>. The value is automatically calculated from the <code>BudgetAdjustmentPeriod</code> and your historical cost data.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The parameters that define or describe the historical data that your auto-adjusting budget is based on.',
  })

export type HistoricalOptions = z.infer<typeof HistoricalOptionsSchema>

export const AutoAdjustDataSchema = z
  .object({
    AutoAdjustType: z.intersection(
      AutoAdjustTypeSchema,
      z
        .any()
        .meta({
          description:
            'The string that defines whether your budget auto-adjusts based on historical or forecasted data.',
        }),
    ),
    HistoricalOptions: z
      .intersection(
        HistoricalOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The parameters that define or describe the historical data that your auto-adjusting budget is based on.',
          }),
      )
      .exactOptional(),
    LastAutoAdjustTime: z
      .intersection(
        GenericTimestampSchema,
        z.any().meta({ description: 'The last time that your budget was auto-adjusted.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The parameters that determine the budget amount for an auto-adjusting budget.',
  })

export type AutoAdjustData = z.infer<typeof AutoAdjustDataSchema>

export const BudgetSchema = z
  .object({
    BudgetName: z.intersection(
      BudgetNameSchema,
      z
        .any()
        .meta({
          description:
            "The name of a budget. The name must be unique within an account. The <code>:</code> and <code>\\</code> characters aren't allowed in <code>BudgetName</code>.",
        }),
    ),
    BudgetLimit: z
      .intersection(
        SpendSchema,
        z
          .any()
          .meta({
            description:
              "<p>The total amount of cost, usage, RI utilization, RI coverage, Savings Plans utilization, or Savings Plans coverage that you want to track with your budget.</p> <p> <code>BudgetLimit</code> is required for cost or usage budgets, but optional for RI or Savings Plans utilization or coverage budgets. RI and Savings Plans utilization or coverage budgets default to <code>100</code>. This is the only valid value for RI or Savings Plans utilization or coverage budgets. You can't use <code>BudgetLimit</code> with <code>PlannedBudgetLimits</code> for <code>CreateBudget</code> and <code>UpdateBudget</code> actions. </p>",
          }),
      )
      .exactOptional(),
    PlannedBudgetLimits: z
      .intersection(
        PlannedBudgetLimitsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map containing multiple <code>BudgetLimit</code>, including current or future limits.</p> <p> <code>PlannedBudgetLimits</code> is available for cost or usage budget and supports both monthly and quarterly <code>TimeUnit</code>. </p> <p>For monthly budgets, provide 12 months of <code>PlannedBudgetLimits</code> values. This must start from the current month and include the next 11 months. The <code>key</code> is the start of the month, <code>UTC</code> in epoch seconds. </p> <p>For quarterly budgets, provide four quarters of <code>PlannedBudgetLimits</code> value entries in standard calendar quarter increments. This must start from the current quarter and include the next three quarters. The <code>key</code> is the start of the quarter, <code>UTC</code> in epoch seconds. </p> <p>If the planned budget expires before 12 months for monthly or four quarters for quarterly, provide the <code>PlannedBudgetLimits</code> values only for the remaining periods.</p> <p>If the budget begins at a date in the future, provide <code>PlannedBudgetLimits</code> values from the start date of the budget. </p> <p>After all of the <code>BudgetLimit</code> values in <code>PlannedBudgetLimits</code> are used, the budget continues to use the last limit as the <code>BudgetLimit</code>. At that point, the planned budget provides the same experience as a fixed budget. </p> <p> <code>DescribeBudget</code> and <code>DescribeBudgets</code> response along with <code>PlannedBudgetLimits</code> also contain <code>BudgetLimit</code> representing the current month or quarter limit present in <code>PlannedBudgetLimits</code>. This only applies to budgets that are created with <code>PlannedBudgetLimits</code>. Budgets that are created without <code>PlannedBudgetLimits</code> only contain <code>BudgetLimit</code>. They don't contain <code>PlannedBudgetLimits</code>.</p>",
          }),
      )
      .exactOptional(),
    CostFilters: z
      .intersection(
        CostFiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>The cost filters, such as <code>Region</code>, <code>Service</code>, <code>member account</code>, <code>Tag</code>, or <code>Cost Category</code>, that are applied to a budget.</p> <p>Amazon Web Services Budgets supports the following services as a <code>Service</code> filter for RI budgets:</p> <ul> <li> <p>Amazon EC2</p> </li> <li> <p>Amazon Redshift</p> </li> <li> <p>Amazon Relational Database Service</p> </li> <li> <p>Amazon ElastiCache</p> </li> <li> <p>Amazon OpenSearch Service</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CostTypes: z
      .intersection(
        CostTypesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The types of costs that are included in this <code>COST</code> budget.</p> <p> <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, and <code>SAVINGS_PLANS_COVERAGE</code> budgets do not have <code>CostTypes</code>.</p>',
          }),
      )
      .exactOptional(),
    TimeUnit: z.intersection(
      TimeUnitSchema,
      z
        .any()
        .meta({
          description: 'The length of time until a budget resets the actual and forecasted spend.',
        }),
    ),
    TimePeriod: z
      .intersection(
        TimePeriodSchema,
        z
          .any()
          .meta({
            description:
              "<p>The period of time that's covered by a budget. You setthe start date and end date. The start date must come before the end date. The end date must come before <code>06/15/87 00:00 UTC</code>. </p> <p>If you create your budget and don't specify a start date, Amazon Web Services defaults to the start of your chosen time period (DAILY, MONTHLY, QUARTERLY, or ANNUALLY). For example, if you created your budget on January 24, 2018, chose <code>DAILY</code>, and didn't set a start date, Amazon Web Services set your start date to <code>01/24/18 00:00 UTC</code>. If you chose <code>MONTHLY</code>, Amazon Web Services set your start date to <code>01/01/18 00:00 UTC</code>. If you didn't specify an end date, Amazon Web Services set your end date to <code>06/15/87 00:00 UTC</code>. The defaults are the same for the Billing and Cost Management console and the API. </p> <p>You can change either date with the <code>UpdateBudget</code> operation.</p> <p>After the end date, Amazon Web Services deletes the budget and all the associated notifications and subscribers.</p>",
          }),
      )
      .exactOptional(),
    CalculatedSpend: z
      .intersection(
        CalculatedSpendSchema,
        z
          .any()
          .meta({ description: 'The actual and forecasted cost or usage that the budget tracks.' }),
      )
      .exactOptional(),
    BudgetType: z.intersection(
      BudgetTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies whether this budget tracks costs, usage, RI utilization, RI coverage, Savings Plans utilization, or Savings Plans coverage.',
        }),
    ),
    LastUpdatedTime: z
      .intersection(
        GenericTimestampSchema,
        z.any().meta({ description: 'The last time that you updated this budget.' }),
      )
      .exactOptional(),
    AutoAdjustData: z
      .intersection(
        AutoAdjustDataSchema,
        z
          .any()
          .meta({
            description:
              'The parameters that determine the budget amount for an auto-adjusting budget.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Represents the output of the <code>CreateBudget</code> operation. The content consists of the detailed metadata and data file information, and the current status of the <code>budget</code> object.</p> <p>This is the Amazon Resource Name (ARN) pattern for a budget: </p> <p> <code>arn:aws:budgets::AccountId:budget/budgetName</code> </p>',
  })

export type Budget = z.infer<typeof BudgetSchema>

export const NotificationTypeSchema = z
  .enum(['ACTUAL', 'FORECASTED'])
  .meta({ description: ' The type of a notification. It must be ACTUAL or FORECASTED.' })

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const ComparisonOperatorSchema = z
  .enum(['GREATER_THAN', 'LESS_THAN', 'EQUAL_TO'])
  .meta({
    description:
      '<p> The comparison operator of a notification. Currently, the service supports the following operators:</p> <p> <code>GREATER_THAN</code>, <code>LESS_THAN</code>, <code>EQUAL_TO</code> </p>',
  })

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const NotificationThresholdSchema = z
  .number()
  .min(0)
  .max(15000000000000)
  .meta({ description: ' The threshold of a notification.' })

export type NotificationThreshold = z.infer<typeof NotificationThresholdSchema>

export const ThresholdTypeSchema = z
  .enum(['PERCENTAGE', 'ABSOLUTE_VALUE'])
  .meta({ description: ' The type of threshold for a notification.' })

export type ThresholdType = z.infer<typeof ThresholdTypeSchema>

export const NotificationStateSchema = z.enum(['OK', 'ALARM'])

export type NotificationState = z.infer<typeof NotificationStateSchema>

export const NotificationSchema = z
  .object({
    NotificationType: z.intersection(
      NotificationTypeSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether the notification is for how much you have spent (<code>ACTUAL</code>) or for how much that you're forecasted to spend (<code>FORECASTED</code>).",
        }),
    ),
    ComparisonOperator: z.intersection(
      ComparisonOperatorSchema,
      z.any().meta({ description: "The comparison that's used for this notification." }),
    ),
    Threshold: z.intersection(
      NotificationThresholdSchema,
      z
        .any()
        .meta({
          description:
            "The threshold that's associated with a notification. Thresholds are always a percentage, and many customers find value being alerted between 50% - 200% of the budgeted amount. The maximum limit for your threshold is 1,000,000% above the budgeted amount.",
        }),
    ),
    ThresholdType: z
      .intersection(
        ThresholdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of threshold for a notification. For <code>ABSOLUTE_VALUE</code> thresholds, Amazon Web Services notifies you when you go over or are forecasted to go over your total cost threshold. For <code>PERCENTAGE</code> thresholds, Amazon Web Services notifies you when you go over or are forecasted to go over a certain percentage of your forecasted spend. For example, if you have a budget for 200 dollars and you have a <code>PERCENTAGE</code> threshold of 80%, Amazon Web Services notifies you when you go over 160 dollars.',
          }),
      )
      .exactOptional(),
    NotificationState: z
      .intersection(
        NotificationStateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether this notification is in alarm. If a budget notification is in the <code>ALARM</code> state, you passed the set threshold for the budget.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A notification that's associated with a budget. A budget can have up to ten notifications. </p> <p>Each notification must have at least one subscriber. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.</p> <p>For example, if you have a budget for 200 dollars and you want to be notified when you go over 160 dollars, create a notification with the following parameters:</p> <ul> <li> <p>A notificationType of <code>ACTUAL</code> </p> </li> <li> <p>A <code>thresholdType</code> of <code>PERCENTAGE</code> </p> </li> <li> <p>A <code>comparisonOperator</code> of <code>GREATER_THAN</code> </p> </li> <li> <p>A notification <code>threshold</code> of <code>80</code> </p> </li> </ul>",
  })

export type Notification = z.infer<typeof NotificationSchema>

export const SubscriptionTypeSchema = z
  .enum(['SNS', 'EMAIL'])
  .meta({ description: ' The subscription type of the subscriber. It can be SMS or EMAIL.' })

export type SubscriptionType = z.infer<typeof SubscriptionTypeSchema>

export const SubscriberAddressSchema = z
  .string()
  .regex(/(.*[\n\r\t\f\ ]?)*/)
  .min(1)
  .max(2147483647)
  .meta({
    description:
      " A string that contains an email address or SNS topic for the subscriber's address.",
  })

export type SubscriberAddress = z.infer<typeof SubscriberAddressSchema>

export const SubscriberSchema = z
  .object({
    SubscriptionType: z.intersection(
      SubscriptionTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of notification that Amazon Web Services sends to a subscriber.',
        }),
    ),
    Address: z.intersection(
      SubscriberAddressSchema,
      z
        .any()
        .meta({
          description:
            "<p>The address that Amazon Web Services sends budget notifications to, either an SNS topic or an email.</p> <p>When you create a subscriber, the value of <code>Address</code> can't contain line breaks.</p>",
        }),
    ),
  })
  .meta({
    description:
      '<p>The subscriber to a budget notification. The subscriber consists of a subscription type and either an Amazon SNS topic or an email address.</p> <p>For example, an email subscriber has the following parameters:</p> <ul> <li> <p>A <code>subscriptionType</code> of <code>EMAIL</code> </p> </li> <li> <p>An <code>address</code> of <code>example@example.com</code> </p> </li> </ul>',
  })

export type Subscriber = z.infer<typeof SubscriberSchema>

export const SubscribersSchema = z
  .array(SubscriberSchema)
  .min(1)
  .max(11)
  .meta({ description: ' A list of subscribers.' })

export type Subscribers = z.infer<typeof SubscribersSchema>

export const NotificationWithSubscribersSchema = z
  .object({
    Notification: z.intersection(
      NotificationSchema,
      z.any().meta({ description: "The notification that's associated with a budget." }),
    ),
    Subscribers: z.intersection(
      SubscribersSchema,
      z
        .any()
        .meta({ description: 'A list of subscribers who are subscribed to this notification.' }),
    ),
  })
  .meta({
    description:
      'A notification with subscribers. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.',
  })

export type NotificationWithSubscribers = z.infer<typeof NotificationWithSubscribersSchema>

export const NotificationWithSubscribersListSchema = z
  .array(NotificationWithSubscribersSchema)
  .max(10)
  .meta({ description: ' A list of notifications, each with a list of subscribers.' })

export type NotificationWithSubscribersList = z.infer<typeof NotificationWithSubscribersListSchema>

export const CreateBudgetRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({ description: 'The <code>accountId</code> that is associated with the budget.' }),
    ),
    Budget: z.intersection(
      BudgetSchema,
      z.any().meta({ description: 'The budget object that you want to create.' }),
    ),
    NotificationsWithSubscribers: z
      .intersection(
        NotificationWithSubscribersListSchema,
        z
          .any()
          .meta({
            description:
              'A notification that you want to associate with a budget. A budget can have up to five notifications, and each notification can have one SNS subscriber and up to 10 email subscribers. If you include notifications and subscribers in your <code>CreateBudget</code> call, Amazon Web Services creates the notifications and subscribers for you.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Request of CreateBudget ' })

export type CreateBudgetRequest = z.infer<typeof CreateBudgetRequestSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const InternalErrorExceptionSchema = z.any()

export type InternalErrorException = z.infer<typeof InternalErrorExceptionSchema>

export const CreationLimitExceededExceptionSchema = z.any()

export type CreationLimitExceededException = z.infer<typeof CreationLimitExceededExceptionSchema>

export const DuplicateRecordExceptionSchema = z.any()

export type DuplicateRecordException = z.infer<typeof DuplicateRecordExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ActionIdSchema = z
  .string()
  .regex(/^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$/)
  .length(36)

export type ActionId = z.infer<typeof ActionIdSchema>

export const CreateBudgetActionResponseSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: z.intersection(
    ActionIdSchema,
    z
      .any()
      .meta({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
  ),
})

export type CreateBudgetActionResponse = z.infer<typeof CreateBudgetActionResponseSchema>

export const ActionTypeSchema = z.enum([
  'APPLY_IAM_POLICY',
  'APPLY_SCP_POLICY',
  'RUN_SSM_DOCUMENTS',
])

export type ActionType = z.infer<typeof ActionTypeSchema>

export const ActionThresholdSchema = z
  .object({
    ActionThresholdValue: NotificationThresholdSchema,
    ActionThresholdType: ThresholdTypeSchema,
  })
  .meta({ description: 'The trigger threshold of the action. ' })

export type ActionThreshold = z.infer<typeof ActionThresholdSchema>

export const PolicyArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::(\d{12}|aws):policy(\u002F[\u0021-\u007F]+\u002F|\u002F)[\w+=,.@-]+$/,
  )
  .min(25)
  .max(684)

export type PolicyArn = z.infer<typeof PolicyArnSchema>

export const RoleSchema = z
  .string()
  .regex(/^([\u0021-\u007F]+\u002F)?[\w+=,.@-]+$/)
  .min(1)
  .max(576)

export type Role = z.infer<typeof RoleSchema>

export const RolesSchema = z.array(RoleSchema).min(1).max(100)

export type Roles = z.infer<typeof RolesSchema>

export const GroupSchema = z
  .string()
  .regex(/^([\u0021-\u007F]+\u002F)?[\w+=,.@-]+$/)
  .min(1)
  .max(640)

export type Group = z.infer<typeof GroupSchema>

export const GroupsSchema = z.array(GroupSchema).min(1).max(100)

export type Groups = z.infer<typeof GroupsSchema>

export const UserSchema = z
  .string()
  .regex(/^([\u0021-\u007F]+\u002F)?[\w+=,.@-]+$/)
  .min(1)
  .max(576)

export type User = z.infer<typeof UserSchema>

export const UsersSchema = z.array(UserSchema).min(1).max(100)

export type Users = z.infer<typeof UsersSchema>

export const IamActionDefinitionSchema = z
  .object({
    PolicyArn: z.intersection(
      PolicyArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the policy to be attached. ' }),
    ),
    Roles: z
      .intersection(
        RolesSchema,
        z
          .any()
          .meta({
            description: 'A list of roles to be attached. There must be at least one role. ',
          }),
      )
      .exactOptional(),
    Groups: z
      .intersection(
        GroupsSchema,
        z
          .any()
          .meta({
            description: 'A list of groups to be attached. There must be at least one group. ',
          }),
      )
      .exactOptional(),
    Users: z
      .intersection(
        UsersSchema,
        z
          .any()
          .meta({
            description: 'A list of users to be attached. There must be at least one user. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Identity and Access Management (IAM) action definition details. ' })

export type IamActionDefinition = z.infer<typeof IamActionDefinitionSchema>

export const PolicyIdSchema = z
  .string()
  .regex(/^p-[0-9a-zA-Z_]{8,128}$/)
  .min(10)
  .max(130)

export type PolicyId = z.infer<typeof PolicyIdSchema>

export const TargetIdSchema = z
  .string()
  .regex(/^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)|(\d{12})/)
  .min(12)
  .max(68)

export type TargetId = z.infer<typeof TargetIdSchema>

export const TargetIdsSchema = z.array(TargetIdSchema).min(1).max(100)

export type TargetIds = z.infer<typeof TargetIdsSchema>

export const ScpActionDefinitionSchema = z
  .object({
    PolicyId: z.intersection(
      PolicyIdSchema,
      z.any().meta({ description: 'The policy ID attached. ' }),
    ),
    TargetIds: z.intersection(
      TargetIdsSchema,
      z.any().meta({ description: 'A list of target IDs. ' }),
    ),
  })
  .meta({ description: 'The service control policies (SCP) action definition details. ' })

export type ScpActionDefinition = z.infer<typeof ScpActionDefinitionSchema>

export const ActionSubTypeSchema = z.enum(['STOP_EC2_INSTANCES', 'STOP_RDS_INSTANCES'])

export type ActionSubType = z.infer<typeof ActionSubTypeSchema>

export const RegionSchema = z
  .string()
  .regex(/^\w{2}-\w+(-\w+)?-\d$/)
  .min(9)
  .max(20)

export type Region = z.infer<typeof RegionSchema>

export const InstanceIdSchema = z
  .string()
  .regex(/^i-(\w{8}|\w{17})$|^[a-zA-Z]([\w-]{0,61}\w)?$/)
  .min(1)
  .max(63)

export type InstanceId = z.infer<typeof InstanceIdSchema>

export const InstanceIdsSchema = z.array(InstanceIdSchema).min(1).max(100)

export type InstanceIds = z.infer<typeof InstanceIdsSchema>

export const SsmActionDefinitionSchema = z
  .object({
    ActionSubType: z.intersection(
      ActionSubTypeSchema,
      z.any().meta({ description: 'The action subType. ' }),
    ),
    Region: z.intersection(
      RegionSchema,
      z.any().meta({ description: 'The Region to run the SSM document. ' }),
    ),
    InstanceIds: z.intersection(
      InstanceIdsSchema,
      z.any().meta({ description: 'The EC2 and RDS instance IDs. ' }),
    ),
  })
  .meta({
    description: 'The Amazon Web Services Systems Manager (SSM) action definition details. ',
  })

export type SsmActionDefinition = z.infer<typeof SsmActionDefinitionSchema>

export const DefinitionSchema = z
  .object({
    IamActionDefinition: z
      .intersection(
        IamActionDefinitionSchema,
        z
          .any()
          .meta({
            description: 'The Identity and Access Management (IAM) action definition details. ',
          }),
      )
      .exactOptional(),
    ScpActionDefinition: z
      .intersection(
        ScpActionDefinitionSchema,
        z
          .any()
          .meta({ description: 'The service control policies (SCPs) action definition details. ' }),
      )
      .exactOptional(),
    SsmActionDefinition: z
      .intersection(
        SsmActionDefinitionSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Systems Manager (SSM) action definition details. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies all of the type-specific parameters. ' })

export type Definition = z.infer<typeof DefinitionSchema>

export const RoleArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::\d{12}:role(\u002F[\u0021-\u007F]+\u002F|\u002F)[\w+=,.@-]+$/,
  )
  .min(32)
  .max(618)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const ApprovalModelSchema = z.enum(['AUTOMATIC', 'MANUAL'])

export type ApprovalModel = z.infer<typeof ApprovalModelSchema>

export const CreateBudgetActionRequestSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  NotificationType: NotificationTypeSchema,
  ActionType: z.intersection(
    ActionTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The type of action. This defines the type of tasks that can be carried out by this action. This field also determines the format for definition. ',
      }),
  ),
  ActionThreshold: ActionThresholdSchema,
  Definition: DefinitionSchema,
  ExecutionRoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          ' The role passed for action execution and reversion. Roles and actions must be in the same account. ',
      }),
  ),
  ApprovalModel: z.intersection(
    ApprovalModelSchema,
    z
      .any()
      .meta({ description: ' This specifies if the action needs manual or automatic approval. ' }),
  ),
  Subscribers: SubscribersSchema,
})

export type CreateBudgetActionRequest = z.infer<typeof CreateBudgetActionRequestSchema>

export const NotFoundExceptionSchema = z.any()

export type NotFoundException = z.infer<typeof NotFoundExceptionSchema>

export const CreateNotificationResponseSchema = z
  .object({})
  .meta({ description: ' Response of CreateNotification ' })

export type CreateNotificationResponse = z.infer<typeof CreateNotificationResponseSchema>

export const CreateNotificationRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget that you want to create a notification for.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the budget that you want Amazon Web Services to notify you about. Budget names must be unique within an account.',
        }),
    ),
    Notification: z.intersection(
      NotificationSchema,
      z.any().meta({ description: 'The notification that you want to create.' }),
    ),
    Subscribers: z.intersection(
      SubscribersSchema,
      z
        .any()
        .meta({
          description:
            'A list of subscribers that you want to associate with the notification. Each notification can have one SNS subscriber and up to 10 email subscribers.',
        }),
    ),
  })
  .meta({ description: ' Request of CreateNotification ' })

export type CreateNotificationRequest = z.infer<typeof CreateNotificationRequestSchema>

export const CreateSubscriberResponseSchema = z
  .object({})
  .meta({ description: ' Response of CreateSubscriber ' })

export type CreateSubscriberResponse = z.infer<typeof CreateSubscriberResponseSchema>

export const CreateSubscriberRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget that you want to create a subscriber for.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the budget that you want to subscribe to. Budget names must be unique within an account.',
        }),
    ),
    Notification: z.intersection(
      NotificationSchema,
      z.any().meta({ description: 'The notification that you want to create a subscriber for.' }),
    ),
    Subscriber: z.intersection(
      SubscriberSchema,
      z
        .any()
        .meta({
          description: 'The subscriber that you want to associate with a budget notification.',
        }),
    ),
  })
  .meta({ description: ' Request of CreateSubscriber ' })

export type CreateSubscriberRequest = z.infer<typeof CreateSubscriberRequestSchema>

export const DeleteBudgetResponseSchema = z
  .object({})
  .meta({ description: ' Response of DeleteBudget ' })

export type DeleteBudgetResponse = z.infer<typeof DeleteBudgetResponseSchema>

export const DeleteBudgetRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget that you want to delete.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z.any().meta({ description: 'The name of the budget that you want to delete.' }),
    ),
  })
  .meta({ description: ' Request of DeleteBudget ' })

export type DeleteBudgetRequest = z.infer<typeof DeleteBudgetRequestSchema>

export const ActionStatusSchema = z.enum([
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

export type ActionStatus = z.infer<typeof ActionStatusSchema>

export const ActionSchema = z
  .object({
    ActionId: z.intersection(
      ActionIdSchema,
      z
        .any()
        .meta({
          description: 'A system-generated universally unique identifier (UUID) for the action. ',
        }),
    ),
    BudgetName: BudgetNameSchema,
    NotificationType: NotificationTypeSchema,
    ActionType: z.intersection(
      ActionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of action. This defines the type of tasks that can be carried out by this action. This field also determines the format for definition. ',
        }),
    ),
    ActionThreshold: z.intersection(
      ActionThresholdSchema,
      z.any().meta({ description: 'The trigger threshold of the action. ' }),
    ),
    Definition: z.intersection(
      DefinitionSchema,
      z.any().meta({ description: 'Where you specify all of the type-specific parameters. ' }),
    ),
    ExecutionRoleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The role passed for action execution and reversion. Roles and actions must be in the same account. ',
        }),
    ),
    ApprovalModel: z.intersection(
      ApprovalModelSchema,
      z
        .any()
        .meta({ description: 'This specifies if the action needs manual or automatic approval. ' }),
    ),
    Status: z.intersection(
      ActionStatusSchema,
      z.any().meta({ description: 'The status of the action. ' }),
    ),
    Subscribers: SubscribersSchema,
  })
  .meta({ description: 'A budget action resource. ' })

export type Action = z.infer<typeof ActionSchema>

export const DeleteBudgetActionResponseSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  Action: ActionSchema,
})

export type DeleteBudgetActionResponse = z.infer<typeof DeleteBudgetActionResponseSchema>

export const DeleteBudgetActionRequestSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: z.intersection(
    ActionIdSchema,
    z
      .any()
      .meta({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
  ),
})

export type DeleteBudgetActionRequest = z.infer<typeof DeleteBudgetActionRequestSchema>

export const ResourceLockedExceptionSchema = z.any()

export type ResourceLockedException = z.infer<typeof ResourceLockedExceptionSchema>

export const DeleteNotificationResponseSchema = z
  .object({})
  .meta({ description: ' Response of DeleteNotification ' })

export type DeleteNotificationResponse = z.infer<typeof DeleteNotificationResponseSchema>

export const DeleteNotificationRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget whose notification you want to delete.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z
        .any()
        .meta({ description: 'The name of the budget whose notification you want to delete.' }),
    ),
    Notification: z.intersection(
      NotificationSchema,
      z.any().meta({ description: 'The notification that you want to delete.' }),
    ),
  })
  .meta({ description: ' Request of DeleteNotification ' })

export type DeleteNotificationRequest = z.infer<typeof DeleteNotificationRequestSchema>

export const DeleteSubscriberResponseSchema = z
  .object({})
  .meta({ description: ' Response of DeleteSubscriber ' })

export type DeleteSubscriberResponse = z.infer<typeof DeleteSubscriberResponseSchema>

export const DeleteSubscriberRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget whose subscriber you want to delete.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z.any().meta({ description: 'The name of the budget whose subscriber you want to delete.' }),
    ),
    Notification: z.intersection(
      NotificationSchema,
      z.any().meta({ description: 'The notification whose subscriber you want to delete.' }),
    ),
    Subscriber: z.intersection(
      SubscriberSchema,
      z.any().meta({ description: 'The subscriber that you want to delete.' }),
    ),
  })
  .meta({ description: ' Request of DeleteSubscriber ' })

export type DeleteSubscriberRequest = z.infer<typeof DeleteSubscriberRequestSchema>

export const DescribeBudgetResponseSchema = z
  .object({
    Budget: z
      .intersection(BudgetSchema, z.any().meta({ description: 'The description of the budget.' }))
      .exactOptional(),
  })
  .meta({ description: ' Response of DescribeBudget ' })

export type DescribeBudgetResponse = z.infer<typeof DescribeBudgetResponseSchema>

export const DescribeBudgetRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget that you want a description of.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z.any().meta({ description: 'The name of the budget that you want a description of.' }),
    ),
  })
  .meta({ description: ' Request of DescribeBudget ' })

export type DescribeBudgetRequest = z.infer<typeof DescribeBudgetRequestSchema>

export const DescribeBudgetActionResponseSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  Action: z.intersection(
    ActionSchema,
    z.any().meta({ description: ' A budget action resource. ' }),
  ),
})

export type DescribeBudgetActionResponse = z.infer<typeof DescribeBudgetActionResponseSchema>

export const DescribeBudgetActionRequestSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: z.intersection(
    ActionIdSchema,
    z
      .any()
      .meta({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
  ),
})

export type DescribeBudgetActionRequest = z.infer<typeof DescribeBudgetActionRequestSchema>

export const EventTypeSchema = z.enum([
  'SYSTEM',
  'CREATE_ACTION',
  'DELETE_ACTION',
  'UPDATE_ACTION',
  'EXECUTE_ACTION',
])

export type EventType = z.infer<typeof EventTypeSchema>

export const GenericStringSchema = z
  .string()
  .regex(/.*/)
  .min(0)
  .max(2147483647)
  .meta({ description: ' A generic string.' })

export type GenericString = z.infer<typeof GenericStringSchema>

export const ActionHistoryDetailsSchema = z
  .object({
    Message: GenericStringSchema,
    Action: z.intersection(
      ActionSchema,
      z.any().meta({ description: 'The budget action resource. ' }),
    ),
  })
  .meta({ description: 'The description of the details for the event. ' })

export type ActionHistoryDetails = z.infer<typeof ActionHistoryDetailsSchema>

export const ActionHistorySchema = z
  .object({
    Timestamp: GenericTimestampSchema,
    Status: z.intersection(
      ActionStatusSchema,
      z.any().meta({ description: 'The status of action at the time of the event. ' }),
    ),
    EventType: z.intersection(
      EventTypeSchema,
      z
        .any()
        .meta({
          description:
            'This distinguishes between whether the events are triggered by the user or are generated by the system. ',
        }),
    ),
    ActionHistoryDetails: z.intersection(
      ActionHistoryDetailsSchema,
      z.any().meta({ description: 'The description of the details for the event. ' }),
    ),
  })
  .meta({ description: 'The historical records for a budget action. ' })

export type ActionHistory = z.infer<typeof ActionHistorySchema>

export const ActionHistoriesSchema = z.array(ActionHistorySchema).min(0).max(100)

export type ActionHistories = z.infer<typeof ActionHistoriesSchema>

export const DescribeBudgetActionHistoriesResponseSchema = z.object({
  ActionHistories: z.intersection(
    ActionHistoriesSchema,
    z.any().meta({ description: ' The historical record of the budget action resource. ' }),
  ),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetActionHistoriesResponse = z.infer<
  typeof DescribeBudgetActionHistoriesResponseSchema
>

export const MaxResultsSchema = z
  .int()
  .min(1)
  .max(100)
  .meta({
    description:
      ' An integer that represents how many entries a paginated response contains. The maximum is 100.',
  })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeBudgetActionHistoriesRequestSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: z.intersection(
    ActionIdSchema,
    z
      .any()
      .meta({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
  ),
  TimePeriod: TimePeriodSchema.exactOptional(),
  MaxResults: MaxResultsSchema.exactOptional(),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetActionHistoriesRequest = z.infer<
  typeof DescribeBudgetActionHistoriesRequestSchema
>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ActionsSchema = z.array(ActionSchema).min(0).max(100)

export type Actions = z.infer<typeof ActionsSchema>

export const DescribeBudgetActionsForAccountResponseSchema = z.object({
  Actions: z.intersection(
    ActionsSchema,
    z.any().meta({ description: ' A list of the budget action resources information. ' }),
  ),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetActionsForAccountResponse = z.infer<
  typeof DescribeBudgetActionsForAccountResponseSchema
>

export const DescribeBudgetActionsForAccountRequestSchema = z.object({
  AccountId: AccountIdSchema,
  MaxResults: MaxResultsSchema.exactOptional(),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetActionsForAccountRequest = z.infer<
  typeof DescribeBudgetActionsForAccountRequestSchema
>

export const DescribeBudgetActionsForBudgetResponseSchema = z.object({
  Actions: z.intersection(
    ActionsSchema,
    z.any().meta({ description: ' A list of the budget action resources information. ' }),
  ),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetActionsForBudgetResponse = z.infer<
  typeof DescribeBudgetActionsForBudgetResponseSchema
>

export const DescribeBudgetActionsForBudgetRequestSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  MaxResults: MaxResultsSchema.exactOptional(),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetActionsForBudgetRequest = z.infer<
  typeof DescribeBudgetActionsForBudgetRequestSchema
>

export const NotificationsSchema = z
  .array(NotificationSchema)
  .meta({ description: ' A list of notifications.' })

export type Notifications = z.infer<typeof NotificationsSchema>

export const BudgetNotificationsForAccountSchema = z
  .object({
    Notifications: NotificationsSchema.exactOptional(),
    BudgetName: BudgetNameSchema.exactOptional(),
  })
  .meta({ description: ' The budget name and associated notifications for an account. ' })

export type BudgetNotificationsForAccount = z.infer<typeof BudgetNotificationsForAccountSchema>

export const BudgetNotificationsForAccountListSchema = z
  .array(BudgetNotificationsForAccountSchema)
  .max(50)

export type BudgetNotificationsForAccountList = z.infer<
  typeof BudgetNotificationsForAccountListSchema
>

export const DescribeBudgetNotificationsForAccountResponseSchema = z.object({
  BudgetNotificationsForAccount: z
    .intersection(
      BudgetNotificationsForAccountListSchema,
      z
        .any()
        .meta({
          description: ' A list of budget names and associated notifications for an account. ',
        }),
    )
    .exactOptional(),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetNotificationsForAccountResponse = z.infer<
  typeof DescribeBudgetNotificationsForAccountResponseSchema
>

export const MaxResultsBudgetNotificationsSchema = z.int().min(1).max(50)

export type MaxResultsBudgetNotifications = z.infer<typeof MaxResultsBudgetNotificationsSchema>

export const DescribeBudgetNotificationsForAccountRequestSchema = z.object({
  AccountId: AccountIdSchema,
  MaxResults: z
    .intersection(
      MaxResultsBudgetNotificationsSchema,
      z
        .any()
        .meta({
          description:
            ' An integer that shows how many budget name entries a paginated response contains. ',
        }),
    )
    .exactOptional(),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetNotificationsForAccountRequest = z.infer<
  typeof DescribeBudgetNotificationsForAccountRequestSchema
>

export const ExpiredNextTokenExceptionSchema = z.any()

export type ExpiredNextTokenException = z.infer<typeof ExpiredNextTokenExceptionSchema>

export const BudgetedAndActualAmountsSchema = z
  .object({
    BudgetedAmount: z
      .intersection(
        SpendSchema,
        z
          .any()
          .meta({ description: 'The amount of cost or usage that you created the budget for.' }),
      )
      .exactOptional(),
    ActualAmount: z
      .intersection(
        SpendSchema,
        z.any().meta({ description: 'Your actual costs or usage for a budget period.' }),
      )
      .exactOptional(),
    TimePeriod: z
      .intersection(
        TimePeriodSchema,
        z.any().meta({ description: "The time period that's covered by this budget comparison." }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The amount of cost or usage that you created the budget for, compared to your actual costs or usage.',
  })

export type BudgetedAndActualAmounts = z.infer<typeof BudgetedAndActualAmountsSchema>

export const BudgetedAndActualAmountsListSchema = z.array(BudgetedAndActualAmountsSchema)

export type BudgetedAndActualAmountsList = z.infer<typeof BudgetedAndActualAmountsListSchema>

export const BudgetPerformanceHistorySchema = z
  .object({
    BudgetName: BudgetNameSchema.exactOptional(),
    BudgetType: BudgetTypeSchema.exactOptional(),
    CostFilters: z
      .intersection(
        CostFiltersSchema,
        z
          .any()
          .meta({
            description:
              'The history of the cost filters for a budget during the specified time period.',
          }),
      )
      .exactOptional(),
    CostTypes: z
      .intersection(
        CostTypesSchema,
        z
          .any()
          .meta({
            description:
              'The history of the cost types for a budget during the specified time period.',
          }),
      )
      .exactOptional(),
    TimeUnit: TimeUnitSchema.exactOptional(),
    BudgetedAndActualAmountsList: z
      .intersection(
        BudgetedAndActualAmountsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of amounts of cost or usage that you created budgets for, which are compared to your actual costs or usage.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A history of the state of a budget at the end of the budget's specified time period.",
  })

export type BudgetPerformanceHistory = z.infer<typeof BudgetPerformanceHistorySchema>

export const DescribeBudgetPerformanceHistoryResponseSchema = z.object({
  BudgetPerformanceHistory: z
    .intersection(
      BudgetPerformanceHistorySchema,
      z
        .any()
        .meta({
          description:
            '<p>The history of how often the budget has gone into an <code>ALARM</code> state.</p> <p>For <code>DAILY</code> budgets, the history saves the state of the budget for the last 60 days. For <code>MONTHLY</code> budgets, the history saves the state of the budget for the current month plus the last 12 months. For <code>QUARTERLY</code> budgets, the history saves the state of the budget for the last four quarters.</p>',
        }),
    )
    .exactOptional(),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetPerformanceHistoryResponse = z.infer<
  typeof DescribeBudgetPerformanceHistoryResponseSchema
>

export const DescribeBudgetPerformanceHistoryRequestSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  TimePeriod: z
    .intersection(
      TimePeriodSchema,
      z
        .any()
        .meta({
          description:
            'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
        }),
    )
    .exactOptional(),
  MaxResults: MaxResultsSchema.exactOptional(),
  NextToken: GenericStringSchema.exactOptional(),
})

export type DescribeBudgetPerformanceHistoryRequest = z.infer<
  typeof DescribeBudgetPerformanceHistoryRequestSchema
>

export const BudgetsSchema = z.array(BudgetSchema).meta({ description: ' A list of budgets.' })

export type Budgets = z.infer<typeof BudgetsSchema>

export const DescribeBudgetsResponseSchema = z
  .object({
    Budgets: z
      .intersection(BudgetsSchema, z.any().meta({ description: 'A list of budgets.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token in the service response that indicates the next set of results that you can retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Response of DescribeBudgets ' })

export type DescribeBudgetsResponse = z.infer<typeof DescribeBudgetsResponseSchema>

export const DescribeBudgetsRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budgets that you want descriptions of.',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Request of DescribeBudgets ' })

export type DescribeBudgetsRequest = z.infer<typeof DescribeBudgetsRequestSchema>

export const DescribeNotificationsForBudgetResponseSchema = z
  .object({
    Notifications: z
      .intersection(
        NotificationsSchema,
        z.any().meta({ description: 'A list of notifications that are associated with a budget.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token in the service response that indicates the next set of results that you can retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Response of GetNotificationsForBudget ' })

export type DescribeNotificationsForBudgetResponse = z.infer<
  typeof DescribeNotificationsForBudgetResponseSchema
>

export const DescribeNotificationsForBudgetRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget whose notifications you want descriptions of.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the budget whose notifications you want descriptions of.',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Request of DescribeNotificationsForBudget ' })

export type DescribeNotificationsForBudgetRequest = z.infer<
  typeof DescribeNotificationsForBudgetRequestSchema
>

export const DescribeSubscribersForNotificationResponseSchema = z
  .object({
    Subscribers: z
      .intersection(
        SubscribersSchema,
        z
          .any()
          .meta({ description: 'A list of subscribers that are associated with a notification.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token in the service response that indicates the next set of results that you can retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Response of DescribeSubscribersForNotification ' })

export type DescribeSubscribersForNotificationResponse = z.infer<
  typeof DescribeSubscribersForNotificationResponseSchema
>

export const DescribeSubscribersForNotificationRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget whose subscribers you want descriptions of.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the budget whose subscribers you want descriptions of.',
        }),
    ),
    Notification: z.intersection(
      NotificationSchema,
      z.any().meta({ description: 'The notification whose subscribers you want to list.' }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'An optional integer that represents how many entries a paginated response contains. The maximum is 100.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token that you include in your request to indicate the next set of results that you want to retrieve.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Request of DescribeSubscribersForNotification ' })

export type DescribeSubscribersForNotificationRequest = z.infer<
  typeof DescribeSubscribersForNotificationRequestSchema
>

export const ExecutionTypeSchema = z.enum([
  'APPROVE_BUDGET_ACTION',
  'RETRY_BUDGET_ACTION',
  'REVERSE_BUDGET_ACTION',
  'RESET_BUDGET_ACTION',
])

export type ExecutionType = z.infer<typeof ExecutionTypeSchema>

export const ExecuteBudgetActionResponseSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: z.intersection(
    ActionIdSchema,
    z
      .any()
      .meta({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
  ),
  ExecutionType: z.intersection(
    ExecutionTypeSchema,
    z.any().meta({ description: ' The type of execution. ' }),
  ),
})

export type ExecuteBudgetActionResponse = z.infer<typeof ExecuteBudgetActionResponseSchema>

export const ExecuteBudgetActionRequestSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: z.intersection(
    ActionIdSchema,
    z
      .any()
      .meta({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
  ),
  ExecutionType: z.intersection(
    ExecutionTypeSchema,
    z.any().meta({ description: ' The type of execution. ' }),
  ),
})

export type ExecuteBudgetActionRequest = z.infer<typeof ExecuteBudgetActionRequestSchema>

export const UpdateBudgetResponseSchema = z
  .object({})
  .meta({ description: ' Response of UpdateBudget ' })

export type UpdateBudgetResponse = z.infer<typeof UpdateBudgetResponseSchema>

export const UpdateBudgetRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget that you want to update.',
        }),
    ),
    NewBudget: z.intersection(
      BudgetSchema,
      z.any().meta({ description: 'The budget that you want to update your budget to.' }),
    ),
  })
  .meta({ description: ' Request of UpdateBudget ' })

export type UpdateBudgetRequest = z.infer<typeof UpdateBudgetRequestSchema>

export const UpdateBudgetActionResponseSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  OldAction: z.intersection(
    ActionSchema,
    z.any().meta({ description: ' The previous action resource information. ' }),
  ),
  NewAction: z.intersection(
    ActionSchema,
    z.any().meta({ description: ' The updated action resource information. ' }),
  ),
})

export type UpdateBudgetActionResponse = z.infer<typeof UpdateBudgetActionResponseSchema>

export const UpdateBudgetActionRequestSchema = z.object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: z.intersection(
    ActionIdSchema,
    z
      .any()
      .meta({
        description: ' A system-generated universally unique identifier (UUID) for the action. ',
      }),
  ),
  NotificationType: NotificationTypeSchema.exactOptional(),
  ActionThreshold: ActionThresholdSchema.exactOptional(),
  Definition: DefinitionSchema.exactOptional(),
  ExecutionRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            ' The role passed for action execution and reversion. Roles and actions must be in the same account. ',
        }),
    )
    .exactOptional(),
  ApprovalModel: z
    .intersection(
      ApprovalModelSchema,
      z
        .any()
        .meta({
          description: ' This specifies if the action needs manual or automatic approval. ',
        }),
    )
    .exactOptional(),
  Subscribers: SubscribersSchema.exactOptional(),
})

export type UpdateBudgetActionRequest = z.infer<typeof UpdateBudgetActionRequestSchema>

export const UpdateNotificationResponseSchema = z
  .object({})
  .meta({ description: ' Response of UpdateNotification ' })

export type UpdateNotificationResponse = z.infer<typeof UpdateNotificationResponseSchema>

export const UpdateNotificationRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget whose notification you want to update.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z
        .any()
        .meta({ description: 'The name of the budget whose notification you want to update.' }),
    ),
    OldNotification: z.intersection(
      NotificationSchema,
      z.any().meta({ description: 'The previous notification that is associated with a budget.' }),
    ),
    NewNotification: z.intersection(
      NotificationSchema,
      z.any().meta({ description: 'The updated notification to be associated with a budget.' }),
    ),
  })
  .meta({ description: ' Request of UpdateNotification ' })

export type UpdateNotificationRequest = z.infer<typeof UpdateNotificationRequestSchema>

export const UpdateSubscriberResponseSchema = z
  .object({})
  .meta({ description: ' Response of UpdateSubscriber ' })

export type UpdateSubscriberResponse = z.infer<typeof UpdateSubscriberResponseSchema>

export const UpdateSubscriberRequestSchema = z
  .object({
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The <code>accountId</code> that is associated with the budget whose subscriber you want to update.',
        }),
    ),
    BudgetName: z.intersection(
      BudgetNameSchema,
      z.any().meta({ description: 'The name of the budget whose subscriber you want to update.' }),
    ),
    Notification: z.intersection(
      NotificationSchema,
      z.any().meta({ description: 'The notification whose subscriber you want to update.' }),
    ),
    OldSubscriber: z.intersection(
      SubscriberSchema,
      z
        .any()
        .meta({
          description: 'The previous subscriber that is associated with a budget notification.',
        }),
    ),
    NewSubscriber: z.intersection(
      SubscriberSchema,
      z
        .any()
        .meta({
          description: 'The updated subscriber that is associated with a budget notification.',
        }),
    ),
  })
  .meta({ description: ' Request of UpdateSubscriber ' })

export type UpdateSubscriberRequest = z.infer<typeof UpdateSubscriberRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSBudgetServiceGatewayCreateBudgetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.CreateBudget'),
  }),
  json: CreateBudgetRequestSchema,
  response: CreateBudgetResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.CreateBudgetAction'),
  }),
  json: CreateBudgetActionRequestSchema,
  response: CreateBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayCreateNotificationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.CreateNotification'),
  }),
  json: CreateNotificationRequestSchema,
  response: CreateNotificationResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayCreateSubscriberHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.CreateSubscriber'),
  }),
  json: CreateSubscriberRequestSchema,
  response: CreateSubscriberResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.DeleteBudget'),
  }),
  json: DeleteBudgetRequestSchema,
  response: DeleteBudgetResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.DeleteBudgetAction'),
  }),
  json: DeleteBudgetActionRequestSchema,
  response: DeleteBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteNotificationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.DeleteNotification'),
  }),
  json: DeleteNotificationRequestSchema,
  response: DeleteNotificationResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.DeleteSubscriber'),
  }),
  json: DeleteSubscriberRequestSchema,
  response: DeleteSubscriberResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeBudget'),
  }),
  json: DescribeBudgetRequestSchema,
  response: DescribeBudgetResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeBudgetAction'),
  }),
  json: DescribeBudgetActionRequestSchema,
  response: DescribeBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeBudgetActionHistories'),
    }),
    json: DescribeBudgetActionHistoriesRequestSchema,
    response: DescribeBudgetActionHistoriesResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeBudgetActionsForAccount'),
    }),
    json: DescribeBudgetActionsForAccountRequestSchema,
    response: DescribeBudgetActionsForAccountResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeBudgetActionsForBudget'),
    }),
    json: DescribeBudgetActionsForBudgetRequestSchema,
    response: DescribeBudgetActionsForBudgetResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount'),
    }),
    json: DescribeBudgetNotificationsForAccountRequestSchema,
    response: DescribeBudgetNotificationsForAccountResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeBudgetPerformanceHistory'),
    }),
    json: DescribeBudgetPerformanceHistoryRequestSchema,
    response: DescribeBudgetPerformanceHistoryResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeBudgets'),
  }),
  json: DescribeBudgetsRequestSchema,
  response: DescribeBudgetsResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeNotificationsForBudget'),
    }),
    json: DescribeNotificationsForBudgetRequestSchema,
    response: DescribeNotificationsForBudgetResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationHandler =
  defineHandler({
    query: z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSBudgetServiceGateway.DescribeSubscribersForNotification'),
    }),
    json: DescribeSubscribersForNotificationRequestSchema,
    response: DescribeSubscribersForNotificationResponseSchema,
  })

export const postXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.ExecuteBudgetAction'),
  }),
  json: ExecuteBudgetActionRequestSchema,
  response: ExecuteBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.UpdateBudget'),
  }),
  json: UpdateBudgetRequestSchema,
  response: UpdateBudgetResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.UpdateBudgetAction'),
  }),
  json: UpdateBudgetActionRequestSchema,
  response: UpdateBudgetActionResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateNotificationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.UpdateNotification'),
  }),
  json: UpdateNotificationRequestSchema,
  response: UpdateNotificationResponseSchema,
})

export const postXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSBudgetServiceGateway.UpdateSubscriber'),
  }),
  json: UpdateSubscriberRequestSchema,
  response: UpdateSubscriberResponseSchema,
})
