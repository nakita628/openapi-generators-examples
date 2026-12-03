import { t } from 'elysia'

export const CreateBudgetResponseSchema = t.Object(
  {},
  { description: ' Response of CreateBudget ' },
)

export const AccountIdSchema = t.String({
  pattern: '\\d{12}',
  minLength: 12,
  maxLength: 12,
  description: "The account ID of the user. It's a 12-digit number.",
})

export const BudgetNameSchema = t.String({
  pattern: '[^:\\\\]+',
  minLength: 1,
  maxLength: 100,
  description:
    ' A string that represents the budget name. The ":" and "\\" characters aren\'t allowed.',
})

export const NumericValueSchema = t.String({
  pattern: '([0-9]*\\.)?[0-9]+',
  minLength: 1,
  maxLength: 2147483647,
  description: ' A string that represents a numeric value.',
})

export const UnitValueSchema = t.String({
  pattern: '.*',
  minLength: 1,
  maxLength: 2147483647,
  description: " A string that represents the spend unit of a budget. It can't be null or empty.",
})

export const SpendSchema = t.Object(
  {
    Amount: t.Intersect([NumericValueSchema, t.Unknown()]),
    Unit: t.Intersect([UnitValueSchema, t.Unknown()]),
  },
  {
    description:
      "<p>The amount of cost or usage that's measured for a budget.</p> <p>For example, a <code>Spend</code> for <code>3 GB</code> of S3 usage has the following parameters:</p> <ul> <li> <p>An <code>Amount</code> of <code>3</code> </p> </li> <li> <p>A <code>unit</code> of <code>GB</code> </p> </li> </ul>",
  },
)

export const PlannedBudgetLimitsSchema = t.Record(t.String(), SpendSchema)

export const DimensionValueSchema = t.String({
  pattern: '[\\S\\s]*',
  minLength: 0,
  maxLength: 2147483647,
})

export const DimensionValuesSchema = t.Array(DimensionValueSchema)

export const CostFiltersSchema = t.Record(t.String(), DimensionValuesSchema, {
  description: ' A map that represents the cost filters that are applied to the budget.',
})

export const NullableBooleanSchema = t.Boolean()

export const CostTypesSchema = t.Object(
  {
    IncludeTax: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeSubscription: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    UseBlended: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeRefund: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeCredit: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeUpfront: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeRecurring: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeOtherSubscription: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeSupport: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeDiscount: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    UseAmortized: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The types of cost that are included in a <code>COST</code> budget, such as tax and subscriptions.</p> <p> <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, and <code>SAVINGS_PLANS_COVERAGE</code> budgets don't have <code>CostTypes</code>.</p>",
  },
)

export const TimeUnitSchema = t.UnionEnum(['DAILY', 'MONTHLY', 'QUARTERLY', 'ANNUALLY'], {
  description: ' The time unit of the budget, such as MONTHLY or QUARTERLY.',
  default: undefined,
})

export const GenericTimestampSchema = t.Date({
  description: " A generic time stamp. In Java, it's transformed to a <code>Date</code> object.",
})

export const TimePeriodSchema = t.Object(
  {
    Start: t.Optional(t.Intersect([GenericTimestampSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([GenericTimestampSchema, t.Unknown()])),
  },
  {
    description:
      "The period of time that's covered by a budget. The period has a start date and an end date. The start date must come before the end date. There are no restrictions on the end date. ",
  },
)

export const CalculatedSpendSchema = t.Object(
  {
    ActualSpend: t.Intersect([SpendSchema, t.Unknown()]),
    ForecastedSpend: t.Optional(t.Intersect([SpendSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The spend objects that are associated with this budget. The <code>actualSpend</code> tracks how much you've used, cost, usage, RI units, or Savings Plans units and the <code>forecastedSpend</code> tracks how much that you're predicted to spend based on your historical usage profile.</p> <p>For example, if it's the 20th of the month and you have spent <code>50</code> dollars on Amazon EC2, your <code>actualSpend</code> is <code>50 USD</code>, and your <code>forecastedSpend</code> is <code>75 USD</code>.</p>",
  },
)

export const BudgetTypeSchema = t.UnionEnum(
  [
    'USAGE',
    'COST',
    'RI_UTILIZATION',
    'RI_COVERAGE',
    'SAVINGS_PLANS_UTILIZATION',
    'SAVINGS_PLANS_COVERAGE',
  ],
  {
    description:
      '<p> The type of a budget. It must be one of the following types: </p> <p> <code>COST</code>, <code>USAGE</code>, <code>RI_UTILIZATION</code>, <code>RI_COVERAGE</code>, <code>SAVINGS_PLANS_UTILIZATION</code>, or <code>SAVINGS_PLANS_COVERAGE</code>.</p>',
    default: undefined,
  },
)

export const AutoAdjustTypeSchema = t.UnionEnum(['HISTORICAL', 'FORECAST'], { default: undefined })

export const AdjustmentPeriodSchema = t.Integer({ minimum: 1, maximum: 60 })

export const HistoricalOptionsSchema = t.Object(
  {
    BudgetAdjustmentPeriod: t.Intersect([AdjustmentPeriodSchema, t.Unknown()]),
    LookBackAvailablePeriods: t.Optional(t.Intersect([AdjustmentPeriodSchema, t.Unknown()])),
  },
  {
    description:
      'The parameters that define or describe the historical data that your auto-adjusting budget is based on.',
  },
)

export const AutoAdjustDataSchema = t.Object(
  {
    AutoAdjustType: t.Intersect([AutoAdjustTypeSchema, t.Unknown()]),
    HistoricalOptions: t.Optional(t.Intersect([HistoricalOptionsSchema, t.Unknown()])),
    LastAutoAdjustTime: t.Optional(t.Intersect([GenericTimestampSchema, t.Unknown()])),
  },
  { description: 'The parameters that determine the budget amount for an auto-adjusting budget.' },
)

export const BudgetSchema = t.Object(
  {
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    BudgetLimit: t.Optional(t.Intersect([SpendSchema, t.Unknown()])),
    PlannedBudgetLimits: t.Optional(t.Intersect([PlannedBudgetLimitsSchema, t.Unknown()])),
    CostFilters: t.Optional(t.Intersect([CostFiltersSchema, t.Unknown()])),
    CostTypes: t.Optional(t.Intersect([CostTypesSchema, t.Unknown()])),
    TimeUnit: t.Intersect([TimeUnitSchema, t.Unknown()]),
    TimePeriod: t.Optional(t.Intersect([TimePeriodSchema, t.Unknown()])),
    CalculatedSpend: t.Optional(t.Intersect([CalculatedSpendSchema, t.Unknown()])),
    BudgetType: t.Intersect([BudgetTypeSchema, t.Unknown()]),
    LastUpdatedTime: t.Optional(t.Intersect([GenericTimestampSchema, t.Unknown()])),
    AutoAdjustData: t.Optional(t.Intersect([AutoAdjustDataSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Represents the output of the <code>CreateBudget</code> operation. The content consists of the detailed metadata and data file information, and the current status of the <code>budget</code> object.</p> <p>This is the Amazon Resource Name (ARN) pattern for a budget: </p> <p> <code>arn:aws:budgets::AccountId:budget/budgetName</code> </p>',
  },
)

export const NotificationTypeSchema = t.UnionEnum(['ACTUAL', 'FORECASTED'], {
  description: ' The type of a notification. It must be ACTUAL or FORECASTED.',
  default: undefined,
})

export const ComparisonOperatorSchema = t.UnionEnum(['GREATER_THAN', 'LESS_THAN', 'EQUAL_TO'], {
  description:
    '<p> The comparison operator of a notification. Currently, the service supports the following operators:</p> <p> <code>GREATER_THAN</code>, <code>LESS_THAN</code>, <code>EQUAL_TO</code> </p>',
  default: undefined,
})

export const NotificationThresholdSchema = t.Number({
  format: 'double',
  minimum: 0,
  maximum: 15000000000000,
  description: ' The threshold of a notification.',
})

export const ThresholdTypeSchema = t.UnionEnum(['PERCENTAGE', 'ABSOLUTE_VALUE'], {
  description: ' The type of threshold for a notification.',
  default: undefined,
})

export const NotificationStateSchema = t.UnionEnum(['OK', 'ALARM'], { default: undefined })

export const NotificationSchema = t.Object(
  {
    NotificationType: t.Intersect([NotificationTypeSchema, t.Unknown()]),
    ComparisonOperator: t.Intersect([ComparisonOperatorSchema, t.Unknown()]),
    Threshold: t.Intersect([NotificationThresholdSchema, t.Unknown()]),
    ThresholdType: t.Optional(t.Intersect([ThresholdTypeSchema, t.Unknown()])),
    NotificationState: t.Optional(t.Intersect([NotificationStateSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A notification that's associated with a budget. A budget can have up to ten notifications. </p> <p>Each notification must have at least one subscriber. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.</p> <p>For example, if you have a budget for 200 dollars and you want to be notified when you go over 160 dollars, create a notification with the following parameters:</p> <ul> <li> <p>A notificationType of <code>ACTUAL</code> </p> </li> <li> <p>A <code>thresholdType</code> of <code>PERCENTAGE</code> </p> </li> <li> <p>A <code>comparisonOperator</code> of <code>GREATER_THAN</code> </p> </li> <li> <p>A notification <code>threshold</code> of <code>80</code> </p> </li> </ul>",
  },
)

export const SubscriptionTypeSchema = t.UnionEnum(['SNS', 'EMAIL'], {
  description: ' The subscription type of the subscriber. It can be SMS or EMAIL.',
  default: undefined,
})

export const SubscriberAddressSchema = t.String({
  pattern: '(.*[\\n\\r\\t\\f\\ ]?)*',
  minLength: 1,
  maxLength: 2147483647,
  description:
    " A string that contains an email address or SNS topic for the subscriber's address.",
})

export const SubscriberSchema = t.Object(
  {
    SubscriptionType: t.Intersect([SubscriptionTypeSchema, t.Unknown()]),
    Address: t.Intersect([SubscriberAddressSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The subscriber to a budget notification. The subscriber consists of a subscription type and either an Amazon SNS topic or an email address.</p> <p>For example, an email subscriber has the following parameters:</p> <ul> <li> <p>A <code>subscriptionType</code> of <code>EMAIL</code> </p> </li> <li> <p>An <code>address</code> of <code>example@example.com</code> </p> </li> </ul>',
  },
)

export const SubscribersSchema = t.Array(SubscriberSchema, {
  minItems: 1,
  maxItems: 11,
  description: ' A list of subscribers.',
})

export const NotificationWithSubscribersSchema = t.Object(
  {
    Notification: t.Intersect([NotificationSchema, t.Unknown()]),
    Subscribers: t.Intersect([SubscribersSchema, t.Unknown()]),
  },
  {
    description:
      'A notification with subscribers. A notification can have one SNS subscriber and up to 10 email subscribers, for a total of 11 subscribers.',
  },
)

export const NotificationWithSubscribersListSchema = t.Array(NotificationWithSubscribersSchema, {
  maxItems: 10,
  description: ' A list of notifications, each with a list of subscribers.',
})

export const CreateBudgetRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    Budget: t.Intersect([BudgetSchema, t.Unknown()]),
    NotificationsWithSubscribers: t.Optional(
      t.Intersect([NotificationWithSubscribersListSchema, t.Unknown()]),
    ),
  },
  { title: 'CreateBudgetRequest', description: ' Request of CreateBudget ' },
)

export const InvalidParameterExceptionSchema = t.Unknown()

export const InternalErrorExceptionSchema = t.Unknown()

export const CreationLimitExceededExceptionSchema = t.Unknown()

export const DuplicateRecordExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ActionIdSchema = t.String({
  pattern: '^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const CreateBudgetActionResponseSchema = t.Object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: t.Intersect([ActionIdSchema, t.Unknown()]),
})

export const ActionTypeSchema = t.UnionEnum(
  ['APPLY_IAM_POLICY', 'APPLY_SCP_POLICY', 'RUN_SSM_DOCUMENTS'],
  { default: undefined },
)

export const ActionThresholdSchema = t.Object(
  { ActionThresholdValue: NotificationThresholdSchema, ActionThresholdType: ThresholdTypeSchema },
  { description: 'The trigger threshold of the action. ' },
)

export const PolicyArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::(\\d{12}|aws):policy(\\u002F[\\u0021-\\u007F]+\\u002F|\\u002F)[\\w+=,.@-]+$',
  minLength: 25,
  maxLength: 684,
})

export const RoleSchema = t.String({
  pattern: '^([\\u0021-\\u007F]+\\u002F)?[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 576,
})

export const RolesSchema = t.Array(RoleSchema, { minItems: 1, maxItems: 100 })

export const GroupSchema = t.String({
  pattern: '^([\\u0021-\\u007F]+\\u002F)?[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 640,
})

export const GroupsSchema = t.Array(GroupSchema, { minItems: 1, maxItems: 100 })

export const UserSchema = t.String({
  pattern: '^([\\u0021-\\u007F]+\\u002F)?[\\w+=,.@-]+$',
  minLength: 1,
  maxLength: 576,
})

export const UsersSchema = t.Array(UserSchema, { minItems: 1, maxItems: 100 })

export const IamActionDefinitionSchema = t.Object(
  {
    PolicyArn: t.Intersect([PolicyArnSchema, t.Unknown()]),
    Roles: t.Optional(t.Intersect([RolesSchema, t.Unknown()])),
    Groups: t.Optional(t.Intersect([GroupsSchema, t.Unknown()])),
    Users: t.Optional(t.Intersect([UsersSchema, t.Unknown()])),
  },
  { description: 'The Identity and Access Management (IAM) action definition details. ' },
)

export const PolicyIdSchema = t.String({
  pattern: '^p-[0-9a-zA-Z_]{8,128}$',
  minLength: 10,
  maxLength: 130,
})

export const TargetIdSchema = t.String({
  pattern: '^(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$)|(\\d{12})',
  minLength: 12,
  maxLength: 68,
})

export const TargetIdsSchema = t.Array(TargetIdSchema, { minItems: 1, maxItems: 100 })

export const ScpActionDefinitionSchema = t.Object(
  {
    PolicyId: t.Intersect([PolicyIdSchema, t.Unknown()]),
    TargetIds: t.Intersect([TargetIdsSchema, t.Unknown()]),
  },
  { description: 'The service control policies (SCP) action definition details. ' },
)

export const ActionSubTypeSchema = t.UnionEnum(['STOP_EC2_INSTANCES', 'STOP_RDS_INSTANCES'], {
  default: undefined,
})

export const RegionSchema = t.String({
  pattern: '^\\w{2}-\\w+(-\\w+)?-\\d$',
  minLength: 9,
  maxLength: 20,
})

export const InstanceIdSchema = t.String({
  pattern: '^i-(\\w{8}|\\w{17})$|^[a-zA-Z]([\\w-]{0,61}\\w)?$',
  minLength: 1,
  maxLength: 63,
})

export const InstanceIdsSchema = t.Array(InstanceIdSchema, { minItems: 1, maxItems: 100 })

export const SsmActionDefinitionSchema = t.Object(
  {
    ActionSubType: t.Intersect([ActionSubTypeSchema, t.Unknown()]),
    Region: t.Intersect([RegionSchema, t.Unknown()]),
    InstanceIds: t.Intersect([InstanceIdsSchema, t.Unknown()]),
  },
  { description: 'The Amazon Web Services Systems Manager (SSM) action definition details. ' },
)

export const DefinitionSchema = t.Object(
  {
    IamActionDefinition: t.Optional(t.Intersect([IamActionDefinitionSchema, t.Unknown()])),
    ScpActionDefinition: t.Optional(t.Intersect([ScpActionDefinitionSchema, t.Unknown()])),
    SsmActionDefinition: t.Optional(t.Intersect([SsmActionDefinitionSchema, t.Unknown()])),
  },
  { description: 'Specifies all of the type-specific parameters. ' },
)

export const RoleArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|us-iso-east-1|us-isob-east-1):iam::\\d{12}:role(\\u002F[\\u0021-\\u007F]+\\u002F|\\u002F)[\\w+=,.@-]+$',
  minLength: 32,
  maxLength: 618,
})

export const ApprovalModelSchema = t.UnionEnum(['AUTOMATIC', 'MANUAL'], { default: undefined })

export const CreateBudgetActionRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    NotificationType: NotificationTypeSchema,
    ActionType: t.Intersect([ActionTypeSchema, t.Unknown()]),
    ActionThreshold: ActionThresholdSchema,
    Definition: DefinitionSchema,
    ExecutionRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    ApprovalModel: t.Intersect([ApprovalModelSchema, t.Unknown()]),
    Subscribers: SubscribersSchema,
  },
  { title: 'CreateBudgetActionRequest' },
)

export const NotFoundExceptionSchema = t.Unknown()

export const CreateNotificationResponseSchema = t.Object(
  {},
  { description: ' Response of CreateNotification ' },
)

export const CreateNotificationRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    Notification: t.Intersect([NotificationSchema, t.Unknown()]),
    Subscribers: t.Intersect([SubscribersSchema, t.Unknown()]),
  },
  { title: 'CreateNotificationRequest', description: ' Request of CreateNotification ' },
)

export const CreateSubscriberResponseSchema = t.Object(
  {},
  { description: ' Response of CreateSubscriber ' },
)

export const CreateSubscriberRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    Notification: t.Intersect([NotificationSchema, t.Unknown()]),
    Subscriber: t.Intersect([SubscriberSchema, t.Unknown()]),
  },
  { title: 'CreateSubscriberRequest', description: ' Request of CreateSubscriber ' },
)

export const DeleteBudgetResponseSchema = t.Object(
  {},
  { description: ' Response of DeleteBudget ' },
)

export const DeleteBudgetRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
  },
  { title: 'DeleteBudgetRequest', description: ' Request of DeleteBudget ' },
)

export const ActionStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const ActionSchema = t.Object(
  {
    ActionId: t.Intersect([ActionIdSchema, t.Unknown()]),
    BudgetName: BudgetNameSchema,
    NotificationType: NotificationTypeSchema,
    ActionType: t.Intersect([ActionTypeSchema, t.Unknown()]),
    ActionThreshold: t.Intersect([ActionThresholdSchema, t.Unknown()]),
    Definition: t.Intersect([DefinitionSchema, t.Unknown()]),
    ExecutionRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    ApprovalModel: t.Intersect([ApprovalModelSchema, t.Unknown()]),
    Status: t.Intersect([ActionStatusSchema, t.Unknown()]),
    Subscribers: SubscribersSchema,
  },
  { description: 'A budget action resource. ' },
)

export const DeleteBudgetActionResponseSchema = t.Object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  Action: ActionSchema,
})

export const DeleteBudgetActionRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: t.Intersect([ActionIdSchema, t.Unknown()]),
  },
  { title: 'DeleteBudgetActionRequest' },
)

export const ResourceLockedExceptionSchema = t.Unknown()

export const DeleteNotificationResponseSchema = t.Object(
  {},
  { description: ' Response of DeleteNotification ' },
)

export const DeleteNotificationRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    Notification: t.Intersect([NotificationSchema, t.Unknown()]),
  },
  { title: 'DeleteNotificationRequest', description: ' Request of DeleteNotification ' },
)

export const DeleteSubscriberResponseSchema = t.Object(
  {},
  { description: ' Response of DeleteSubscriber ' },
)

export const DeleteSubscriberRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    Notification: t.Intersect([NotificationSchema, t.Unknown()]),
    Subscriber: t.Intersect([SubscriberSchema, t.Unknown()]),
  },
  { title: 'DeleteSubscriberRequest', description: ' Request of DeleteSubscriber ' },
)

export const DescribeBudgetResponseSchema = t.Object(
  { Budget: t.Optional(t.Intersect([BudgetSchema, t.Unknown()])) },
  { description: ' Response of DescribeBudget ' },
)

export const DescribeBudgetRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
  },
  { title: 'DescribeBudgetRequest', description: ' Request of DescribeBudget ' },
)

export const DescribeBudgetActionResponseSchema = t.Object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  Action: t.Intersect([ActionSchema, t.Unknown()]),
})

export const DescribeBudgetActionRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: t.Intersect([ActionIdSchema, t.Unknown()]),
  },
  { title: 'DescribeBudgetActionRequest' },
)

export const EventTypeSchema = t.UnionEnum(
  ['SYSTEM', 'CREATE_ACTION', 'DELETE_ACTION', 'UPDATE_ACTION', 'EXECUTE_ACTION'],
  { default: undefined },
)

export const GenericStringSchema = t.String({
  pattern: '.*',
  minLength: 0,
  maxLength: 2147483647,
  description: ' A generic string.',
})

export const ActionHistoryDetailsSchema = t.Object(
  { Message: GenericStringSchema, Action: t.Intersect([ActionSchema, t.Unknown()]) },
  { description: 'The description of the details for the event. ' },
)

export const ActionHistorySchema = t.Object(
  {
    Timestamp: GenericTimestampSchema,
    Status: t.Intersect([ActionStatusSchema, t.Unknown()]),
    EventType: t.Intersect([EventTypeSchema, t.Unknown()]),
    ActionHistoryDetails: t.Intersect([ActionHistoryDetailsSchema, t.Unknown()]),
  },
  { description: 'The historical records for a budget action. ' },
)

export const ActionHistoriesSchema = t.Array(ActionHistorySchema, { minItems: 0, maxItems: 100 })

export const DescribeBudgetActionHistoriesResponseSchema = t.Object({
  ActionHistories: t.Intersect([ActionHistoriesSchema, t.Unknown()]),
  NextToken: t.Optional(GenericStringSchema),
})

export const MaxResultsSchema = t.Integer({
  minimum: 1,
  maximum: 100,
  description:
    ' An integer that represents how many entries a paginated response contains. The maximum is 100.',
})

export const DescribeBudgetActionHistoriesRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: t.Intersect([ActionIdSchema, t.Unknown()]),
    TimePeriod: t.Optional(TimePeriodSchema),
    MaxResults: t.Optional(MaxResultsSchema),
    NextToken: t.Optional(GenericStringSchema),
  },
  { title: 'DescribeBudgetActionHistoriesRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ActionsSchema = t.Array(ActionSchema, { minItems: 0, maxItems: 100 })

export const DescribeBudgetActionsForAccountResponseSchema = t.Object({
  Actions: t.Intersect([ActionsSchema, t.Unknown()]),
  NextToken: t.Optional(GenericStringSchema),
})

export const DescribeBudgetActionsForAccountRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    MaxResults: t.Optional(MaxResultsSchema),
    NextToken: t.Optional(GenericStringSchema),
  },
  { title: 'DescribeBudgetActionsForAccountRequest' },
)

export const DescribeBudgetActionsForBudgetResponseSchema = t.Object({
  Actions: t.Intersect([ActionsSchema, t.Unknown()]),
  NextToken: t.Optional(GenericStringSchema),
})

export const DescribeBudgetActionsForBudgetRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    MaxResults: t.Optional(MaxResultsSchema),
    NextToken: t.Optional(GenericStringSchema),
  },
  { title: 'DescribeBudgetActionsForBudgetRequest' },
)

export const NotificationsSchema = t.Array(NotificationSchema, {
  description: ' A list of notifications.',
})

export const BudgetNotificationsForAccountSchema = t.Object(
  { Notifications: t.Optional(NotificationsSchema), BudgetName: t.Optional(BudgetNameSchema) },
  { description: ' The budget name and associated notifications for an account. ' },
)

export const BudgetNotificationsForAccountListSchema = t.Array(
  BudgetNotificationsForAccountSchema,
  { maxItems: 50 },
)

export const DescribeBudgetNotificationsForAccountResponseSchema = t.Object({
  BudgetNotificationsForAccount: t.Optional(
    t.Intersect([BudgetNotificationsForAccountListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(GenericStringSchema),
})

export const MaxResultsBudgetNotificationsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const DescribeBudgetNotificationsForAccountRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    MaxResults: t.Optional(t.Intersect([MaxResultsBudgetNotificationsSchema, t.Unknown()])),
    NextToken: t.Optional(GenericStringSchema),
  },
  { title: 'DescribeBudgetNotificationsForAccountRequest' },
)

export const ExpiredNextTokenExceptionSchema = t.Unknown()

export const BudgetedAndActualAmountsSchema = t.Object(
  {
    BudgetedAmount: t.Optional(t.Intersect([SpendSchema, t.Unknown()])),
    ActualAmount: t.Optional(t.Intersect([SpendSchema, t.Unknown()])),
    TimePeriod: t.Optional(t.Intersect([TimePeriodSchema, t.Unknown()])),
  },
  {
    description:
      'The amount of cost or usage that you created the budget for, compared to your actual costs or usage.',
  },
)

export const BudgetedAndActualAmountsListSchema = t.Array(BudgetedAndActualAmountsSchema)

export const BudgetPerformanceHistorySchema = t.Object(
  {
    BudgetName: t.Optional(BudgetNameSchema),
    BudgetType: t.Optional(BudgetTypeSchema),
    CostFilters: t.Optional(t.Intersect([CostFiltersSchema, t.Unknown()])),
    CostTypes: t.Optional(t.Intersect([CostTypesSchema, t.Unknown()])),
    TimeUnit: t.Optional(TimeUnitSchema),
    BudgetedAndActualAmountsList: t.Optional(
      t.Intersect([BudgetedAndActualAmountsListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "A history of the state of a budget at the end of the budget's specified time period.",
  },
)

export const DescribeBudgetPerformanceHistoryResponseSchema = t.Object({
  BudgetPerformanceHistory: t.Optional(t.Intersect([BudgetPerformanceHistorySchema, t.Unknown()])),
  NextToken: t.Optional(GenericStringSchema),
})

export const DescribeBudgetPerformanceHistoryRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    TimePeriod: t.Optional(t.Intersect([TimePeriodSchema, t.Unknown()])),
    MaxResults: t.Optional(MaxResultsSchema),
    NextToken: t.Optional(GenericStringSchema),
  },
  { title: 'DescribeBudgetPerformanceHistoryRequest' },
)

export const BudgetsSchema = t.Array(BudgetSchema, { description: ' A list of budgets.' })

export const DescribeBudgetsResponseSchema = t.Object(
  {
    Budgets: t.Optional(t.Intersect([BudgetsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: ' Response of DescribeBudgets ' },
)

export const DescribeBudgetsRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'DescribeBudgetsRequest', description: ' Request of DescribeBudgets ' },
)

export const DescribeNotificationsForBudgetResponseSchema = t.Object(
  {
    Notifications: t.Optional(t.Intersect([NotificationsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: ' Response of GetNotificationsForBudget ' },
)

export const DescribeNotificationsForBudgetRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeNotificationsForBudgetRequest',
    description: ' Request of DescribeNotificationsForBudget ',
  },
)

export const DescribeSubscribersForNotificationResponseSchema = t.Object(
  {
    Subscribers: t.Optional(t.Intersect([SubscribersSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: ' Response of DescribeSubscribersForNotification ' },
)

export const DescribeSubscribersForNotificationRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    Notification: t.Intersect([NotificationSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    title: 'DescribeSubscribersForNotificationRequest',
    description: ' Request of DescribeSubscribersForNotification ',
  },
)

export const ExecutionTypeSchema = t.UnionEnum(
  ['APPROVE_BUDGET_ACTION', 'RETRY_BUDGET_ACTION', 'REVERSE_BUDGET_ACTION', 'RESET_BUDGET_ACTION'],
  { default: undefined },
)

export const ExecuteBudgetActionResponseSchema = t.Object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  ActionId: t.Intersect([ActionIdSchema, t.Unknown()]),
  ExecutionType: t.Intersect([ExecutionTypeSchema, t.Unknown()]),
})

export const ExecuteBudgetActionRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: t.Intersect([ActionIdSchema, t.Unknown()]),
    ExecutionType: t.Intersect([ExecutionTypeSchema, t.Unknown()]),
  },
  { title: 'ExecuteBudgetActionRequest' },
)

export const UpdateBudgetResponseSchema = t.Object(
  {},
  { description: ' Response of UpdateBudget ' },
)

export const UpdateBudgetRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    NewBudget: t.Intersect([BudgetSchema, t.Unknown()]),
  },
  { title: 'UpdateBudgetRequest', description: ' Request of UpdateBudget ' },
)

export const UpdateBudgetActionResponseSchema = t.Object({
  AccountId: AccountIdSchema,
  BudgetName: BudgetNameSchema,
  OldAction: t.Intersect([ActionSchema, t.Unknown()]),
  NewAction: t.Intersect([ActionSchema, t.Unknown()]),
})

export const UpdateBudgetActionRequestSchema = t.Object(
  {
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    ActionId: t.Intersect([ActionIdSchema, t.Unknown()]),
    NotificationType: t.Optional(NotificationTypeSchema),
    ActionThreshold: t.Optional(ActionThresholdSchema),
    Definition: t.Optional(DefinitionSchema),
    ExecutionRoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    ApprovalModel: t.Optional(t.Intersect([ApprovalModelSchema, t.Unknown()])),
    Subscribers: t.Optional(SubscribersSchema),
  },
  { title: 'UpdateBudgetActionRequest' },
)

export const UpdateNotificationResponseSchema = t.Object(
  {},
  { description: ' Response of UpdateNotification ' },
)

export const UpdateNotificationRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    OldNotification: t.Intersect([NotificationSchema, t.Unknown()]),
    NewNotification: t.Intersect([NotificationSchema, t.Unknown()]),
  },
  { title: 'UpdateNotificationRequest', description: ' Request of UpdateNotification ' },
)

export const UpdateSubscriberResponseSchema = t.Object(
  {},
  { description: ' Response of UpdateSubscriber ' },
)

export const UpdateSubscriberRequestSchema = t.Object(
  {
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
    BudgetName: t.Intersect([BudgetNameSchema, t.Unknown()]),
    Notification: t.Intersect([NotificationSchema, t.Unknown()]),
    OldSubscriber: t.Intersect([SubscriberSchema, t.Unknown()]),
    NewSubscriber: t.Intersect([SubscriberSchema, t.Unknown()]),
  },
  { title: 'UpdateSubscriberRequest', description: ' Request of UpdateSubscriber ' },
)
