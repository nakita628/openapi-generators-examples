import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CountSchema = type('number.integer >= 0')

export type Count = typeof CountSchema.infer

export const TruncatedSchema = type('boolean')

export type Truncated = typeof TruncatedSchema.infer

export const WorkflowExecutionCountSchema = type({
  count: type(CountSchema).and(type('unknown').describe('The number of workflow executions.')),
  'truncated?': type(TruncatedSchema).and(
    type('unknown').describe(
      'If set to true, indicates that the actual count was more than the maximum supported by this API and the count returned is the truncated value.',
    ),
  ),
}).describe(
  'Contains the count of workflow executions returned from <a>CountOpenWorkflowExecutions</a> or <a>CountClosedWorkflowExecutions</a> ',
)

export type WorkflowExecutionCount = typeof WorkflowExecutionCountSchema.infer

export const DomainNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ExecutionTimeFilterSchema = type({
  oldestDate: type(TimestampSchema).and(
    type('unknown').describe('Specifies the oldest start or close date and time to return.'),
  ),
  'latestDate?': type(TimestampSchema).and(
    type('unknown').describe('Specifies the latest start or close date and time to return.'),
  ),
}).describe(
  'Used to filter the workflow executions in visibility APIs by various time-based rules. Each parameter, if specified, defines a rule that must be satisfied by each returned query result. The parameter values are in the <a href="https://en.wikipedia.org/wiki/Unix_time">Unix Time format</a>. For example: <code>"oldestDate": 1325376070.</code> ',
)

export type ExecutionTimeFilter = typeof ExecutionTimeFilterSchema.infer

export const WorkflowIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type WorkflowId = typeof WorkflowIdSchema.infer

export const WorkflowExecutionFilterSchema = type({
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('The workflowId to pass of match the criteria of this filter.'),
  ),
}).describe(
  'Used to filter the workflow executions in visibility APIs by their <code>workflowId</code>.',
)

export type WorkflowExecutionFilter = typeof WorkflowExecutionFilterSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Name = typeof NameSchema.infer

export const VersionOptionalSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type VersionOptional = typeof VersionOptionalSchema.infer

export const WorkflowTypeFilterSchema = type({
  name: type(NameSchema).and(type('unknown').describe(' Name of the workflow type.')),
  'version?': type(VersionOptionalSchema).and(
    type('unknown').describe('Version of the workflow type.'),
  ),
}).describe(
  'Used to filter workflow execution query results by type. Each parameter, if specified, defines a rule that must be satisfied by each returned result.',
)

export type WorkflowTypeFilter = typeof WorkflowTypeFilterSchema.infer

export const TagSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Tag = typeof TagSchema.infer

export const TagFilterSchema = type({
  tag: type(TagSchema).and(
    type('unknown').describe(
      '<p> Specifies the tag that must be associated with the execution for it to meet the filter criteria.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
    ),
  ),
}).describe('Used to filter the workflow executions in visibility APIs based on a tag.')

export type TagFilter = typeof TagFilterSchema.infer

export const CloseStatusSchema = type(
  "'COMPLETED' | 'FAILED' | 'CANCELED' | 'TERMINATED' | 'CONTINUED_AS_NEW' | 'TIMED_OUT'",
)

export type CloseStatus = typeof CloseStatusSchema.infer

export const CloseStatusFilterSchema = type({
  status: type(CloseStatusSchema).and(
    type('unknown').describe(
      ' The close status that must match the close status of an execution for it to meet the criteria of this filter.',
    ),
  ),
}).describe(
  'Used to filter the closed workflow executions in visibility APIs by their close status.',
)

export type CloseStatusFilter = typeof CloseStatusFilterSchema.infer

export const CountClosedWorkflowExecutionsInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain containing the workflow executions to count.'),
  ),
  'startTimeFilter?': type(ExecutionTimeFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only workflow executions that meet the start time criteria of the filter are counted.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
    ),
  ),
  'closeTimeFilter?': type(ExecutionTimeFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only workflow executions that meet the close time criteria of the filter are counted.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
    ),
  ),
  'executionFilter?': type(WorkflowExecutionFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only workflow executions matching the <code>WorkflowId</code> in the filter are counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'typeFilter?': type(WorkflowTypeFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, indicates the type of the workflow executions to be counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'tagFilter?': type(TagFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only executions that have a tag that matches the filter are counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'closeStatusFilter?': type(CloseStatusFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only workflow executions that match this close status are counted. This filter has an affect only if <code>executionStatus</code> is specified as <code>CLOSED</code>.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
})

export type CountClosedWorkflowExecutionsInput =
  typeof CountClosedWorkflowExecutionsInputSchema.infer

export const UnknownResourceFaultSchema = type('unknown')

export type UnknownResourceFault = typeof UnknownResourceFaultSchema.infer

export const OperationNotPermittedFaultSchema = type('unknown')

export type OperationNotPermittedFault = typeof OperationNotPermittedFaultSchema.infer

export const CountOpenWorkflowExecutionsInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain containing the workflow executions to count.'),
  ),
  startTimeFilter: type(ExecutionTimeFilterSchema).and(
    type('unknown').describe(
      'Specifies the start time criteria that workflow executions must meet in order to be counted.',
    ),
  ),
  'typeFilter?': type(WorkflowTypeFilterSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of the workflow executions to be counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'tagFilter?': type(TagFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only executions that have a tag that matches the filter are counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'executionFilter?': type(WorkflowExecutionFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only workflow executions matching the <code>WorkflowId</code> in the filter are counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
})

export type CountOpenWorkflowExecutionsInput = typeof CountOpenWorkflowExecutionsInputSchema.infer

export const PendingTaskCountSchema = type({
  count: type(CountSchema).and(type('unknown').describe('The number of tasks in the task list.')),
  'truncated?': type(TruncatedSchema).and(
    type('unknown').describe(
      'If set to true, indicates that the actual count was more than the maximum supported by this API and the count returned is the truncated value.',
    ),
  ),
}).describe('Contains the count of tasks in a task list.')

export type PendingTaskCount = typeof PendingTaskCountSchema.infer

export const TaskListSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the task list.')),
}).describe('Represents a task list.')

export type TaskList = typeof TaskListSchema.infer

export const CountPendingActivityTasksInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain that contains the task list.'),
  ),
  taskList: type(TaskListSchema).and(type('unknown').describe('The name of the task list.')),
})

export type CountPendingActivityTasksInput = typeof CountPendingActivityTasksInputSchema.infer

export const CountPendingDecisionTasksInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain that contains the task list.'),
  ),
  taskList: type(TaskListSchema).and(type('unknown').describe('The name of the task list.')),
})

export type CountPendingDecisionTasksInput = typeof CountPendingDecisionTasksInputSchema.infer

export const VersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type Version = typeof VersionSchema.infer

export const ActivityTypeSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of this activity.</p> <note> <p>The combination of activity type name and version must be unique within a domain.</p> </note>',
    ),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe(
      '<p>The version of this activity.</p> <note> <p>The combination of activity type name and version must be unique with in a domain.</p> </note>',
    ),
  ),
}).describe('Represents an activity type.')

export type ActivityType = typeof ActivityTypeSchema.infer

export const DeprecateActivityTypeInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain in which the activity type is registered.'),
  ),
  activityType: type(ActivityTypeSchema).and(
    type('unknown').describe('The activity type to deprecate.'),
  ),
})

export type DeprecateActivityTypeInput = typeof DeprecateActivityTypeInputSchema.infer

export const TypeDeprecatedFaultSchema = type('unknown')

export type TypeDeprecatedFault = typeof TypeDeprecatedFaultSchema.infer

export const DeprecateDomainInputSchema = type({
  name: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain to deprecate.'),
  ),
})

export type DeprecateDomainInput = typeof DeprecateDomainInputSchema.infer

export const DomainDeprecatedFaultSchema = type('unknown')

export type DomainDeprecatedFault = typeof DomainDeprecatedFaultSchema.infer

export const WorkflowTypeSchema = type({
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p> The name of the workflow type.</p> <note> <p>The combination of workflow type name and version must be unique with in a domain.</p> </note>',
    ),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe(
      '<p> The version of the workflow type.</p> <note> <p>The combination of workflow type name and version must be unique with in a domain.</p> </note>',
    ),
  ),
}).describe('Represents a workflow type.')

export type WorkflowType = typeof WorkflowTypeSchema.infer

export const DeprecateWorkflowTypeInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain in which the workflow type is registered.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The workflow type to deprecate.'),
  ),
})

export type DeprecateWorkflowTypeInput = typeof DeprecateWorkflowTypeInputSchema.infer

export const RegistrationStatusSchema = type("'REGISTERED' | 'DEPRECATED'")

export type RegistrationStatus = typeof RegistrationStatusSchema.infer

export const DescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type Description = typeof DescriptionSchema.infer

export const ActivityTypeInfoSchema = type({
  activityType: type(ActivityTypeSchema).and(
    type('unknown').describe(
      'The <a>ActivityType</a> type structure representing the activity type.',
    ),
  ),
  status: type(RegistrationStatusSchema).and(
    type('unknown').describe('The current status of the activity type.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The description of the activity type provided in <a>RegisterActivityType</a>.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time this activity type was created through <a>RegisterActivityType</a>.',
    ),
  ),
  'deprecationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'If DEPRECATED, the date and time <a>DeprecateActivityType</a> was called.',
    ),
  ),
}).describe('Detailed information about an activity type.')

export type ActivityTypeInfo = typeof ActivityTypeInfoSchema.infer

export const DurationInSecondsOptionalSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'),
)

export type DurationInSecondsOptional = typeof DurationInSecondsOptionalSchema.infer

export const TaskPrioritySchema = type('string')

export type TaskPriority = typeof TaskPrioritySchema.infer

export const ActivityTypeConfigurationSchema = type({
  'defaultTaskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p> The default maximum duration for tasks of an activity type specified when registering the activity type. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'defaultTaskHeartbeatTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p> The default maximum time, in seconds, before which a worker processing a task must report progress by calling <a>RecordActivityTaskHeartbeat</a>.</p> <p>You can specify this value only when <i>registering</i> an activity type. The registered default value can be overridden when you schedule a task through the <code>ScheduleActivityTask</code> <a>Decision</a>. If the activity worker subsequently attempts to record a heartbeat or returns a result, the activity worker receives an <code>UnknownResource</code> fault. In this case, Amazon SWF no longer considers the activity task to be valid; the activity worker should clean up the activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'defaultTaskList?': type(TaskListSchema).and(
    type('unknown').describe(
      " The default task list specified for this activity type at registration. This default is used if a task list isn't provided when a task is scheduled through the <code>ScheduleActivityTask</code> <a>Decision</a>. You can override the default registered task list when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.",
    ),
  ),
  'defaultTaskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p> The default task priority for tasks of this activity type, specified at registration. If not set, then <code>0</code> is used as the default priority. This default can be overridden when scheduling an activity task.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  'defaultTaskScheduleToStartTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p> The default maximum duration, specified when registering the activity type, that a task of an activity type can wait before being assigned to a worker. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'defaultTaskScheduleToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p> The default maximum duration, specified when registering the activity type, for tasks of this activity type. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
}).describe('Configuration settings registered with the activity type.')

export type ActivityTypeConfiguration = typeof ActivityTypeConfigurationSchema.infer

export const ActivityTypeDetailSchema = type({
  typeInfo: type(ActivityTypeInfoSchema).and(
    type('unknown').describe(
      '<p>General information about the activity type.</p> <p>The status of activity type (returned in the ActivityTypeInfo structure) can be one of the following.</p> <ul> <li> <p> <code>REGISTERED</code> – The type is registered and available. Workers supporting this type should be running. </p> </li> <li> <p> <code>DEPRECATED</code> – The type was deprecated using <a>DeprecateActivityType</a>, but is still in use. You should keep workers supporting this type running. You cannot create new tasks of this type. </p> </li> </ul>',
    ),
  ),
  configuration: type(ActivityTypeConfigurationSchema).and(
    type('unknown').describe('The configuration settings registered with the activity type.'),
  ),
}).describe('Detailed information about an activity type.')

export type ActivityTypeDetail = typeof ActivityTypeDetailSchema.infer

export const DescribeActivityTypeInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain in which the activity type is registered.'),
  ),
  activityType: type(ActivityTypeSchema).and(
    type('unknown').describe(
      'The activity type to get information about. Activity types are identified by the <code>name</code> and <code>version</code> that were supplied when the activity was registered.',
    ),
  ),
})

export type DescribeActivityTypeInput = typeof DescribeActivityTypeInputSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type Arn = typeof ArnSchema.infer

export const DomainInfoSchema = type({
  name: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain. This name is unique within the account.'),
  ),
  status: type(RegistrationStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the domain:</p> <ul> <li> <p> <code>REGISTERED</code> – The domain is properly registered and available. You can use this domain for registering types and creating new workflow executions. </p> </li> <li> <p> <code>DEPRECATED</code> – The domain was deprecated using <a>DeprecateDomain</a>, but is still in use. You should not create new workflow executions in this domain. </p> </li> </ul>',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The description of the domain provided through <a>RegisterDomain</a>.',
    ),
  ),
  'arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the domain.')),
}).describe('Contains general information about a domain.')

export type DomainInfo = typeof DomainInfoSchema.infer

export const DurationInDaysSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type DurationInDays = typeof DurationInDaysSchema.infer

export const DomainConfigurationSchema = type({
  workflowExecutionRetentionPeriodInDays: type(DurationInDaysSchema).and(
    type('unknown').describe('The retention period for workflow executions in this domain.'),
  ),
}).describe('Contains the configuration settings of a domain.')

export type DomainConfiguration = typeof DomainConfigurationSchema.infer

export const DomainDetailSchema = type({
  domainInfo: type(DomainInfoSchema).and(
    type('unknown').describe(
      'The basic information about a domain, such as its name, status, and description.',
    ),
  ),
  configuration: type(DomainConfigurationSchema).and(
    type('unknown').describe(
      "The domain configuration. Currently, this includes only the domain's retention period.",
    ),
  ),
}).describe('Contains details of a domain.')

export type DomainDetail = typeof DomainDetailSchema.infer

export const DescribeDomainInputSchema = type({
  name: type(DomainNameSchema).and(type('unknown').describe('The name of the domain to describe.')),
})

export type DescribeDomainInput = typeof DescribeDomainInputSchema.infer

export const WorkflowRunIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type WorkflowRunId = typeof WorkflowRunIdSchema.infer

export const WorkflowExecutionSchema = type({
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('The user defined identifier associated with the workflow execution.'),
  ),
  runId: type(WorkflowRunIdSchema).and(
    type('unknown').describe('A system-generated unique identifier for the workflow execution.'),
  ),
}).describe('Represents a workflow execution.')

export type WorkflowExecution = typeof WorkflowExecutionSchema.infer

export const ExecutionStatusSchema = type("'OPEN' | 'CLOSED'")

export type ExecutionStatus = typeof ExecutionStatusSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('unknown[] <= 5'))

export type TagList = typeof TagListSchema.infer

export const CanceledSchema = type('boolean')

export type Canceled = typeof CanceledSchema.infer

export const WorkflowExecutionInfoSchema = type({
  execution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The workflow execution this information is about.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The type of the workflow execution.'),
  ),
  startTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The time when the execution was started.'),
  ),
  'closeTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the workflow execution was closed. Set only if the execution status is CLOSED.',
    ),
  ),
  executionStatus: type(ExecutionStatusSchema).and(
    type('unknown').describe('The current status of the execution.'),
  ),
  'closeStatus?': type(CloseStatusSchema).and(
    type('unknown').describe(
      '<p>If the execution status is closed then this specifies how the execution was closed:</p> <ul> <li> <p> <code>COMPLETED</code> – the execution was successfully completed.</p> </li> <li> <p> <code>CANCELED</code> – the execution was canceled.Cancellation allows the implementation to gracefully clean up before the execution is closed.</p> </li> <li> <p> <code>TERMINATED</code> – the execution was force terminated.</p> </li> <li> <p> <code>FAILED</code> – the execution failed to complete.</p> </li> <li> <p> <code>TIMED_OUT</code> – the execution did not complete in the alloted time and was automatically timed out.</p> </li> <li> <p> <code>CONTINUED_AS_NEW</code> – the execution is logically continued. This means the current execution was completed and a new execution was started to carry on the workflow.</p> </li> </ul>',
    ),
  ),
  'parent?': type(WorkflowExecutionSchema).and(
    type('unknown').describe(
      'If this workflow execution is a child of another execution then contains the workflow execution that started this execution.',
    ),
  ),
  'tagList?': type(TagListSchema).and(
    type('unknown').describe(
      'The list of tags associated with the workflow execution. Tags can be used to identify and list workflow executions of interest through the visibility APIs. A workflow execution can have a maximum of 5 tags.',
    ),
  ),
  'cancelRequested?': type(CanceledSchema).and(
    type('unknown').describe(
      'Set to true if a cancellation is requested for this workflow execution.',
    ),
  ),
}).describe('Contains information about a workflow execution.')

export type WorkflowExecutionInfo = typeof WorkflowExecutionInfoSchema.infer

export const DurationInSecondsSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))

export type DurationInSeconds = typeof DurationInSecondsSchema.infer

export const ChildPolicySchema = type("'TERMINATE' | 'REQUEST_CANCEL' | 'ABANDON'")

export type ChildPolicy = typeof ChildPolicySchema.infer

export const WorkflowExecutionConfigurationSchema = type({
  taskStartToCloseTimeout: type(DurationInSecondsSchema).and(
    type('unknown').describe(
      '<p>The maximum duration allowed for decision tasks for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  executionStartToCloseTimeout: type(DurationInSecondsSchema).and(
    type('unknown').describe(
      '<p>The total duration for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  taskList: type(TaskListSchema).and(
    type('unknown').describe(
      'The task list used for the decision tasks generated for this workflow execution.',
    ),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p>The priority assigned to decision tasks for this workflow execution. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  childPolicy: type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>The policy to use for the child workflow executions if this workflow execution is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
    ),
  ),
  'lambdaRole?': type(ArnSchema).and(
    type('unknown').describe('The IAM role attached to the child workflow execution.'),
  ),
}).describe(
  'The configuration settings for a workflow execution including timeout values, tasklist etc. These configuration settings are determined from the defaults specified when registering the workflow type and those specified when starting the workflow execution.',
)

export type WorkflowExecutionConfiguration = typeof WorkflowExecutionConfigurationSchema.infer

export const OpenDecisionTasksCountSchema = type('number.integer >= 0 & number.integer <= 1')

export type OpenDecisionTasksCount = typeof OpenDecisionTasksCountSchema.infer

export const WorkflowExecutionOpenCountsSchema = type({
  openActivityTasks: type(CountSchema).and(
    type('unknown').describe('The count of activity tasks whose status is <code>OPEN</code>.'),
  ),
  openDecisionTasks: type(OpenDecisionTasksCountSchema).and(
    type('unknown').describe(
      'The count of decision tasks whose status is OPEN. A workflow execution can have at most one open decision task.',
    ),
  ),
  openTimers: type(CountSchema).and(
    type('unknown').describe(
      'The count of timers started by this workflow execution that have not fired yet.',
    ),
  ),
  openChildWorkflowExecutions: type(CountSchema).and(
    type('unknown').describe(
      'The count of child workflow executions whose status is <code>OPEN</code>.',
    ),
  ),
  'openLambdaFunctions?': type(CountSchema).and(
    type('unknown').describe('The count of Lambda tasks whose status is <code>OPEN</code>.'),
  ),
}).describe(
  'Contains the counts of open tasks, child workflow executions and timers for a workflow execution.',
)

export type WorkflowExecutionOpenCounts = typeof WorkflowExecutionOpenCountsSchema.infer

export const DataSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
)

export type Data = typeof DataSchema.infer

export const WorkflowExecutionDetailSchema = type({
  executionInfo: type(WorkflowExecutionInfoSchema).and(
    type('unknown').describe('Information about the workflow execution.'),
  ),
  executionConfiguration: type(WorkflowExecutionConfigurationSchema).and(
    type('unknown').describe(
      'The configuration settings for this workflow execution including timeout values, tasklist etc.',
    ),
  ),
  openCounts: type(WorkflowExecutionOpenCountsSchema).and(
    type('unknown').describe(
      'The number of tasks for this workflow execution. This includes open and closed tasks of all types.',
    ),
  ),
  'latestActivityTaskTimestamp?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the last activity task was scheduled for this workflow execution. You can use this information to determine if the workflow has not made progress for an unusually long period of time and might require a corrective action.',
    ),
  ),
  'latestExecutionContext?': type(DataSchema).and(
    type('unknown').describe(
      'The latest executionContext provided by the decider for this workflow execution. A decider can provide an executionContext (a free-form string) when closing a decision task using <a>RespondDecisionTaskCompleted</a>.',
    ),
  ),
}).describe('Contains details about a workflow execution.')

export type WorkflowExecutionDetail = typeof WorkflowExecutionDetailSchema.infer

export const DescribeWorkflowExecutionInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain containing the workflow execution.'),
  ),
  execution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The workflow execution to describe.'),
  ),
})

export type DescribeWorkflowExecutionInput = typeof DescribeWorkflowExecutionInputSchema.infer

export const WorkflowTypeInfoSchema = type({
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The workflow type this information is about.'),
  ),
  status: type(RegistrationStatusSchema).and(
    type('unknown').describe('The current status of the workflow type.'),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The description of the type registered through <a>RegisterWorkflowType</a>.',
    ),
  ),
  creationDate: type(TimestampSchema).and(
    type('unknown').describe('The date when this type was registered.'),
  ),
  'deprecationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'If the type is in deprecated state, then it is set to the date when the type was deprecated.',
    ),
  ),
}).describe('Contains information about a workflow type.')

export type WorkflowTypeInfo = typeof WorkflowTypeInfoSchema.infer

export const WorkflowTypeConfigurationSchema = type({
  'defaultTaskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      "<p> The default maximum duration, specified when registering the workflow type, that a decision task for executions of this workflow type might take before returning completion or failure. If the task doesn'tdo close in the specified time then the task is automatically timed out and rescheduled. If the decider eventually reports a completion or failure, it is ignored. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
    ),
  ),
  'defaultExecutionStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p> The default maximum duration, specified when registering the workflow type, for executions of this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'defaultTaskList?': type(TaskListSchema).and(
    type('unknown').describe(
      ' The default task list, specified when registering the workflow type, for decisions tasks scheduled for workflow executions of this type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.',
    ),
  ),
  'defaultTaskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p> The default task priority, specified when registering the workflow type, for all decision tasks of this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> decision.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  'defaultChildPolicy?': type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p> The default policy to use for the child workflow executions when a workflow execution of this type is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
    ),
  ),
  'defaultLambdaRole?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The default IAM role attached to this workflow type.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t specify an IAM role when starting this workflow type, the default Lambda role is attached to the execution. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
}).describe('The configuration settings of a workflow type.')

export type WorkflowTypeConfiguration = typeof WorkflowTypeConfigurationSchema.infer

export const WorkflowTypeDetailSchema = type({
  typeInfo: type(WorkflowTypeInfoSchema).and(
    type('unknown').describe(
      '<p>General information about the workflow type.</p> <p>The status of the workflow type (returned in the WorkflowTypeInfo structure) can be one of the following.</p> <ul> <li> <p> <code>REGISTERED</code> – The type is registered and available. Workers supporting this type should be running.</p> </li> <li> <p> <code>DEPRECATED</code> – The type was deprecated using <a>DeprecateWorkflowType</a>, but is still in use. You should keep workers supporting this type running. You cannot create new workflow executions of this type.</p> </li> </ul>',
    ),
  ),
  configuration: type(WorkflowTypeConfigurationSchema).and(
    type('unknown').describe(
      'Configuration settings of the workflow type registered through <a>RegisterWorkflowType</a> ',
    ),
  ),
}).describe('Contains details about a workflow type.')

export type WorkflowTypeDetail = typeof WorkflowTypeDetailSchema.infer

export const DescribeWorkflowTypeInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain in which this workflow type is registered.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The workflow type to describe.'),
  ),
})

export type DescribeWorkflowTypeInput = typeof DescribeWorkflowTypeInputSchema.infer

export const EventTypeSchema = type.enumerated(
  'WorkflowExecutionStarted',
  'WorkflowExecutionCancelRequested',
  'WorkflowExecutionCompleted',
  'CompleteWorkflowExecutionFailed',
  'WorkflowExecutionFailed',
  'FailWorkflowExecutionFailed',
  'WorkflowExecutionTimedOut',
  'WorkflowExecutionCanceled',
  'CancelWorkflowExecutionFailed',
  'WorkflowExecutionContinuedAsNew',
  'ContinueAsNewWorkflowExecutionFailed',
  'WorkflowExecutionTerminated',
  'DecisionTaskScheduled',
  'DecisionTaskStarted',
  'DecisionTaskCompleted',
  'DecisionTaskTimedOut',
  'ActivityTaskScheduled',
  'ScheduleActivityTaskFailed',
  'ActivityTaskStarted',
  'ActivityTaskCompleted',
  'ActivityTaskFailed',
  'ActivityTaskTimedOut',
  'ActivityTaskCanceled',
  'ActivityTaskCancelRequested',
  'RequestCancelActivityTaskFailed',
  'WorkflowExecutionSignaled',
  'MarkerRecorded',
  'RecordMarkerFailed',
  'TimerStarted',
  'StartTimerFailed',
  'TimerFired',
  'TimerCanceled',
  'CancelTimerFailed',
  'StartChildWorkflowExecutionInitiated',
  'StartChildWorkflowExecutionFailed',
  'ChildWorkflowExecutionStarted',
  'ChildWorkflowExecutionCompleted',
  'ChildWorkflowExecutionFailed',
  'ChildWorkflowExecutionTimedOut',
  'ChildWorkflowExecutionCanceled',
  'ChildWorkflowExecutionTerminated',
  'SignalExternalWorkflowExecutionInitiated',
  'SignalExternalWorkflowExecutionFailed',
  'ExternalWorkflowExecutionSignaled',
  'RequestCancelExternalWorkflowExecutionInitiated',
  'RequestCancelExternalWorkflowExecutionFailed',
  'ExternalWorkflowExecutionCancelRequested',
  'LambdaFunctionScheduled',
  'LambdaFunctionStarted',
  'LambdaFunctionCompleted',
  'LambdaFunctionFailed',
  'LambdaFunctionTimedOut',
  'ScheduleLambdaFunctionFailed',
  'StartLambdaFunctionFailed',
)

export type EventType = typeof EventTypeSchema.infer

export const EventIdSchema = type('number.integer')

export type EventId = typeof EventIdSchema.infer

export const WorkflowRunIdOptionalSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type WorkflowRunIdOptional = typeof WorkflowRunIdOptionalSchema.infer

export const WorkflowExecutionStartedEventAttributesSchema = type({
  'input?': type(DataSchema).and(
    type('unknown').describe('The input provided to the workflow execution.'),
  ),
  'executionStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum duration for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'taskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum duration of decision tasks for this workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  childPolicy: type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>The policy to use for the child workflow executions if this workflow execution is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
    ),
  ),
  taskList: type(TaskListSchema).and(
    type('unknown').describe(
      'The name of the task list for scheduling the decision tasks for this workflow execution.',
    ),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe('The priority of the decision tasks in the workflow execution.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The workflow type of this execution.'),
  ),
  'tagList?': type(TagListSchema).and(
    type('unknown').describe(
      'The list of tags associated with this workflow execution. An execution can have up to 5 tags.',
    ),
  ),
  'continuedExecutionRunId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe(
      'If this workflow execution was started due to a <code>ContinueAsNewWorkflowExecution</code> decision, then it contains the <code>runId</code> of the previous workflow execution that was closed and continued as this execution.',
    ),
  ),
  'parentWorkflowExecution?': type(WorkflowExecutionSchema).and(
    type('unknown').describe(
      "The source workflow execution that started this workflow execution. The member isn't set if the workflow execution was not started by a workflow.",
    ),
  ),
  'parentInitiatedEventId?': type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this workflow execution. The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  'lambdaRole?': type(ArnSchema).and(
    type('unknown').describe('The IAM role attached to the workflow execution.'),
  ),
}).describe('Provides details of <code>WorkflowExecutionStarted</code> event.')

export type WorkflowExecutionStartedEventAttributes =
  typeof WorkflowExecutionStartedEventAttributesSchema.infer

export const WorkflowExecutionCompletedEventAttributesSchema = type({
  'result?': type(DataSchema).and(
    type('unknown').describe(
      'The result produced by the workflow execution upon successful completion.',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CompleteWorkflowExecution</code> decision to complete this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>WorkflowExecutionCompleted</code> event.')

export type WorkflowExecutionCompletedEventAttributes =
  typeof WorkflowExecutionCompletedEventAttributesSchema.infer

export const CompleteWorkflowExecutionFailedCauseSchema = type(
  "'UNHANDLED_DECISION' | 'OPERATION_NOT_PERMITTED'",
)

export type CompleteWorkflowExecutionFailedCause =
  typeof CompleteWorkflowExecutionFailedCauseSchema.infer

export const CompleteWorkflowExecutionFailedEventAttributesSchema = type({
  cause: type(CompleteWorkflowExecutionFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CompleteWorkflowExecution</code> decision to complete this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>CompleteWorkflowExecutionFailed</code> event.')

export type CompleteWorkflowExecutionFailedEventAttributes =
  typeof CompleteWorkflowExecutionFailedEventAttributesSchema.infer

export const FailureReasonSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type FailureReason = typeof FailureReasonSchema.infer

export const WorkflowExecutionFailedEventAttributesSchema = type({
  'reason?': type(FailureReasonSchema).and(
    type('unknown').describe('The descriptive reason provided for the failure.'),
  ),
  'details?': type(DataSchema).and(type('unknown').describe('The details of the failure.')),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>FailWorkflowExecution</code> decision to fail this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>WorkflowExecutionFailed</code> event.')

export type WorkflowExecutionFailedEventAttributes =
  typeof WorkflowExecutionFailedEventAttributesSchema.infer

export const FailWorkflowExecutionFailedCauseSchema = type(
  "'UNHANDLED_DECISION' | 'OPERATION_NOT_PERMITTED'",
)

export type FailWorkflowExecutionFailedCause = typeof FailWorkflowExecutionFailedCauseSchema.infer

export const FailWorkflowExecutionFailedEventAttributesSchema = type({
  cause: type(FailWorkflowExecutionFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>FailWorkflowExecution</code> decision to fail this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>FailWorkflowExecutionFailed</code> event.')

export type FailWorkflowExecutionFailedEventAttributes =
  typeof FailWorkflowExecutionFailedEventAttributesSchema.infer

export const WorkflowExecutionTimeoutTypeSchema = type("'START_TO_CLOSE'")

export type WorkflowExecutionTimeoutType = typeof WorkflowExecutionTimeoutTypeSchema.infer

export const WorkflowExecutionTimedOutEventAttributesSchema = type({
  timeoutType: type(WorkflowExecutionTimeoutTypeSchema).and(
    type('unknown').describe('The type of timeout that caused this event.'),
  ),
  childPolicy: type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>The policy used for the child workflow executions of this workflow execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
    ),
  ),
}).describe('Provides the details of the <code>WorkflowExecutionTimedOut</code> event.')

export type WorkflowExecutionTimedOutEventAttributes =
  typeof WorkflowExecutionTimedOutEventAttributesSchema.infer

export const WorkflowExecutionCanceledEventAttributesSchema = type({
  'details?': type(DataSchema).and(type('unknown').describe('The details of the cancellation.')),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>WorkflowExecutionCanceled</code> event.')

export type WorkflowExecutionCanceledEventAttributes =
  typeof WorkflowExecutionCanceledEventAttributesSchema.infer

export const CancelWorkflowExecutionFailedCauseSchema = type(
  "'UNHANDLED_DECISION' | 'OPERATION_NOT_PERMITTED'",
)

export type CancelWorkflowExecutionFailedCause =
  typeof CancelWorkflowExecutionFailedCauseSchema.infer

export const CancelWorkflowExecutionFailedEventAttributesSchema = type({
  cause: type(CancelWorkflowExecutionFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>CancelWorkflowExecutionFailed</code> event.')

export type CancelWorkflowExecutionFailedEventAttributes =
  typeof CancelWorkflowExecutionFailedEventAttributesSchema.infer

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = type({
  'input?': type(DataSchema).and(
    type('unknown').describe('The input provided to the new workflow execution.'),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>ContinueAsNewWorkflowExecution</code> decision that started this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  newExecutionRunId: type(WorkflowRunIdSchema).and(
    type('unknown').describe('The <code>runId</code> of the new workflow execution.'),
  ),
  'executionStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>The total duration allowed for the new workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  taskList: type(TaskListSchema).and(
    type('unknown').describe(
      'The task list to use for the decisions of the new (continued) workflow execution.',
    ),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      'The priority of the task to use for the decisions of the new (continued) workflow execution.',
    ),
  ),
  'taskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum duration of decision tasks for the new workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  childPolicy: type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>The policy to use for the child workflow executions of the new execution if it is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
    ),
  ),
  'tagList?': type(TagListSchema).and(
    type('unknown').describe('The list of tags associated with the new workflow execution.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The workflow type of this execution.'),
  ),
  'lambdaRole?': type(ArnSchema).and(
    type('unknown').describe('The IAM role to attach to the new (continued) workflow execution.'),
  ),
}).describe('Provides the details of the <code>WorkflowExecutionContinuedAsNew</code> event.')

export type WorkflowExecutionContinuedAsNewEventAttributes =
  typeof WorkflowExecutionContinuedAsNewEventAttributesSchema.infer

export const ContinueAsNewWorkflowExecutionFailedCauseSchema = type(
  "'UNHANDLED_DECISION' | 'WORKFLOW_TYPE_DEPRECATED' | 'WORKFLOW_TYPE_DOES_NOT_EXIST' | 'DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED' | 'DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED' | 'DEFAULT_TASK_LIST_UNDEFINED' | 'DEFAULT_CHILD_POLICY_UNDEFINED' | 'CONTINUE_AS_NEW_WORKFLOW_EXECUTION_RATE_EXCEEDED' | 'OPERATION_NOT_PERMITTED'",
)

export type ContinueAsNewWorkflowExecutionFailedCause =
  typeof ContinueAsNewWorkflowExecutionFailedCauseSchema.infer

export const ContinueAsNewWorkflowExecutionFailedEventAttributesSchema = type({
  cause: type(ContinueAsNewWorkflowExecutionFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>ContinueAsNewWorkflowExecution</code> decision that started this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ContinueAsNewWorkflowExecutionFailed</code> event.')

export type ContinueAsNewWorkflowExecutionFailedEventAttributes =
  typeof ContinueAsNewWorkflowExecutionFailedEventAttributesSchema.infer

export const TerminateReasonSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TerminateReason = typeof TerminateReasonSchema.infer

export const WorkflowExecutionTerminatedCauseSchema = type(
  "'CHILD_POLICY_APPLIED' | 'EVENT_LIMIT_EXCEEDED' | 'OPERATOR_INITIATED'",
)

export type WorkflowExecutionTerminatedCause = typeof WorkflowExecutionTerminatedCauseSchema.infer

export const WorkflowExecutionTerminatedEventAttributesSchema = type({
  'reason?': type(TerminateReasonSchema).and(
    type('unknown').describe('The reason provided for the termination.'),
  ),
  'details?': type(DataSchema).and(
    type('unknown').describe('The details provided for the termination.'),
  ),
  childPolicy: type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>The policy used for the child workflow executions of this workflow execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
    ),
  ),
  'cause?': type(WorkflowExecutionTerminatedCauseSchema).and(
    type('unknown').describe(
      'If set, indicates that the workflow execution was automatically terminated, and specifies the cause. This happens if the parent workflow execution times out or is terminated and the child policy is set to terminate child executions.',
    ),
  ),
}).describe('Provides the details of the <code>WorkflowExecutionTerminated</code> event.')

export type WorkflowExecutionTerminatedEventAttributes =
  typeof WorkflowExecutionTerminatedEventAttributesSchema.infer

export const WorkflowExecutionCancelRequestedCauseSchema = type("'CHILD_POLICY_APPLIED'")

export type WorkflowExecutionCancelRequestedCause =
  typeof WorkflowExecutionCancelRequestedCauseSchema.infer

export const WorkflowExecutionCancelRequestedEventAttributesSchema = type({
  'externalWorkflowExecution?': type(WorkflowExecutionSchema).and(
    type('unknown').describe(
      'The external workflow execution for which the cancellation was requested.',
    ),
  ),
  'externalInitiatedEventId?': type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this workflow execution.The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  'cause?': type(WorkflowExecutionCancelRequestedCauseSchema).and(
    type('unknown').describe(
      'If set, indicates that the request to cancel the workflow execution was automatically generated, and specifies the cause. This happens if the parent workflow execution times out or is terminated, and the child policy is set to cancel child executions.',
    ),
  ),
}).describe('Provides the details of the <code>WorkflowExecutionCancelRequested</code> event.')

export type WorkflowExecutionCancelRequestedEventAttributes =
  typeof WorkflowExecutionCancelRequestedEventAttributesSchema.infer

export const DecisionTaskScheduledEventAttributesSchema = type({
  taskList: type(TaskListSchema).and(
    type('unknown').describe('The name of the task list in which the decision task was scheduled.'),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p> A task priority that, if set, specifies the priority for this decision task. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  'startToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      "<p>The maximum duration for this decision task. The task is considered timed out if it doesn't completed within this duration.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
    ),
  ),
}).describe('Provides details about the <code>DecisionTaskScheduled</code> event.')

export type DecisionTaskScheduledEventAttributes =
  typeof DecisionTaskScheduledEventAttributesSchema.infer

export const IdentitySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type Identity = typeof IdentitySchema.infer

export const DecisionTaskStartedEventAttributesSchema = type({
  'identity?': type(IdentitySchema).and(
    type('unknown').describe(
      'Identity of the decider making the request. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
    ),
  ),
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>DecisionTaskStarted</code> event.')

export type DecisionTaskStartedEventAttributes =
  typeof DecisionTaskStartedEventAttributesSchema.infer

export const DecisionTaskCompletedEventAttributesSchema = type({
  'executionContext?': type(DataSchema).and(
    type('unknown').describe('User defined context for the workflow execution.'),
  ),
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskStarted</code> event recorded when this decision task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>DecisionTaskCompleted</code> event.')

export type DecisionTaskCompletedEventAttributes =
  typeof DecisionTaskCompletedEventAttributesSchema.infer

export const DecisionTaskTimeoutTypeSchema = type("'START_TO_CLOSE'")

export type DecisionTaskTimeoutType = typeof DecisionTaskTimeoutTypeSchema.infer

export const DecisionTaskTimedOutEventAttributesSchema = type({
  timeoutType: type(DecisionTaskTimeoutTypeSchema).and(
    type('unknown').describe(
      'The type of timeout that expired before the decision task could be completed.',
    ),
  ),
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskStarted</code> event recorded when this decision task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>DecisionTaskTimedOut</code> event.')

export type DecisionTaskTimedOutEventAttributes =
  typeof DecisionTaskTimedOutEventAttributesSchema.infer

export const ActivityIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ActivityId = typeof ActivityIdSchema.infer

export const ActivityTaskScheduledEventAttributesSchema = type({
  activityType: type(ActivityTypeSchema).and(
    type('unknown').describe('The type of the activity task.'),
  ),
  activityId: type(ActivityIdSchema).and(
    type('unknown').describe('The unique ID of the activity task.'),
  ),
  'input?': type(DataSchema).and(
    type('unknown').describe('The input provided to the activity task.'),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      "Data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the activity.",
    ),
  ),
  'scheduleToStartTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      'The maximum amount of time the activity task can wait to be assigned to a worker.',
    ),
  ),
  'scheduleToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe('The maximum amount of time for this activity task.'),
  ),
  'startToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      'The maximum amount of time a worker may take to process the activity task.',
    ),
  ),
  taskList: type(TaskListSchema).and(
    type('unknown').describe('The task list in which the activity task has been scheduled.'),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p> The priority to assign to the scheduled activity task. If set, this overrides any default priority value that was assigned when the activity type was registered.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision that resulted in the scheduling of this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  'heartbeatTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      'The maximum time before which the worker processing this task must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. If the worker subsequently attempts to record a heartbeat or return a result, it is ignored.',
    ),
  ),
}).describe('Provides the details of the <code>ActivityTaskScheduled</code> event.')

export type ActivityTaskScheduledEventAttributes =
  typeof ActivityTaskScheduledEventAttributesSchema.infer

export const ActivityTaskStartedEventAttributesSchema = type({
  'identity?': type(IdentitySchema).and(
    type('unknown').describe(
      'Identity of the worker that was assigned this task. This aids diagnostics when problems arise. The form of this identity is user defined.',
    ),
  ),
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ActivityTaskStarted</code> event.')

export type ActivityTaskStartedEventAttributes =
  typeof ActivityTaskStartedEventAttributesSchema.infer

export const ActivityTaskCompletedEventAttributesSchema = type({
  'result?': type(DataSchema).and(type('unknown').describe('The results of the activity task.')),
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ActivityTaskCompleted</code> event.')

export type ActivityTaskCompletedEventAttributes =
  typeof ActivityTaskCompletedEventAttributesSchema.infer

export const ActivityTaskFailedEventAttributesSchema = type({
  'reason?': type(FailureReasonSchema).and(
    type('unknown').describe('The reason provided for the failure.'),
  ),
  'details?': type(DataSchema).and(type('unknown').describe('The details of the failure.')),
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ActivityTaskFailed</code> event.')

export type ActivityTaskFailedEventAttributes = typeof ActivityTaskFailedEventAttributesSchema.infer

export const ActivityTaskTimeoutTypeSchema = type(
  "'START_TO_CLOSE' | 'SCHEDULE_TO_START' | 'SCHEDULE_TO_CLOSE' | 'HEARTBEAT'",
)

export type ActivityTaskTimeoutType = typeof ActivityTaskTimeoutTypeSchema.infer

export const LimitedDataSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type LimitedData = typeof LimitedDataSchema.infer

export const ActivityTaskTimedOutEventAttributesSchema = type({
  timeoutType: type(ActivityTaskTimeoutTypeSchema).and(
    type('unknown').describe('The type of the timeout that caused this event.'),
  ),
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  'details?': type(LimitedDataSchema).and(
    type('unknown').describe(
      'Contains the content of the <code>details</code> parameter for the last call made by the activity to <code>RecordActivityTaskHeartbeat</code>.',
    ),
  ),
}).describe('Provides the details of the <code>ActivityTaskTimedOut</code> event.')

export type ActivityTaskTimedOutEventAttributes =
  typeof ActivityTaskTimedOutEventAttributesSchema.infer

export const ActivityTaskCanceledEventAttributesSchema = type({
  'details?': type(DataSchema).and(type('unknown').describe('Details of the cancellation.')),
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  'latestCancelRequestedEventId?': type(EventIdSchema).and(
    type('unknown').describe(
      'If set, contains the ID of the last <code>ActivityTaskCancelRequested</code> event recorded for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ActivityTaskCanceled</code> event.')

export type ActivityTaskCanceledEventAttributes =
  typeof ActivityTaskCanceledEventAttributesSchema.infer

export const ActivityTaskCancelRequestedEventAttributesSchema = type({
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelActivityTask</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  activityId: type(ActivityIdSchema).and(type('unknown').describe('The unique ID of the task.')),
}).describe('Provides the details of the <code>ActivityTaskCancelRequested</code> event.')

export type ActivityTaskCancelRequestedEventAttributes =
  typeof ActivityTaskCancelRequestedEventAttributesSchema.infer

export const SignalNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SignalName = typeof SignalNameSchema.infer

export const WorkflowExecutionSignaledEventAttributesSchema = type({
  signalName: type(SignalNameSchema).and(
    type('unknown').describe(
      'The name of the signal received. The decider can use the signal name and inputs to determine how to the process the signal.',
    ),
  ),
  'input?': type(DataSchema).and(
    type('unknown').describe(
      'The inputs provided with the signal. The decider can use the signal name and inputs to determine how to process the signal.',
    ),
  ),
  'externalWorkflowExecution?': type(WorkflowExecutionSchema).and(
    type('unknown').describe(
      'The workflow execution that sent the signal. This is set only of the signal was sent by another workflow execution.',
    ),
  ),
  'externalInitiatedEventId?': type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflow</code> decision to signal this workflow execution.The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event. This field is set only if the signal was initiated by another workflow execution.',
    ),
  ),
}).describe('Provides the details of the <code>WorkflowExecutionSignaled</code> event.')

export type WorkflowExecutionSignaledEventAttributes =
  typeof WorkflowExecutionSignaledEventAttributesSchema.infer

export const MarkerNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MarkerName = typeof MarkerNameSchema.infer

export const MarkerRecordedEventAttributesSchema = type({
  markerName: type(MarkerNameSchema).and(type('unknown').describe('The name of the marker.')),
  'details?': type(DataSchema).and(type('unknown').describe('The details of the marker.')),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RecordMarker</code> decision that requested this marker. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>MarkerRecorded</code> event.')

export type MarkerRecordedEventAttributes = typeof MarkerRecordedEventAttributesSchema.infer

export const RecordMarkerFailedCauseSchema = type("'OPERATION_NOT_PERMITTED'")

export type RecordMarkerFailedCause = typeof RecordMarkerFailedCauseSchema.infer

export const RecordMarkerFailedEventAttributesSchema = type({
  markerName: type(MarkerNameSchema).and(type('unknown').describe("The marker's name.")),
  cause: type(RecordMarkerFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RecordMarkerFailed</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>RecordMarkerFailed</code> event.')

export type RecordMarkerFailedEventAttributes = typeof RecordMarkerFailedEventAttributesSchema.infer

export const TimerIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TimerId = typeof TimerIdSchema.infer

export const TimerStartedEventAttributesSchema = type({
  timerId: type(TimerIdSchema).and(
    type('unknown').describe('The unique ID of the timer that was started.'),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      'Data attached to the event that can be used by the decider in subsequent workflow tasks.',
    ),
  ),
  startToFireTimeout: type(DurationInSecondsSchema).and(
    type('unknown').describe(
      '<p>The duration of time after which the timer fires.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>.</p>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartTimer</code> decision for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>TimerStarted</code> event.')

export type TimerStartedEventAttributes = typeof TimerStartedEventAttributesSchema.infer

export const TimerFiredEventAttributesSchema = type({
  timerId: type(TimerIdSchema).and(
    type('unknown').describe('The unique ID of the timer that fired.'),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>TimerStarted</code> event that was recorded when this timer was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>TimerFired</code> event.')

export type TimerFiredEventAttributes = typeof TimerFiredEventAttributesSchema.infer

export const TimerCanceledEventAttributesSchema = type({
  timerId: type(TimerIdSchema).and(
    type('unknown').describe('The unique ID of the timer that was canceled.'),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>TimerStarted</code> event that was recorded when this timer was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelTimer</code> decision to cancel this timer. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe(' Provides the details of the <code>TimerCanceled</code> event. ')

export type TimerCanceledEventAttributes = typeof TimerCanceledEventAttributesSchema.infer

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = type({
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('The <code>workflowId</code> of the child workflow execution.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The type of the child workflow execution.'),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      "Data attached to the event that can be used by the decider in subsequent decision tasks. This data isn't sent to the activity.",
    ),
  ),
  'input?': type(DataSchema).and(
    type('unknown').describe('The inputs provided to the child workflow execution.'),
  ),
  'executionStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      "<p>The maximum duration for the child workflow execution. If the workflow execution isn't closed within this duration, it is timed out and force-terminated.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
    ),
  ),
  taskList: type(TaskListSchema).and(
    type('unknown').describe(
      'The name of the task list used for the decision tasks of the child workflow execution.',
    ),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p> The priority assigned for the decision tasks for this workflow execution. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartChildWorkflowExecution</code> <a>Decision</a> to request this child workflow execution. This information can be useful for diagnosing problems by tracing back the cause of events.',
    ),
  ),
  childPolicy: type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>The policy to use for the child workflow executions if this execution gets terminated by explicitly calling the <a>TerminateWorkflowExecution</a> action or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
    ),
  ),
  'taskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum duration allowed for the decision tasks for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'tagList?': type(TagListSchema).and(
    type('unknown').describe('The list of tags to associated with the child workflow execution.'),
  ),
  'lambdaRole?': type(ArnSchema).and(
    type('unknown').describe('The IAM role to attach to the child workflow execution.'),
  ),
}).describe('Provides the details of the <code>StartChildWorkflowExecutionInitiated</code> event.')

export type StartChildWorkflowExecutionInitiatedEventAttributes =
  typeof StartChildWorkflowExecutionInitiatedEventAttributesSchema.infer

export const ChildWorkflowExecutionStartedEventAttributesSchema = type({
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The child workflow execution that was started.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The type of the child workflow execution.'),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ChildWorkflowExecutionStarted</code> event.')

export type ChildWorkflowExecutionStartedEventAttributes =
  typeof ChildWorkflowExecutionStartedEventAttributesSchema.infer

export const ChildWorkflowExecutionCompletedEventAttributesSchema = type({
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The child workflow execution that was completed.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The type of the child workflow execution.'),
  ),
  'result?': type(DataSchema).and(
    type('unknown').describe('The result of the child workflow execution.'),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ChildWorkflowExecutionCompleted</code> event.')

export type ChildWorkflowExecutionCompletedEventAttributes =
  typeof ChildWorkflowExecutionCompletedEventAttributesSchema.infer

export const ChildWorkflowExecutionFailedEventAttributesSchema = type({
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The child workflow execution that failed.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The type of the child workflow execution.'),
  ),
  'reason?': type(FailureReasonSchema).and(
    type('unknown').describe('The reason for the failure (if provided).'),
  ),
  'details?': type(DataSchema).and(
    type('unknown').describe('The details of the failure (if provided).'),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ChildWorkflowExecutionFailed</code> event.')

export type ChildWorkflowExecutionFailedEventAttributes =
  typeof ChildWorkflowExecutionFailedEventAttributesSchema.infer

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = type({
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The child workflow execution that timed out.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The type of the child workflow execution.'),
  ),
  timeoutType: type(WorkflowExecutionTimeoutTypeSchema).and(
    type('unknown').describe(
      'The type of the timeout that caused the child workflow execution to time out.',
    ),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ChildWorkflowExecutionTimedOut</code> event.')

export type ChildWorkflowExecutionTimedOutEventAttributes =
  typeof ChildWorkflowExecutionTimedOutEventAttributesSchema.infer

export const ChildWorkflowExecutionCanceledEventAttributesSchema = type({
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The child workflow execution that was canceled.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The type of the child workflow execution.'),
  ),
  'details?': type(DataSchema).and(
    type('unknown').describe('Details of the cancellation (if provided).'),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provide details of the <code>ChildWorkflowExecutionCanceled</code> event.')

export type ChildWorkflowExecutionCanceledEventAttributes =
  typeof ChildWorkflowExecutionCanceledEventAttributesSchema.infer

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = type({
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The child workflow execution that was terminated.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The type of the child workflow execution.'),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ChildWorkflowExecutionTerminated</code> event.')

export type ChildWorkflowExecutionTerminatedEventAttributes =
  typeof ChildWorkflowExecutionTerminatedEventAttributesSchema.infer

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = type({
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('The <code>workflowId</code> of the external workflow execution.'),
  ),
  'runId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe(
      'The <code>runId</code> of the external workflow execution to send the signal to.',
    ),
  ),
  signalName: type(SignalNameSchema).and(type('unknown').describe('The name of the signal.')),
  'input?': type(DataSchema).and(type('unknown').describe('The input provided to the signal.')),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>SignalExternalWorkflowExecution</code> decision for this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      'Data attached to the event that can be used by the decider in subsequent decision tasks.',
    ),
  ),
}).describe(
  'Provides the details of the <code>SignalExternalWorkflowExecutionInitiated</code> event.',
)

export type SignalExternalWorkflowExecutionInitiatedEventAttributes =
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributesSchema.infer

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = type({
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The external workflow execution that the signal was delivered to.'),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflowExecution</code> decision to request this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ExternalWorkflowExecutionSignaled</code> event.')

export type ExternalWorkflowExecutionSignaledEventAttributes =
  typeof ExternalWorkflowExecutionSignaledEventAttributesSchema.infer

export const SignalExternalWorkflowExecutionFailedCauseSchema = type(
  "'UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION' | 'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED' | 'OPERATION_NOT_PERMITTED'",
)

export type SignalExternalWorkflowExecutionFailedCause =
  typeof SignalExternalWorkflowExecutionFailedCauseSchema.infer

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = type({
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe(
      'The <code>workflowId</code> of the external workflow execution that the signal was being delivered to.',
    ),
  ),
  'runId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe(
      'The <code>runId</code> of the external workflow execution that the signal was being delivered to.',
    ),
  ),
  cause: type(SignalExternalWorkflowExecutionFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflowExecution</code> decision to request this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>SignalExternalWorkflowExecution</code> decision for this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the workflow execution.",
    ),
  ),
}).describe('Provides the details of the <code>SignalExternalWorkflowExecutionFailed</code> event.')

export type SignalExternalWorkflowExecutionFailedEventAttributes =
  typeof SignalExternalWorkflowExecutionFailedEventAttributesSchema.infer

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = type({
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe(
      'The external workflow execution to which the cancellation request was delivered.',
    ),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this external workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe(
  'Provides the details of the <code>ExternalWorkflowExecutionCancelRequested</code> event.',
)

export type ExternalWorkflowExecutionCancelRequestedEventAttributes =
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributesSchema.infer

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = type({
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe(
      'The <code>workflowId</code> of the external workflow execution to be canceled.',
    ),
  ),
  'runId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe(
      'The <code>runId</code> of the external workflow execution to be canceled.',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelExternalWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      'Data attached to the event that can be used by the decider in subsequent workflow tasks.',
    ),
  ),
}).describe(
  'Provides the details of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event.',
)

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes =
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema.infer

export const RequestCancelExternalWorkflowExecutionFailedCauseSchema = type(
  "'UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION' | 'REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED' | 'OPERATION_NOT_PERMITTED'",
)

export type RequestCancelExternalWorkflowExecutionFailedCause =
  typeof RequestCancelExternalWorkflowExecutionFailedCauseSchema.infer

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = type({
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe(
      'The <code>workflowId</code> of the external workflow to which the cancel request was to be delivered.',
    ),
  ),
  'runId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe('The <code>runId</code> of the external workflow execution.'),
  ),
  cause: type(RequestCancelExternalWorkflowExecutionFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this external workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelExternalWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the workflow execution.",
    ),
  ),
}).describe(
  'Provides the details of the <code>RequestCancelExternalWorkflowExecutionFailed</code> event.',
)

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes =
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema.infer

export const ScheduleActivityTaskFailedCauseSchema = type(
  "'ACTIVITY_TYPE_DEPRECATED' | 'ACTIVITY_TYPE_DOES_NOT_EXIST' | 'ACTIVITY_ID_ALREADY_IN_USE' | 'OPEN_ACTIVITIES_LIMIT_EXCEEDED' | 'ACTIVITY_CREATION_RATE_EXCEEDED' | 'DEFAULT_SCHEDULE_TO_CLOSE_TIMEOUT_UNDEFINED' | 'DEFAULT_TASK_LIST_UNDEFINED' | 'DEFAULT_SCHEDULE_TO_START_TIMEOUT_UNDEFINED' | 'DEFAULT_START_TO_CLOSE_TIMEOUT_UNDEFINED' | 'DEFAULT_HEARTBEAT_TIMEOUT_UNDEFINED' | 'OPERATION_NOT_PERMITTED'",
)

export type ScheduleActivityTaskFailedCause = typeof ScheduleActivityTaskFailedCauseSchema.infer

export const ScheduleActivityTaskFailedEventAttributesSchema = type({
  activityType: type(ActivityTypeSchema).and(
    type('unknown').describe(
      'The activity type provided in the <code>ScheduleActivityTask</code> decision that failed.',
    ),
  ),
  activityId: type(ActivityIdSchema).and(
    type('unknown').describe(
      'The activityId provided in the <code>ScheduleActivityTask</code> decision that failed.',
    ),
  ),
  cause: type(ScheduleActivityTaskFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision that resulted in the scheduling of this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>ScheduleActivityTaskFailed</code> event.')

export type ScheduleActivityTaskFailedEventAttributes =
  typeof ScheduleActivityTaskFailedEventAttributesSchema.infer

export const RequestCancelActivityTaskFailedCauseSchema = type(
  "'ACTIVITY_ID_UNKNOWN' | 'OPERATION_NOT_PERMITTED'",
)

export type RequestCancelActivityTaskFailedCause =
  typeof RequestCancelActivityTaskFailedCauseSchema.infer

export const RequestCancelActivityTaskFailedEventAttributesSchema = type({
  activityId: type(ActivityIdSchema).and(
    type('unknown').describe(
      'The activityId provided in the <code>RequestCancelActivityTask</code> decision that failed.',
    ),
  ),
  cause: type(RequestCancelActivityTaskFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelActivityTask</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>RequestCancelActivityTaskFailed</code> event.')

export type RequestCancelActivityTaskFailedEventAttributes =
  typeof RequestCancelActivityTaskFailedEventAttributesSchema.infer

export const StartTimerFailedCauseSchema = type(
  "'TIMER_ID_ALREADY_IN_USE' | 'OPEN_TIMERS_LIMIT_EXCEEDED' | 'TIMER_CREATION_RATE_EXCEEDED' | 'OPERATION_NOT_PERMITTED'",
)

export type StartTimerFailedCause = typeof StartTimerFailedCauseSchema.infer

export const StartTimerFailedEventAttributesSchema = type({
  timerId: type(TimerIdSchema).and(
    type('unknown').describe(
      'The timerId provided in the <code>StartTimer</code> decision that failed.',
    ),
  ),
  cause: type(StartTimerFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartTimer</code> decision for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>StartTimerFailed</code> event.')

export type StartTimerFailedEventAttributes = typeof StartTimerFailedEventAttributesSchema.infer

export const CancelTimerFailedCauseSchema = type("'TIMER_ID_UNKNOWN' | 'OPERATION_NOT_PERMITTED'")

export type CancelTimerFailedCause = typeof CancelTimerFailedCauseSchema.infer

export const CancelTimerFailedEventAttributesSchema = type({
  timerId: type(TimerIdSchema).and(
    type('unknown').describe(
      'The timerId provided in the <code>CancelTimer</code> decision that failed.',
    ),
  ),
  cause: type(CancelTimerFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelTimer</code> decision to cancel this timer. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
    ),
  ),
}).describe('Provides the details of the <code>CancelTimerFailed</code> event.')

export type CancelTimerFailedEventAttributes = typeof CancelTimerFailedEventAttributesSchema.infer

export const StartChildWorkflowExecutionFailedCauseSchema = type(
  "'WORKFLOW_TYPE_DOES_NOT_EXIST' | 'WORKFLOW_TYPE_DEPRECATED' | 'OPEN_CHILDREN_LIMIT_EXCEEDED' | 'OPEN_WORKFLOWS_LIMIT_EXCEEDED' | 'CHILD_CREATION_RATE_EXCEEDED' | 'WORKFLOW_ALREADY_RUNNING' | 'DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED' | 'DEFAULT_TASK_LIST_UNDEFINED' | 'DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED' | 'DEFAULT_CHILD_POLICY_UNDEFINED' | 'OPERATION_NOT_PERMITTED'",
)

export type StartChildWorkflowExecutionFailedCause =
  typeof StartChildWorkflowExecutionFailedCauseSchema.infer

export const StartChildWorkflowExecutionFailedEventAttributesSchema = type({
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe(
      'The workflow type provided in the <code>StartChildWorkflowExecution</code> <a>Decision</a> that failed.',
    ),
  ),
  cause: type(StartChildWorkflowExecutionFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>When <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision fails because it lacks sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html"> Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('The <code>workflowId</code> of the child workflow execution.'),
  ),
  initiatedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      "<p>When the <code>cause</code> is <code>WORKFLOW_ALREADY_RUNNING</code>, <code>initiatedEventId</code> is the ID of the <code>StartChildWorkflowExecutionInitiated</code> event that corresponds to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start the workflow execution. You can use this information to diagnose problems by tracing back the chain of events leading up to this event.</p> <p>When the <code>cause</code> isn't <code>WORKFLOW_ALREADY_RUNNING</code>, <code>initiatedEventId</code> is set to <code>0</code> because the <code>StartChildWorkflowExecutionInitiated</code> event doesn't exist.</p>",
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartChildWorkflowExecution</code> <a>Decision</a> to request this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events.',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the child workflow execution.",
    ),
  ),
}).describe('Provides the details of the <code>StartChildWorkflowExecutionFailed</code> event.')

export type StartChildWorkflowExecutionFailedEventAttributes =
  typeof StartChildWorkflowExecutionFailedEventAttributesSchema.infer

export const FunctionIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type FunctionId = typeof FunctionIdSchema.infer

export const FunctionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type FunctionName = typeof FunctionNameSchema.infer

export const FunctionInputSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type FunctionInput = typeof FunctionInputSchema.infer

export const LambdaFunctionScheduledEventAttributesSchema = type({
  id: type(FunctionIdSchema).and(type('unknown').describe('The unique ID of the Lambda task.')),
  name: type(FunctionNameSchema).and(type('unknown').describe('The name of the Lambda function.')),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      "Data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the Lambda task.",
    ),
  ),
  'input?': type(FunctionInputSchema).and(
    type('unknown').describe('The input provided to the Lambda task.'),
  ),
  'startToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      'The maximum amount of time a worker can take to process the Lambda task.',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>LambdaFunctionCompleted</code> event corresponding to the decision that resulted in scheduling this activity task. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
}).describe(
  "Provides the details of the <code>LambdaFunctionScheduled</code> event. It isn't set for other event types.",
)

export type LambdaFunctionScheduledEventAttributes =
  typeof LambdaFunctionScheduledEventAttributesSchema.infer

export const LambdaFunctionStartedEventAttributesSchema = type({
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
}).describe(
  "Provides the details of the <code>LambdaFunctionStarted</code> event. It isn't set for other event types.",
)

export type LambdaFunctionStartedEventAttributes =
  typeof LambdaFunctionStartedEventAttributesSchema.infer

export const LambdaFunctionCompletedEventAttributesSchema = type({
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this Lambda task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>LambdaFunctionStarted</code> event recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
  'result?': type(DataSchema).and(type('unknown').describe('The results of the Lambda task.')),
}).describe(
  "Provides the details of the <code>LambdaFunctionCompleted</code> event. It isn't set for other event types.",
)

export type LambdaFunctionCompletedEventAttributes =
  typeof LambdaFunctionCompletedEventAttributesSchema.infer

export const LambdaFunctionFailedEventAttributesSchema = type({
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>LambdaFunctionStarted</code> event recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
  'reason?': type(FailureReasonSchema).and(
    type('unknown').describe('The reason provided for the failure.'),
  ),
  'details?': type(DataSchema).and(type('unknown').describe('The details of the failure.')),
}).describe(
  "Provides the details of the <code>LambdaFunctionFailed</code> event. It isn't set for other event types.",
)

export type LambdaFunctionFailedEventAttributes =
  typeof LambdaFunctionFailedEventAttributesSchema.infer

export const LambdaFunctionTimeoutTypeSchema = type("'START_TO_CLOSE'")

export type LambdaFunctionTimeoutType = typeof LambdaFunctionTimeoutTypeSchema.infer

export const LambdaFunctionTimedOutEventAttributesSchema = type({
  scheduledEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskStarted</code> event that was recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
  'timeoutType?': type(LambdaFunctionTimeoutTypeSchema).and(
    type('unknown').describe('The type of the timeout that caused this event.'),
  ),
}).describe('Provides details of the <code>LambdaFunctionTimedOut</code> event.')

export type LambdaFunctionTimedOutEventAttributes =
  typeof LambdaFunctionTimedOutEventAttributesSchema.infer

export const ScheduleLambdaFunctionFailedCauseSchema = type(
  "'ID_ALREADY_IN_USE' | 'OPEN_LAMBDA_FUNCTIONS_LIMIT_EXCEEDED' | 'LAMBDA_FUNCTION_CREATION_RATE_EXCEEDED' | 'LAMBDA_SERVICE_NOT_AVAILABLE_IN_REGION'",
)

export type ScheduleLambdaFunctionFailedCause = typeof ScheduleLambdaFunctionFailedCauseSchema.infer

export const ScheduleLambdaFunctionFailedEventAttributesSchema = type({
  id: type(FunctionIdSchema).and(
    type('unknown').describe(
      'The ID provided in the <code>ScheduleLambdaFunction</code> decision that failed. ',
    ),
  ),
  name: type(FunctionNameSchema).and(type('unknown').describe('The name of the Lambda function.')),
  cause: type(ScheduleLambdaFunctionFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. To help diagnose issues, use this information to trace back the chain of events leading up to this event.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  decisionTaskCompletedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>LambdaFunctionCompleted</code> event corresponding to the decision that resulted in scheduling this Lambda task. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
}).describe(
  "Provides the details of the <code>ScheduleLambdaFunctionFailed</code> event. It isn't set for other event types.",
)

export type ScheduleLambdaFunctionFailedEventAttributes =
  typeof ScheduleLambdaFunctionFailedEventAttributesSchema.infer

export const StartLambdaFunctionFailedCauseSchema = type("'ASSUME_ROLE_FAILED'")

export type StartLambdaFunctionFailedCause = typeof StartLambdaFunctionFailedCauseSchema.infer

export const CauseMessageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1728 || ctx.mustBe('at most 1728 characters'),
)

export type CauseMessage = typeof CauseMessageSchema.infer

export const StartLambdaFunctionFailedEventAttributesSchema = type({
  'scheduledEventId?': type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
    ),
  ),
  'cause?': type(StartLambdaFunctionFailedCauseSchema).and(
    type('unknown').describe(
      '<p>The cause of the failure. To help diagnose issues, use this information to trace back the chain of events leading up to this event.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because the IAM role attached to the execution lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">Lambda Tasks</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
  'message?': type(CauseMessageSchema).and(
    type('unknown').describe('A description that can help diagnose the cause of the fault.'),
  ),
}).describe(
  "Provides the details of the <code>StartLambdaFunctionFailed</code> event. It isn't set for other event types.",
)

export type StartLambdaFunctionFailedEventAttributes =
  typeof StartLambdaFunctionFailedEventAttributesSchema.infer

export const HistoryEventSchema = type({
  eventTimestamp: type(TimestampSchema).and(
    type('unknown').describe('The date and time when the event occurred.'),
  ),
  eventType: type(EventTypeSchema).and(type('unknown').describe('The type of the history event.')),
  eventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The system generated ID of the event. This ID uniquely identifies the event with in the workflow execution history.',
    ),
  ),
  'workflowExecutionStartedEventAttributes?': type(
    WorkflowExecutionStartedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>WorkflowExecutionStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'workflowExecutionCompletedEventAttributes?': type(
    WorkflowExecutionCompletedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>WorkflowExecutionCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'completeWorkflowExecutionFailedEventAttributes?': type(
    CompleteWorkflowExecutionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>CompleteWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'workflowExecutionFailedEventAttributes?': type(WorkflowExecutionFailedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>WorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'failWorkflowExecutionFailedEventAttributes?': type(
    FailWorkflowExecutionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>FailWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'workflowExecutionTimedOutEventAttributes?': type(
    WorkflowExecutionTimedOutEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>WorkflowExecutionTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'workflowExecutionCanceledEventAttributes?': type(
    WorkflowExecutionCanceledEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>WorkflowExecutionCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'cancelWorkflowExecutionFailedEventAttributes?': type(
    CancelWorkflowExecutionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>CancelWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'workflowExecutionContinuedAsNewEventAttributes?': type(
    WorkflowExecutionContinuedAsNewEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>WorkflowExecutionContinuedAsNew</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'continueAsNewWorkflowExecutionFailedEventAttributes?': type(
    ContinueAsNewWorkflowExecutionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ContinueAsNewWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'workflowExecutionTerminatedEventAttributes?': type(
    WorkflowExecutionTerminatedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>WorkflowExecutionTerminated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'workflowExecutionCancelRequestedEventAttributes?': type(
    WorkflowExecutionCancelRequestedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>WorkflowExecutionCancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'decisionTaskScheduledEventAttributes?': type(DecisionTaskScheduledEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>DecisionTaskScheduled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'decisionTaskStartedEventAttributes?': type(DecisionTaskStartedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>DecisionTaskStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'decisionTaskCompletedEventAttributes?': type(DecisionTaskCompletedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>DecisionTaskCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'decisionTaskTimedOutEventAttributes?': type(DecisionTaskTimedOutEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>DecisionTaskTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'activityTaskScheduledEventAttributes?': type(ActivityTaskScheduledEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>ActivityTaskScheduled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'activityTaskStartedEventAttributes?': type(ActivityTaskStartedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>ActivityTaskStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'activityTaskCompletedEventAttributes?': type(ActivityTaskCompletedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>ActivityTaskCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'activityTaskFailedEventAttributes?': type(ActivityTaskFailedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>ActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'activityTaskTimedOutEventAttributes?': type(ActivityTaskTimedOutEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>ActivityTaskTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'activityTaskCanceledEventAttributes?': type(ActivityTaskCanceledEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>ActivityTaskCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'activityTaskCancelRequestedEventAttributes?': type(
    ActivityTaskCancelRequestedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ActivityTaskcancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'workflowExecutionSignaledEventAttributes?': type(
    WorkflowExecutionSignaledEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>WorkflowExecutionSignaled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'markerRecordedEventAttributes?': type(MarkerRecordedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>MarkerRecorded</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'recordMarkerFailedEventAttributes?': type(RecordMarkerFailedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>DecisionTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'timerStartedEventAttributes?': type(TimerStartedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>TimerStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'timerFiredEventAttributes?': type(TimerFiredEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>TimerFired</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'timerCanceledEventAttributes?': type(TimerCanceledEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>TimerCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'startChildWorkflowExecutionInitiatedEventAttributes?': type(
    StartChildWorkflowExecutionInitiatedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>StartChildWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'childWorkflowExecutionStartedEventAttributes?': type(
    ChildWorkflowExecutionStartedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ChildWorkflowExecutionStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'childWorkflowExecutionCompletedEventAttributes?': type(
    ChildWorkflowExecutionCompletedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ChildWorkflowExecutionCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'childWorkflowExecutionFailedEventAttributes?': type(
    ChildWorkflowExecutionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ChildWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'childWorkflowExecutionTimedOutEventAttributes?': type(
    ChildWorkflowExecutionTimedOutEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ChildWorkflowExecutionTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'childWorkflowExecutionCanceledEventAttributes?': type(
    ChildWorkflowExecutionCanceledEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ChildWorkflowExecutionCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'childWorkflowExecutionTerminatedEventAttributes?': type(
    ChildWorkflowExecutionTerminatedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ChildWorkflowExecutionTerminated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'signalExternalWorkflowExecutionInitiatedEventAttributes?': type(
    SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>SignalExternalWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'externalWorkflowExecutionSignaledEventAttributes?': type(
    ExternalWorkflowExecutionSignaledEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ExternalWorkflowExecutionSignaled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'signalExternalWorkflowExecutionFailedEventAttributes?': type(
    SignalExternalWorkflowExecutionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>SignalExternalWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'externalWorkflowExecutionCancelRequestedEventAttributes?': type(
    ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ExternalWorkflowExecutionCancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types. ",
    ),
  ),
  'requestCancelExternalWorkflowExecutionInitiatedEventAttributes?': type(
    RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>RequestCancelExternalWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'requestCancelExternalWorkflowExecutionFailedEventAttributes?': type(
    RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>RequestCancelExternalWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'scheduleActivityTaskFailedEventAttributes?': type(
    ScheduleActivityTaskFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>ScheduleActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'requestCancelActivityTaskFailedEventAttributes?': type(
    RequestCancelActivityTaskFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>RequestCancelActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'startTimerFailedEventAttributes?': type(StartTimerFailedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>StartTimerFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'cancelTimerFailedEventAttributes?': type(CancelTimerFailedEventAttributesSchema).and(
    type('unknown').describe(
      "If the event is of type <code>CancelTimerFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'startChildWorkflowExecutionFailedEventAttributes?': type(
    StartChildWorkflowExecutionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "If the event is of type <code>StartChildWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
    ),
  ),
  'lambdaFunctionScheduledEventAttributes?': type(LambdaFunctionScheduledEventAttributesSchema).and(
    type('unknown').describe(
      "Provides the details of the <code>LambdaFunctionScheduled</code> event. It isn't set for other event types.",
    ),
  ),
  'lambdaFunctionStartedEventAttributes?': type(LambdaFunctionStartedEventAttributesSchema).and(
    type('unknown').describe(
      "Provides the details of the <code>LambdaFunctionStarted</code> event. It isn't set for other event types.",
    ),
  ),
  'lambdaFunctionCompletedEventAttributes?': type(LambdaFunctionCompletedEventAttributesSchema).and(
    type('unknown').describe(
      "Provides the details of the <code>LambdaFunctionCompleted</code> event. It isn't set for other event types.",
    ),
  ),
  'lambdaFunctionFailedEventAttributes?': type(LambdaFunctionFailedEventAttributesSchema).and(
    type('unknown').describe(
      "Provides the details of the <code>LambdaFunctionFailed</code> event. It isn't set for other event types.",
    ),
  ),
  'lambdaFunctionTimedOutEventAttributes?': type(LambdaFunctionTimedOutEventAttributesSchema).and(
    type('unknown').describe(
      "Provides the details of the <code>LambdaFunctionTimedOut</code> event. It isn't set for other event types.",
    ),
  ),
  'scheduleLambdaFunctionFailedEventAttributes?': type(
    ScheduleLambdaFunctionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>ScheduleLambdaFunctionFailed</code> event. It isn't set for other event types.",
    ),
  ),
  'startLambdaFunctionFailedEventAttributes?': type(
    StartLambdaFunctionFailedEventAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>StartLambdaFunctionFailed</code> event. It isn't set for other event types.",
    ),
  ),
}).describe(
  "<p>Event within a workflow execution. A history event can be one of these types:</p> <ul> <li> <p> <code>ActivityTaskCancelRequested</code> – A <code>RequestCancelActivityTask</code> decision was received by the system.</p> </li> <li> <p> <code>ActivityTaskCanceled</code> – The activity task was successfully canceled.</p> </li> <li> <p> <code>ActivityTaskCompleted</code> – An activity worker successfully completed an activity task by calling <a>RespondActivityTaskCompleted</a>.</p> </li> <li> <p> <code>ActivityTaskFailed</code> – An activity worker failed an activity task by calling <a>RespondActivityTaskFailed</a>.</p> </li> <li> <p> <code>ActivityTaskScheduled</code> – An activity task was scheduled for execution.</p> </li> <li> <p> <code>ActivityTaskStarted</code> – The scheduled activity task was dispatched to a worker.</p> </li> <li> <p> <code>ActivityTaskTimedOut</code> – The activity task timed out.</p> </li> <li> <p> <code>CancelTimerFailed</code> – Failed to process CancelTimer decision. This happens when the decision isn't configured properly, for example no timer exists with the specified timer Id.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A request to cancel a workflow execution failed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCanceled</code> – A child workflow execution, started by this workflow execution, was canceled and closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCompleted</code> – A child workflow execution, started by this workflow execution, completed successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionFailed</code> – A child workflow execution, started by this workflow execution, failed to complete successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionStarted</code> – A child workflow execution was successfully started.</p> </li> <li> <p> <code>ChildWorkflowExecutionTerminated</code> – A child workflow execution, started by this workflow execution, was terminated.</p> </li> <li> <p> <code>ChildWorkflowExecutionTimedOut</code> – A child workflow execution, started by this workflow execution, timed out and was closed.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – The workflow execution failed to complete.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – The workflow execution failed to complete after being continued as a new workflow execution.</p> </li> <li> <p> <code>DecisionTaskCompleted</code> – The decider successfully completed a decision task by calling <a>RespondDecisionTaskCompleted</a>.</p> </li> <li> <p> <code>DecisionTaskScheduled</code> – A decision task was scheduled for the workflow execution.</p> </li> <li> <p> <code>DecisionTaskStarted</code> – The decision task was dispatched to a decider.</p> </li> <li> <p> <code>DecisionTaskTimedOut</code> – The decision task timed out.</p> </li> <li> <p> <code>ExternalWorkflowExecutionCancelRequested</code> – Request to cancel an external workflow execution was successfully delivered to the target execution.</p> </li> <li> <p> <code>ExternalWorkflowExecutionSignaled</code> – A signal, requested by this workflow execution, was successfully delivered to the target external workflow execution.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A request to mark a workflow execution as failed, itself failed.</p> </li> <li> <p> <code>MarkerRecorded</code> – A marker was recorded in the workflow history as the result of a <code>RecordMarker</code> decision.</p> </li> <li> <p> <code>RecordMarkerFailed</code> – A <code>RecordMarker</code> decision was returned as failed.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – Failed to process RequestCancelActivityTask decision. This happens when the decision isn't configured properly.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – Request to cancel an external workflow execution failed.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionInitiated</code> – A request was made to request the cancellation of an external workflow execution.</p> </li> <li> <p> <code>ScheduleActivityTaskFailed</code> – Failed to process ScheduleActivityTask decision. This happens when the decision isn't configured properly, for example the activity type specified isn't registered.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – The request to signal an external workflow execution failed.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionInitiated</code> – A request to signal an external workflow was made.</p> </li> <li> <p> <code>StartActivityTaskFailed</code> – A scheduled activity task failed to start.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – Failed to process StartChildWorkflowExecution decision. This happens when the decision isn't configured properly, for example the workflow type specified isn't registered.</p> </li> <li> <p> <code>StartChildWorkflowExecutionInitiated</code> – A request was made to start a child workflow execution.</p> </li> <li> <p> <code>StartTimerFailed</code> – Failed to process StartTimer decision. This happens when the decision isn't configured properly, for example a timer already exists with the specified timer Id.</p> </li> <li> <p> <code>TimerCanceled</code> – A timer, previously started for this workflow execution, was successfully canceled.</p> </li> <li> <p> <code>TimerFired</code> – A timer, previously started for this workflow execution, fired.</p> </li> <li> <p> <code>TimerStarted</code> – A timer was started for the workflow execution due to a <code>StartTimer</code> decision.</p> </li> <li> <p> <code>WorkflowExecutionCancelRequested</code> – A request to cancel this workflow execution was made.</p> </li> <li> <p> <code>WorkflowExecutionCanceled</code> – The workflow execution was successfully canceled and closed.</p> </li> <li> <p> <code>WorkflowExecutionCompleted</code> – The workflow execution was closed due to successful completion.</p> </li> <li> <p> <code>WorkflowExecutionContinuedAsNew</code> – The workflow execution was closed and a new execution of the same type was created with the same workflowId.</p> </li> <li> <p> <code>WorkflowExecutionFailed</code> – The workflow execution closed due to a failure.</p> </li> <li> <p> <code>WorkflowExecutionSignaled</code> – An external signal was received for the workflow execution.</p> </li> <li> <p> <code>WorkflowExecutionStarted</code> – The workflow execution was started.</p> </li> <li> <p> <code>WorkflowExecutionTerminated</code> – The workflow execution was terminated.</p> </li> <li> <p> <code>WorkflowExecutionTimedOut</code> – The workflow execution was closed because a time out was exceeded.</p> </li> </ul>",
)

export type HistoryEvent = typeof HistoryEventSchema.infer

export const HistoryEventListSchema = type(HistoryEventSchema).array()

export type HistoryEventList = typeof HistoryEventListSchema.infer

export const PageTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type PageToken = typeof PageTokenSchema.infer

export const HistorySchema = type({
  events: type(HistoryEventListSchema).and(type('unknown').describe('The list of history events.')),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
    ),
  ),
}).describe(
  'Paginated representation of a workflow history for a workflow execution. This is the up to date, complete and authoritative record of the events related to all tasks and events in the life of the workflow execution.',
)

export type History = typeof HistorySchema.infer

export const PageSizeSchema = type('number.integer >= 0 & number.integer <= 1000')

export type PageSize = typeof PageSizeSchema.infer

export const ReverseOrderSchema = type('boolean')

export type ReverseOrder = typeof ReverseOrderSchema.infer

export const GetWorkflowExecutionHistoryInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain containing the workflow execution.'),
  ),
  execution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('Specifies the workflow execution for which to return the history.'),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
    ),
  ),
  'maximumPageSize?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
    ),
  ),
  'reverseOrder?': type(ReverseOrderSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimeStamp</code> of the events.',
    ),
  ),
})

export type GetWorkflowExecutionHistoryInput = typeof GetWorkflowExecutionHistoryInputSchema.infer

export const ActivityTypeInfoListSchema = type(ActivityTypeInfoSchema).array()

export type ActivityTypeInfoList = typeof ActivityTypeInfoListSchema.infer

export const ActivityTypeInfosSchema = type({
  typeInfos: type(ActivityTypeInfoListSchema).and(
    type('unknown').describe('List of activity type information.'),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
    ),
  ),
}).describe('Contains a paginated list of activity type information structures.')

export type ActivityTypeInfos = typeof ActivityTypeInfosSchema.infer

export const ListActivityTypesInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain in which the activity types have been registered.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe('If specified, only lists the activity types that have this name.'),
  ),
  registrationStatus: type(RegistrationStatusSchema).and(
    type('unknown').describe('Specifies the registration status of the activity types to list.'),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
    ),
  ),
  'maximumPageSize?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
    ),
  ),
  'reverseOrder?': type(ReverseOrderSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the activity types.',
    ),
  ),
})

export type ListActivityTypesInput = typeof ListActivityTypesInputSchema.infer

export const WorkflowExecutionInfoListSchema = type(WorkflowExecutionInfoSchema).array()

export type WorkflowExecutionInfoList = typeof WorkflowExecutionInfoListSchema.infer

export const WorkflowExecutionInfosSchema = type({
  executionInfos: type(WorkflowExecutionInfoListSchema).and(
    type('unknown').describe('The list of workflow information structures.'),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
    ),
  ),
}).describe('Contains a paginated list of information about workflow executions.')

export type WorkflowExecutionInfos = typeof WorkflowExecutionInfosSchema.infer

export const ListClosedWorkflowExecutionsInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that contains the workflow executions to list.',
    ),
  ),
  'startTimeFilter?': type(ExecutionTimeFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, the workflow executions are included in the returned results based on whether their start times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their start times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
    ),
  ),
  'closeTimeFilter?': type(ExecutionTimeFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, the workflow executions are included in the returned results based on whether their close times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their close times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
    ),
  ),
  'executionFilter?': type(WorkflowExecutionFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'closeStatusFilter?': type(CloseStatusFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only workflow executions that match this <i>close status</i> are listed. For example, if TERMINATED is specified, then only TERMINATED workflow executions are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'typeFilter?': type(WorkflowTypeFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'tagFilter?': type(TagFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
    ),
  ),
  'maximumPageSize?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
    ),
  ),
  'reverseOrder?': type(ReverseOrderSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start or the close time of the executions.',
    ),
  ),
})

export type ListClosedWorkflowExecutionsInput = typeof ListClosedWorkflowExecutionsInputSchema.infer

export const DomainInfoListSchema = type(DomainInfoSchema).array()

export type DomainInfoList = typeof DomainInfoListSchema.infer

export const DomainInfosSchema = type({
  domainInfos: type(DomainInfoListSchema).and(
    type('unknown').describe('A list of DomainInfo structures.'),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
    ),
  ),
}).describe('Contains a paginated collection of DomainInfo structures.')

export type DomainInfos = typeof DomainInfosSchema.infer

export const ListDomainsInputSchema = type({
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
    ),
  ),
  registrationStatus: type(RegistrationStatusSchema).and(
    type('unknown').describe('Specifies the registration status of the domains to list.'),
  ),
  'maximumPageSize?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
    ),
  ),
  'reverseOrder?': type(ReverseOrderSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the domains.',
    ),
  ),
})

export type ListDomainsInput = typeof ListDomainsInputSchema.infer

export const ListOpenWorkflowExecutionsInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that contains the workflow executions to list.',
    ),
  ),
  startTimeFilter: type(ExecutionTimeFilterSchema).and(
    type('unknown').describe(
      'Workflow executions are included in the returned results based on whether their start times are within the range specified by this filter.',
    ),
  ),
  'typeFilter?': type(WorkflowTypeFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'tagFilter?': type(TagFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
    ),
  ),
  'maximumPageSize?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
    ),
  ),
  'reverseOrder?': type(ReverseOrderSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start time of the executions.',
    ),
  ),
  'executionFilter?': type(WorkflowExecutionFilterSchema).and(
    type('unknown').describe(
      '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
    ),
  ),
})

export type ListOpenWorkflowExecutionsInput = typeof ListOpenWorkflowExecutionsInputSchema.infer

export const ResourceTagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceTagKey = typeof ResourceTagKeySchema.infer

export const ResourceTagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type ResourceTagValue = typeof ResourceTagValueSchema.infer

export const ResourceTagSchema = type({
  key: type(ResourceTagKeySchema).and(type('unknown').describe('The key of a tag.')),
  'value?': type(ResourceTagValueSchema).and(type('unknown').describe('The value of a tag.')),
}).describe(
  '<p>Tags are key-value pairs that can be associated with Amazon SWF state machines and activities.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
)

export type ResourceTag = typeof ResourceTagSchema.infer

export const ResourceTagListSchema = type(ResourceTagSchema).array()

export type ResourceTagList = typeof ResourceTagListSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'tags?': type(ResourceTagListSchema).and(
    type('unknown').describe('An array of tags associated with the domain.'),
  ),
})

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const ListTagsForResourceInputSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the Amazon SWF domain.'),
  ),
})

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const LimitExceededFaultSchema = type('unknown')

export type LimitExceededFault = typeof LimitExceededFaultSchema.infer

export const WorkflowTypeInfoListSchema = type(WorkflowTypeInfoSchema).array()

export type WorkflowTypeInfoList = typeof WorkflowTypeInfoListSchema.infer

export const WorkflowTypeInfosSchema = type({
  typeInfos: type(WorkflowTypeInfoListSchema).and(
    type('unknown').describe('The list of workflow type information.'),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
    ),
  ),
}).describe('Contains a paginated list of information structures about workflow types.')

export type WorkflowTypeInfos = typeof WorkflowTypeInfosSchema.infer

export const ListWorkflowTypesInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain in which the workflow types have been registered.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe('If specified, lists the workflow type with this name.'),
  ),
  registrationStatus: type(RegistrationStatusSchema).and(
    type('unknown').describe('Specifies the registration status of the workflow types to list.'),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
    ),
  ),
  'maximumPageSize?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
    ),
  ),
  'reverseOrder?': type(ReverseOrderSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in ascending alphabetical order of the <code>name</code> of the workflow types.',
    ),
  ),
})

export type ListWorkflowTypesInput = typeof ListWorkflowTypesInputSchema.infer

export const TaskTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type TaskToken = typeof TaskTokenSchema.infer

export const ActivityTaskSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      'The opaque string used as a handle on the task. This token is used by workers to communicate progress and response information back to the system about the task.',
    ),
  ),
  activityId: type(ActivityIdSchema).and(type('unknown').describe('The unique ID of the task.')),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>ActivityTaskStarted</code> event recorded in the history.',
    ),
  ),
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The workflow execution that started this activity task.'),
  ),
  activityType: type(ActivityTypeSchema).and(
    type('unknown').describe('The type of this activity task.'),
  ),
  'input?': type(DataSchema).and(
    type('unknown').describe(
      'The inputs provided when the activity task was scheduled. The form of the input is user defined and should be meaningful to the activity implementation.',
    ),
  ),
}).describe('Unit of work sent to an activity worker.')

export type ActivityTask = typeof ActivityTaskSchema.infer

export const PollForActivityTaskInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain that contains the task lists being polled.'),
  ),
  taskList: type(TaskListSchema).and(
    type('unknown').describe(
      '<p>Specifies the task list to poll for activity tasks.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
    ),
  ),
  'identity?': type(IdentitySchema).and(
    type('unknown').describe(
      'Identity of the worker making the request, recorded in the <code>ActivityTaskStarted</code> event in the workflow history. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
    ),
  ),
})

export type PollForActivityTaskInput = typeof PollForActivityTaskInputSchema.infer

export const DecisionTaskSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      'The opaque string used as a handle on the task. This token is used by workers to communicate progress and response information back to the system about the task.',
    ),
  ),
  startedEventId: type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the <code>DecisionTaskStarted</code> event recorded in the history.',
    ),
  ),
  workflowExecution: type(WorkflowExecutionSchema).and(
    type('unknown').describe('The workflow execution for which this decision task was created.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe(
      'The type of the workflow execution for which this decision task was created.',
    ),
  ),
  events: type(HistoryEventListSchema).and(
    type('unknown').describe(
      'A paginated list of history events of the workflow execution. The decider uses this during the processing of the decision task.',
    ),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
    ),
  ),
  'previousStartedEventId?': type(EventIdSchema).and(
    type('unknown').describe(
      'The ID of the DecisionTaskStarted event of the previous decision task of this workflow execution that was processed by the decider. This can be used to determine the events in the history new since the last decision task received by the decider.',
    ),
  ),
}).describe(
  'A structure that represents a decision task. Decision tasks are sent to deciders in order for them to make decisions.',
)

export type DecisionTask = typeof DecisionTaskSchema.infer

export const PollForDecisionTaskInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain containing the task lists to poll.'),
  ),
  taskList: type(TaskListSchema).and(
    type('unknown').describe(
      '<p>Specifies the task list to poll for decision tasks.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
    ),
  ),
  'identity?': type(IdentitySchema).and(
    type('unknown').describe(
      'Identity of the decider making the request, which is recorded in the DecisionTaskStarted event in the workflow history. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
    ),
  ),
  'nextPageToken?': type(PageTokenSchema).and(
    type('unknown').describe(
      '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p> <note> <p>The <code>nextPageToken</code> returned by this action cannot be used with <a>GetWorkflowExecutionHistory</a> to get the next page. You must call <a>PollForDecisionTask</a> again (with the <code>nextPageToken</code>) to retrieve the next page of history records. Calling <a>PollForDecisionTask</a> with a <code>nextPageToken</code> doesn\'t return a new decision task.</p> </note>',
    ),
  ),
  'maximumPageSize?': type(PageSizeSchema).and(
    type('unknown').describe(
      '<p>The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. </p> <p>This is an upper limit only; the actual number of results returned per call may be fewer than the specified maximum.</p>',
    ),
  ),
  'reverseOrder?': type(ReverseOrderSchema).and(
    type('unknown').describe(
      'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimestamp</code> of the events.',
    ),
  ),
})

export type PollForDecisionTaskInput = typeof PollForDecisionTaskInputSchema.infer

export const ActivityTaskStatusSchema = type({
  cancelRequested: type(CanceledSchema).and(
    type('unknown').describe('Set to <code>true</code> if cancellation of the task is requested.'),
  ),
}).describe('Status information about an activity task.')

export type ActivityTaskStatus = typeof ActivityTaskStatusSchema.infer

export const RecordActivityTaskHeartbeatInputSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results. </p> </important>',
    ),
  ),
  'details?': type(LimitedDataSchema).and(
    type('unknown').describe('If specified, contains details about the progress of the task.'),
  ),
})

export type RecordActivityTaskHeartbeatInput = typeof RecordActivityTaskHeartbeatInputSchema.infer

export const RegisterActivityTypeInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain in which this activity is to be registered.'),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the activity type within the domain.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
    ),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe(
      '<p>The version of the activity type.</p> <note> <p>The activity type consists of the name and version, the combination of which must be unique within the domain.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A textual description of the activity type.'),
  ),
  'defaultTaskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the default maximum duration that a worker can take to process tasks of this activity type. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'defaultTaskHeartbeatTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the default maximum time before which a worker processing a task of this type must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>. If the activity worker subsequently attempts to record a heartbeat or returns a result, the activity worker receives an <code>UnknownResource</code> fault. In this case, Amazon SWF no longer considers the activity task to be valid; the activity worker should clean up the activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'defaultTaskList?': type(TaskListSchema).and(
    type('unknown').describe(
      "If set, specifies the default task list to use for scheduling tasks of this activity type. This default task list is used if a task list isn't provided when a task is scheduled through the <code>ScheduleActivityTask</code> <a>Decision</a>.",
    ),
  ),
  'defaultTaskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p>The default task priority to assign to the activity type. If not assigned, then <code>0</code> is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>in the <i>Amazon SWF Developer Guide</i>.</i>.</p>',
    ),
  ),
  'defaultTaskScheduleToStartTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the default maximum duration that a task of this activity type can wait before being assigned to a worker. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'defaultTaskScheduleToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the default maximum duration for a task of this activity type. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
})

export type RegisterActivityTypeInput = typeof RegisterActivityTypeInputSchema.infer

export const TypeAlreadyExistsFaultSchema = type('unknown')

export type TypeAlreadyExistsFault = typeof TypeAlreadyExistsFaultSchema.infer

export const RegisterDomainInputSchema = type({
  name: type(DomainNameSchema).and(
    type('unknown').describe(
      '<p>Name of the domain to register. The name must be unique in the region that the domain is registered in.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('A text description of the domain.'),
  ),
  workflowExecutionRetentionPeriodInDays: type(DurationInDaysSchema).and(
    type('unknown').describe(
      '<p>The duration (in days) that records and histories of workflow executions on the domain should be kept by the service. After the retention period, the workflow execution isn\'t available in the results of visibility calls.</p> <p>If you pass the value <code>NONE</code> or <code>0</code> (zero), then the workflow execution history isn\'t retained. As soon as the workflow execution completes, the execution record and its history are deleted.</p> <p>The maximum workflow execution retention period is 90 days. For more information about Amazon SWF service limits, see: <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dg-limits.html">Amazon SWF Service Limits</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  'tags?': type(ResourceTagListSchema).and(
    type('unknown').describe(
      '<p>Tags to be added when registering a domain.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
    ),
  ),
})

export type RegisterDomainInput = typeof RegisterDomainInputSchema.infer

export const DomainAlreadyExistsFaultSchema = type('unknown')

export type DomainAlreadyExistsFault = typeof DomainAlreadyExistsFaultSchema.infer

export const TooManyTagsFaultSchema = type('unknown')

export type TooManyTagsFault = typeof TooManyTagsFaultSchema.infer

export const RegisterWorkflowTypeInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain in which to register the workflow type.'),
  ),
  name: type(NameSchema).and(
    type('unknown').describe(
      '<p>The name of the workflow type.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
    ),
  ),
  version: type(VersionSchema).and(
    type('unknown').describe(
      '<p>The version of the workflow type.</p> <note> <p>The workflow type consists of the name and version, the combination of which must be unique within the domain. To get a list of all currently registered workflow types, use the <a>ListWorkflowTypes</a> action.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
    ),
  ),
  'description?': type(DescriptionSchema).and(
    type('unknown').describe('Textual description of the workflow type.'),
  ),
  'defaultTaskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the default maximum duration of decision tasks for this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
  'defaultExecutionStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the default maximum duration for executions of this workflow type. You can override this default when starting an execution through the <a>StartWorkflowExecution</a> Action or <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds; an integer greater than or equal to 0. Unlike some of the other timeout parameters in Amazon SWF, you cannot specify a value of "NONE" for <code>defaultExecutionStartToCloseTimeout</code>; there is a one-year max limit on the time that a workflow execution can run. Exceeding this limit always causes the workflow execution to time out.</p>',
    ),
  ),
  'defaultTaskList?': type(TaskListSchema).and(
    type('unknown').describe(
      "If set, specifies the default task list to use for scheduling decision tasks for executions of this workflow type. This default is used only if a task list isn't provided when starting the execution through the <a>StartWorkflowExecution</a> Action or <code>StartChildWorkflowExecution</code> <a>Decision</a>.",
    ),
  ),
  'defaultTaskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p>The default task priority to assign to the workflow type. If not assigned, then <code>0</code> is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  'defaultChildPolicy?': type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>If set, specifies the default policy to use for the child workflow executions when a workflow execution of this type is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
    ),
  ),
  'defaultLambdaRole?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The default IAM role attached to this workflow type.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t specify an IAM role when you start this workflow type, the default Lambda role is attached to the execution. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
})

export type RegisterWorkflowTypeInput = typeof RegisterWorkflowTypeInputSchema.infer

export const RequestCancelWorkflowExecutionInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain containing the workflow execution to cancel.'),
  ),
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('The workflowId of the workflow execution to cancel.'),
  ),
  'runId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe('The runId of the workflow execution to cancel.'),
  ),
})

export type RequestCancelWorkflowExecutionInput =
  typeof RequestCancelWorkflowExecutionInputSchema.infer

export const RespondActivityTaskCanceledInputSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
    ),
  ),
  'details?': type(DataSchema).and(
    type('unknown').describe(' Information about the cancellation.'),
  ),
})

export type RespondActivityTaskCanceledInput = typeof RespondActivityTaskCanceledInputSchema.infer

export const RespondActivityTaskCompletedInputSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
    ),
  ),
  'result?': type(DataSchema).and(
    type('unknown').describe(
      'The result of the activity task. It is a free form string that is implementation specific.',
    ),
  ),
})

export type RespondActivityTaskCompletedInput = typeof RespondActivityTaskCompletedInputSchema.infer

export const RespondActivityTaskFailedInputSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
    ),
  ),
  'reason?': type(FailureReasonSchema).and(
    type('unknown').describe('Description of the error that may assist in diagnostics.'),
  ),
  'details?': type(DataSchema).and(
    type('unknown').describe(' Detailed information about the failure.'),
  ),
})

export type RespondActivityTaskFailedInput = typeof RespondActivityTaskFailedInputSchema.infer

export const DecisionTypeSchema = type(
  "'ScheduleActivityTask' | 'RequestCancelActivityTask' | 'CompleteWorkflowExecution' | 'FailWorkflowExecution' | 'CancelWorkflowExecution' | 'ContinueAsNewWorkflowExecution' | 'RecordMarker' | 'StartTimer' | 'CancelTimer' | 'SignalExternalWorkflowExecution' | 'RequestCancelExternalWorkflowExecution' | 'StartChildWorkflowExecution' | 'ScheduleLambdaFunction'",
)

export type DecisionType = typeof DecisionTypeSchema.infer

export const ScheduleActivityTaskDecisionAttributesSchema = type({
  activityType: type(ActivityTypeSchema).and(
    type('unknown').describe(' The type of the activity task to schedule.'),
  ),
  activityId: type(ActivityIdSchema).and(
    type('unknown').describe(
      '<p> The <code>activityId</code> of the activity task.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      "Data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the activity.",
    ),
  ),
  'input?': type(DataSchema).and(
    type('unknown').describe('The input provided to the activity task.'),
  ),
  'scheduleToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>The maximum duration for this activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A schedule-to-close timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default schedule-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'taskList?': type(TaskListSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the name of the task list in which to schedule the activity task. If not specified, the <code>defaultTaskList</code> registered with the activity type is used.</p> <note> <p>A task list for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
    ),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p> If set, specifies the priority with which the activity task is to be assigned to a worker. This overrides the defaultTaskPriority specified when registering the activity type using <a>RegisterActivityType</a>. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  'scheduleToStartTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p> If set, specifies the maximum duration the activity task can wait to be assigned to a worker. This overrides the default schedule-to-start timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A schedule-to-start timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default schedule-to-start timeout was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'startToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the maximum duration a worker may take to process this activity task. This overrides the default start-to-close timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A start-to-close timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'heartbeatTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the maximum time before which a worker processing a task of this type must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. If the worker subsequently attempts to record a heartbeat or returns a result, it is ignored. This overrides the default heartbeat timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
    ),
  ),
}).describe(
  "<p>Provides the details of the <code>ScheduleActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>activityType.name</code> – String constraint. The key is <code>swf:activityType.name</code>.</p> </li> <li> <p> <code>activityType.version</code> – String constraint. The key is <code>swf:activityType.version</code>.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type ScheduleActivityTaskDecisionAttributes =
  typeof ScheduleActivityTaskDecisionAttributesSchema.infer

export const RequestCancelActivityTaskDecisionAttributesSchema = type({
  activityId: type(ActivityIdSchema).and(
    type('unknown').describe('The <code>activityId</code> of the activity task to be canceled.'),
  ),
}).describe(
  "<p>Provides the details of the <code>RequestCancelActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type RequestCancelActivityTaskDecisionAttributes =
  typeof RequestCancelActivityTaskDecisionAttributesSchema.infer

export const CompleteWorkflowExecutionDecisionAttributesSchema = type({
  'result?': type(DataSchema).and(
    type('unknown').describe(
      'The result of the workflow execution. The form of the result is implementation defined.',
    ),
  ),
}).describe(
  "<p>Provides the details of the <code>CompleteWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type CompleteWorkflowExecutionDecisionAttributes =
  typeof CompleteWorkflowExecutionDecisionAttributesSchema.infer

export const FailWorkflowExecutionDecisionAttributesSchema = type({
  'reason?': type(FailureReasonSchema).and(
    type('unknown').describe('A descriptive reason for the failure that may help in diagnostics.'),
  ),
  'details?': type(DataSchema).and(type('unknown').describe(' Details of the failure.')),
}).describe(
  "<p>Provides the details of the <code>FailWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type FailWorkflowExecutionDecisionAttributes =
  typeof FailWorkflowExecutionDecisionAttributesSchema.infer

export const CancelWorkflowExecutionDecisionAttributesSchema = type({
  'details?': type(DataSchema).and(type('unknown').describe(' Details of the cancellation.')),
}).describe(
  "<p>Provides the details of the <code>CancelWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type CancelWorkflowExecutionDecisionAttributes =
  typeof CancelWorkflowExecutionDecisionAttributesSchema.infer

export const ContinueAsNewWorkflowExecutionDecisionAttributesSchema = type({
  'input?': type(DataSchema).and(
    type('unknown').describe('The input provided to the new workflow execution.'),
  ),
  'executionStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>If set, specifies the total duration for this workflow execution. This overrides the <code>defaultExecutionStartToCloseTimeout</code> specified when registering the workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>An execution start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this field. If neither this field is set nor a default execution start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'taskList?': type(TaskListSchema).and(
    type('unknown').describe(
      'The task list to use for the decisions of the new (continued) workflow execution.',
    ),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p> The task priority that, if set, specifies the priority for the decision tasks for this workflow execution. This overrides the defaultTaskPriority specified when registering the workflow type. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  'taskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies the maximum duration of decision tasks for the new workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for the new workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'childPolicy?': type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>If set, specifies the policy to use for the child workflow executions of the new execution if it is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'tagList?': type(TagListSchema).and(
    type('unknown').describe(
      'The list of tags to associate with the new workflow execution. A maximum of 5 tags can be specified. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
    ),
  ),
  'workflowTypeVersion?': type(VersionSchema).and(
    type('unknown').describe('The version of the workflow to start.'),
  ),
  'lambdaRole?': type(ArnSchema).and(
    type('unknown').describe('The IAM role to attach to the new (continued) execution.'),
  ),
}).describe(
  "<p>Provides the details of the <code>ContinueAsNewWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tag</code> – A tag used to identify the workflow execution</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type ContinueAsNewWorkflowExecutionDecisionAttributes =
  typeof ContinueAsNewWorkflowExecutionDecisionAttributesSchema.infer

export const RecordMarkerDecisionAttributesSchema = type({
  markerName: type(MarkerNameSchema).and(type('unknown').describe(' The name of the marker.')),
  'details?': type(DataSchema).and(type('unknown').describe(' The details of the marker.')),
}).describe(
  "<p>Provides the details of the <code>RecordMarker</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type RecordMarkerDecisionAttributes = typeof RecordMarkerDecisionAttributesSchema.infer

export const StartTimerDecisionAttributesSchema = type({
  timerId: type(TimerIdSchema).and(
    type('unknown').describe(
      '<p> The unique ID of the timer.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      'The data attached to the event that can be used by the decider in subsequent workflow tasks.',
    ),
  ),
  startToFireTimeout: type(DurationInSecondsSchema).and(
    type('unknown').describe(
      '<p> The duration to wait before firing the timer.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>.</p>',
    ),
  ),
}).describe(
  "<p>Provides the details of the <code>StartTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type StartTimerDecisionAttributes = typeof StartTimerDecisionAttributesSchema.infer

export const CancelTimerDecisionAttributesSchema = type({
  timerId: type(TimerIdSchema).and(
    type('unknown').describe(' The unique ID of the timer to cancel.'),
  ),
}).describe(
  "<p>Provides the details of the <code>CancelTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type CancelTimerDecisionAttributes = typeof CancelTimerDecisionAttributesSchema.infer

export const SignalExternalWorkflowExecutionDecisionAttributesSchema = type({
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe(
      ' The <code>workflowId</code> of the workflow execution to be signaled.',
    ),
  ),
  'runId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe('The <code>runId</code> of the workflow execution to be signaled.'),
  ),
  signalName: type(SignalNameSchema).and(
    type('unknown').describe(
      ' The name of the signal.The target workflow execution uses the signal name and input to process the signal.',
    ),
  ),
  'input?': type(DataSchema).and(
    type('unknown').describe(
      ' The input data to be provided with the signal. The target workflow execution uses the signal name and input data to process the signal.',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      'The data attached to the event that can be used by the decider in subsequent decision tasks.',
    ),
  ),
}).describe(
  "<p>Provides the details of the <code>SignalExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type SignalExternalWorkflowExecutionDecisionAttributes =
  typeof SignalExternalWorkflowExecutionDecisionAttributesSchema.infer

export const RequestCancelExternalWorkflowExecutionDecisionAttributesSchema = type({
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe(
      ' The <code>workflowId</code> of the external workflow execution to cancel.',
    ),
  ),
  'runId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe(
      'The <code>runId</code> of the external workflow execution to cancel.',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      'The data attached to the event that can be used by the decider in subsequent workflow tasks.',
    ),
  ),
}).describe(
  "<p>Provides the details of the <code>RequestCancelExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
)

export type RequestCancelExternalWorkflowExecutionDecisionAttributes =
  typeof RequestCancelExternalWorkflowExecutionDecisionAttributesSchema.infer

export const StartChildWorkflowExecutionDecisionAttributesSchema = type({
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe(' The type of the workflow execution to be started.'),
  ),
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe(
      '<p> The <code>workflowId</code> of the workflow execution.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
    ),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      "The data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the child workflow execution.",
    ),
  ),
  'input?': type(DataSchema).and(
    type('unknown').describe('The input to be provided to the workflow execution.'),
  ),
  'executionStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>The total duration for this workflow execution. This overrides the defaultExecutionStartToCloseTimeout specified when registering the workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>An execution start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default execution start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'taskList?': type(TaskListSchema).and(
    type('unknown').describe(
      '<p>The name of the task list to be used for decision tasks of the child workflow execution.</p> <note> <p>A task list for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
    ),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p> A task priority that, if set, specifies the priority for a decision task of this workflow execution. This overrides the defaultTaskPriority specified when registering the workflow type. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  'taskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies the maximum duration of decision tasks for this workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'childPolicy?': type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p> If set, specifies the policy to use for the child workflow executions if the workflow execution being started is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'tagList?': type(TagListSchema).and(
    type('unknown').describe(
      'The list of tags to associate with the child workflow execution. A maximum of 5 tags can be specified. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
    ),
  ),
  'lambdaRole?': type(ArnSchema).and(
    type('unknown').describe('The IAM role attached to the child workflow execution.'),
  ),
}).describe(
  '<p>Provides the details of the <code>StartChildWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision\'s access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tagList.member.N</code> – The key is "swf:tagList.N" where N is the tag number from 0 to 4, inclusive.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.name</code> – String constraint. The key is <code>swf:workflowType.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn\'t have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute\'s <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
)

export type StartChildWorkflowExecutionDecisionAttributes =
  typeof StartChildWorkflowExecutionDecisionAttributesSchema.infer

export const ScheduleLambdaFunctionDecisionAttributesSchema = type({
  id: type(FunctionIdSchema).and(
    type('unknown').describe(
      'A string that identifies the Lambda function execution in the event history.',
    ),
  ),
  name: type(FunctionNameSchema).and(
    type('unknown').describe('The name, or ARN, of the Lambda function to schedule.'),
  ),
  'control?': type(DataSchema).and(
    type('unknown').describe(
      "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the Lambda task.",
    ),
  ),
  'input?': type(FunctionInputSchema).and(
    type('unknown').describe('The optional input data to be supplied to the Lambda function.'),
  ),
  'startToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      'The timeout value, in seconds, after which the Lambda function is considered to be failed once it has started. This can be any integer from 1-300 (1s-5m). If no value is supplied, than a default value of 300s is assumed.',
    ),
  ),
}).describe(
  'Decision attributes specified in <code>scheduleLambdaFunctionDecisionAttributes</code> within the list of decisions <code>decisions</code> passed to <a>RespondDecisionTaskCompleted</a>.',
)

export type ScheduleLambdaFunctionDecisionAttributes =
  typeof ScheduleLambdaFunctionDecisionAttributesSchema.infer

export const DecisionSchema = type({
  decisionType: type(DecisionTypeSchema).and(
    type('unknown').describe('Specifies the type of the decision.'),
  ),
  'scheduleActivityTaskDecisionAttributes?': type(ScheduleActivityTaskDecisionAttributesSchema).and(
    type('unknown').describe(
      "Provides the details of the <code>ScheduleActivityTask</code> decision. It isn't set for other decision types.",
    ),
  ),
  'requestCancelActivityTaskDecisionAttributes?': type(
    RequestCancelActivityTaskDecisionAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>RequestCancelActivityTask</code> decision. It isn't set for other decision types.",
    ),
  ),
  'completeWorkflowExecutionDecisionAttributes?': type(
    CompleteWorkflowExecutionDecisionAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>CompleteWorkflowExecution</code> decision. It isn't set for other decision types.",
    ),
  ),
  'failWorkflowExecutionDecisionAttributes?': type(
    FailWorkflowExecutionDecisionAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>FailWorkflowExecution</code> decision. It isn't set for other decision types.",
    ),
  ),
  'cancelWorkflowExecutionDecisionAttributes?': type(
    CancelWorkflowExecutionDecisionAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>CancelWorkflowExecution</code> decision. It isn't set for other decision types.",
    ),
  ),
  'continueAsNewWorkflowExecutionDecisionAttributes?': type(
    ContinueAsNewWorkflowExecutionDecisionAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>ContinueAsNewWorkflowExecution</code> decision. It isn't set for other decision types.",
    ),
  ),
  'recordMarkerDecisionAttributes?': type(RecordMarkerDecisionAttributesSchema).and(
    type('unknown').describe(
      "Provides the details of the <code>RecordMarker</code> decision. It isn't set for other decision types.",
    ),
  ),
  'startTimerDecisionAttributes?': type(StartTimerDecisionAttributesSchema).and(
    type('unknown').describe(
      "Provides the details of the <code>StartTimer</code> decision. It isn't set for other decision types.",
    ),
  ),
  'cancelTimerDecisionAttributes?': type(CancelTimerDecisionAttributesSchema).and(
    type('unknown').describe(
      "Provides the details of the <code>CancelTimer</code> decision. It isn't set for other decision types.",
    ),
  ),
  'signalExternalWorkflowExecutionDecisionAttributes?': type(
    SignalExternalWorkflowExecutionDecisionAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>SignalExternalWorkflowExecution</code> decision. It isn't set for other decision types.",
    ),
  ),
  'requestCancelExternalWorkflowExecutionDecisionAttributes?': type(
    RequestCancelExternalWorkflowExecutionDecisionAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>RequestCancelExternalWorkflowExecution</code> decision. It isn't set for other decision types.",
    ),
  ),
  'startChildWorkflowExecutionDecisionAttributes?': type(
    StartChildWorkflowExecutionDecisionAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>StartChildWorkflowExecution</code> decision. It isn't set for other decision types.",
    ),
  ),
  'scheduleLambdaFunctionDecisionAttributes?': type(
    ScheduleLambdaFunctionDecisionAttributesSchema,
  ).and(
    type('unknown').describe(
      "Provides the details of the <code>ScheduleLambdaFunction</code> decision. It isn't set for other decision types.",
    ),
  ),
}).describe(
  "<p>Specifies a decision made by the decider. A decision can be one of these types:</p> <ul> <li> <p> <code>CancelTimer</code> – Cancels a previously started timer and records a <code>TimerCanceled</code> event in the history.</p> </li> <li> <p> <code>CancelWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCanceled</code> event in the history.</p> </li> <li> <p> <code>CompleteWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCompleted</code> event in the history .</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecution</code> – Closes the workflow execution and starts a new workflow execution of the same type using the same workflow ID and a unique run Id. A <code>WorkflowExecutionContinuedAsNew</code> event is recorded in the history.</p> </li> <li> <p> <code>FailWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionFailed</code> event in the history.</p> </li> <li> <p> <code>RecordMarker</code> – Records a <code>MarkerRecorded</code> event in the history. Markers can be used for adding custom information in the history for instance to let deciders know that they don't need to look at the history beyond the marker event.</p> </li> <li> <p> <code>RequestCancelActivityTask</code> – Attempts to cancel a previously scheduled activity task. If the activity task was scheduled but has not been assigned to a worker, then it is canceled. If the activity task was already assigned to a worker, then the worker is informed that cancellation has been requested in the response to <a>RecordActivityTaskHeartbeat</a>.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecution</code> – Requests that a request be made to cancel the specified external workflow execution and records a <code>RequestCancelExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>ScheduleActivityTask</code> – Schedules an activity task.</p> </li> <li> <p> <code>SignalExternalWorkflowExecution</code> – Requests a signal to be delivered to the specified external workflow execution and records a <code>SignalExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>StartChildWorkflowExecution</code> – Requests that a child workflow execution be started and records a <code>StartChildWorkflowExecutionInitiated</code> event in the history. The child workflow execution is a separate workflow execution with its own history.</p> </li> <li> <p> <code>StartTimer</code> – Starts a timer for this workflow execution and records a <code>TimerStarted</code> event in the history. This timer fires after the specified delay and record a <code>TimerFired</code> event.</p> </li> </ul> <p> <b>Access Control</b> </p> <p>If you grant permission to use <code>RespondDecisionTaskCompleted</code>, you can use IAM policies to express permissions for the list of decisions returned by this action as if they were members of the API. Treating decisions as a pseudo API maintains a uniform conceptual model and helps keep policies readable. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <p> <b>Decision Failure</b> </p> <p>Decisions can fail for several reasons</p> <ul> <li> <p>The ordering of decisions should follow a logical flow. Some decisions might not make sense in the current context of the workflow execution and therefore fails.</p> </li> <li> <p>A limit on your account was reached.</p> </li> <li> <p>The decision lacks sufficient permissions.</p> </li> </ul> <p>One of the following events might be added to the history to indicate an error. The event attribute's <code>cause</code> parameter indicates the cause. If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <ul> <li> <p> <code>ScheduleActivityTaskFailed</code> – A <code>ScheduleActivityTask</code> decision failed. This could happen if the activity type specified in the decision isn't registered, is in a deprecated state, or the decision isn't properly configured.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – A <code>RequestCancelActivityTask</code> decision failed. This could happen if there is no open activity task with the specified activityId.</p> </li> <li> <p> <code>StartTimerFailed</code> – A <code>StartTimer</code> decision failed. This could happen if there is another open timer with the same timerId.</p> </li> <li> <p> <code>CancelTimerFailed</code> – A <code>CancelTimer</code> decision failed. This could happen if there is no open timer with the specified timerId.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – A <code>StartChildWorkflowExecution</code> decision failed. This could happen if the workflow type specified isn't registered, is deprecated, or the decision isn't properly configured.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – A <code>SignalExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – A <code>RequestCancelExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A <code>CancelWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – A <code>CompleteWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – A <code>ContinueAsNewWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution or the ContinueAsNewWorkflowExecution decision was not configured correctly.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A <code>FailWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> </ul> <p>The preceding error events might occur due to an error in the decider logic, which might put the workflow execution in an unstable state The cause field in the event structure for the error event indicates the cause of the error.</p> <note> <p>A workflow execution may be closed by the decider by returning one of the following decisions when completing a decision task: <code>CompleteWorkflowExecution</code>, <code>FailWorkflowExecution</code>, <code>CancelWorkflowExecution</code> and <code>ContinueAsNewWorkflowExecution</code>. An <code>UnhandledDecision</code> fault is returned if a workflow closing decision is specified and a signal or activity event had been added to the history while the decision task was being performed by the decider. Unlike the above situations which are logic issues, this fault is always possible because of race conditions in a distributed system. The right action here is to call <a>RespondDecisionTaskCompleted</a> without any decisions. This would result in another decision task with these new events included in the history. The decider should handle the new events and may decide to close the workflow execution.</p> </note> <p> <b>How to Code a Decision</b> </p> <p>You code a decision by first setting the decision type field to one of the above decision values, and then set the corresponding attributes field shown below:</p> <ul> <li> <p> <code> <a>ScheduleActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CompleteWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>FailWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>ContinueAsNewWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RecordMarkerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>SignalExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartChildWorkflowExecutionDecisionAttributes</a> </code> </p> </li> </ul>",
)

export type Decision = typeof DecisionSchema.infer

export const DecisionListSchema = type(DecisionSchema).array()

export type DecisionList = typeof DecisionListSchema.infer

export const RespondDecisionTaskCompletedInputSchema = type({
  taskToken: type(TaskTokenSchema).and(
    type('unknown').describe(
      '<p>The <code>taskToken</code> from the <a>DecisionTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
    ),
  ),
  'decisions?': type(DecisionListSchema).and(
    type('unknown').describe(
      'The list of decisions (possibly empty) made by the decider while processing this decision task. See the docs for the <a>Decision</a> structure for details.',
    ),
  ),
  'executionContext?': type(DataSchema).and(
    type('unknown').describe('User defined context to add to workflow execution.'),
  ),
}).describe('Input data for a TaskCompleted response to a decision task.')

export type RespondDecisionTaskCompletedInput = typeof RespondDecisionTaskCompletedInputSchema.infer

export const SignalWorkflowExecutionInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain containing the workflow execution to signal.'),
  ),
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('The workflowId of the workflow execution to signal.'),
  ),
  'runId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe('The runId of the workflow execution to signal.'),
  ),
  signalName: type(SignalNameSchema).and(
    type('unknown').describe(
      'The name of the signal. This name must be meaningful to the target workflow.',
    ),
  ),
  'input?': type(DataSchema).and(
    type('unknown').describe(
      "Data to attach to the <code>WorkflowExecutionSignaled</code> event in the target workflow execution's history.",
    ),
  ),
})

export type SignalWorkflowExecutionInput = typeof SignalWorkflowExecutionInputSchema.infer

export const RunSchema = type({
  'runId?': type(WorkflowRunIdSchema).and(
    type('unknown').describe(
      'The <code>runId</code> of a workflow execution. This ID is generated by the service and can be used to uniquely identify the workflow execution within a domain.',
    ),
  ),
}).describe('Specifies the <code>runId</code> of a workflow execution.')

export type Run = typeof RunSchema.infer

export const StartWorkflowExecutionInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain in which the workflow execution is created.'),
  ),
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe(
      '<p>The user defined identifier associated with the workflow execution. You can use this to associate a custom identifier with the workflow execution. You may specify the same identifier if a workflow execution is logically a <i>restart</i> of a previous execution. You cannot have two open workflow executions with the same <code>workflowId</code> at the same time within the same domain.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
    ),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The type of the workflow to start.'),
  ),
  'taskList?': type(TaskListSchema).and(
    type('unknown').describe(
      '<p>The task list to use for the decision tasks generated for this workflow execution. This overrides the <code>defaultTaskList</code> specified when registering the workflow type.</p> <note> <p>A task list for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
    ),
  ),
  'taskPriority?': type(TaskPrioritySchema).and(
    type('unknown').describe(
      '<p>The task priority to use for this workflow execution. This overrides any default priority that was assigned when the workflow type was registered. If not set, then the default task priority for the workflow type is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
    ),
  ),
  'input?': type(DataSchema).and(
    type('unknown').describe(
      'The input for the workflow execution. This is a free form string which should be meaningful to the workflow you are starting. This <code>input</code> is made available to the new workflow execution in the <code>WorkflowExecutionStarted</code> history event.',
    ),
  ),
  'executionStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>The total duration for this workflow execution. This overrides the defaultExecutionStartToCloseTimeout specified when registering the workflow type.</p> <p>The duration is specified in seconds; an integer greater than or equal to <code>0</code>. Exceeding this limit causes the workflow execution to time out. Unlike some of the other timeout parameters in Amazon SWF, you cannot specify a value of "NONE" for this timeout; there is a one-year max limit on the time that a workflow execution can run.</p> <note> <p>An execution start-to-close timeout must be specified either through this parameter or as a default when the workflow type is registered. If neither this parameter nor a default execution start-to-close timeout is specified, a fault is returned.</p> </note>',
    ),
  ),
  'tagList?': type(TagListSchema).and(
    type('unknown').describe(
      'The list of tags to associate with the workflow execution. You can specify a maximum of 5 tags. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
    ),
  ),
  'taskStartToCloseTimeout?': type(DurationInSecondsOptionalSchema).and(
    type('unknown').describe(
      '<p>Specifies the maximum duration of decision tasks for this workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'childPolicy?': type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>If set, specifies the policy to use for the child workflow executions of this workflow execution if it is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
  'lambdaRole?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The IAM role to attach to this workflow execution.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t attach an IAM role, any attempt to schedule a Lambda task fails. This results in a <code>ScheduleLambdaFunctionFailed</code> history event. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
    ),
  ),
})

export type StartWorkflowExecutionInput = typeof StartWorkflowExecutionInputSchema.infer

export const WorkflowExecutionAlreadyStartedFaultSchema = type('unknown')

export type WorkflowExecutionAlreadyStartedFault =
  typeof WorkflowExecutionAlreadyStartedFaultSchema.infer

export const DefaultUndefinedFaultSchema = type('unknown')

export type DefaultUndefinedFault = typeof DefaultUndefinedFaultSchema.infer

export const TagResourceInputSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the Amazon SWF domain.'),
  ),
  tags: type(ResourceTagListSchema).and(
    type('unknown').describe(
      '<p>The list of tags to add to a domain. </p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
    ),
  ),
})

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const TerminateWorkflowExecutionInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The domain of the workflow execution to terminate.'),
  ),
  workflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('The workflowId of the workflow execution to terminate.'),
  ),
  'runId?': type(WorkflowRunIdOptionalSchema).and(
    type('unknown').describe('The runId of the workflow execution to terminate.'),
  ),
  'reason?': type(TerminateReasonSchema).and(
    type('unknown').describe(' A descriptive reason for terminating the workflow execution.'),
  ),
  'details?': type(DataSchema).and(
    type('unknown').describe(' Details for terminating the workflow execution.'),
  ),
  'childPolicy?': type(ChildPolicySchema).and(
    type('unknown').describe(
      '<p>If set, specifies the policy to use for the child workflow executions of the workflow execution being terminated. This policy overrides the child policy specified for the workflow execution at registration time or when starting the execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
    ),
  ),
})

export type TerminateWorkflowExecutionInput = typeof TerminateWorkflowExecutionInputSchema.infer

export const UndeprecateActivityTypeInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain of the deprecated activity type.'),
  ),
  activityType: type(ActivityTypeSchema).and(
    type('unknown').describe('The activity type to undeprecate.'),
  ),
})

export type UndeprecateActivityTypeInput = typeof UndeprecateActivityTypeInputSchema.infer

export const UndeprecateDomainInputSchema = type({
  name: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain of the deprecated workflow type.'),
  ),
})

export type UndeprecateDomainInput = typeof UndeprecateDomainInputSchema.infer

export const UndeprecateWorkflowTypeInputSchema = type({
  domain: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain of the deprecated workflow type.'),
  ),
  workflowType: type(WorkflowTypeSchema).and(
    type('unknown').describe('The name of the domain of the deprecated workflow type.'),
  ),
})

export type UndeprecateWorkflowTypeInput = typeof UndeprecateWorkflowTypeInputSchema.infer

export const ResourceTagKeyListSchema = type(ResourceTagKeySchema).array()

export type ResourceTagKeyList = typeof ResourceTagKeyListSchema.infer

export const UntagResourceInputSchema = type({
  resourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the Amazon SWF domain.'),
  ),
  tagKeys: type(ResourceTagKeyListSchema).and(
    type('unknown').describe('The list of tags to remove from the Amazon SWF domain.'),
  ),
})

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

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

export const postXAmzTargetSimpleWorkflowServiceCountClosedWorkflowExecutionsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SimpleWorkflowService.CountClosedWorkflowExecutions'",
      })['~standard'],
    },
    json: { '~standard': CountClosedWorkflowExecutionsInputSchema['~standard'] },
    response: { '~standard': WorkflowExecutionCountSchema['~standard'] },
  })

export const postXAmzTargetSimpleWorkflowServiceCountOpenWorkflowExecutionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.CountOpenWorkflowExecutions'",
    })['~standard'],
  },
  json: { '~standard': CountOpenWorkflowExecutionsInputSchema['~standard'] },
  response: { '~standard': WorkflowExecutionCountSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceCountPendingActivityTasksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.CountPendingActivityTasks'",
    })['~standard'],
  },
  json: { '~standard': CountPendingActivityTasksInputSchema['~standard'] },
  response: { '~standard': PendingTaskCountSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceCountPendingDecisionTasksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.CountPendingDecisionTasks'",
    })['~standard'],
  },
  json: { '~standard': CountPendingDecisionTasksInputSchema['~standard'] },
  response: { '~standard': PendingTaskCountSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceDeprecateActivityTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.DeprecateActivityType'",
    })['~standard'],
  },
  json: { '~standard': DeprecateActivityTypeInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceDeprecateDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.DeprecateDomain'",
    })['~standard'],
  },
  json: { '~standard': DeprecateDomainInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.DeprecateWorkflowType'",
    })['~standard'],
  },
  json: { '~standard': DeprecateWorkflowTypeInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceDescribeActivityTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.DescribeActivityType'",
    })['~standard'],
  },
  json: { '~standard': DescribeActivityTypeInputSchema['~standard'] },
  response: { '~standard': ActivityTypeDetailSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceDescribeDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.DescribeDomain'",
    })['~standard'],
  },
  json: { '~standard': DescribeDomainInputSchema['~standard'] },
  response: { '~standard': DomainDetailSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceDescribeWorkflowExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.DescribeWorkflowExecution'",
    })['~standard'],
  },
  json: { '~standard': DescribeWorkflowExecutionInputSchema['~standard'] },
  response: { '~standard': WorkflowExecutionDetailSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.DescribeWorkflowType'",
    })['~standard'],
  },
  json: { '~standard': DescribeWorkflowTypeInputSchema['~standard'] },
  response: { '~standard': WorkflowTypeDetailSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceGetWorkflowExecutionHistoryHandler = defineHandler({
  query: {
    '~standard': type({ 'maximumPageSize?': 'string', 'nextPageToken?': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.GetWorkflowExecutionHistory'",
    })['~standard'],
  },
  json: { '~standard': GetWorkflowExecutionHistoryInputSchema['~standard'] },
  response: { '~standard': HistorySchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceListActivityTypesHandler = defineHandler({
  query: {
    '~standard': type({ 'maximumPageSize?': 'string', 'nextPageToken?': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.ListActivityTypes'",
    })['~standard'],
  },
  json: { '~standard': ListActivityTypesInputSchema['~standard'] },
  response: { '~standard': ActivityTypeInfosSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceListClosedWorkflowExecutionsHandler = defineHandler(
  {
    query: {
      '~standard': type({ 'maximumPageSize?': 'string', 'nextPageToken?': 'string' })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SimpleWorkflowService.ListClosedWorkflowExecutions'",
      })['~standard'],
    },
    json: { '~standard': ListClosedWorkflowExecutionsInputSchema['~standard'] },
    response: { '~standard': WorkflowExecutionInfosSchema['~standard'] },
  },
)

export const postXAmzTargetSimpleWorkflowServiceListDomainsHandler = defineHandler({
  query: {
    '~standard': type({ 'maximumPageSize?': 'string', 'nextPageToken?': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.ListDomains'",
    })['~standard'],
  },
  json: { '~standard': ListDomainsInputSchema['~standard'] },
  response: { '~standard': DomainInfosSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceListOpenWorkflowExecutionsHandler = defineHandler({
  query: {
    '~standard': type({ 'maximumPageSize?': 'string', 'nextPageToken?': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.ListOpenWorkflowExecutions'",
    })['~standard'],
  },
  json: { '~standard': ListOpenWorkflowExecutionsInputSchema['~standard'] },
  response: { '~standard': WorkflowExecutionInfosSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceInputSchema['~standard'] },
  response: { '~standard': ListTagsForResourceOutputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceListWorkflowTypesHandler = defineHandler({
  query: {
    '~standard': type({ 'maximumPageSize?': 'string', 'nextPageToken?': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.ListWorkflowTypes'",
    })['~standard'],
  },
  json: { '~standard': ListWorkflowTypesInputSchema['~standard'] },
  response: { '~standard': WorkflowTypeInfosSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServicePollForActivityTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.PollForActivityTask'",
    })['~standard'],
  },
  json: { '~standard': PollForActivityTaskInputSchema['~standard'] },
  response: { '~standard': ActivityTaskSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServicePollForDecisionTaskHandler = defineHandler({
  query: {
    '~standard': type({ 'maximumPageSize?': 'string', 'nextPageToken?': 'string' })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.PollForDecisionTask'",
    })['~standard'],
  },
  json: { '~standard': PollForDecisionTaskInputSchema['~standard'] },
  response: { '~standard': DecisionTaskSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceRecordActivityTaskHeartbeatHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.RecordActivityTaskHeartbeat'",
    })['~standard'],
  },
  json: { '~standard': RecordActivityTaskHeartbeatInputSchema['~standard'] },
  response: { '~standard': ActivityTaskStatusSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceRegisterActivityTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.RegisterActivityType'",
    })['~standard'],
  },
  json: { '~standard': RegisterActivityTypeInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceRegisterDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.RegisterDomain'",
    })['~standard'],
  },
  json: { '~standard': RegisterDomainInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceRegisterWorkflowTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.RegisterWorkflowType'",
    })['~standard'],
  },
  json: { '~standard': RegisterWorkflowTypeInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceRequestCancelWorkflowExecutionHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SimpleWorkflowService.RequestCancelWorkflowExecution'",
      })['~standard'],
    },
    json: { '~standard': RequestCancelWorkflowExecutionInputSchema['~standard'] },
  })

export const postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCanceledHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.RespondActivityTaskCanceled'",
    })['~standard'],
  },
  json: { '~standard': RespondActivityTaskCanceledInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceRespondActivityTaskCompletedHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SimpleWorkflowService.RespondActivityTaskCompleted'",
      })['~standard'],
    },
    json: { '~standard': RespondActivityTaskCompletedInputSchema['~standard'] },
  },
)

export const postXAmzTargetSimpleWorkflowServiceRespondActivityTaskFailedHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.RespondActivityTaskFailed'",
    })['~standard'],
  },
  json: { '~standard': RespondActivityTaskFailedInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'SimpleWorkflowService.RespondDecisionTaskCompleted'",
      })['~standard'],
    },
    json: { '~standard': RespondDecisionTaskCompletedInputSchema['~standard'] },
  },
)

export const postXAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.SignalWorkflowExecution'",
    })['~standard'],
  },
  json: { '~standard': SignalWorkflowExecutionInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceStartWorkflowExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.StartWorkflowExecution'",
    })['~standard'],
  },
  json: { '~standard': StartWorkflowExecutionInputSchema['~standard'] },
  response: { '~standard': RunSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceTerminateWorkflowExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.TerminateWorkflowExecution'",
    })['~standard'],
  },
  json: { '~standard': TerminateWorkflowExecutionInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceUndeprecateActivityTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.UndeprecateActivityType'",
    })['~standard'],
  },
  json: { '~standard': UndeprecateActivityTypeInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceUndeprecateDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.UndeprecateDomain'",
    })['~standard'],
  },
  json: { '~standard': UndeprecateDomainInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceUndeprecateWorkflowTypeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.UndeprecateWorkflowType'",
    })['~standard'],
  },
  json: { '~standard': UndeprecateWorkflowTypeInputSchema['~standard'] },
})

export const postXAmzTargetSimpleWorkflowServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SimpleWorkflowService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceInputSchema['~standard'] },
})
