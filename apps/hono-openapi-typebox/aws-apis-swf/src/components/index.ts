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

export const CountSchema = Type.Integer({ ref: 'Count', minimum: 0 })

export type Count = Static<typeof CountSchema>

export const TruncatedSchema = Type.Boolean({ ref: 'Truncated' })

export type Truncated = Static<typeof TruncatedSchema>

export const WorkflowExecutionCountSchema = Type.Object(
  {
    count: Type.Intersect([
      CountSchema,
      Type.Any({ description: 'The number of workflow executions.' }),
    ]),
    truncated: Type.Optional(
      Type.Intersect([
        TruncatedSchema,
        Type.Any({
          description:
            'If set to true, indicates that the actual count was more than the maximum supported by this API and the count returned is the truncated value.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionCount',
    description:
      'Contains the count of workflow executions returned from <a>CountOpenWorkflowExecutions</a> or <a>CountClosedWorkflowExecutions</a> ',
  },
)

export type WorkflowExecutionCount = Static<typeof WorkflowExecutionCountSchema>

export const DomainNameSchema = Type.String({ ref: 'DomainName', minLength: 1, maxLength: 256 })

export type DomainName = Static<typeof DomainNameSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ExecutionTimeFilterSchema = Type.Object(
  {
    oldestDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'Specifies the oldest start or close date and time to return.' }),
    ]),
    latestDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'Specifies the latest start or close date and time to return.' }),
      ]),
    ),
  },
  {
    ref: 'ExecutionTimeFilter',
    description:
      'Used to filter the workflow executions in visibility APIs by various time-based rules. Each parameter, if specified, defines a rule that must be satisfied by each returned query result. The parameter values are in the <a href="https://en.wikipedia.org/wiki/Unix_time">Unix Time format</a>. For example: <code>"oldestDate": 1325376070.</code> ',
  },
)

export type ExecutionTimeFilter = Static<typeof ExecutionTimeFilterSchema>

export const WorkflowIdSchema = Type.String({ ref: 'WorkflowId', minLength: 1, maxLength: 256 })

export type WorkflowId = Static<typeof WorkflowIdSchema>

export const WorkflowExecutionFilterSchema = Type.Object(
  {
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'The workflowId to pass of match the criteria of this filter.' }),
    ]),
  },
  {
    ref: 'WorkflowExecutionFilter',
    description:
      'Used to filter the workflow executions in visibility APIs by their <code>workflowId</code>.',
  },
)

export type WorkflowExecutionFilter = Static<typeof WorkflowExecutionFilterSchema>

export const NameSchema = Type.String({ ref: 'Name', minLength: 1, maxLength: 256 })

export type Name = Static<typeof NameSchema>

export const VersionOptionalSchema = Type.String({ ref: 'VersionOptional', maxLength: 64 })

export type VersionOptional = Static<typeof VersionOptionalSchema>

export const WorkflowTypeFilterSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: ' Name of the workflow type.' })]),
    version: Type.Optional(
      Type.Intersect([
        VersionOptionalSchema,
        Type.Any({ description: 'Version of the workflow type.' }),
      ]),
    ),
  },
  {
    ref: 'WorkflowTypeFilter',
    description:
      'Used to filter workflow execution query results by type. Each parameter, if specified, defines a rule that must be satisfied by each returned result.',
  },
)

export type WorkflowTypeFilter = Static<typeof WorkflowTypeFilterSchema>

export const TagSchema = Type.String({ ref: 'Tag', minLength: 0, maxLength: 256 })

export type Tag = Static<typeof TagSchema>

export const TagFilterSchema = Type.Object(
  {
    tag: Type.Intersect([
      TagSchema,
      Type.Any({
        description:
          '<p> Specifies the tag that must be associated with the execution for it to meet the filter criteria.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
      }),
    ]),
  },
  {
    ref: 'TagFilter',
    description: 'Used to filter the workflow executions in visibility APIs based on a tag.',
  },
)

export type TagFilter = Static<typeof TagFilterSchema>

export const CloseStatusSchema = Type.Union(
  [
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
    Type.Literal('CANCELED'),
    Type.Literal('TERMINATED'),
    Type.Literal('CONTINUED_AS_NEW'),
    Type.Literal('TIMED_OUT'),
  ],
  { ref: 'CloseStatus' },
)

export type CloseStatus = Static<typeof CloseStatusSchema>

export const CloseStatusFilterSchema = Type.Object(
  {
    status: Type.Intersect([
      CloseStatusSchema,
      Type.Any({
        description:
          ' The close status that must match the close status of an execution for it to meet the criteria of this filter.',
      }),
    ]),
  },
  {
    ref: 'CloseStatusFilter',
    description:
      'Used to filter the closed workflow executions in visibility APIs by their close status.',
  },
)

export type CloseStatusFilter = Static<typeof CloseStatusFilterSchema>

export const CountClosedWorkflowExecutionsInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain containing the workflow executions to count.',
      }),
    ]),
    startTimeFilter: Type.Optional(
      Type.Intersect([
        ExecutionTimeFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only workflow executions that meet the start time criteria of the filter are counted.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
        }),
      ]),
    ),
    closeTimeFilter: Type.Optional(
      Type.Intersect([
        ExecutionTimeFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only workflow executions that meet the close time criteria of the filter are counted.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
        }),
      ]),
    ),
    executionFilter: Type.Optional(
      Type.Intersect([
        WorkflowExecutionFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only workflow executions matching the <code>WorkflowId</code> in the filter are counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    typeFilter: Type.Optional(
      Type.Intersect([
        WorkflowTypeFilterSchema,
        Type.Any({
          description:
            '<p>If specified, indicates the type of the workflow executions to be counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    tagFilter: Type.Optional(
      Type.Intersect([
        TagFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only executions that have a tag that matches the filter are counted.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    closeStatusFilter: Type.Optional(
      Type.Intersect([
        CloseStatusFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only workflow executions that match this close status are counted. This filter has an affect only if <code>executionStatus</code> is specified as <code>CLOSED</code>.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CountClosedWorkflowExecutionsInput' },
)

export type CountClosedWorkflowExecutionsInput = Static<
  typeof CountClosedWorkflowExecutionsInputSchema
>

export const UnknownResourceFaultSchema = Type.Any({ ref: 'UnknownResourceFault' })

export type UnknownResourceFault = Static<typeof UnknownResourceFaultSchema>

export const OperationNotPermittedFaultSchema = Type.Any({ ref: 'OperationNotPermittedFault' })

export type OperationNotPermittedFault = Static<typeof OperationNotPermittedFaultSchema>

export const CountOpenWorkflowExecutionsInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain containing the workflow executions to count.',
      }),
    ]),
    startTimeFilter: Type.Intersect([
      ExecutionTimeFilterSchema,
      Type.Any({
        description:
          'Specifies the start time criteria that workflow executions must meet in order to be counted.',
      }),
    ]),
    typeFilter: Type.Optional(
      Type.Intersect([
        WorkflowTypeFilterSchema,
        Type.Any({
          description:
            '<p>Specifies the type of the workflow executions to be counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    tagFilter: Type.Optional(
      Type.Intersect([
        TagFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only executions that have a tag that matches the filter are counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    executionFilter: Type.Optional(
      Type.Intersect([
        WorkflowExecutionFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only workflow executions matching the <code>WorkflowId</code> in the filter are counted.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'CountOpenWorkflowExecutionsInput' },
)

export type CountOpenWorkflowExecutionsInput = Static<typeof CountOpenWorkflowExecutionsInputSchema>

export const PendingTaskCountSchema = Type.Object(
  {
    count: Type.Intersect([
      CountSchema,
      Type.Any({ description: 'The number of tasks in the task list.' }),
    ]),
    truncated: Type.Optional(
      Type.Intersect([
        TruncatedSchema,
        Type.Any({
          description:
            'If set to true, indicates that the actual count was more than the maximum supported by this API and the count returned is the truncated value.',
        }),
      ]),
    ),
  },
  { ref: 'PendingTaskCount', description: 'Contains the count of tasks in a task list.' },
)

export type PendingTaskCount = Static<typeof PendingTaskCountSchema>

export const TaskListSchema = Type.Object(
  { name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the task list.' })]) },
  { ref: 'TaskList', description: 'Represents a task list.' },
)

export type TaskList = Static<typeof TaskListSchema>

export const CountPendingActivityTasksInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain that contains the task list.' }),
    ]),
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({ description: 'The name of the task list.' }),
    ]),
  },
  { ref: 'CountPendingActivityTasksInput' },
)

export type CountPendingActivityTasksInput = Static<typeof CountPendingActivityTasksInputSchema>

export const CountPendingDecisionTasksInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain that contains the task list.' }),
    ]),
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({ description: 'The name of the task list.' }),
    ]),
  },
  { ref: 'CountPendingDecisionTasksInput' },
)

export type CountPendingDecisionTasksInput = Static<typeof CountPendingDecisionTasksInputSchema>

export const VersionSchema = Type.String({ ref: 'Version', minLength: 1, maxLength: 64 })

export type Version = Static<typeof VersionSchema>

export const ActivityTypeSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of this activity.</p> <note> <p>The combination of activity type name and version must be unique within a domain.</p> </note>',
      }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({
        description:
          '<p>The version of this activity.</p> <note> <p>The combination of activity type name and version must be unique with in a domain.</p> </note>',
      }),
    ]),
  },
  { ref: 'ActivityType', description: 'Represents an activity type.' },
)

export type ActivityType = Static<typeof ActivityTypeSchema>

export const DeprecateActivityTypeInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain in which the activity type is registered.' }),
    ]),
    activityType: Type.Intersect([
      ActivityTypeSchema,
      Type.Any({ description: 'The activity type to deprecate.' }),
    ]),
  },
  { ref: 'DeprecateActivityTypeInput' },
)

export type DeprecateActivityTypeInput = Static<typeof DeprecateActivityTypeInputSchema>

export const TypeDeprecatedFaultSchema = Type.Any({ ref: 'TypeDeprecatedFault' })

export type TypeDeprecatedFault = Static<typeof TypeDeprecatedFaultSchema>

export const DeprecateDomainInputSchema = Type.Object(
  {
    name: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain to deprecate.' }),
    ]),
  },
  { ref: 'DeprecateDomainInput' },
)

export type DeprecateDomainInput = Static<typeof DeprecateDomainInputSchema>

export const DomainDeprecatedFaultSchema = Type.Any({ ref: 'DomainDeprecatedFault' })

export type DomainDeprecatedFault = Static<typeof DomainDeprecatedFaultSchema>

export const WorkflowTypeSchema = Type.Object(
  {
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p> The name of the workflow type.</p> <note> <p>The combination of workflow type name and version must be unique with in a domain.</p> </note>',
      }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({
        description:
          '<p> The version of the workflow type.</p> <note> <p>The combination of workflow type name and version must be unique with in a domain.</p> </note>',
      }),
    ]),
  },
  { ref: 'WorkflowType', description: 'Represents a workflow type.' },
)

export type WorkflowType = Static<typeof WorkflowTypeSchema>

export const DeprecateWorkflowTypeInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain in which the workflow type is registered.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The workflow type to deprecate.' }),
    ]),
  },
  { ref: 'DeprecateWorkflowTypeInput' },
)

export type DeprecateWorkflowTypeInput = Static<typeof DeprecateWorkflowTypeInputSchema>

export const RegistrationStatusSchema = Type.Union(
  [Type.Literal('REGISTERED'), Type.Literal('DEPRECATED')],
  { ref: 'RegistrationStatus' },
)

export type RegistrationStatus = Static<typeof RegistrationStatusSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', maxLength: 1024 })

export type Description = Static<typeof DescriptionSchema>

export const ActivityTypeInfoSchema = Type.Object(
  {
    activityType: Type.Intersect([
      ActivityTypeSchema,
      Type.Any({
        description: 'The <a>ActivityType</a> type structure representing the activity type.',
      }),
    ]),
    status: Type.Intersect([
      RegistrationStatusSchema,
      Type.Any({ description: 'The current status of the activity type.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The description of the activity type provided in <a>RegisterActivityType</a>.',
        }),
      ]),
    ),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The date and time this activity type was created through <a>RegisterActivityType</a>.',
      }),
    ]),
    deprecationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'If DEPRECATED, the date and time <a>DeprecateActivityType</a> was called.',
        }),
      ]),
    ),
  },
  { ref: 'ActivityTypeInfo', description: 'Detailed information about an activity type.' },
)

export type ActivityTypeInfo = Static<typeof ActivityTypeInfoSchema>

export const DurationInSecondsOptionalSchema = Type.String({
  ref: 'DurationInSecondsOptional',
  maxLength: 8,
})

export type DurationInSecondsOptional = Static<typeof DurationInSecondsOptionalSchema>

export const TaskPrioritySchema = Type.String({ ref: 'TaskPriority' })

export type TaskPriority = Static<typeof TaskPrioritySchema>

export const ActivityTypeConfigurationSchema = Type.Object(
  {
    defaultTaskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p> The default maximum duration for tasks of an activity type specified when registering the activity type. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    defaultTaskHeartbeatTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p> The default maximum time, in seconds, before which a worker processing a task must report progress by calling <a>RecordActivityTaskHeartbeat</a>.</p> <p>You can specify this value only when <i>registering</i> an activity type. The registered default value can be overridden when you schedule a task through the <code>ScheduleActivityTask</code> <a>Decision</a>. If the activity worker subsequently attempts to record a heartbeat or returns a result, the activity worker receives an <code>UnknownResource</code> fault. In this case, Amazon SWF no longer considers the activity task to be valid; the activity worker should clean up the activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    defaultTaskList: Type.Optional(
      Type.Intersect([
        TaskListSchema,
        Type.Any({
          description:
            " The default task list specified for this activity type at registration. This default is used if a task list isn't provided when a task is scheduled through the <code>ScheduleActivityTask</code> <a>Decision</a>. You can override the default registered task list when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.",
        }),
      ]),
    ),
    defaultTaskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p> The default task priority for tasks of this activity type, specified at registration. If not set, then <code>0</code> is used as the default priority. This default can be overridden when scheduling an activity task.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    defaultTaskScheduleToStartTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p> The default maximum duration, specified when registering the activity type, that a task of an activity type can wait before being assigned to a worker. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    defaultTaskScheduleToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p> The default maximum duration, specified when registering the activity type, for tasks of this activity type. You can override this default when scheduling a task through the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivityTypeConfiguration',
    description: 'Configuration settings registered with the activity type.',
  },
)

export type ActivityTypeConfiguration = Static<typeof ActivityTypeConfigurationSchema>

export const ActivityTypeDetailSchema = Type.Object(
  {
    typeInfo: Type.Intersect([
      ActivityTypeInfoSchema,
      Type.Any({
        description:
          '<p>General information about the activity type.</p> <p>The status of activity type (returned in the ActivityTypeInfo structure) can be one of the following.</p> <ul> <li> <p> <code>REGISTERED</code> – The type is registered and available. Workers supporting this type should be running. </p> </li> <li> <p> <code>DEPRECATED</code> – The type was deprecated using <a>DeprecateActivityType</a>, but is still in use. You should keep workers supporting this type running. You cannot create new tasks of this type. </p> </li> </ul>',
      }),
    ]),
    configuration: Type.Intersect([
      ActivityTypeConfigurationSchema,
      Type.Any({ description: 'The configuration settings registered with the activity type.' }),
    ]),
  },
  { ref: 'ActivityTypeDetail', description: 'Detailed information about an activity type.' },
)

export type ActivityTypeDetail = Static<typeof ActivityTypeDetailSchema>

export const DescribeActivityTypeInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain in which the activity type is registered.' }),
    ]),
    activityType: Type.Intersect([
      ActivityTypeSchema,
      Type.Any({
        description:
          'The activity type to get information about. Activity types are identified by the <code>name</code> and <code>version</code> that were supplied when the activity was registered.',
      }),
    ]),
  },
  { ref: 'DescribeActivityTypeInput' },
)

export type DescribeActivityTypeInput = Static<typeof DescribeActivityTypeInputSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 1, maxLength: 1600 })

export type Arn = Static<typeof ArnSchema>

export const DomainInfoSchema = Type.Object(
  {
    name: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain. This name is unique within the account.' }),
    ]),
    status: Type.Intersect([
      RegistrationStatusSchema,
      Type.Any({
        description:
          '<p>The status of the domain:</p> <ul> <li> <p> <code>REGISTERED</code> – The domain is properly registered and available. You can use this domain for registering types and creating new workflow executions. </p> </li> <li> <p> <code>DEPRECATED</code> – The domain was deprecated using <a>DeprecateDomain</a>, but is still in use. You should not create new workflow executions in this domain. </p> </li> </ul>',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: 'The description of the domain provided through <a>RegisterDomain</a>.',
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the domain.' })]),
    ),
  },
  { ref: 'DomainInfo', description: 'Contains general information about a domain.' },
)

export type DomainInfo = Static<typeof DomainInfoSchema>

export const DurationInDaysSchema = Type.String({
  ref: 'DurationInDays',
  minLength: 1,
  maxLength: 8,
})

export type DurationInDays = Static<typeof DurationInDaysSchema>

export const DomainConfigurationSchema = Type.Object(
  {
    workflowExecutionRetentionPeriodInDays: Type.Intersect([
      DurationInDaysSchema,
      Type.Any({ description: 'The retention period for workflow executions in this domain.' }),
    ]),
  },
  { ref: 'DomainConfiguration', description: 'Contains the configuration settings of a domain.' },
)

export type DomainConfiguration = Static<typeof DomainConfigurationSchema>

export const DomainDetailSchema = Type.Object(
  {
    domainInfo: Type.Intersect([
      DomainInfoSchema,
      Type.Any({
        description:
          'The basic information about a domain, such as its name, status, and description.',
      }),
    ]),
    configuration: Type.Intersect([
      DomainConfigurationSchema,
      Type.Any({
        description:
          "The domain configuration. Currently, this includes only the domain's retention period.",
      }),
    ]),
  },
  { ref: 'DomainDetail', description: 'Contains details of a domain.' },
)

export type DomainDetail = Static<typeof DomainDetailSchema>

export const DescribeDomainInputSchema = Type.Object(
  {
    name: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain to describe.' }),
    ]),
  },
  { ref: 'DescribeDomainInput' },
)

export type DescribeDomainInput = Static<typeof DescribeDomainInputSchema>

export const WorkflowRunIdSchema = Type.String({
  ref: 'WorkflowRunId',
  minLength: 1,
  maxLength: 64,
})

export type WorkflowRunId = Static<typeof WorkflowRunIdSchema>

export const WorkflowExecutionSchema = Type.Object(
  {
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({
        description: 'The user defined identifier associated with the workflow execution.',
      }),
    ]),
    runId: Type.Intersect([
      WorkflowRunIdSchema,
      Type.Any({ description: 'A system-generated unique identifier for the workflow execution.' }),
    ]),
  },
  { ref: 'WorkflowExecution', description: 'Represents a workflow execution.' },
)

export type WorkflowExecution = Static<typeof WorkflowExecutionSchema>

export const ExecutionStatusSchema = Type.Union([Type.Literal('OPEN'), Type.Literal('CLOSED')], {
  ref: 'ExecutionStatus',
})

export type ExecutionStatus = Static<typeof ExecutionStatusSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', maxItems: 5 })

export type TagList = Static<typeof TagListSchema>

export const CanceledSchema = Type.Boolean({ ref: 'Canceled' })

export type Canceled = Static<typeof CanceledSchema>

export const WorkflowExecutionInfoSchema = Type.Object(
  {
    execution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The workflow execution this information is about.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The type of the workflow execution.' }),
    ]),
    startTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the execution was started.' }),
    ]),
    closeTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time when the workflow execution was closed. Set only if the execution status is CLOSED.',
        }),
      ]),
    ),
    executionStatus: Type.Intersect([
      ExecutionStatusSchema,
      Type.Any({ description: 'The current status of the execution.' }),
    ]),
    closeStatus: Type.Optional(
      Type.Intersect([
        CloseStatusSchema,
        Type.Any({
          description:
            '<p>If the execution status is closed then this specifies how the execution was closed:</p> <ul> <li> <p> <code>COMPLETED</code> – the execution was successfully completed.</p> </li> <li> <p> <code>CANCELED</code> – the execution was canceled.Cancellation allows the implementation to gracefully clean up before the execution is closed.</p> </li> <li> <p> <code>TERMINATED</code> – the execution was force terminated.</p> </li> <li> <p> <code>FAILED</code> – the execution failed to complete.</p> </li> <li> <p> <code>TIMED_OUT</code> – the execution did not complete in the alloted time and was automatically timed out.</p> </li> <li> <p> <code>CONTINUED_AS_NEW</code> – the execution is logically continued. This means the current execution was completed and a new execution was started to carry on the workflow.</p> </li> </ul>',
        }),
      ]),
    ),
    parent: Type.Optional(
      Type.Intersect([
        WorkflowExecutionSchema,
        Type.Any({
          description:
            'If this workflow execution is a child of another execution then contains the workflow execution that started this execution.',
        }),
      ]),
    ),
    tagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The list of tags associated with the workflow execution. Tags can be used to identify and list workflow executions of interest through the visibility APIs. A workflow execution can have a maximum of 5 tags.',
        }),
      ]),
    ),
    cancelRequested: Type.Optional(
      Type.Intersect([
        CanceledSchema,
        Type.Any({
          description: 'Set to true if a cancellation is requested for this workflow execution.',
        }),
      ]),
    ),
  },
  { ref: 'WorkflowExecutionInfo', description: 'Contains information about a workflow execution.' },
)

export type WorkflowExecutionInfo = Static<typeof WorkflowExecutionInfoSchema>

export const DurationInSecondsSchema = Type.String({
  ref: 'DurationInSeconds',
  minLength: 1,
  maxLength: 8,
})

export type DurationInSeconds = Static<typeof DurationInSecondsSchema>

export const ChildPolicySchema = Type.Union(
  [Type.Literal('TERMINATE'), Type.Literal('REQUEST_CANCEL'), Type.Literal('ABANDON')],
  { ref: 'ChildPolicy' },
)

export type ChildPolicy = Static<typeof ChildPolicySchema>

export const WorkflowExecutionConfigurationSchema = Type.Object(
  {
    taskStartToCloseTimeout: Type.Intersect([
      DurationInSecondsSchema,
      Type.Any({
        description:
          '<p>The maximum duration allowed for decision tasks for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
      }),
    ]),
    executionStartToCloseTimeout: Type.Intersect([
      DurationInSecondsSchema,
      Type.Any({
        description:
          '<p>The total duration for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
      }),
    ]),
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({
        description:
          'The task list used for the decision tasks generated for this workflow execution.',
      }),
    ]),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p>The priority assigned to decision tasks for this workflow execution. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    childPolicy: Type.Intersect([
      ChildPolicySchema,
      Type.Any({
        description:
          '<p>The policy to use for the child workflow executions if this workflow execution is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
      }),
    ]),
    lambdaRole: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The IAM role attached to the child workflow execution.' }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionConfiguration',
    description:
      'The configuration settings for a workflow execution including timeout values, tasklist etc. These configuration settings are determined from the defaults specified when registering the workflow type and those specified when starting the workflow execution.',
  },
)

export type WorkflowExecutionConfiguration = Static<typeof WorkflowExecutionConfigurationSchema>

export const OpenDecisionTasksCountSchema = Type.Integer({
  ref: 'OpenDecisionTasksCount',
  minimum: 0,
  maximum: 1,
})

export type OpenDecisionTasksCount = Static<typeof OpenDecisionTasksCountSchema>

export const WorkflowExecutionOpenCountsSchema = Type.Object(
  {
    openActivityTasks: Type.Intersect([
      CountSchema,
      Type.Any({ description: 'The count of activity tasks whose status is <code>OPEN</code>.' }),
    ]),
    openDecisionTasks: Type.Intersect([
      OpenDecisionTasksCountSchema,
      Type.Any({
        description:
          'The count of decision tasks whose status is OPEN. A workflow execution can have at most one open decision task.',
      }),
    ]),
    openTimers: Type.Intersect([
      CountSchema,
      Type.Any({
        description:
          'The count of timers started by this workflow execution that have not fired yet.',
      }),
    ]),
    openChildWorkflowExecutions: Type.Intersect([
      CountSchema,
      Type.Any({
        description: 'The count of child workflow executions whose status is <code>OPEN</code>.',
      }),
    ]),
    openLambdaFunctions: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({ description: 'The count of Lambda tasks whose status is <code>OPEN</code>.' }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionOpenCounts',
    description:
      'Contains the counts of open tasks, child workflow executions and timers for a workflow execution.',
  },
)

export type WorkflowExecutionOpenCounts = Static<typeof WorkflowExecutionOpenCountsSchema>

export const DataSchema = Type.String({ ref: 'Data', maxLength: 32768 })

export type Data = Static<typeof DataSchema>

export const WorkflowExecutionDetailSchema = Type.Object(
  {
    executionInfo: Type.Intersect([
      WorkflowExecutionInfoSchema,
      Type.Any({ description: 'Information about the workflow execution.' }),
    ]),
    executionConfiguration: Type.Intersect([
      WorkflowExecutionConfigurationSchema,
      Type.Any({
        description:
          'The configuration settings for this workflow execution including timeout values, tasklist etc.',
      }),
    ]),
    openCounts: Type.Intersect([
      WorkflowExecutionOpenCountsSchema,
      Type.Any({
        description:
          'The number of tasks for this workflow execution. This includes open and closed tasks of all types.',
      }),
    ]),
    latestActivityTaskTimestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time when the last activity task was scheduled for this workflow execution. You can use this information to determine if the workflow has not made progress for an unusually long period of time and might require a corrective action.',
        }),
      ]),
    ),
    latestExecutionContext: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'The latest executionContext provided by the decider for this workflow execution. A decider can provide an executionContext (a free-form string) when closing a decision task using <a>RespondDecisionTaskCompleted</a>.',
        }),
      ]),
    ),
  },
  { ref: 'WorkflowExecutionDetail', description: 'Contains details about a workflow execution.' },
)

export type WorkflowExecutionDetail = Static<typeof WorkflowExecutionDetailSchema>

export const DescribeWorkflowExecutionInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain containing the workflow execution.' }),
    ]),
    execution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The workflow execution to describe.' }),
    ]),
  },
  { ref: 'DescribeWorkflowExecutionInput' },
)

export type DescribeWorkflowExecutionInput = Static<typeof DescribeWorkflowExecutionInputSchema>

export const WorkflowTypeInfoSchema = Type.Object(
  {
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The workflow type this information is about.' }),
    ]),
    status: Type.Intersect([
      RegistrationStatusSchema,
      Type.Any({ description: 'The current status of the workflow type.' }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The description of the type registered through <a>RegisterWorkflowType</a>.',
        }),
      ]),
    ),
    creationDate: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date when this type was registered.' }),
    ]),
    deprecationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'If the type is in deprecated state, then it is set to the date when the type was deprecated.',
        }),
      ]),
    ),
  },
  { ref: 'WorkflowTypeInfo', description: 'Contains information about a workflow type.' },
)

export type WorkflowTypeInfo = Static<typeof WorkflowTypeInfoSchema>

export const WorkflowTypeConfigurationSchema = Type.Object(
  {
    defaultTaskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            "<p> The default maximum duration, specified when registering the workflow type, that a decision task for executions of this workflow type might take before returning completion or failure. If the task doesn'tdo close in the specified time then the task is automatically timed out and rescheduled. If the decider eventually reports a completion or failure, it is ignored. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
        }),
      ]),
    ),
    defaultExecutionStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p> The default maximum duration, specified when registering the workflow type, for executions of this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    defaultTaskList: Type.Optional(
      Type.Intersect([
        TaskListSchema,
        Type.Any({
          description:
            ' The default task list, specified when registering the workflow type, for decisions tasks scheduled for workflow executions of this type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.',
        }),
      ]),
    ),
    defaultTaskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p> The default task priority, specified when registering the workflow type, for all decision tasks of this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> decision.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    defaultChildPolicy: Type.Optional(
      Type.Intersect([
        ChildPolicySchema,
        Type.Any({
          description:
            '<p> The default policy to use for the child workflow executions when a workflow execution of this type is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
        }),
      ]),
    ),
    defaultLambdaRole: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The default IAM role attached to this workflow type.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t specify an IAM role when starting this workflow type, the default Lambda role is attached to the execution. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowTypeConfiguration',
    description: 'The configuration settings of a workflow type.',
  },
)

export type WorkflowTypeConfiguration = Static<typeof WorkflowTypeConfigurationSchema>

export const WorkflowTypeDetailSchema = Type.Object(
  {
    typeInfo: Type.Intersect([
      WorkflowTypeInfoSchema,
      Type.Any({
        description:
          '<p>General information about the workflow type.</p> <p>The status of the workflow type (returned in the WorkflowTypeInfo structure) can be one of the following.</p> <ul> <li> <p> <code>REGISTERED</code> – The type is registered and available. Workers supporting this type should be running.</p> </li> <li> <p> <code>DEPRECATED</code> – The type was deprecated using <a>DeprecateWorkflowType</a>, but is still in use. You should keep workers supporting this type running. You cannot create new workflow executions of this type.</p> </li> </ul>',
      }),
    ]),
    configuration: Type.Intersect([
      WorkflowTypeConfigurationSchema,
      Type.Any({
        description:
          'Configuration settings of the workflow type registered through <a>RegisterWorkflowType</a> ',
      }),
    ]),
  },
  { ref: 'WorkflowTypeDetail', description: 'Contains details about a workflow type.' },
)

export type WorkflowTypeDetail = Static<typeof WorkflowTypeDetailSchema>

export const DescribeWorkflowTypeInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain in which this workflow type is registered.',
      }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The workflow type to describe.' }),
    ]),
  },
  { ref: 'DescribeWorkflowTypeInput' },
)

export type DescribeWorkflowTypeInput = Static<typeof DescribeWorkflowTypeInputSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('WorkflowExecutionStarted'),
    Type.Literal('WorkflowExecutionCancelRequested'),
    Type.Literal('WorkflowExecutionCompleted'),
    Type.Literal('CompleteWorkflowExecutionFailed'),
    Type.Literal('WorkflowExecutionFailed'),
    Type.Literal('FailWorkflowExecutionFailed'),
    Type.Literal('WorkflowExecutionTimedOut'),
    Type.Literal('WorkflowExecutionCanceled'),
    Type.Literal('CancelWorkflowExecutionFailed'),
    Type.Literal('WorkflowExecutionContinuedAsNew'),
    Type.Literal('ContinueAsNewWorkflowExecutionFailed'),
    Type.Literal('WorkflowExecutionTerminated'),
    Type.Literal('DecisionTaskScheduled'),
    Type.Literal('DecisionTaskStarted'),
    Type.Literal('DecisionTaskCompleted'),
    Type.Literal('DecisionTaskTimedOut'),
    Type.Literal('ActivityTaskScheduled'),
    Type.Literal('ScheduleActivityTaskFailed'),
    Type.Literal('ActivityTaskStarted'),
    Type.Literal('ActivityTaskCompleted'),
    Type.Literal('ActivityTaskFailed'),
    Type.Literal('ActivityTaskTimedOut'),
    Type.Literal('ActivityTaskCanceled'),
    Type.Literal('ActivityTaskCancelRequested'),
    Type.Literal('RequestCancelActivityTaskFailed'),
    Type.Literal('WorkflowExecutionSignaled'),
    Type.Literal('MarkerRecorded'),
    Type.Literal('RecordMarkerFailed'),
    Type.Literal('TimerStarted'),
    Type.Literal('StartTimerFailed'),
    Type.Literal('TimerFired'),
    Type.Literal('TimerCanceled'),
    Type.Literal('CancelTimerFailed'),
    Type.Literal('StartChildWorkflowExecutionInitiated'),
    Type.Literal('StartChildWorkflowExecutionFailed'),
    Type.Literal('ChildWorkflowExecutionStarted'),
    Type.Literal('ChildWorkflowExecutionCompleted'),
    Type.Literal('ChildWorkflowExecutionFailed'),
    Type.Literal('ChildWorkflowExecutionTimedOut'),
    Type.Literal('ChildWorkflowExecutionCanceled'),
    Type.Literal('ChildWorkflowExecutionTerminated'),
    Type.Literal('SignalExternalWorkflowExecutionInitiated'),
    Type.Literal('SignalExternalWorkflowExecutionFailed'),
    Type.Literal('ExternalWorkflowExecutionSignaled'),
    Type.Literal('RequestCancelExternalWorkflowExecutionInitiated'),
    Type.Literal('RequestCancelExternalWorkflowExecutionFailed'),
    Type.Literal('ExternalWorkflowExecutionCancelRequested'),
    Type.Literal('LambdaFunctionScheduled'),
    Type.Literal('LambdaFunctionStarted'),
    Type.Literal('LambdaFunctionCompleted'),
    Type.Literal('LambdaFunctionFailed'),
    Type.Literal('LambdaFunctionTimedOut'),
    Type.Literal('ScheduleLambdaFunctionFailed'),
    Type.Literal('StartLambdaFunctionFailed'),
  ],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventIdSchema = Type.Integer({ ref: 'EventId' })

export type EventId = Static<typeof EventIdSchema>

export const WorkflowRunIdOptionalSchema = Type.String({
  ref: 'WorkflowRunIdOptional',
  maxLength: 64,
})

export type WorkflowRunIdOptional = Static<typeof WorkflowRunIdOptionalSchema>

export const WorkflowExecutionStartedEventAttributesSchema = Type.Object(
  {
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The input provided to the workflow execution.' }),
      ]),
    ),
    executionStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum duration for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    taskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum duration of decision tasks for this workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    childPolicy: Type.Intersect([
      ChildPolicySchema,
      Type.Any({
        description:
          '<p>The policy to use for the child workflow executions if this workflow execution is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
      }),
    ]),
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({
        description:
          'The name of the task list for scheduling the decision tasks for this workflow execution.',
      }),
    ]),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({ description: 'The priority of the decision tasks in the workflow execution.' }),
      ]),
    ),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The workflow type of this execution.' }),
    ]),
    tagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The list of tags associated with this workflow execution. An execution can have up to 5 tags.',
        }),
      ]),
    ),
    continuedExecutionRunId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({
          description:
            'If this workflow execution was started due to a <code>ContinueAsNewWorkflowExecution</code> decision, then it contains the <code>runId</code> of the previous workflow execution that was closed and continued as this execution.',
        }),
      ]),
    ),
    parentWorkflowExecution: Type.Optional(
      Type.Intersect([
        WorkflowExecutionSchema,
        Type.Any({
          description:
            "The source workflow execution that started this workflow execution. The member isn't set if the workflow execution was not started by a workflow.",
        }),
      ]),
    ),
    parentInitiatedEventId: Type.Optional(
      Type.Intersect([
        EventIdSchema,
        Type.Any({
          description:
            'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this workflow execution. The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
      ]),
    ),
    lambdaRole: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The IAM role attached to the workflow execution.' }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionStartedEventAttributes',
    description: 'Provides details of <code>WorkflowExecutionStarted</code> event.',
  },
)

export type WorkflowExecutionStartedEventAttributes = Static<
  typeof WorkflowExecutionStartedEventAttributesSchema
>

export const WorkflowExecutionCompletedEventAttributesSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description: 'The result produced by the workflow execution upon successful completion.',
        }),
      ]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CompleteWorkflowExecution</code> decision to complete this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'WorkflowExecutionCompletedEventAttributes',
    description: 'Provides the details of the <code>WorkflowExecutionCompleted</code> event.',
  },
)

export type WorkflowExecutionCompletedEventAttributes = Static<
  typeof WorkflowExecutionCompletedEventAttributesSchema
>

export const CompleteWorkflowExecutionFailedCauseSchema = Type.Union(
  [Type.Literal('UNHANDLED_DECISION'), Type.Literal('OPERATION_NOT_PERMITTED')],
  { ref: 'CompleteWorkflowExecutionFailedCause' },
)

export type CompleteWorkflowExecutionFailedCause = Static<
  typeof CompleteWorkflowExecutionFailedCauseSchema
>

export const CompleteWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    cause: Type.Intersect([
      CompleteWorkflowExecutionFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CompleteWorkflowExecution</code> decision to complete this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'CompleteWorkflowExecutionFailedEventAttributes',
    description: 'Provides the details of the <code>CompleteWorkflowExecutionFailed</code> event.',
  },
)

export type CompleteWorkflowExecutionFailedEventAttributes = Static<
  typeof CompleteWorkflowExecutionFailedEventAttributesSchema
>

export const FailureReasonSchema = Type.String({ ref: 'FailureReason', maxLength: 256 })

export type FailureReason = Static<typeof FailureReasonSchema>

export const WorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'The descriptive reason provided for the failure.' }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: 'The details of the failure.' })]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>FailWorkflowExecution</code> decision to fail this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'WorkflowExecutionFailedEventAttributes',
    description: 'Provides the details of the <code>WorkflowExecutionFailed</code> event.',
  },
)

export type WorkflowExecutionFailedEventAttributes = Static<
  typeof WorkflowExecutionFailedEventAttributesSchema
>

export const FailWorkflowExecutionFailedCauseSchema = Type.Union(
  [Type.Literal('UNHANDLED_DECISION'), Type.Literal('OPERATION_NOT_PERMITTED')],
  { ref: 'FailWorkflowExecutionFailedCause' },
)

export type FailWorkflowExecutionFailedCause = Static<typeof FailWorkflowExecutionFailedCauseSchema>

export const FailWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    cause: Type.Intersect([
      FailWorkflowExecutionFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>FailWorkflowExecution</code> decision to fail this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'FailWorkflowExecutionFailedEventAttributes',
    description: 'Provides the details of the <code>FailWorkflowExecutionFailed</code> event.',
  },
)

export type FailWorkflowExecutionFailedEventAttributes = Static<
  typeof FailWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionTimeoutTypeSchema = Type.Literal('START_TO_CLOSE', {
  ref: 'WorkflowExecutionTimeoutType',
})

export type WorkflowExecutionTimeoutType = Static<typeof WorkflowExecutionTimeoutTypeSchema>

export const WorkflowExecutionTimedOutEventAttributesSchema = Type.Object(
  {
    timeoutType: Type.Intersect([
      WorkflowExecutionTimeoutTypeSchema,
      Type.Any({ description: 'The type of timeout that caused this event.' }),
    ]),
    childPolicy: Type.Intersect([
      ChildPolicySchema,
      Type.Any({
        description:
          '<p>The policy used for the child workflow executions of this workflow execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'WorkflowExecutionTimedOutEventAttributes',
    description: 'Provides the details of the <code>WorkflowExecutionTimedOut</code> event.',
  },
)

export type WorkflowExecutionTimedOutEventAttributes = Static<
  typeof WorkflowExecutionTimedOutEventAttributesSchema
>

export const WorkflowExecutionCanceledEventAttributesSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: 'The details of the cancellation.' })]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'WorkflowExecutionCanceledEventAttributes',
    description: 'Provides the details of the <code>WorkflowExecutionCanceled</code> event.',
  },
)

export type WorkflowExecutionCanceledEventAttributes = Static<
  typeof WorkflowExecutionCanceledEventAttributesSchema
>

export const CancelWorkflowExecutionFailedCauseSchema = Type.Union(
  [Type.Literal('UNHANDLED_DECISION'), Type.Literal('OPERATION_NOT_PERMITTED')],
  { ref: 'CancelWorkflowExecutionFailedCause' },
)

export type CancelWorkflowExecutionFailedCause = Static<
  typeof CancelWorkflowExecutionFailedCauseSchema
>

export const CancelWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    cause: Type.Intersect([
      CancelWorkflowExecutionFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'CancelWorkflowExecutionFailedEventAttributes',
    description: 'Provides the details of the <code>CancelWorkflowExecutionFailed</code> event.',
  },
)

export type CancelWorkflowExecutionFailedEventAttributes = Static<
  typeof CancelWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = Type.Object(
  {
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The input provided to the new workflow execution.' }),
      ]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>ContinueAsNewWorkflowExecution</code> decision that started this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    newExecutionRunId: Type.Intersect([
      WorkflowRunIdSchema,
      Type.Any({ description: 'The <code>runId</code> of the new workflow execution.' }),
    ]),
    executionStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>The total duration allowed for the new workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({
        description:
          'The task list to use for the decisions of the new (continued) workflow execution.',
      }),
    ]),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            'The priority of the task to use for the decisions of the new (continued) workflow execution.',
        }),
      ]),
    ),
    taskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum duration of decision tasks for the new workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    childPolicy: Type.Intersect([
      ChildPolicySchema,
      Type.Any({
        description:
          '<p>The policy to use for the child workflow executions of the new execution if it is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
      }),
    ]),
    tagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The list of tags associated with the new workflow execution.' }),
      ]),
    ),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The workflow type of this execution.' }),
    ]),
    lambdaRole: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The IAM role to attach to the new (continued) workflow execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionContinuedAsNewEventAttributes',
    description: 'Provides the details of the <code>WorkflowExecutionContinuedAsNew</code> event.',
  },
)

export type WorkflowExecutionContinuedAsNewEventAttributes = Static<
  typeof WorkflowExecutionContinuedAsNewEventAttributesSchema
>

export const ContinueAsNewWorkflowExecutionFailedCauseSchema = Type.Union(
  [
    Type.Literal('UNHANDLED_DECISION'),
    Type.Literal('WORKFLOW_TYPE_DEPRECATED'),
    Type.Literal('WORKFLOW_TYPE_DOES_NOT_EXIST'),
    Type.Literal('DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED'),
    Type.Literal('DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED'),
    Type.Literal('DEFAULT_TASK_LIST_UNDEFINED'),
    Type.Literal('DEFAULT_CHILD_POLICY_UNDEFINED'),
    Type.Literal('CONTINUE_AS_NEW_WORKFLOW_EXECUTION_RATE_EXCEEDED'),
    Type.Literal('OPERATION_NOT_PERMITTED'),
  ],
  { ref: 'ContinueAsNewWorkflowExecutionFailedCause' },
)

export type ContinueAsNewWorkflowExecutionFailedCause = Static<
  typeof ContinueAsNewWorkflowExecutionFailedCauseSchema
>

export const ContinueAsNewWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    cause: Type.Intersect([
      ContinueAsNewWorkflowExecutionFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>ContinueAsNewWorkflowExecution</code> decision that started this execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ContinueAsNewWorkflowExecutionFailedEventAttributes',
    description:
      'Provides the details of the <code>ContinueAsNewWorkflowExecutionFailed</code> event.',
  },
)

export type ContinueAsNewWorkflowExecutionFailedEventAttributes = Static<
  typeof ContinueAsNewWorkflowExecutionFailedEventAttributesSchema
>

export const TerminateReasonSchema = Type.String({ ref: 'TerminateReason', maxLength: 256 })

export type TerminateReason = Static<typeof TerminateReasonSchema>

export const WorkflowExecutionTerminatedCauseSchema = Type.Union(
  [
    Type.Literal('CHILD_POLICY_APPLIED'),
    Type.Literal('EVENT_LIMIT_EXCEEDED'),
    Type.Literal('OPERATOR_INITIATED'),
  ],
  { ref: 'WorkflowExecutionTerminatedCause' },
)

export type WorkflowExecutionTerminatedCause = Static<typeof WorkflowExecutionTerminatedCauseSchema>

export const WorkflowExecutionTerminatedEventAttributesSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Intersect([
        TerminateReasonSchema,
        Type.Any({ description: 'The reason provided for the termination.' }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The details provided for the termination.' }),
      ]),
    ),
    childPolicy: Type.Intersect([
      ChildPolicySchema,
      Type.Any({
        description:
          '<p>The policy used for the child workflow executions of this workflow execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
      }),
    ]),
    cause: Type.Optional(
      Type.Intersect([
        WorkflowExecutionTerminatedCauseSchema,
        Type.Any({
          description:
            'If set, indicates that the workflow execution was automatically terminated, and specifies the cause. This happens if the parent workflow execution times out or is terminated and the child policy is set to terminate child executions.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionTerminatedEventAttributes',
    description: 'Provides the details of the <code>WorkflowExecutionTerminated</code> event.',
  },
)

export type WorkflowExecutionTerminatedEventAttributes = Static<
  typeof WorkflowExecutionTerminatedEventAttributesSchema
>

export const WorkflowExecutionCancelRequestedCauseSchema = Type.Literal('CHILD_POLICY_APPLIED', {
  ref: 'WorkflowExecutionCancelRequestedCause',
})

export type WorkflowExecutionCancelRequestedCause = Static<
  typeof WorkflowExecutionCancelRequestedCauseSchema
>

export const WorkflowExecutionCancelRequestedEventAttributesSchema = Type.Object(
  {
    externalWorkflowExecution: Type.Optional(
      Type.Intersect([
        WorkflowExecutionSchema,
        Type.Any({
          description: 'The external workflow execution for which the cancellation was requested.',
        }),
      ]),
    ),
    externalInitiatedEventId: Type.Optional(
      Type.Intersect([
        EventIdSchema,
        Type.Any({
          description:
            'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this workflow execution.The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        WorkflowExecutionCancelRequestedCauseSchema,
        Type.Any({
          description:
            'If set, indicates that the request to cancel the workflow execution was automatically generated, and specifies the cause. This happens if the parent workflow execution times out or is terminated, and the child policy is set to cancel child executions.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionCancelRequestedEventAttributes',
    description: 'Provides the details of the <code>WorkflowExecutionCancelRequested</code> event.',
  },
)

export type WorkflowExecutionCancelRequestedEventAttributes = Static<
  typeof WorkflowExecutionCancelRequestedEventAttributesSchema
>

export const DecisionTaskScheduledEventAttributesSchema = Type.Object(
  {
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({
        description: 'The name of the task list in which the decision task was scheduled.',
      }),
    ]),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p> A task priority that, if set, specifies the priority for this decision task. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    startToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            "<p>The maximum duration for this decision task. The task is considered timed out if it doesn't completed within this duration.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'DecisionTaskScheduledEventAttributes',
    description: 'Provides details about the <code>DecisionTaskScheduled</code> event.',
  },
)

export type DecisionTaskScheduledEventAttributes = Static<
  typeof DecisionTaskScheduledEventAttributesSchema
>

export const IdentitySchema = Type.String({ ref: 'Identity', maxLength: 256 })

export type Identity = Static<typeof IdentitySchema>

export const DecisionTaskStartedEventAttributesSchema = Type.Object(
  {
    identity: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description:
            'Identity of the decider making the request. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
        }),
      ]),
    ),
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'DecisionTaskStartedEventAttributes',
    description: 'Provides the details of the <code>DecisionTaskStarted</code> event.',
  },
)

export type DecisionTaskStartedEventAttributes = Static<
  typeof DecisionTaskStartedEventAttributesSchema
>

export const DecisionTaskCompletedEventAttributesSchema = Type.Object(
  {
    executionContext: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'User defined context for the workflow execution.' }),
      ]),
    ),
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskStarted</code> event recorded when this decision task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'DecisionTaskCompletedEventAttributes',
    description: 'Provides the details of the <code>DecisionTaskCompleted</code> event.',
  },
)

export type DecisionTaskCompletedEventAttributes = Static<
  typeof DecisionTaskCompletedEventAttributesSchema
>

export const DecisionTaskTimeoutTypeSchema = Type.Literal('START_TO_CLOSE', {
  ref: 'DecisionTaskTimeoutType',
})

export type DecisionTaskTimeoutType = Static<typeof DecisionTaskTimeoutTypeSchema>

export const DecisionTaskTimedOutEventAttributesSchema = Type.Object(
  {
    timeoutType: Type.Intersect([
      DecisionTaskTimeoutTypeSchema,
      Type.Any({
        description:
          'The type of timeout that expired before the decision task could be completed.',
      }),
    ]),
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskScheduled</code> event that was recorded when this decision task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskStarted</code> event recorded when this decision task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'DecisionTaskTimedOutEventAttributes',
    description: 'Provides the details of the <code>DecisionTaskTimedOut</code> event.',
  },
)

export type DecisionTaskTimedOutEventAttributes = Static<
  typeof DecisionTaskTimedOutEventAttributesSchema
>

export const ActivityIdSchema = Type.String({ ref: 'ActivityId', minLength: 1, maxLength: 256 })

export type ActivityId = Static<typeof ActivityIdSchema>

export const ActivityTaskScheduledEventAttributesSchema = Type.Object(
  {
    activityType: Type.Intersect([
      ActivityTypeSchema,
      Type.Any({ description: 'The type of the activity task.' }),
    ]),
    activityId: Type.Intersect([
      ActivityIdSchema,
      Type.Any({ description: 'The unique ID of the activity task.' }),
    ]),
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The input provided to the activity task.' }),
      ]),
    ),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "Data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the activity.",
        }),
      ]),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            'The maximum amount of time the activity task can wait to be assigned to a worker.',
        }),
      ]),
    ),
    scheduleToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({ description: 'The maximum amount of time for this activity task.' }),
      ]),
    ),
    startToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description: 'The maximum amount of time a worker may take to process the activity task.',
        }),
      ]),
    ),
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({ description: 'The task list in which the activity task has been scheduled.' }),
    ]),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p> The priority to assign to the scheduled activity task. If set, this overrides any default priority value that was assigned when the activity type was registered.</p> <p>Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision that resulted in the scheduling of this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    heartbeatTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            'The maximum time before which the worker processing this task must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. If the worker subsequently attempts to record a heartbeat or return a result, it is ignored.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivityTaskScheduledEventAttributes',
    description: 'Provides the details of the <code>ActivityTaskScheduled</code> event.',
  },
)

export type ActivityTaskScheduledEventAttributes = Static<
  typeof ActivityTaskScheduledEventAttributesSchema
>

export const ActivityTaskStartedEventAttributesSchema = Type.Object(
  {
    identity: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description:
            'Identity of the worker that was assigned this task. This aids diagnostics when problems arise. The form of this identity is user defined.',
        }),
      ]),
    ),
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ActivityTaskStartedEventAttributes',
    description: 'Provides the details of the <code>ActivityTaskStarted</code> event.',
  },
)

export type ActivityTaskStartedEventAttributes = Static<
  typeof ActivityTaskStartedEventAttributesSchema
>

export const ActivityTaskCompletedEventAttributesSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: 'The results of the activity task.' })]),
    ),
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ActivityTaskCompletedEventAttributes',
    description: 'Provides the details of the <code>ActivityTaskCompleted</code> event.',
  },
)

export type ActivityTaskCompletedEventAttributes = Static<
  typeof ActivityTaskCompletedEventAttributesSchema
>

export const ActivityTaskFailedEventAttributesSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'The reason provided for the failure.' }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: 'The details of the failure.' })]),
    ),
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ActivityTaskFailedEventAttributes',
    description: 'Provides the details of the <code>ActivityTaskFailed</code> event.',
  },
)

export type ActivityTaskFailedEventAttributes = Static<
  typeof ActivityTaskFailedEventAttributesSchema
>

export const ActivityTaskTimeoutTypeSchema = Type.Union(
  [
    Type.Literal('START_TO_CLOSE'),
    Type.Literal('SCHEDULE_TO_START'),
    Type.Literal('SCHEDULE_TO_CLOSE'),
    Type.Literal('HEARTBEAT'),
  ],
  { ref: 'ActivityTaskTimeoutType' },
)

export type ActivityTaskTimeoutType = Static<typeof ActivityTaskTimeoutTypeSchema>

export const LimitedDataSchema = Type.String({ ref: 'LimitedData', maxLength: 2048 })

export type LimitedData = Static<typeof LimitedDataSchema>

export const ActivityTaskTimedOutEventAttributesSchema = Type.Object(
  {
    timeoutType: Type.Intersect([
      ActivityTaskTimeoutTypeSchema,
      Type.Any({ description: 'The type of the timeout that caused this event.' }),
    ]),
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    details: Type.Optional(
      Type.Intersect([
        LimitedDataSchema,
        Type.Any({
          description:
            'Contains the content of the <code>details</code> parameter for the last call made by the activity to <code>RecordActivityTaskHeartbeat</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivityTaskTimedOutEventAttributes',
    description: 'Provides the details of the <code>ActivityTaskTimedOut</code> event.',
  },
)

export type ActivityTaskTimedOutEventAttributes = Static<
  typeof ActivityTaskTimedOutEventAttributesSchema
>

export const ActivityTaskCanceledEventAttributesSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: 'Details of the cancellation.' })]),
    ),
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskStarted</code> event recorded when this activity task was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    latestCancelRequestedEventId: Type.Optional(
      Type.Intersect([
        EventIdSchema,
        Type.Any({
          description:
            'If set, contains the ID of the last <code>ActivityTaskCancelRequested</code> event recorded for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivityTaskCanceledEventAttributes',
    description: 'Provides the details of the <code>ActivityTaskCanceled</code> event.',
  },
)

export type ActivityTaskCanceledEventAttributes = Static<
  typeof ActivityTaskCanceledEventAttributesSchema
>

export const ActivityTaskCancelRequestedEventAttributesSchema = Type.Object(
  {
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelActivityTask</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    activityId: Type.Intersect([
      ActivityIdSchema,
      Type.Any({ description: 'The unique ID of the task.' }),
    ]),
  },
  {
    ref: 'ActivityTaskCancelRequestedEventAttributes',
    description: 'Provides the details of the <code>ActivityTaskCancelRequested</code> event.',
  },
)

export type ActivityTaskCancelRequestedEventAttributes = Static<
  typeof ActivityTaskCancelRequestedEventAttributesSchema
>

export const SignalNameSchema = Type.String({ ref: 'SignalName', minLength: 1, maxLength: 256 })

export type SignalName = Static<typeof SignalNameSchema>

export const WorkflowExecutionSignaledEventAttributesSchema = Type.Object(
  {
    signalName: Type.Intersect([
      SignalNameSchema,
      Type.Any({
        description:
          'The name of the signal received. The decider can use the signal name and inputs to determine how to the process the signal.',
      }),
    ]),
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'The inputs provided with the signal. The decider can use the signal name and inputs to determine how to process the signal.',
        }),
      ]),
    ),
    externalWorkflowExecution: Type.Optional(
      Type.Intersect([
        WorkflowExecutionSchema,
        Type.Any({
          description:
            'The workflow execution that sent the signal. This is set only of the signal was sent by another workflow execution.',
        }),
      ]),
    ),
    externalInitiatedEventId: Type.Optional(
      Type.Intersect([
        EventIdSchema,
        Type.Any({
          description:
            'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflow</code> decision to signal this workflow execution.The source event with this ID can be found in the history of the source workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event. This field is set only if the signal was initiated by another workflow execution.',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionSignaledEventAttributes',
    description: 'Provides the details of the <code>WorkflowExecutionSignaled</code> event.',
  },
)

export type WorkflowExecutionSignaledEventAttributes = Static<
  typeof WorkflowExecutionSignaledEventAttributesSchema
>

export const MarkerNameSchema = Type.String({ ref: 'MarkerName', minLength: 1, maxLength: 256 })

export type MarkerName = Static<typeof MarkerNameSchema>

export const MarkerRecordedEventAttributesSchema = Type.Object(
  {
    markerName: Type.Intersect([
      MarkerNameSchema,
      Type.Any({ description: 'The name of the marker.' }),
    ]),
    details: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: 'The details of the marker.' })]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RecordMarker</code> decision that requested this marker. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'MarkerRecordedEventAttributes',
    description: 'Provides the details of the <code>MarkerRecorded</code> event.',
  },
)

export type MarkerRecordedEventAttributes = Static<typeof MarkerRecordedEventAttributesSchema>

export const RecordMarkerFailedCauseSchema = Type.Literal('OPERATION_NOT_PERMITTED', {
  ref: 'RecordMarkerFailedCause',
})

export type RecordMarkerFailedCause = Static<typeof RecordMarkerFailedCauseSchema>

export const RecordMarkerFailedEventAttributesSchema = Type.Object(
  {
    markerName: Type.Intersect([MarkerNameSchema, Type.Any({ description: "The marker's name." })]),
    cause: Type.Intersect([
      RecordMarkerFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RecordMarkerFailed</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'RecordMarkerFailedEventAttributes',
    description: 'Provides the details of the <code>RecordMarkerFailed</code> event.',
  },
)

export type RecordMarkerFailedEventAttributes = Static<
  typeof RecordMarkerFailedEventAttributesSchema
>

export const TimerIdSchema = Type.String({ ref: 'TimerId', minLength: 1, maxLength: 256 })

export type TimerId = Static<typeof TimerIdSchema>

export const TimerStartedEventAttributesSchema = Type.Object(
  {
    timerId: Type.Intersect([
      TimerIdSchema,
      Type.Any({ description: 'The unique ID of the timer that was started.' }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'Data attached to the event that can be used by the decider in subsequent workflow tasks.',
        }),
      ]),
    ),
    startToFireTimeout: Type.Intersect([
      DurationInSecondsSchema,
      Type.Any({
        description:
          '<p>The duration of time after which the timer fires.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>.</p>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartTimer</code> decision for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'TimerStartedEventAttributes',
    description: 'Provides the details of the <code>TimerStarted</code> event.',
  },
)

export type TimerStartedEventAttributes = Static<typeof TimerStartedEventAttributesSchema>

export const TimerFiredEventAttributesSchema = Type.Object(
  {
    timerId: Type.Intersect([
      TimerIdSchema,
      Type.Any({ description: 'The unique ID of the timer that fired.' }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>TimerStarted</code> event that was recorded when this timer was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'TimerFiredEventAttributes',
    description: 'Provides the details of the <code>TimerFired</code> event.',
  },
)

export type TimerFiredEventAttributes = Static<typeof TimerFiredEventAttributesSchema>

export const TimerCanceledEventAttributesSchema = Type.Object(
  {
    timerId: Type.Intersect([
      TimerIdSchema,
      Type.Any({ description: 'The unique ID of the timer that was canceled.' }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>TimerStarted</code> event that was recorded when this timer was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelTimer</code> decision to cancel this timer. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'TimerCanceledEventAttributes',
    description: ' Provides the details of the <code>TimerCanceled</code> event. ',
  },
)

export type TimerCanceledEventAttributes = Static<typeof TimerCanceledEventAttributesSchema>

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = Type.Object(
  {
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'The <code>workflowId</code> of the child workflow execution.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The type of the child workflow execution.' }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "Data attached to the event that can be used by the decider in subsequent decision tasks. This data isn't sent to the activity.",
        }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The inputs provided to the child workflow execution.' }),
      ]),
    ),
    executionStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            "<p>The maximum duration for the child workflow execution. If the workflow execution isn't closed within this duration, it is timed out and force-terminated.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>",
        }),
      ]),
    ),
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({
        description:
          'The name of the task list used for the decision tasks of the child workflow execution.',
      }),
    ]),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p> The priority assigned for the decision tasks for this workflow execution. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartChildWorkflowExecution</code> <a>Decision</a> to request this child workflow execution. This information can be useful for diagnosing problems by tracing back the cause of events.',
      }),
    ]),
    childPolicy: Type.Intersect([
      ChildPolicySchema,
      Type.Any({
        description:
          '<p>The policy to use for the child workflow executions if this execution gets terminated by explicitly calling the <a>TerminateWorkflowExecution</a> action or due to an expired timeout.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
      }),
    ]),
    taskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum duration allowed for the decision tasks for this workflow execution.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    tagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'The list of tags to associated with the child workflow execution.',
        }),
      ]),
    ),
    lambdaRole: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The IAM role to attach to the child workflow execution.' }),
      ]),
    ),
  },
  {
    ref: 'StartChildWorkflowExecutionInitiatedEventAttributes',
    description:
      'Provides the details of the <code>StartChildWorkflowExecutionInitiated</code> event.',
  },
)

export type StartChildWorkflowExecutionInitiatedEventAttributes = Static<
  typeof StartChildWorkflowExecutionInitiatedEventAttributesSchema
>

export const ChildWorkflowExecutionStartedEventAttributesSchema = Type.Object(
  {
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The child workflow execution that was started.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The type of the child workflow execution.' }),
    ]),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ChildWorkflowExecutionStartedEventAttributes',
    description: 'Provides the details of the <code>ChildWorkflowExecutionStarted</code> event.',
  },
)

export type ChildWorkflowExecutionStartedEventAttributes = Static<
  typeof ChildWorkflowExecutionStartedEventAttributesSchema
>

export const ChildWorkflowExecutionCompletedEventAttributesSchema = Type.Object(
  {
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The child workflow execution that was completed.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The type of the child workflow execution.' }),
    ]),
    result: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The result of the child workflow execution.' }),
      ]),
    ),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ChildWorkflowExecutionCompletedEventAttributes',
    description: 'Provides the details of the <code>ChildWorkflowExecutionCompleted</code> event.',
  },
)

export type ChildWorkflowExecutionCompletedEventAttributes = Static<
  typeof ChildWorkflowExecutionCompletedEventAttributesSchema
>

export const ChildWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The child workflow execution that failed.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The type of the child workflow execution.' }),
    ]),
    reason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'The reason for the failure (if provided).' }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The details of the failure (if provided).' }),
      ]),
    ),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ChildWorkflowExecutionFailedEventAttributes',
    description: 'Provides the details of the <code>ChildWorkflowExecutionFailed</code> event.',
  },
)

export type ChildWorkflowExecutionFailedEventAttributes = Static<
  typeof ChildWorkflowExecutionFailedEventAttributesSchema
>

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = Type.Object(
  {
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The child workflow execution that timed out.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The type of the child workflow execution.' }),
    ]),
    timeoutType: Type.Intersect([
      WorkflowExecutionTimeoutTypeSchema,
      Type.Any({
        description:
          'The type of the timeout that caused the child workflow execution to time out.',
      }),
    ]),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ChildWorkflowExecutionTimedOutEventAttributes',
    description: 'Provides the details of the <code>ChildWorkflowExecutionTimedOut</code> event.',
  },
)

export type ChildWorkflowExecutionTimedOutEventAttributes = Static<
  typeof ChildWorkflowExecutionTimedOutEventAttributesSchema
>

export const ChildWorkflowExecutionCanceledEventAttributesSchema = Type.Object(
  {
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The child workflow execution that was canceled.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The type of the child workflow execution.' }),
    ]),
    details: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'Details of the cancellation (if provided).' }),
      ]),
    ),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ChildWorkflowExecutionCanceledEventAttributes',
    description: 'Provide details of the <code>ChildWorkflowExecutionCanceled</code> event.',
  },
)

export type ChildWorkflowExecutionCanceledEventAttributes = Static<
  typeof ChildWorkflowExecutionCanceledEventAttributesSchema
>

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = Type.Object(
  {
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The child workflow execution that was terminated.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The type of the child workflow execution.' }),
    ]),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>StartChildWorkflowExecutionInitiated</code> event corresponding to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ChildWorkflowExecutionStarted</code> event recorded when this child workflow execution was started. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ChildWorkflowExecutionTerminatedEventAttributes',
    description: 'Provides the details of the <code>ChildWorkflowExecutionTerminated</code> event.',
  },
)

export type ChildWorkflowExecutionTerminatedEventAttributes = Static<
  typeof ChildWorkflowExecutionTerminatedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = Type.Object(
  {
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'The <code>workflowId</code> of the external workflow execution.' }),
    ]),
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({
          description:
            'The <code>runId</code> of the external workflow execution to send the signal to.',
        }),
      ]),
    ),
    signalName: Type.Intersect([
      SignalNameSchema,
      Type.Any({ description: 'The name of the signal.' }),
    ]),
    input: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: 'The input provided to the signal.' })]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>SignalExternalWorkflowExecution</code> decision for this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'Data attached to the event that can be used by the decider in subsequent decision tasks.',
        }),
      ]),
    ),
  },
  {
    ref: 'SignalExternalWorkflowExecutionInitiatedEventAttributes',
    description:
      'Provides the details of the <code>SignalExternalWorkflowExecutionInitiated</code> event.',
  },
)

export type SignalExternalWorkflowExecutionInitiatedEventAttributes = Static<
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = Type.Object(
  {
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({
        description: 'The external workflow execution that the signal was delivered to.',
      }),
    ]),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflowExecution</code> decision to request this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ExternalWorkflowExecutionSignaledEventAttributes',
    description:
      'Provides the details of the <code>ExternalWorkflowExecutionSignaled</code> event.',
  },
)

export type ExternalWorkflowExecutionSignaledEventAttributes = Static<
  typeof ExternalWorkflowExecutionSignaledEventAttributesSchema
>

export const SignalExternalWorkflowExecutionFailedCauseSchema = Type.Union(
  [
    Type.Literal('UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION'),
    Type.Literal('SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED'),
    Type.Literal('OPERATION_NOT_PERMITTED'),
  ],
  { ref: 'SignalExternalWorkflowExecutionFailedCause' },
)

export type SignalExternalWorkflowExecutionFailedCause = Static<
  typeof SignalExternalWorkflowExecutionFailedCauseSchema
>

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({
        description:
          'The <code>workflowId</code> of the external workflow execution that the signal was being delivered to.',
      }),
    ]),
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({
          description:
            'The <code>runId</code> of the external workflow execution that the signal was being delivered to.',
        }),
      ]),
    ),
    cause: Type.Intersect([
      SignalExternalWorkflowExecutionFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>SignalExternalWorkflowExecutionInitiated</code> event corresponding to the <code>SignalExternalWorkflowExecution</code> decision to request this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>SignalExternalWorkflowExecution</code> decision for this signal. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the workflow execution.",
        }),
      ]),
    ),
  },
  {
    ref: 'SignalExternalWorkflowExecutionFailedEventAttributes',
    description:
      'Provides the details of the <code>SignalExternalWorkflowExecutionFailed</code> event.',
  },
)

export type SignalExternalWorkflowExecutionFailedEventAttributes = Static<
  typeof SignalExternalWorkflowExecutionFailedEventAttributesSchema
>

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = Type.Object(
  {
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({
        description:
          'The external workflow execution to which the cancellation request was delivered.',
      }),
    ]),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this external workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ExternalWorkflowExecutionCancelRequestedEventAttributes',
    description:
      'Provides the details of the <code>ExternalWorkflowExecutionCancelRequested</code> event.',
  },
)

export type ExternalWorkflowExecutionCancelRequestedEventAttributes = Static<
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = Type.Object(
  {
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({
        description:
          'The <code>workflowId</code> of the external workflow execution to be canceled.',
      }),
    ]),
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({
          description: 'The <code>runId</code> of the external workflow execution to be canceled.',
        }),
      ]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelExternalWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'Data attached to the event that can be used by the decider in subsequent workflow tasks.',
        }),
      ]),
    ),
  },
  {
    ref: 'RequestCancelExternalWorkflowExecutionInitiatedEventAttributes',
    description:
      'Provides the details of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event.',
  },
)

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes = Static<
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionFailedCauseSchema = Type.Union(
  [
    Type.Literal('UNKNOWN_EXTERNAL_WORKFLOW_EXECUTION'),
    Type.Literal('REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_RATE_EXCEEDED'),
    Type.Literal('OPERATION_NOT_PERMITTED'),
  ],
  { ref: 'RequestCancelExternalWorkflowExecutionFailedCause' },
)

export type RequestCancelExternalWorkflowExecutionFailedCause = Static<
  typeof RequestCancelExternalWorkflowExecutionFailedCauseSchema
>

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({
        description:
          'The <code>workflowId</code> of the external workflow to which the cancel request was to be delivered.',
      }),
    ]),
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({ description: 'The <code>runId</code> of the external workflow execution.' }),
      ]),
    ),
    cause: Type.Intersect([
      RequestCancelExternalWorkflowExecutionFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>RequestCancelExternalWorkflowExecutionInitiated</code> event corresponding to the <code>RequestCancelExternalWorkflowExecution</code> decision to cancel this external workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelExternalWorkflowExecution</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the workflow execution.",
        }),
      ]),
    ),
  },
  {
    ref: 'RequestCancelExternalWorkflowExecutionFailedEventAttributes',
    description:
      'Provides the details of the <code>RequestCancelExternalWorkflowExecutionFailed</code> event.',
  },
)

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes = Static<
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema
>

export const ScheduleActivityTaskFailedCauseSchema = Type.Union(
  [
    Type.Literal('ACTIVITY_TYPE_DEPRECATED'),
    Type.Literal('ACTIVITY_TYPE_DOES_NOT_EXIST'),
    Type.Literal('ACTIVITY_ID_ALREADY_IN_USE'),
    Type.Literal('OPEN_ACTIVITIES_LIMIT_EXCEEDED'),
    Type.Literal('ACTIVITY_CREATION_RATE_EXCEEDED'),
    Type.Literal('DEFAULT_SCHEDULE_TO_CLOSE_TIMEOUT_UNDEFINED'),
    Type.Literal('DEFAULT_TASK_LIST_UNDEFINED'),
    Type.Literal('DEFAULT_SCHEDULE_TO_START_TIMEOUT_UNDEFINED'),
    Type.Literal('DEFAULT_START_TO_CLOSE_TIMEOUT_UNDEFINED'),
    Type.Literal('DEFAULT_HEARTBEAT_TIMEOUT_UNDEFINED'),
    Type.Literal('OPERATION_NOT_PERMITTED'),
  ],
  { ref: 'ScheduleActivityTaskFailedCause' },
)

export type ScheduleActivityTaskFailedCause = Static<typeof ScheduleActivityTaskFailedCauseSchema>

export const ScheduleActivityTaskFailedEventAttributesSchema = Type.Object(
  {
    activityType: Type.Intersect([
      ActivityTypeSchema,
      Type.Any({
        description:
          'The activity type provided in the <code>ScheduleActivityTask</code> decision that failed.',
      }),
    ]),
    activityId: Type.Intersect([
      ActivityIdSchema,
      Type.Any({
        description:
          'The activityId provided in the <code>ScheduleActivityTask</code> decision that failed.',
      }),
    ]),
    cause: Type.Intersect([
      ScheduleActivityTaskFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision that resulted in the scheduling of this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ScheduleActivityTaskFailedEventAttributes',
    description: 'Provides the details of the <code>ScheduleActivityTaskFailed</code> event.',
  },
)

export type ScheduleActivityTaskFailedEventAttributes = Static<
  typeof ScheduleActivityTaskFailedEventAttributesSchema
>

export const RequestCancelActivityTaskFailedCauseSchema = Type.Union(
  [Type.Literal('ACTIVITY_ID_UNKNOWN'), Type.Literal('OPERATION_NOT_PERMITTED')],
  { ref: 'RequestCancelActivityTaskFailedCause' },
)

export type RequestCancelActivityTaskFailedCause = Static<
  typeof RequestCancelActivityTaskFailedCauseSchema
>

export const RequestCancelActivityTaskFailedEventAttributesSchema = Type.Object(
  {
    activityId: Type.Intersect([
      ActivityIdSchema,
      Type.Any({
        description:
          'The activityId provided in the <code>RequestCancelActivityTask</code> decision that failed.',
      }),
    ]),
    cause: Type.Intersect([
      RequestCancelActivityTaskFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>RequestCancelActivityTask</code> decision for this cancellation request. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'RequestCancelActivityTaskFailedEventAttributes',
    description: 'Provides the details of the <code>RequestCancelActivityTaskFailed</code> event.',
  },
)

export type RequestCancelActivityTaskFailedEventAttributes = Static<
  typeof RequestCancelActivityTaskFailedEventAttributesSchema
>

export const StartTimerFailedCauseSchema = Type.Union(
  [
    Type.Literal('TIMER_ID_ALREADY_IN_USE'),
    Type.Literal('OPEN_TIMERS_LIMIT_EXCEEDED'),
    Type.Literal('TIMER_CREATION_RATE_EXCEEDED'),
    Type.Literal('OPERATION_NOT_PERMITTED'),
  ],
  { ref: 'StartTimerFailedCause' },
)

export type StartTimerFailedCause = Static<typeof StartTimerFailedCauseSchema>

export const StartTimerFailedEventAttributesSchema = Type.Object(
  {
    timerId: Type.Intersect([
      TimerIdSchema,
      Type.Any({
        description: 'The timerId provided in the <code>StartTimer</code> decision that failed.',
      }),
    ]),
    cause: Type.Intersect([
      StartTimerFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartTimer</code> decision for this activity task. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'StartTimerFailedEventAttributes',
    description: 'Provides the details of the <code>StartTimerFailed</code> event.',
  },
)

export type StartTimerFailedEventAttributes = Static<typeof StartTimerFailedEventAttributesSchema>

export const CancelTimerFailedCauseSchema = Type.Union(
  [Type.Literal('TIMER_ID_UNKNOWN'), Type.Literal('OPERATION_NOT_PERMITTED')],
  { ref: 'CancelTimerFailedCause' },
)

export type CancelTimerFailedCause = Static<typeof CancelTimerFailedCauseSchema>

export const CancelTimerFailedEventAttributesSchema = Type.Object(
  {
    timerId: Type.Intersect([
      TimerIdSchema,
      Type.Any({
        description: 'The timerId provided in the <code>CancelTimer</code> decision that failed.',
      }),
    ]),
    cause: Type.Intersect([
      CancelTimerFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>CancelTimer</code> decision to cancel this timer. This information can be useful for diagnosing problems by tracing back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'CancelTimerFailedEventAttributes',
    description: 'Provides the details of the <code>CancelTimerFailed</code> event.',
  },
)

export type CancelTimerFailedEventAttributes = Static<typeof CancelTimerFailedEventAttributesSchema>

export const StartChildWorkflowExecutionFailedCauseSchema = Type.Union(
  [
    Type.Literal('WORKFLOW_TYPE_DOES_NOT_EXIST'),
    Type.Literal('WORKFLOW_TYPE_DEPRECATED'),
    Type.Literal('OPEN_CHILDREN_LIMIT_EXCEEDED'),
    Type.Literal('OPEN_WORKFLOWS_LIMIT_EXCEEDED'),
    Type.Literal('CHILD_CREATION_RATE_EXCEEDED'),
    Type.Literal('WORKFLOW_ALREADY_RUNNING'),
    Type.Literal('DEFAULT_EXECUTION_START_TO_CLOSE_TIMEOUT_UNDEFINED'),
    Type.Literal('DEFAULT_TASK_LIST_UNDEFINED'),
    Type.Literal('DEFAULT_TASK_START_TO_CLOSE_TIMEOUT_UNDEFINED'),
    Type.Literal('DEFAULT_CHILD_POLICY_UNDEFINED'),
    Type.Literal('OPERATION_NOT_PERMITTED'),
  ],
  { ref: 'StartChildWorkflowExecutionFailedCause' },
)

export type StartChildWorkflowExecutionFailedCause = Static<
  typeof StartChildWorkflowExecutionFailedCauseSchema
>

export const StartChildWorkflowExecutionFailedEventAttributesSchema = Type.Object(
  {
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({
        description:
          'The workflow type provided in the <code>StartChildWorkflowExecution</code> <a>Decision</a> that failed.',
      }),
    ]),
    cause: Type.Intersect([
      StartChildWorkflowExecutionFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. This information is generated by the system and can be useful for diagnostic purposes.</p> <note> <p>When <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision fails because it lacks sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html"> Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'The <code>workflowId</code> of the child workflow execution.' }),
    ]),
    initiatedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          "<p>When the <code>cause</code> is <code>WORKFLOW_ALREADY_RUNNING</code>, <code>initiatedEventId</code> is the ID of the <code>StartChildWorkflowExecutionInitiated</code> event that corresponds to the <code>StartChildWorkflowExecution</code> <a>Decision</a> to start the workflow execution. You can use this information to diagnose problems by tracing back the chain of events leading up to this event.</p> <p>When the <code>cause</code> isn't <code>WORKFLOW_ALREADY_RUNNING</code>, <code>initiatedEventId</code> is set to <code>0</code> because the <code>StartChildWorkflowExecutionInitiated</code> event doesn't exist.</p>",
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskCompleted</code> event corresponding to the decision task that resulted in the <code>StartChildWorkflowExecution</code> <a>Decision</a> to request this child workflow execution. This information can be useful for diagnosing problems by tracing back the chain of events.',
      }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the child workflow execution.",
        }),
      ]),
    ),
  },
  {
    ref: 'StartChildWorkflowExecutionFailedEventAttributes',
    description:
      'Provides the details of the <code>StartChildWorkflowExecutionFailed</code> event.',
  },
)

export type StartChildWorkflowExecutionFailedEventAttributes = Static<
  typeof StartChildWorkflowExecutionFailedEventAttributesSchema
>

export const FunctionIdSchema = Type.String({ ref: 'FunctionId', minLength: 1, maxLength: 256 })

export type FunctionId = Static<typeof FunctionIdSchema>

export const FunctionNameSchema = Type.String({ ref: 'FunctionName', minLength: 1, maxLength: 64 })

export type FunctionName = Static<typeof FunctionNameSchema>

export const FunctionInputSchema = Type.String({
  ref: 'FunctionInput',
  minLength: 0,
  maxLength: 32768,
})

export type FunctionInput = Static<typeof FunctionInputSchema>

export const LambdaFunctionScheduledEventAttributesSchema = Type.Object(
  {
    id: Type.Intersect([
      FunctionIdSchema,
      Type.Any({ description: 'The unique ID of the Lambda task.' }),
    ]),
    name: Type.Intersect([
      FunctionNameSchema,
      Type.Any({ description: 'The name of the Lambda function.' }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "Data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the Lambda task.",
        }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        FunctionInputSchema,
        Type.Any({ description: 'The input provided to the Lambda task.' }),
      ]),
    ),
    startToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description: 'The maximum amount of time a worker can take to process the Lambda task.',
        }),
      ]),
    ),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>LambdaFunctionCompleted</code> event corresponding to the decision that resulted in scheduling this activity task. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'LambdaFunctionScheduledEventAttributes',
    description:
      "Provides the details of the <code>LambdaFunctionScheduled</code> event. It isn't set for other event types.",
  },
)

export type LambdaFunctionScheduledEventAttributes = Static<
  typeof LambdaFunctionScheduledEventAttributesSchema
>

export const LambdaFunctionStartedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'LambdaFunctionStartedEventAttributes',
    description:
      "Provides the details of the <code>LambdaFunctionStarted</code> event. It isn't set for other event types.",
  },
)

export type LambdaFunctionStartedEventAttributes = Static<
  typeof LambdaFunctionStartedEventAttributesSchema
>

export const LambdaFunctionCompletedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this Lambda task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>LambdaFunctionStarted</code> event recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
      }),
    ]),
    result: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: 'The results of the Lambda task.' })]),
    ),
  },
  {
    ref: 'LambdaFunctionCompletedEventAttributes',
    description:
      "Provides the details of the <code>LambdaFunctionCompleted</code> event. It isn't set for other event types.",
  },
)

export type LambdaFunctionCompletedEventAttributes = Static<
  typeof LambdaFunctionCompletedEventAttributesSchema
>

export const LambdaFunctionFailedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>LambdaFunctionStarted</code> event recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
      }),
    ]),
    reason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'The reason provided for the failure.' }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: 'The details of the failure.' })]),
    ),
  },
  {
    ref: 'LambdaFunctionFailedEventAttributes',
    description:
      "Provides the details of the <code>LambdaFunctionFailed</code> event. It isn't set for other event types.",
  },
)

export type LambdaFunctionFailedEventAttributes = Static<
  typeof LambdaFunctionFailedEventAttributesSchema
>

export const LambdaFunctionTimeoutTypeSchema = Type.Literal('START_TO_CLOSE', {
  ref: 'LambdaFunctionTimeoutType',
})

export type LambdaFunctionTimeoutType = Static<typeof LambdaFunctionTimeoutTypeSchema>

export const LambdaFunctionTimedOutEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>LambdaFunctionScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskStarted</code> event that was recorded when this activity task started. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
      }),
    ]),
    timeoutType: Type.Optional(
      Type.Intersect([
        LambdaFunctionTimeoutTypeSchema,
        Type.Any({ description: 'The type of the timeout that caused this event.' }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionTimedOutEventAttributes',
    description: 'Provides details of the <code>LambdaFunctionTimedOut</code> event.',
  },
)

export type LambdaFunctionTimedOutEventAttributes = Static<
  typeof LambdaFunctionTimedOutEventAttributesSchema
>

export const ScheduleLambdaFunctionFailedCauseSchema = Type.Union(
  [
    Type.Literal('ID_ALREADY_IN_USE'),
    Type.Literal('OPEN_LAMBDA_FUNCTIONS_LIMIT_EXCEEDED'),
    Type.Literal('LAMBDA_FUNCTION_CREATION_RATE_EXCEEDED'),
    Type.Literal('LAMBDA_SERVICE_NOT_AVAILABLE_IN_REGION'),
  ],
  { ref: 'ScheduleLambdaFunctionFailedCause' },
)

export type ScheduleLambdaFunctionFailedCause = Static<
  typeof ScheduleLambdaFunctionFailedCauseSchema
>

export const ScheduleLambdaFunctionFailedEventAttributesSchema = Type.Object(
  {
    id: Type.Intersect([
      FunctionIdSchema,
      Type.Any({
        description:
          'The ID provided in the <code>ScheduleLambdaFunction</code> decision that failed. ',
      }),
    ]),
    name: Type.Intersect([
      FunctionNameSchema,
      Type.Any({ description: 'The name of the Lambda function.' }),
    ]),
    cause: Type.Intersect([
      ScheduleLambdaFunctionFailedCauseSchema,
      Type.Any({
        description:
          '<p>The cause of the failure. To help diagnose issues, use this information to trace back the chain of events leading up to this event.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
      }),
    ]),
    decisionTaskCompletedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>LambdaFunctionCompleted</code> event corresponding to the decision that resulted in scheduling this Lambda task. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
      }),
    ]),
  },
  {
    ref: 'ScheduleLambdaFunctionFailedEventAttributes',
    description:
      "Provides the details of the <code>ScheduleLambdaFunctionFailed</code> event. It isn't set for other event types.",
  },
)

export type ScheduleLambdaFunctionFailedEventAttributes = Static<
  typeof ScheduleLambdaFunctionFailedEventAttributesSchema
>

export const StartLambdaFunctionFailedCauseSchema = Type.Literal('ASSUME_ROLE_FAILED', {
  ref: 'StartLambdaFunctionFailedCause',
})

export type StartLambdaFunctionFailedCause = Static<typeof StartLambdaFunctionFailedCauseSchema>

export const CauseMessageSchema = Type.String({ ref: 'CauseMessage', maxLength: 1728 })

export type CauseMessage = Static<typeof CauseMessageSchema>

export const StartLambdaFunctionFailedEventAttributesSchema = Type.Object(
  {
    scheduledEventId: Type.Optional(
      Type.Intersect([
        EventIdSchema,
        Type.Any({
          description:
            'The ID of the <code>ActivityTaskScheduled</code> event that was recorded when this activity task was scheduled. To help diagnose issues, use this information to trace back the chain of events leading up to this event.',
        }),
      ]),
    ),
    cause: Type.Optional(
      Type.Intersect([
        StartLambdaFunctionFailedCauseSchema,
        Type.Any({
          description:
            '<p>The cause of the failure. To help diagnose issues, use this information to trace back the chain of events leading up to this event.</p> <note> <p>If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because the IAM role attached to the execution lacked sufficient permissions. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">Lambda Tasks</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
      ]),
    ),
    message: Type.Optional(
      Type.Intersect([
        CauseMessageSchema,
        Type.Any({ description: 'A description that can help diagnose the cause of the fault.' }),
      ]),
    ),
  },
  {
    ref: 'StartLambdaFunctionFailedEventAttributes',
    description:
      "Provides the details of the <code>StartLambdaFunctionFailed</code> event. It isn't set for other event types.",
  },
)

export type StartLambdaFunctionFailedEventAttributes = Static<
  typeof StartLambdaFunctionFailedEventAttributesSchema
>

export const HistoryEventSchema = Type.Object(
  {
    eventTimestamp: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time when the event occurred.' }),
    ]),
    eventType: Type.Intersect([
      EventTypeSchema,
      Type.Any({ description: 'The type of the history event.' }),
    ]),
    eventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The system generated ID of the event. This ID uniquely identifies the event with in the workflow execution history.',
      }),
    ]),
    workflowExecutionStartedEventAttributes: Type.Optional(
      Type.Intersect([
        WorkflowExecutionStartedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>WorkflowExecutionStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    workflowExecutionCompletedEventAttributes: Type.Optional(
      Type.Intersect([
        WorkflowExecutionCompletedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>WorkflowExecutionCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    completeWorkflowExecutionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        CompleteWorkflowExecutionFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>CompleteWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    workflowExecutionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        WorkflowExecutionFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>WorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    failWorkflowExecutionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        FailWorkflowExecutionFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>FailWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    workflowExecutionTimedOutEventAttributes: Type.Optional(
      Type.Intersect([
        WorkflowExecutionTimedOutEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>WorkflowExecutionTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    workflowExecutionCanceledEventAttributes: Type.Optional(
      Type.Intersect([
        WorkflowExecutionCanceledEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>WorkflowExecutionCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    cancelWorkflowExecutionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        CancelWorkflowExecutionFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>CancelWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    workflowExecutionContinuedAsNewEventAttributes: Type.Optional(
      Type.Intersect([
        WorkflowExecutionContinuedAsNewEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>WorkflowExecutionContinuedAsNew</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    continueAsNewWorkflowExecutionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        ContinueAsNewWorkflowExecutionFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ContinueAsNewWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    workflowExecutionTerminatedEventAttributes: Type.Optional(
      Type.Intersect([
        WorkflowExecutionTerminatedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>WorkflowExecutionTerminated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    workflowExecutionCancelRequestedEventAttributes: Type.Optional(
      Type.Intersect([
        WorkflowExecutionCancelRequestedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>WorkflowExecutionCancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    decisionTaskScheduledEventAttributes: Type.Optional(
      Type.Intersect([
        DecisionTaskScheduledEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>DecisionTaskScheduled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    decisionTaskStartedEventAttributes: Type.Optional(
      Type.Intersect([
        DecisionTaskStartedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>DecisionTaskStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    decisionTaskCompletedEventAttributes: Type.Optional(
      Type.Intersect([
        DecisionTaskCompletedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>DecisionTaskCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    decisionTaskTimedOutEventAttributes: Type.Optional(
      Type.Intersect([
        DecisionTaskTimedOutEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>DecisionTaskTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    activityTaskScheduledEventAttributes: Type.Optional(
      Type.Intersect([
        ActivityTaskScheduledEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ActivityTaskScheduled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    activityTaskStartedEventAttributes: Type.Optional(
      Type.Intersect([
        ActivityTaskStartedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ActivityTaskStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    activityTaskCompletedEventAttributes: Type.Optional(
      Type.Intersect([
        ActivityTaskCompletedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ActivityTaskCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    activityTaskFailedEventAttributes: Type.Optional(
      Type.Intersect([
        ActivityTaskFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    activityTaskTimedOutEventAttributes: Type.Optional(
      Type.Intersect([
        ActivityTaskTimedOutEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ActivityTaskTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    activityTaskCanceledEventAttributes: Type.Optional(
      Type.Intersect([
        ActivityTaskCanceledEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ActivityTaskCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    activityTaskCancelRequestedEventAttributes: Type.Optional(
      Type.Intersect([
        ActivityTaskCancelRequestedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ActivityTaskcancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    workflowExecutionSignaledEventAttributes: Type.Optional(
      Type.Intersect([
        WorkflowExecutionSignaledEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>WorkflowExecutionSignaled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    markerRecordedEventAttributes: Type.Optional(
      Type.Intersect([
        MarkerRecordedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>MarkerRecorded</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    recordMarkerFailedEventAttributes: Type.Optional(
      Type.Intersect([
        RecordMarkerFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>DecisionTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    timerStartedEventAttributes: Type.Optional(
      Type.Intersect([
        TimerStartedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>TimerStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    timerFiredEventAttributes: Type.Optional(
      Type.Intersect([
        TimerFiredEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>TimerFired</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    timerCanceledEventAttributes: Type.Optional(
      Type.Intersect([
        TimerCanceledEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>TimerCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    startChildWorkflowExecutionInitiatedEventAttributes: Type.Optional(
      Type.Intersect([
        StartChildWorkflowExecutionInitiatedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>StartChildWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    childWorkflowExecutionStartedEventAttributes: Type.Optional(
      Type.Intersect([
        ChildWorkflowExecutionStartedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ChildWorkflowExecutionStarted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    childWorkflowExecutionCompletedEventAttributes: Type.Optional(
      Type.Intersect([
        ChildWorkflowExecutionCompletedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ChildWorkflowExecutionCompleted</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    childWorkflowExecutionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        ChildWorkflowExecutionFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ChildWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    childWorkflowExecutionTimedOutEventAttributes: Type.Optional(
      Type.Intersect([
        ChildWorkflowExecutionTimedOutEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ChildWorkflowExecutionTimedOut</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    childWorkflowExecutionCanceledEventAttributes: Type.Optional(
      Type.Intersect([
        ChildWorkflowExecutionCanceledEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ChildWorkflowExecutionCanceled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    childWorkflowExecutionTerminatedEventAttributes: Type.Optional(
      Type.Intersect([
        ChildWorkflowExecutionTerminatedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ChildWorkflowExecutionTerminated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    signalExternalWorkflowExecutionInitiatedEventAttributes: Type.Optional(
      Type.Intersect([
        SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>SignalExternalWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    externalWorkflowExecutionSignaledEventAttributes: Type.Optional(
      Type.Intersect([
        ExternalWorkflowExecutionSignaledEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ExternalWorkflowExecutionSignaled</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    signalExternalWorkflowExecutionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        SignalExternalWorkflowExecutionFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>SignalExternalWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    externalWorkflowExecutionCancelRequestedEventAttributes: Type.Optional(
      Type.Intersect([
        ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ExternalWorkflowExecutionCancelRequested</code> then this member is set and provides detailed information about the event. It isn't set for other event types. ",
        }),
      ]),
    ),
    requestCancelExternalWorkflowExecutionInitiatedEventAttributes: Type.Optional(
      Type.Intersect([
        RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>RequestCancelExternalWorkflowExecutionInitiated</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    requestCancelExternalWorkflowExecutionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>RequestCancelExternalWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    scheduleActivityTaskFailedEventAttributes: Type.Optional(
      Type.Intersect([
        ScheduleActivityTaskFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>ScheduleActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    requestCancelActivityTaskFailedEventAttributes: Type.Optional(
      Type.Intersect([
        RequestCancelActivityTaskFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>RequestCancelActivityTaskFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    startTimerFailedEventAttributes: Type.Optional(
      Type.Intersect([
        StartTimerFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>StartTimerFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    cancelTimerFailedEventAttributes: Type.Optional(
      Type.Intersect([
        CancelTimerFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>CancelTimerFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    startChildWorkflowExecutionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        StartChildWorkflowExecutionFailedEventAttributesSchema,
        Type.Any({
          description:
            "If the event is of type <code>StartChildWorkflowExecutionFailed</code> then this member is set and provides detailed information about the event. It isn't set for other event types.",
        }),
      ]),
    ),
    lambdaFunctionScheduledEventAttributes: Type.Optional(
      Type.Intersect([
        LambdaFunctionScheduledEventAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>LambdaFunctionScheduled</code> event. It isn't set for other event types.",
        }),
      ]),
    ),
    lambdaFunctionStartedEventAttributes: Type.Optional(
      Type.Intersect([
        LambdaFunctionStartedEventAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>LambdaFunctionStarted</code> event. It isn't set for other event types.",
        }),
      ]),
    ),
    lambdaFunctionCompletedEventAttributes: Type.Optional(
      Type.Intersect([
        LambdaFunctionCompletedEventAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>LambdaFunctionCompleted</code> event. It isn't set for other event types.",
        }),
      ]),
    ),
    lambdaFunctionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        LambdaFunctionFailedEventAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>LambdaFunctionFailed</code> event. It isn't set for other event types.",
        }),
      ]),
    ),
    lambdaFunctionTimedOutEventAttributes: Type.Optional(
      Type.Intersect([
        LambdaFunctionTimedOutEventAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>LambdaFunctionTimedOut</code> event. It isn't set for other event types.",
        }),
      ]),
    ),
    scheduleLambdaFunctionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        ScheduleLambdaFunctionFailedEventAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>ScheduleLambdaFunctionFailed</code> event. It isn't set for other event types.",
        }),
      ]),
    ),
    startLambdaFunctionFailedEventAttributes: Type.Optional(
      Type.Intersect([
        StartLambdaFunctionFailedEventAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>StartLambdaFunctionFailed</code> event. It isn't set for other event types.",
        }),
      ]),
    ),
  },
  {
    ref: 'HistoryEvent',
    description:
      "<p>Event within a workflow execution. A history event can be one of these types:</p> <ul> <li> <p> <code>ActivityTaskCancelRequested</code> – A <code>RequestCancelActivityTask</code> decision was received by the system.</p> </li> <li> <p> <code>ActivityTaskCanceled</code> – The activity task was successfully canceled.</p> </li> <li> <p> <code>ActivityTaskCompleted</code> – An activity worker successfully completed an activity task by calling <a>RespondActivityTaskCompleted</a>.</p> </li> <li> <p> <code>ActivityTaskFailed</code> – An activity worker failed an activity task by calling <a>RespondActivityTaskFailed</a>.</p> </li> <li> <p> <code>ActivityTaskScheduled</code> – An activity task was scheduled for execution.</p> </li> <li> <p> <code>ActivityTaskStarted</code> – The scheduled activity task was dispatched to a worker.</p> </li> <li> <p> <code>ActivityTaskTimedOut</code> – The activity task timed out.</p> </li> <li> <p> <code>CancelTimerFailed</code> – Failed to process CancelTimer decision. This happens when the decision isn't configured properly, for example no timer exists with the specified timer Id.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A request to cancel a workflow execution failed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCanceled</code> – A child workflow execution, started by this workflow execution, was canceled and closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionCompleted</code> – A child workflow execution, started by this workflow execution, completed successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionFailed</code> – A child workflow execution, started by this workflow execution, failed to complete successfully and was closed.</p> </li> <li> <p> <code>ChildWorkflowExecutionStarted</code> – A child workflow execution was successfully started.</p> </li> <li> <p> <code>ChildWorkflowExecutionTerminated</code> – A child workflow execution, started by this workflow execution, was terminated.</p> </li> <li> <p> <code>ChildWorkflowExecutionTimedOut</code> – A child workflow execution, started by this workflow execution, timed out and was closed.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – The workflow execution failed to complete.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – The workflow execution failed to complete after being continued as a new workflow execution.</p> </li> <li> <p> <code>DecisionTaskCompleted</code> – The decider successfully completed a decision task by calling <a>RespondDecisionTaskCompleted</a>.</p> </li> <li> <p> <code>DecisionTaskScheduled</code> – A decision task was scheduled for the workflow execution.</p> </li> <li> <p> <code>DecisionTaskStarted</code> – The decision task was dispatched to a decider.</p> </li> <li> <p> <code>DecisionTaskTimedOut</code> – The decision task timed out.</p> </li> <li> <p> <code>ExternalWorkflowExecutionCancelRequested</code> – Request to cancel an external workflow execution was successfully delivered to the target execution.</p> </li> <li> <p> <code>ExternalWorkflowExecutionSignaled</code> – A signal, requested by this workflow execution, was successfully delivered to the target external workflow execution.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A request to mark a workflow execution as failed, itself failed.</p> </li> <li> <p> <code>MarkerRecorded</code> – A marker was recorded in the workflow history as the result of a <code>RecordMarker</code> decision.</p> </li> <li> <p> <code>RecordMarkerFailed</code> – A <code>RecordMarker</code> decision was returned as failed.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – Failed to process RequestCancelActivityTask decision. This happens when the decision isn't configured properly.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – Request to cancel an external workflow execution failed.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionInitiated</code> – A request was made to request the cancellation of an external workflow execution.</p> </li> <li> <p> <code>ScheduleActivityTaskFailed</code> – Failed to process ScheduleActivityTask decision. This happens when the decision isn't configured properly, for example the activity type specified isn't registered.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – The request to signal an external workflow execution failed.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionInitiated</code> – A request to signal an external workflow was made.</p> </li> <li> <p> <code>StartActivityTaskFailed</code> – A scheduled activity task failed to start.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – Failed to process StartChildWorkflowExecution decision. This happens when the decision isn't configured properly, for example the workflow type specified isn't registered.</p> </li> <li> <p> <code>StartChildWorkflowExecutionInitiated</code> – A request was made to start a child workflow execution.</p> </li> <li> <p> <code>StartTimerFailed</code> – Failed to process StartTimer decision. This happens when the decision isn't configured properly, for example a timer already exists with the specified timer Id.</p> </li> <li> <p> <code>TimerCanceled</code> – A timer, previously started for this workflow execution, was successfully canceled.</p> </li> <li> <p> <code>TimerFired</code> – A timer, previously started for this workflow execution, fired.</p> </li> <li> <p> <code>TimerStarted</code> – A timer was started for the workflow execution due to a <code>StartTimer</code> decision.</p> </li> <li> <p> <code>WorkflowExecutionCancelRequested</code> – A request to cancel this workflow execution was made.</p> </li> <li> <p> <code>WorkflowExecutionCanceled</code> – The workflow execution was successfully canceled and closed.</p> </li> <li> <p> <code>WorkflowExecutionCompleted</code> – The workflow execution was closed due to successful completion.</p> </li> <li> <p> <code>WorkflowExecutionContinuedAsNew</code> – The workflow execution was closed and a new execution of the same type was created with the same workflowId.</p> </li> <li> <p> <code>WorkflowExecutionFailed</code> – The workflow execution closed due to a failure.</p> </li> <li> <p> <code>WorkflowExecutionSignaled</code> – An external signal was received for the workflow execution.</p> </li> <li> <p> <code>WorkflowExecutionStarted</code> – The workflow execution was started.</p> </li> <li> <p> <code>WorkflowExecutionTerminated</code> – The workflow execution was terminated.</p> </li> <li> <p> <code>WorkflowExecutionTimedOut</code> – The workflow execution was closed because a time out was exceeded.</p> </li> </ul>",
  },
)

export type HistoryEvent = Static<typeof HistoryEventSchema>

export const HistoryEventListSchema = Type.Array(HistoryEventSchema, { ref: 'HistoryEventList' })

export type HistoryEventList = Static<typeof HistoryEventListSchema>

export const PageTokenSchema = Type.String({ ref: 'PageToken', maxLength: 2048 })

export type PageToken = Static<typeof PageTokenSchema>

export const HistorySchema = Type.Object(
  {
    events: Type.Intersect([
      HistoryEventListSchema,
      Type.Any({ description: 'The list of history events.' }),
    ]),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'History',
    description:
      'Paginated representation of a workflow history for a workflow execution. This is the up to date, complete and authoritative record of the events related to all tasks and events in the life of the workflow execution.',
  },
)

export type History = Static<typeof HistorySchema>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 0, maximum: 1000 })

export type PageSize = Static<typeof PageSizeSchema>

export const ReverseOrderSchema = Type.Boolean({ ref: 'ReverseOrder' })

export type ReverseOrder = Static<typeof ReverseOrderSchema>

export const GetWorkflowExecutionHistoryInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain containing the workflow execution.' }),
    ]),
    execution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({
        description: 'Specifies the workflow execution for which to return the history.',
      }),
    ]),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
      ]),
    ),
    maximumPageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
      ]),
    ),
    reverseOrder: Type.Optional(
      Type.Intersect([
        ReverseOrderSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimeStamp</code> of the events.',
        }),
      ]),
    ),
  },
  { ref: 'GetWorkflowExecutionHistoryInput' },
)

export type GetWorkflowExecutionHistoryInput = Static<typeof GetWorkflowExecutionHistoryInputSchema>

export const ActivityTypeInfoListSchema = Type.Array(ActivityTypeInfoSchema, {
  ref: 'ActivityTypeInfoList',
})

export type ActivityTypeInfoList = Static<typeof ActivityTypeInfoListSchema>

export const ActivityTypeInfosSchema = Type.Object(
  {
    typeInfos: Type.Intersect([
      ActivityTypeInfoListSchema,
      Type.Any({ description: 'List of activity type information.' }),
    ]),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ActivityTypeInfos',
    description: 'Contains a paginated list of activity type information structures.',
  },
)

export type ActivityTypeInfos = Static<typeof ActivityTypeInfosSchema>

export const ListActivityTypesInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain in which the activity types have been registered.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description: 'If specified, only lists the activity types that have this name.',
        }),
      ]),
    ),
    registrationStatus: Type.Intersect([
      RegistrationStatusSchema,
      Type.Any({ description: 'Specifies the registration status of the activity types to list.' }),
    ]),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
      ]),
    ),
    maximumPageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
      ]),
    ),
    reverseOrder: Type.Optional(
      Type.Intersect([
        ReverseOrderSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the activity types.',
        }),
      ]),
    ),
  },
  { ref: 'ListActivityTypesInput' },
)

export type ListActivityTypesInput = Static<typeof ListActivityTypesInputSchema>

export const WorkflowExecutionInfoListSchema = Type.Array(WorkflowExecutionInfoSchema, {
  ref: 'WorkflowExecutionInfoList',
})

export type WorkflowExecutionInfoList = Static<typeof WorkflowExecutionInfoListSchema>

export const WorkflowExecutionInfosSchema = Type.Object(
  {
    executionInfos: Type.Intersect([
      WorkflowExecutionInfoListSchema,
      Type.Any({ description: 'The list of workflow information structures.' }),
    ]),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowExecutionInfos',
    description: 'Contains a paginated list of information about workflow executions.',
  },
)

export type WorkflowExecutionInfos = Static<typeof WorkflowExecutionInfosSchema>

export const ListClosedWorkflowExecutionsInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that contains the workflow executions to list.',
      }),
    ]),
    startTimeFilter: Type.Optional(
      Type.Intersect([
        ExecutionTimeFilterSchema,
        Type.Any({
          description:
            '<p>If specified, the workflow executions are included in the returned results based on whether their start times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their start times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
        }),
      ]),
    ),
    closeTimeFilter: Type.Optional(
      Type.Intersect([
        ExecutionTimeFilterSchema,
        Type.Any({
          description:
            '<p>If specified, the workflow executions are included in the returned results based on whether their close times are within the range specified by this filter. Also, if this parameter is specified, the returned results are ordered by their close times.</p> <note> <p> <code>startTimeFilter</code> and <code>closeTimeFilter</code> are mutually exclusive. You must specify one of these in a request but not both.</p> </note>',
        }),
      ]),
    ),
    executionFilter: Type.Optional(
      Type.Intersect([
        WorkflowExecutionFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    closeStatusFilter: Type.Optional(
      Type.Intersect([
        CloseStatusFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only workflow executions that match this <i>close status</i> are listed. For example, if TERMINATED is specified, then only TERMINATED workflow executions are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    typeFilter: Type.Optional(
      Type.Intersect([
        WorkflowTypeFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    tagFilter: Type.Optional(
      Type.Intersect([
        TagFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>closeStatusFilter</code>, <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
      ]),
    ),
    maximumPageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
      ]),
    ),
    reverseOrder: Type.Optional(
      Type.Intersect([
        ReverseOrderSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start or the close time of the executions.',
        }),
      ]),
    ),
  },
  { ref: 'ListClosedWorkflowExecutionsInput' },
)

export type ListClosedWorkflowExecutionsInput = Static<
  typeof ListClosedWorkflowExecutionsInputSchema
>

export const DomainInfoListSchema = Type.Array(DomainInfoSchema, { ref: 'DomainInfoList' })

export type DomainInfoList = Static<typeof DomainInfoListSchema>

export const DomainInfosSchema = Type.Object(
  {
    domainInfos: Type.Intersect([
      DomainInfoListSchema,
      Type.Any({ description: 'A list of DomainInfo structures.' }),
    ]),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DomainInfos', description: 'Contains a paginated collection of DomainInfo structures.' },
)

export type DomainInfos = Static<typeof DomainInfosSchema>

export const ListDomainsInputSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
      ]),
    ),
    registrationStatus: Type.Intersect([
      RegistrationStatusSchema,
      Type.Any({ description: 'Specifies the registration status of the domains to list.' }),
    ]),
    maximumPageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
      ]),
    ),
    reverseOrder: Type.Optional(
      Type.Intersect([
        ReverseOrderSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default, the results are returned in ascending alphabetical order by <code>name</code> of the domains.',
        }),
      ]),
    ),
  },
  { ref: 'ListDomainsInput' },
)

export type ListDomainsInput = Static<typeof ListDomainsInputSchema>

export const ListOpenWorkflowExecutionsInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that contains the workflow executions to list.',
      }),
    ]),
    startTimeFilter: Type.Intersect([
      ExecutionTimeFilterSchema,
      Type.Any({
        description:
          'Workflow executions are included in the returned results based on whether their start times are within the range specified by this filter.',
      }),
    ]),
    typeFilter: Type.Optional(
      Type.Intersect([
        WorkflowTypeFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only executions of the type specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    tagFilter: Type.Optional(
      Type.Intersect([
        TagFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only executions that have the matching tag are listed.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
      ]),
    ),
    maximumPageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
      ]),
    ),
    reverseOrder: Type.Optional(
      Type.Intersect([
        ReverseOrderSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in descending order of the start time of the executions.',
        }),
      ]),
    ),
    executionFilter: Type.Optional(
      Type.Intersect([
        WorkflowExecutionFilterSchema,
        Type.Any({
          description:
            '<p>If specified, only workflow executions matching the workflow ID specified in the filter are returned.</p> <note> <p> <code>executionFilter</code>, <code>typeFilter</code> and <code>tagFilter</code> are mutually exclusive. You can specify at most one of these in a request.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'ListOpenWorkflowExecutionsInput' },
)

export type ListOpenWorkflowExecutionsInput = Static<typeof ListOpenWorkflowExecutionsInputSchema>

export const ResourceTagKeySchema = Type.String({
  ref: 'ResourceTagKey',
  minLength: 1,
  maxLength: 128,
})

export type ResourceTagKey = Static<typeof ResourceTagKeySchema>

export const ResourceTagValueSchema = Type.String({ ref: 'ResourceTagValue', maxLength: 256 })

export type ResourceTagValue = Static<typeof ResourceTagValueSchema>

export const ResourceTagSchema = Type.Object(
  {
    key: Type.Intersect([ResourceTagKeySchema, Type.Any({ description: 'The key of a tag.' })]),
    value: Type.Optional(
      Type.Intersect([ResourceTagValueSchema, Type.Any({ description: 'The value of a tag.' })]),
    ),
  },
  {
    ref: 'ResourceTag',
    description:
      '<p>Tags are key-value pairs that can be associated with Amazon SWF state machines and activities.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
  },
)

export type ResourceTag = Static<typeof ResourceTagSchema>

export const ResourceTagListSchema = Type.Array(ResourceTagSchema, { ref: 'ResourceTagList' })

export type ResourceTagList = Static<typeof ResourceTagListSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([
        ResourceTagListSchema,
        Type.Any({ description: 'An array of tags associated with the domain.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the Amazon SWF domain.' }),
    ]),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const LimitExceededFaultSchema = Type.Any({ ref: 'LimitExceededFault' })

export type LimitExceededFault = Static<typeof LimitExceededFaultSchema>

export const WorkflowTypeInfoListSchema = Type.Array(WorkflowTypeInfoSchema, {
  ref: 'WorkflowTypeInfoList',
})

export type WorkflowTypeInfoList = Static<typeof WorkflowTypeInfoListSchema>

export const WorkflowTypeInfosSchema = Type.Object(
  {
    typeInfos: Type.Intersect([
      WorkflowTypeInfoListSchema,
      Type.Any({ description: 'The list of workflow type information.' }),
    ]),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowTypeInfos',
    description: 'Contains a paginated list of information structures about workflow types.',
  },
)

export type WorkflowTypeInfos = Static<typeof WorkflowTypeInfosSchema>

export const ListWorkflowTypesInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain in which the workflow types have been registered.',
      }),
    ]),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'If specified, lists the workflow type with this name.' }),
      ]),
    ),
    registrationStatus: Type.Intersect([
      RegistrationStatusSchema,
      Type.Any({ description: 'Specifies the registration status of the workflow types to list.' }),
    ]),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p>',
        }),
      ]),
    ),
    maximumPageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. ',
        }),
      ]),
    ),
    reverseOrder: Type.Optional(
      Type.Intersect([
        ReverseOrderSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in ascending alphabetical order of the <code>name</code> of the workflow types.',
        }),
      ]),
    ),
  },
  { ref: 'ListWorkflowTypesInput' },
)

export type ListWorkflowTypesInput = Static<typeof ListWorkflowTypesInputSchema>

export const TaskTokenSchema = Type.String({ ref: 'TaskToken', minLength: 1, maxLength: 1024 })

export type TaskToken = Static<typeof TaskTokenSchema>

export const ActivityTaskSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          'The opaque string used as a handle on the task. This token is used by workers to communicate progress and response information back to the system about the task.',
      }),
    ]),
    activityId: Type.Intersect([
      ActivityIdSchema,
      Type.Any({ description: 'The unique ID of the task.' }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>ActivityTaskStarted</code> event recorded in the history.',
      }),
    ]),
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The workflow execution that started this activity task.' }),
    ]),
    activityType: Type.Intersect([
      ActivityTypeSchema,
      Type.Any({ description: 'The type of this activity task.' }),
    ]),
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'The inputs provided when the activity task was scheduled. The form of the input is user defined and should be meaningful to the activity implementation.',
        }),
      ]),
    ),
  },
  { ref: 'ActivityTask', description: 'Unit of work sent to an activity worker.' },
)

export type ActivityTask = Static<typeof ActivityTaskSchema>

export const PollForActivityTaskInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that contains the task lists being polled.',
      }),
    ]),
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({
        description:
          '<p>Specifies the task list to poll for activity tasks.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
    ]),
    identity: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description:
            'Identity of the worker making the request, recorded in the <code>ActivityTaskStarted</code> event in the workflow history. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
        }),
      ]),
    ),
  },
  { ref: 'PollForActivityTaskInput' },
)

export type PollForActivityTaskInput = Static<typeof PollForActivityTaskInputSchema>

export const DecisionTaskSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          'The opaque string used as a handle on the task. This token is used by workers to communicate progress and response information back to the system about the task.',
      }),
    ]),
    startedEventId: Type.Intersect([
      EventIdSchema,
      Type.Any({
        description:
          'The ID of the <code>DecisionTaskStarted</code> event recorded in the history.',
      }),
    ]),
    workflowExecution: Type.Intersect([
      WorkflowExecutionSchema,
      Type.Any({ description: 'The workflow execution for which this decision task was created.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({
        description: 'The type of the workflow execution for which this decision task was created.',
      }),
    ]),
    events: Type.Intersect([
      HistoryEventListSchema,
      Type.Any({
        description:
          'A paginated list of history events of the workflow execution. The decider uses this during the processing of the decision task.',
      }),
    ]),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If a <code>NextPageToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>nextPageToken</code>. Keep all other arguments unchanged.</p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call.</p>',
        }),
      ]),
    ),
    previousStartedEventId: Type.Optional(
      Type.Intersect([
        EventIdSchema,
        Type.Any({
          description:
            'The ID of the DecisionTaskStarted event of the previous decision task of this workflow execution that was processed by the decider. This can be used to determine the events in the history new since the last decision task received by the decider.',
        }),
      ]),
    ),
  },
  {
    ref: 'DecisionTask',
    description:
      'A structure that represents a decision task. Decision tasks are sent to deciders in order for them to make decisions.',
  },
)

export type DecisionTask = Static<typeof DecisionTaskSchema>

export const PollForDecisionTaskInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain containing the task lists to poll.' }),
    ]),
    taskList: Type.Intersect([
      TaskListSchema,
      Type.Any({
        description:
          '<p>Specifies the task list to poll for decision tasks.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
    ]),
    identity: Type.Optional(
      Type.Intersect([
        IdentitySchema,
        Type.Any({
          description:
            'Identity of the decider making the request, which is recorded in the DecisionTaskStarted event in the workflow history. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
        }),
      ]),
    ),
    nextPageToken: Type.Optional(
      Type.Intersect([
        PageTokenSchema,
        Type.Any({
          description:
            '<p>If <code>NextPageToken</code> is returned there are more results available. The value of <code>NextPageToken</code> is a unique pagination token for each page. Make the call again using the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token expires after 60 seconds. Using an expired pagination token will return a <code>400</code> error: "<code>Specified token has exceeded its maximum lifetime</code>". </p> <p>The configured <code>maximumPageSize</code> determines how many results can be returned in a single call. </p> <note> <p>The <code>nextPageToken</code> returned by this action cannot be used with <a>GetWorkflowExecutionHistory</a> to get the next page. You must call <a>PollForDecisionTask</a> again (with the <code>nextPageToken</code>) to retrieve the next page of history records. Calling <a>PollForDecisionTask</a> with a <code>nextPageToken</code> doesn\'t return a new decision task.</p> </note>',
        }),
      ]),
    ),
    maximumPageSize: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            '<p>The maximum number of results that are returned per call. Use <code>nextPageToken</code> to obtain further pages of results. </p> <p>This is an upper limit only; the actual number of results returned per call may be fewer than the specified maximum.</p>',
        }),
      ]),
    ),
    reverseOrder: Type.Optional(
      Type.Intersect([
        ReverseOrderSchema,
        Type.Any({
          description:
            'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimestamp</code> of the events.',
        }),
      ]),
    ),
  },
  { ref: 'PollForDecisionTaskInput' },
)

export type PollForDecisionTaskInput = Static<typeof PollForDecisionTaskInputSchema>

export const ActivityTaskStatusSchema = Type.Object(
  {
    cancelRequested: Type.Intersect([
      CanceledSchema,
      Type.Any({
        description: 'Set to <code>true</code> if cancellation of the task is requested.',
      }),
    ]),
  },
  { ref: 'ActivityTaskStatus', description: 'Status information about an activity task.' },
)

export type ActivityTaskStatus = Static<typeof ActivityTaskStatusSchema>

export const RecordActivityTaskHeartbeatInputSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results. </p> </important>',
      }),
    ]),
    details: Type.Optional(
      Type.Intersect([
        LimitedDataSchema,
        Type.Any({ description: 'If specified, contains details about the progress of the task.' }),
      ]),
    ),
  },
  { ref: 'RecordActivityTaskHeartbeatInput' },
)

export type RecordActivityTaskHeartbeatInput = Static<typeof RecordActivityTaskHeartbeatInputSchema>

export const RegisterActivityTypeInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain in which this activity is to be registered.',
      }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the activity type within the domain.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({
        description:
          '<p>The version of the activity type.</p> <note> <p>The activity type consists of the name and version, the combination of which must be unique within the domain.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A textual description of the activity type.' }),
      ]),
    ),
    defaultTaskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>If set, specifies the default maximum duration that a worker can take to process tasks of this activity type. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    defaultTaskHeartbeatTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>If set, specifies the default maximum time before which a worker processing a task of this type must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>. If the activity worker subsequently attempts to record a heartbeat or returns a result, the activity worker receives an <code>UnknownResource</code> fault. In this case, Amazon SWF no longer considers the activity task to be valid; the activity worker should clean up the activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    defaultTaskList: Type.Optional(
      Type.Intersect([
        TaskListSchema,
        Type.Any({
          description:
            "If set, specifies the default task list to use for scheduling tasks of this activity type. This default task list is used if a task list isn't provided when a task is scheduled through the <code>ScheduleActivityTask</code> <a>Decision</a>.",
        }),
      ]),
    ),
    defaultTaskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p>The default task priority to assign to the activity type. If not assigned, then <code>0</code> is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>in the <i>Amazon SWF Developer Guide</i>.</i>.</p>',
        }),
      ]),
    ),
    defaultTaskScheduleToStartTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>If set, specifies the default maximum duration that a task of this activity type can wait before being assigned to a worker. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    defaultTaskScheduleToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>If set, specifies the default maximum duration for a task of this activity type. This default can be overridden when scheduling an activity task using the <code>ScheduleActivityTask</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
  },
  { ref: 'RegisterActivityTypeInput' },
)

export type RegisterActivityTypeInput = Static<typeof RegisterActivityTypeInputSchema>

export const TypeAlreadyExistsFaultSchema = Type.Any({ ref: 'TypeAlreadyExistsFault' })

export type TypeAlreadyExistsFault = Static<typeof TypeAlreadyExistsFaultSchema>

export const RegisterDomainInputSchema = Type.Object(
  {
    name: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          '<p>Name of the domain to register. The name must be unique in the region that the domain is registered in.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A text description of the domain.' }),
      ]),
    ),
    workflowExecutionRetentionPeriodInDays: Type.Intersect([
      DurationInDaysSchema,
      Type.Any({
        description:
          '<p>The duration (in days) that records and histories of workflow executions on the domain should be kept by the service. After the retention period, the workflow execution isn\'t available in the results of visibility calls.</p> <p>If you pass the value <code>NONE</code> or <code>0</code> (zero), then the workflow execution history isn\'t retained. As soon as the workflow execution completes, the execution record and its history are deleted.</p> <p>The maximum workflow execution retention period is 90 days. For more information about Amazon SWF service limits, see: <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dg-limits.html">Amazon SWF Service Limits</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
      }),
    ]),
    tags: Type.Optional(
      Type.Intersect([
        ResourceTagListSchema,
        Type.Any({
          description:
            '<p>Tags to be added when registering a domain.</p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'RegisterDomainInput' },
)

export type RegisterDomainInput = Static<typeof RegisterDomainInputSchema>

export const DomainAlreadyExistsFaultSchema = Type.Any({ ref: 'DomainAlreadyExistsFault' })

export type DomainAlreadyExistsFault = Static<typeof DomainAlreadyExistsFaultSchema>

export const TooManyTagsFaultSchema = Type.Any({ ref: 'TooManyTagsFault' })

export type TooManyTagsFault = Static<typeof TooManyTagsFaultSchema>

export const RegisterWorkflowTypeInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain in which to register the workflow type.' }),
    ]),
    name: Type.Intersect([
      NameSchema,
      Type.Any({
        description:
          '<p>The name of the workflow type.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
    ]),
    version: Type.Intersect([
      VersionSchema,
      Type.Any({
        description:
          '<p>The version of the workflow type.</p> <note> <p>The workflow type consists of the name and version, the combination of which must be unique within the domain. To get a list of all currently registered workflow types, use the <a>ListWorkflowTypes</a> action.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
    ]),
    description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Textual description of the workflow type.' }),
      ]),
    ),
    defaultTaskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>If set, specifies the default maximum duration of decision tasks for this workflow type. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
    defaultExecutionStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>If set, specifies the default maximum duration for executions of this workflow type. You can override this default when starting an execution through the <a>StartWorkflowExecution</a> Action or <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The duration is specified in seconds; an integer greater than or equal to 0. Unlike some of the other timeout parameters in Amazon SWF, you cannot specify a value of "NONE" for <code>defaultExecutionStartToCloseTimeout</code>; there is a one-year max limit on the time that a workflow execution can run. Exceeding this limit always causes the workflow execution to time out.</p>',
        }),
      ]),
    ),
    defaultTaskList: Type.Optional(
      Type.Intersect([
        TaskListSchema,
        Type.Any({
          description:
            "If set, specifies the default task list to use for scheduling decision tasks for executions of this workflow type. This default is used only if a task list isn't provided when starting the execution through the <a>StartWorkflowExecution</a> Action or <code>StartChildWorkflowExecution</code> <a>Decision</a>.",
        }),
      ]),
    ),
    defaultTaskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p>The default task priority to assign to the workflow type. If not assigned, then <code>0</code> is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    defaultChildPolicy: Type.Optional(
      Type.Intersect([
        ChildPolicySchema,
        Type.Any({
          description:
            '<p>If set, specifies the default policy to use for the child workflow executions when a workflow execution of this type is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This default can be overridden when starting a workflow execution using the <a>StartWorkflowExecution</a> action or the <code>StartChildWorkflowExecution</code> <a>Decision</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul>',
        }),
      ]),
    ),
    defaultLambdaRole: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The default IAM role attached to this workflow type.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t specify an IAM role when you start this workflow type, the default Lambda role is attached to the execution. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'RegisterWorkflowTypeInput' },
)

export type RegisterWorkflowTypeInput = Static<typeof RegisterWorkflowTypeInputSchema>

export const RequestCancelWorkflowExecutionInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain containing the workflow execution to cancel.',
      }),
    ]),
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'The workflowId of the workflow execution to cancel.' }),
    ]),
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({ description: 'The runId of the workflow execution to cancel.' }),
      ]),
    ),
  },
  { ref: 'RequestCancelWorkflowExecutionInput' },
)

export type RequestCancelWorkflowExecutionInput = Static<
  typeof RequestCancelWorkflowExecutionInputSchema
>

export const RespondActivityTaskCanceledInputSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
      }),
    ]),
    details: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: ' Information about the cancellation.' }),
      ]),
    ),
  },
  { ref: 'RespondActivityTaskCanceledInput' },
)

export type RespondActivityTaskCanceledInput = Static<typeof RespondActivityTaskCanceledInputSchema>

export const RespondActivityTaskCompletedInputSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
      }),
    ]),
    result: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'The result of the activity task. It is a free form string that is implementation specific.',
        }),
      ]),
    ),
  },
  { ref: 'RespondActivityTaskCompletedInput' },
)

export type RespondActivityTaskCompletedInput = Static<
  typeof RespondActivityTaskCompletedInputSchema
>

export const RespondActivityTaskFailedInputSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          '<p>The <code>taskToken</code> of the <a>ActivityTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
      }),
    ]),
    reason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({ description: 'Description of the error that may assist in diagnostics.' }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: ' Detailed information about the failure.' }),
      ]),
    ),
  },
  { ref: 'RespondActivityTaskFailedInput' },
)

export type RespondActivityTaskFailedInput = Static<typeof RespondActivityTaskFailedInputSchema>

export const DecisionTypeSchema = Type.Union(
  [
    Type.Literal('ScheduleActivityTask'),
    Type.Literal('RequestCancelActivityTask'),
    Type.Literal('CompleteWorkflowExecution'),
    Type.Literal('FailWorkflowExecution'),
    Type.Literal('CancelWorkflowExecution'),
    Type.Literal('ContinueAsNewWorkflowExecution'),
    Type.Literal('RecordMarker'),
    Type.Literal('StartTimer'),
    Type.Literal('CancelTimer'),
    Type.Literal('SignalExternalWorkflowExecution'),
    Type.Literal('RequestCancelExternalWorkflowExecution'),
    Type.Literal('StartChildWorkflowExecution'),
    Type.Literal('ScheduleLambdaFunction'),
  ],
  { ref: 'DecisionType' },
)

export type DecisionType = Static<typeof DecisionTypeSchema>

export const ScheduleActivityTaskDecisionAttributesSchema = Type.Object(
  {
    activityType: Type.Intersect([
      ActivityTypeSchema,
      Type.Any({ description: ' The type of the activity task to schedule.' }),
    ]),
    activityId: Type.Intersect([
      ActivityIdSchema,
      Type.Any({
        description:
          '<p> The <code>activityId</code> of the activity task.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
      }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "Data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the activity.",
        }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The input provided to the activity task.' }),
      ]),
    ),
    scheduleToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>The maximum duration for this activity task.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A schedule-to-close timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default schedule-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    taskList: Type.Optional(
      Type.Intersect([
        TaskListSchema,
        Type.Any({
          description:
            '<p>If set, specifies the name of the task list in which to schedule the activity task. If not specified, the <code>defaultTaskList</code> registered with the activity type is used.</p> <note> <p>A task list for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
        }),
      ]),
    ),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p> If set, specifies the priority with which the activity task is to be assigned to a worker. This overrides the defaultTaskPriority specified when registering the activity type using <a>RegisterActivityType</a>. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    scheduleToStartTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p> If set, specifies the maximum duration the activity task can wait to be assigned to a worker. This overrides the default schedule-to-start timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A schedule-to-start timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default schedule-to-start timeout was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    startToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>If set, specifies the maximum duration a worker may take to process this activity task. This overrides the default start-to-close timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A start-to-close timeout for this activity task must be specified either as a default for the activity type or through this field. If neither this field is set nor a default start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    heartbeatTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>If set, specifies the maximum time before which a worker processing a task of this type must report progress by calling <a>RecordActivityTaskHeartbeat</a>. If the timeout is exceeded, the activity task is automatically timed out. If the worker subsequently attempts to record a heartbeat or returns a result, it is ignored. This overrides the default heartbeat timeout specified when registering the activity type using <a>RegisterActivityType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduleActivityTaskDecisionAttributes',
    description:
      "<p>Provides the details of the <code>ScheduleActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>activityType.name</code> – String constraint. The key is <code>swf:activityType.name</code>.</p> </li> <li> <p> <code>activityType.version</code> – String constraint. The key is <code>swf:activityType.version</code>.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type ScheduleActivityTaskDecisionAttributes = Static<
  typeof ScheduleActivityTaskDecisionAttributesSchema
>

export const RequestCancelActivityTaskDecisionAttributesSchema = Type.Object(
  {
    activityId: Type.Intersect([
      ActivityIdSchema,
      Type.Any({ description: 'The <code>activityId</code> of the activity task to be canceled.' }),
    ]),
  },
  {
    ref: 'RequestCancelActivityTaskDecisionAttributes',
    description:
      "<p>Provides the details of the <code>RequestCancelActivityTask</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type RequestCancelActivityTaskDecisionAttributes = Static<
  typeof RequestCancelActivityTaskDecisionAttributesSchema
>

export const CompleteWorkflowExecutionDecisionAttributesSchema = Type.Object(
  {
    result: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'The result of the workflow execution. The form of the result is implementation defined.',
        }),
      ]),
    ),
  },
  {
    ref: 'CompleteWorkflowExecutionDecisionAttributes',
    description:
      "<p>Provides the details of the <code>CompleteWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type CompleteWorkflowExecutionDecisionAttributes = Static<
  typeof CompleteWorkflowExecutionDecisionAttributesSchema
>

export const FailWorkflowExecutionDecisionAttributesSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description: 'A descriptive reason for the failure that may help in diagnostics.',
        }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: ' Details of the failure.' })]),
    ),
  },
  {
    ref: 'FailWorkflowExecutionDecisionAttributes',
    description:
      "<p>Provides the details of the <code>FailWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type FailWorkflowExecutionDecisionAttributes = Static<
  typeof FailWorkflowExecutionDecisionAttributesSchema
>

export const CancelWorkflowExecutionDecisionAttributesSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: ' Details of the cancellation.' })]),
    ),
  },
  {
    ref: 'CancelWorkflowExecutionDecisionAttributes',
    description:
      "<p>Provides the details of the <code>CancelWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type CancelWorkflowExecutionDecisionAttributes = Static<
  typeof CancelWorkflowExecutionDecisionAttributesSchema
>

export const ContinueAsNewWorkflowExecutionDecisionAttributesSchema = Type.Object(
  {
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The input provided to the new workflow execution.' }),
      ]),
    ),
    executionStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>If set, specifies the total duration for this workflow execution. This overrides the <code>defaultExecutionStartToCloseTimeout</code> specified when registering the workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>An execution start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this field. If neither this field is set nor a default execution start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    taskList: Type.Optional(
      Type.Intersect([
        TaskListSchema,
        Type.Any({
          description:
            'The task list to use for the decisions of the new (continued) workflow execution.',
        }),
      ]),
    ),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p> The task priority that, if set, specifies the priority for the decision tasks for this workflow execution. This overrides the defaultTaskPriority specified when registering the workflow type. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    taskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies the maximum duration of decision tasks for the new workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for the new workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    childPolicy: Type.Optional(
      Type.Intersect([
        ChildPolicySchema,
        Type.Any({
          description:
            '<p>If set, specifies the policy to use for the child workflow executions of the new execution if it is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    tagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The list of tags to associate with the new workflow execution. A maximum of 5 tags can be specified. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
        }),
      ]),
    ),
    workflowTypeVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The version of the workflow to start.' }),
      ]),
    ),
    lambdaRole: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The IAM role to attach to the new (continued) execution.' }),
      ]),
    ),
  },
  {
    ref: 'ContinueAsNewWorkflowExecutionDecisionAttributes',
    description:
      "<p>Provides the details of the <code>ContinueAsNewWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tag</code> – A tag used to identify the workflow execution</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type ContinueAsNewWorkflowExecutionDecisionAttributes = Static<
  typeof ContinueAsNewWorkflowExecutionDecisionAttributesSchema
>

export const RecordMarkerDecisionAttributesSchema = Type.Object(
  {
    markerName: Type.Intersect([
      MarkerNameSchema,
      Type.Any({ description: ' The name of the marker.' }),
    ]),
    details: Type.Optional(
      Type.Intersect([DataSchema, Type.Any({ description: ' The details of the marker.' })]),
    ),
  },
  {
    ref: 'RecordMarkerDecisionAttributes',
    description:
      "<p>Provides the details of the <code>RecordMarker</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type RecordMarkerDecisionAttributes = Static<typeof RecordMarkerDecisionAttributesSchema>

export const StartTimerDecisionAttributesSchema = Type.Object(
  {
    timerId: Type.Intersect([
      TimerIdSchema,
      Type.Any({
        description:
          '<p> The unique ID of the timer.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
      }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'The data attached to the event that can be used by the decider in subsequent workflow tasks.',
        }),
      ]),
    ),
    startToFireTimeout: Type.Intersect([
      DurationInSecondsSchema,
      Type.Any({
        description:
          '<p> The duration to wait before firing the timer.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>.</p>',
      }),
    ]),
  },
  {
    ref: 'StartTimerDecisionAttributes',
    description:
      "<p>Provides the details of the <code>StartTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type StartTimerDecisionAttributes = Static<typeof StartTimerDecisionAttributesSchema>

export const CancelTimerDecisionAttributesSchema = Type.Object(
  {
    timerId: Type.Intersect([
      TimerIdSchema,
      Type.Any({ description: ' The unique ID of the timer to cancel.' }),
    ]),
  },
  {
    ref: 'CancelTimerDecisionAttributes',
    description:
      "<p>Provides the details of the <code>CancelTimer</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type CancelTimerDecisionAttributes = Static<typeof CancelTimerDecisionAttributesSchema>

export const SignalExternalWorkflowExecutionDecisionAttributesSchema = Type.Object(
  {
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({
        description: ' The <code>workflowId</code> of the workflow execution to be signaled.',
      }),
    ]),
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({
          description: 'The <code>runId</code> of the workflow execution to be signaled.',
        }),
      ]),
    ),
    signalName: Type.Intersect([
      SignalNameSchema,
      Type.Any({
        description:
          ' The name of the signal.The target workflow execution uses the signal name and input to process the signal.',
      }),
    ]),
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            ' The input data to be provided with the signal. The target workflow execution uses the signal name and input data to process the signal.',
        }),
      ]),
    ),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'The data attached to the event that can be used by the decider in subsequent decision tasks.',
        }),
      ]),
    ),
  },
  {
    ref: 'SignalExternalWorkflowExecutionDecisionAttributes',
    description:
      "<p>Provides the details of the <code>SignalExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type SignalExternalWorkflowExecutionDecisionAttributes = Static<
  typeof SignalExternalWorkflowExecutionDecisionAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionDecisionAttributesSchema = Type.Object(
  {
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({
        description: ' The <code>workflowId</code> of the external workflow execution to cancel.',
      }),
    ]),
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({
          description: 'The <code>runId</code> of the external workflow execution to cancel.',
        }),
      ]),
    ),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'The data attached to the event that can be used by the decider in subsequent workflow tasks.',
        }),
      ]),
    ),
  },
  {
    ref: 'RequestCancelExternalWorkflowExecutionDecisionAttributes',
    description:
      "<p>Provides the details of the <code>RequestCancelExternalWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
  },
)

export type RequestCancelExternalWorkflowExecutionDecisionAttributes = Static<
  typeof RequestCancelExternalWorkflowExecutionDecisionAttributesSchema
>

export const StartChildWorkflowExecutionDecisionAttributesSchema = Type.Object(
  {
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: ' The type of the workflow execution to be started.' }),
    ]),
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({
        description:
          '<p> The <code>workflowId</code> of the workflow execution.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
      }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "The data attached to the event that can be used by the decider in subsequent workflow tasks. This data isn't sent to the child workflow execution.",
        }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'The input to be provided to the workflow execution.' }),
      ]),
    ),
    executionStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>The total duration for this workflow execution. This overrides the defaultExecutionStartToCloseTimeout specified when registering the workflow type.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>An execution start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default execution start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    taskList: Type.Optional(
      Type.Intersect([
        TaskListSchema,
        Type.Any({
          description:
            '<p>The name of the task list to be used for decision tasks of the child workflow execution.</p> <note> <p>A task list for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not contain the literal string <code>arn</code>.</p>',
        }),
      ]),
    ),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p> A task priority that, if set, specifies the priority for a decision task of this workflow execution. This overrides the defaultTaskPriority specified when registering the workflow type. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    taskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies the maximum duration of decision tasks for this workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    childPolicy: Type.Optional(
      Type.Intersect([
        ChildPolicySchema,
        Type.Any({
          description:
            '<p> If set, specifies the policy to use for the child workflow executions if the workflow execution being started is terminated by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    tagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The list of tags to associate with the child workflow execution. A maximum of 5 tags can be specified. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
        }),
      ]),
    ),
    lambdaRole: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The IAM role attached to the child workflow execution.' }),
      ]),
    ),
  },
  {
    ref: 'StartChildWorkflowExecutionDecisionAttributes',
    description:
      '<p>Provides the details of the <code>StartChildWorkflowExecution</code> decision.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this decision\'s access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tagList.member.N</code> – The key is "swf:tagList.N" where N is the tag number from 0 to 4, inclusive.</p> </li> <li> <p> <code>taskList</code> – String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.name</code> – String constraint. The key is <code>swf:workflowType.name</code>.</p> </li> <li> <p> <code>workflowType.version</code> – String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn\'t have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute\'s <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
  },
)

export type StartChildWorkflowExecutionDecisionAttributes = Static<
  typeof StartChildWorkflowExecutionDecisionAttributesSchema
>

export const ScheduleLambdaFunctionDecisionAttributesSchema = Type.Object(
  {
    id: Type.Intersect([
      FunctionIdSchema,
      Type.Any({
        description: 'A string that identifies the Lambda function execution in the event history.',
      }),
    ]),
    name: Type.Intersect([
      FunctionNameSchema,
      Type.Any({ description: 'The name, or ARN, of the Lambda function to schedule.' }),
    ]),
    control: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "The data attached to the event that the decider can use in subsequent workflow tasks. This data isn't sent to the Lambda task.",
        }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        FunctionInputSchema,
        Type.Any({ description: 'The optional input data to be supplied to the Lambda function.' }),
      ]),
    ),
    startToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            'The timeout value, in seconds, after which the Lambda function is considered to be failed once it has started. This can be any integer from 1-300 (1s-5m). If no value is supplied, than a default value of 300s is assumed.',
        }),
      ]),
    ),
  },
  {
    ref: 'ScheduleLambdaFunctionDecisionAttributes',
    description:
      'Decision attributes specified in <code>scheduleLambdaFunctionDecisionAttributes</code> within the list of decisions <code>decisions</code> passed to <a>RespondDecisionTaskCompleted</a>.',
  },
)

export type ScheduleLambdaFunctionDecisionAttributes = Static<
  typeof ScheduleLambdaFunctionDecisionAttributesSchema
>

export const DecisionSchema = Type.Object(
  {
    decisionType: Type.Intersect([
      DecisionTypeSchema,
      Type.Any({ description: 'Specifies the type of the decision.' }),
    ]),
    scheduleActivityTaskDecisionAttributes: Type.Optional(
      Type.Intersect([
        ScheduleActivityTaskDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>ScheduleActivityTask</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    requestCancelActivityTaskDecisionAttributes: Type.Optional(
      Type.Intersect([
        RequestCancelActivityTaskDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>RequestCancelActivityTask</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    completeWorkflowExecutionDecisionAttributes: Type.Optional(
      Type.Intersect([
        CompleteWorkflowExecutionDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>CompleteWorkflowExecution</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    failWorkflowExecutionDecisionAttributes: Type.Optional(
      Type.Intersect([
        FailWorkflowExecutionDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>FailWorkflowExecution</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    cancelWorkflowExecutionDecisionAttributes: Type.Optional(
      Type.Intersect([
        CancelWorkflowExecutionDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>CancelWorkflowExecution</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    continueAsNewWorkflowExecutionDecisionAttributes: Type.Optional(
      Type.Intersect([
        ContinueAsNewWorkflowExecutionDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>ContinueAsNewWorkflowExecution</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    recordMarkerDecisionAttributes: Type.Optional(
      Type.Intersect([
        RecordMarkerDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>RecordMarker</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    startTimerDecisionAttributes: Type.Optional(
      Type.Intersect([
        StartTimerDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>StartTimer</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    cancelTimerDecisionAttributes: Type.Optional(
      Type.Intersect([
        CancelTimerDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>CancelTimer</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    signalExternalWorkflowExecutionDecisionAttributes: Type.Optional(
      Type.Intersect([
        SignalExternalWorkflowExecutionDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>SignalExternalWorkflowExecution</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    requestCancelExternalWorkflowExecutionDecisionAttributes: Type.Optional(
      Type.Intersect([
        RequestCancelExternalWorkflowExecutionDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>RequestCancelExternalWorkflowExecution</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    startChildWorkflowExecutionDecisionAttributes: Type.Optional(
      Type.Intersect([
        StartChildWorkflowExecutionDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>StartChildWorkflowExecution</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
    scheduleLambdaFunctionDecisionAttributes: Type.Optional(
      Type.Intersect([
        ScheduleLambdaFunctionDecisionAttributesSchema,
        Type.Any({
          description:
            "Provides the details of the <code>ScheduleLambdaFunction</code> decision. It isn't set for other decision types.",
        }),
      ]),
    ),
  },
  {
    ref: 'Decision',
    description:
      "<p>Specifies a decision made by the decider. A decision can be one of these types:</p> <ul> <li> <p> <code>CancelTimer</code> – Cancels a previously started timer and records a <code>TimerCanceled</code> event in the history.</p> </li> <li> <p> <code>CancelWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCanceled</code> event in the history.</p> </li> <li> <p> <code>CompleteWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionCompleted</code> event in the history .</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecution</code> – Closes the workflow execution and starts a new workflow execution of the same type using the same workflow ID and a unique run Id. A <code>WorkflowExecutionContinuedAsNew</code> event is recorded in the history.</p> </li> <li> <p> <code>FailWorkflowExecution</code> – Closes the workflow execution and records a <code>WorkflowExecutionFailed</code> event in the history.</p> </li> <li> <p> <code>RecordMarker</code> – Records a <code>MarkerRecorded</code> event in the history. Markers can be used for adding custom information in the history for instance to let deciders know that they don't need to look at the history beyond the marker event.</p> </li> <li> <p> <code>RequestCancelActivityTask</code> – Attempts to cancel a previously scheduled activity task. If the activity task was scheduled but has not been assigned to a worker, then it is canceled. If the activity task was already assigned to a worker, then the worker is informed that cancellation has been requested in the response to <a>RecordActivityTaskHeartbeat</a>.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecution</code> – Requests that a request be made to cancel the specified external workflow execution and records a <code>RequestCancelExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>ScheduleActivityTask</code> – Schedules an activity task.</p> </li> <li> <p> <code>SignalExternalWorkflowExecution</code> – Requests a signal to be delivered to the specified external workflow execution and records a <code>SignalExternalWorkflowExecutionInitiated</code> event in the history.</p> </li> <li> <p> <code>StartChildWorkflowExecution</code> – Requests that a child workflow execution be started and records a <code>StartChildWorkflowExecutionInitiated</code> event in the history. The child workflow execution is a separate workflow execution with its own history.</p> </li> <li> <p> <code>StartTimer</code> – Starts a timer for this workflow execution and records a <code>TimerStarted</code> event in the history. This timer fires after the specified delay and record a <code>TimerFired</code> event.</p> </li> </ul> <p> <b>Access Control</b> </p> <p>If you grant permission to use <code>RespondDecisionTaskCompleted</code>, you can use IAM policies to express permissions for the list of decisions returned by this action as if they were members of the API. Treating decisions as a pseudo API maintains a uniform conceptual model and helps keep policies readable. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <p> <b>Decision Failure</b> </p> <p>Decisions can fail for several reasons</p> <ul> <li> <p>The ordering of decisions should follow a logical flow. Some decisions might not make sense in the current context of the workflow execution and therefore fails.</p> </li> <li> <p>A limit on your account was reached.</p> </li> <li> <p>The decision lacks sufficient permissions.</p> </li> </ul> <p>One of the following events might be added to the history to indicate an error. The event attribute's <code>cause</code> parameter indicates the cause. If <code>cause</code> is set to <code>OPERATION_NOT_PERMITTED</code>, the decision failed because it lacked sufficient permissions. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p> <ul> <li> <p> <code>ScheduleActivityTaskFailed</code> – A <code>ScheduleActivityTask</code> decision failed. This could happen if the activity type specified in the decision isn't registered, is in a deprecated state, or the decision isn't properly configured.</p> </li> <li> <p> <code>RequestCancelActivityTaskFailed</code> – A <code>RequestCancelActivityTask</code> decision failed. This could happen if there is no open activity task with the specified activityId.</p> </li> <li> <p> <code>StartTimerFailed</code> – A <code>StartTimer</code> decision failed. This could happen if there is another open timer with the same timerId.</p> </li> <li> <p> <code>CancelTimerFailed</code> – A <code>CancelTimer</code> decision failed. This could happen if there is no open timer with the specified timerId.</p> </li> <li> <p> <code>StartChildWorkflowExecutionFailed</code> – A <code>StartChildWorkflowExecution</code> decision failed. This could happen if the workflow type specified isn't registered, is deprecated, or the decision isn't properly configured.</p> </li> <li> <p> <code>SignalExternalWorkflowExecutionFailed</code> – A <code>SignalExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>RequestCancelExternalWorkflowExecutionFailed</code> – A <code>RequestCancelExternalWorkflowExecution</code> decision failed. This could happen if the <code>workflowID</code> specified in the decision was incorrect.</p> </li> <li> <p> <code>CancelWorkflowExecutionFailed</code> – A <code>CancelWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>CompleteWorkflowExecutionFailed</code> – A <code>CompleteWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> <li> <p> <code>ContinueAsNewWorkflowExecutionFailed</code> – A <code>ContinueAsNewWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution or the ContinueAsNewWorkflowExecution decision was not configured correctly.</p> </li> <li> <p> <code>FailWorkflowExecutionFailed</code> – A <code>FailWorkflowExecution</code> decision failed. This could happen if there is an unhandled decision task pending in the workflow execution.</p> </li> </ul> <p>The preceding error events might occur due to an error in the decider logic, which might put the workflow execution in an unstable state The cause field in the event structure for the error event indicates the cause of the error.</p> <note> <p>A workflow execution may be closed by the decider by returning one of the following decisions when completing a decision task: <code>CompleteWorkflowExecution</code>, <code>FailWorkflowExecution</code>, <code>CancelWorkflowExecution</code> and <code>ContinueAsNewWorkflowExecution</code>. An <code>UnhandledDecision</code> fault is returned if a workflow closing decision is specified and a signal or activity event had been added to the history while the decision task was being performed by the decider. Unlike the above situations which are logic issues, this fault is always possible because of race conditions in a distributed system. The right action here is to call <a>RespondDecisionTaskCompleted</a> without any decisions. This would result in another decision task with these new events included in the history. The decider should handle the new events and may decide to close the workflow execution.</p> </note> <p> <b>How to Code a Decision</b> </p> <p>You code a decision by first setting the decision type field to one of the above decision values, and then set the corresponding attributes field shown below:</p> <ul> <li> <p> <code> <a>ScheduleActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelActivityTaskDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CompleteWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>FailWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>ContinueAsNewWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RecordMarkerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>CancelTimerDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>SignalExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>RequestCancelExternalWorkflowExecutionDecisionAttributes</a> </code> </p> </li> <li> <p> <code> <a>StartChildWorkflowExecutionDecisionAttributes</a> </code> </p> </li> </ul>",
  },
)

export type Decision = Static<typeof DecisionSchema>

export const DecisionListSchema = Type.Array(DecisionSchema, { ref: 'DecisionList' })

export type DecisionList = Static<typeof DecisionListSchema>

export const RespondDecisionTaskCompletedInputSchema = Type.Object(
  {
    taskToken: Type.Intersect([
      TaskTokenSchema,
      Type.Any({
        description:
          '<p>The <code>taskToken</code> from the <a>DecisionTask</a>.</p> <important> <p> <code>taskToken</code> is generated by the service and should be treated as an opaque value. If the task is passed to another process, its <code>taskToken</code> must also be passed. This enables it to provide its progress and respond with results.</p> </important>',
      }),
    ]),
    decisions: Type.Optional(
      Type.Intersect([
        DecisionListSchema,
        Type.Any({
          description:
            'The list of decisions (possibly empty) made by the decider while processing this decision task. See the docs for the <a>Decision</a> structure for details.',
        }),
      ]),
    ),
    executionContext: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: 'User defined context to add to workflow execution.' }),
      ]),
    ),
  },
  {
    ref: 'RespondDecisionTaskCompletedInput',
    description: 'Input data for a TaskCompleted response to a decision task.',
  },
)

export type RespondDecisionTaskCompletedInput = Static<
  typeof RespondDecisionTaskCompletedInputSchema
>

export const SignalWorkflowExecutionInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain containing the workflow execution to signal.',
      }),
    ]),
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'The workflowId of the workflow execution to signal.' }),
    ]),
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({ description: 'The runId of the workflow execution to signal.' }),
      ]),
    ),
    signalName: Type.Intersect([
      SignalNameSchema,
      Type.Any({
        description: 'The name of the signal. This name must be meaningful to the target workflow.',
      }),
    ]),
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            "Data to attach to the <code>WorkflowExecutionSignaled</code> event in the target workflow execution's history.",
        }),
      ]),
    ),
  },
  { ref: 'SignalWorkflowExecutionInput' },
)

export type SignalWorkflowExecutionInput = Static<typeof SignalWorkflowExecutionInputSchema>

export const RunSchema = Type.Object(
  {
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdSchema,
        Type.Any({
          description:
            'The <code>runId</code> of a workflow execution. This ID is generated by the service and can be used to uniquely identify the workflow execution within a domain.',
        }),
      ]),
    ),
  },
  { ref: 'Run', description: 'Specifies the <code>runId</code> of a workflow execution.' },
)

export type Run = Static<typeof RunSchema>

export const StartWorkflowExecutionInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain in which the workflow execution is created.',
      }),
    ]),
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({
        description:
          '<p>The user defined identifier associated with the workflow execution. You can use this to associate a custom identifier with the workflow execution. You may specify the same identifier if a workflow execution is logically a <i>restart</i> of a previous execution. You cannot have two open workflow executions with the same <code>workflowId</code> at the same time within the same domain.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
      }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The type of the workflow to start.' }),
    ]),
    taskList: Type.Optional(
      Type.Intersect([
        TaskListSchema,
        Type.Any({
          description:
            '<p>The task list to use for the decision tasks generated for this workflow execution. This overrides the <code>defaultTaskList</code> specified when registering the workflow type.</p> <note> <p>A task list for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task list was specified at registration time then a fault is returned.</p> </note> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
        }),
      ]),
    ),
    taskPriority: Type.Optional(
      Type.Intersect([
        TaskPrioritySchema,
        Type.Any({
          description:
            '<p>The task priority to use for this workflow execution. This overrides any default priority that was assigned when the workflow type was registered. If not set, then the default task priority for the workflow type is used. Valid values are integers that range from Java\'s <code>Integer.MIN_VALUE</code> (-2147483648) to <code>Integer.MAX_VALUE</code> (2147483647). Higher numbers indicate higher priority.</p> <p>For more information about setting task priority, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/programming-priority.html">Setting Task Priority</a> in the <i>Amazon SWF Developer Guide</i>.</p>',
        }),
      ]),
    ),
    input: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({
          description:
            'The input for the workflow execution. This is a free form string which should be meaningful to the workflow you are starting. This <code>input</code> is made available to the new workflow execution in the <code>WorkflowExecutionStarted</code> history event.',
        }),
      ]),
    ),
    executionStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>The total duration for this workflow execution. This overrides the defaultExecutionStartToCloseTimeout specified when registering the workflow type.</p> <p>The duration is specified in seconds; an integer greater than or equal to <code>0</code>. Exceeding this limit causes the workflow execution to time out. Unlike some of the other timeout parameters in Amazon SWF, you cannot specify a value of "NONE" for this timeout; there is a one-year max limit on the time that a workflow execution can run.</p> <note> <p>An execution start-to-close timeout must be specified either through this parameter or as a default when the workflow type is registered. If neither this parameter nor a default execution start-to-close timeout is specified, a fault is returned.</p> </note>',
        }),
      ]),
    ),
    tagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The list of tags to associate with the workflow execution. You can specify a maximum of 5 tags. You can list workflow executions with a specific tag by calling <a>ListOpenWorkflowExecutions</a> or <a>ListClosedWorkflowExecutions</a> and specifying a <a>TagFilter</a>.',
        }),
      ]),
    ),
    taskStartToCloseTimeout: Type.Optional(
      Type.Intersect([
        DurationInSecondsOptionalSchema,
        Type.Any({
          description:
            '<p>Specifies the maximum duration of decision tasks for this workflow execution. This parameter overrides the <code>defaultTaskStartToCloseTimout</code> specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The duration is specified in seconds, an integer greater than or equal to <code>0</code>. You can use <code>NONE</code> to specify unlimited duration.</p> <note> <p>A task start-to-close timeout for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default task start-to-close timeout was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    childPolicy: Type.Optional(
      Type.Intersect([
        ChildPolicySchema,
        Type.Any({
          description:
            '<p>If set, specifies the policy to use for the child workflow executions of this workflow execution if it is terminated, by calling the <a>TerminateWorkflowExecution</a> action explicitly or due to an expired timeout. This policy overrides the default child policy specified when registering the workflow type using <a>RegisterWorkflowType</a>.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
    lambdaRole: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The IAM role to attach to this workflow execution.</p> <note> <p>Executions of this workflow type need IAM roles to invoke Lambda functions. If you don\'t attach an IAM role, any attempt to schedule a Lambda task fails. This results in a <code>ScheduleLambdaFunctionFailed</code> history event. For more information, see <a href="https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html">https://docs.aws.amazon.com/amazonswf/latest/developerguide/lambda-task.html</a> in the <i>Amazon SWF Developer Guide</i>.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'StartWorkflowExecutionInput' },
)

export type StartWorkflowExecutionInput = Static<typeof StartWorkflowExecutionInputSchema>

export const WorkflowExecutionAlreadyStartedFaultSchema = Type.Any({
  ref: 'WorkflowExecutionAlreadyStartedFault',
})

export type WorkflowExecutionAlreadyStartedFault = Static<
  typeof WorkflowExecutionAlreadyStartedFaultSchema
>

export const DefaultUndefinedFaultSchema = Type.Any({ ref: 'DefaultUndefinedFault' })

export type DefaultUndefinedFault = Static<typeof DefaultUndefinedFaultSchema>

export const TagResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the Amazon SWF domain.' }),
    ]),
    tags: Type.Intersect([
      ResourceTagListSchema,
      Type.Any({
        description:
          '<p>The list of tags to add to a domain. </p> <p>Tags may only contain unicode letters, digits, whitespace, or these symbols: <code>_ . : / = + - @</code>.</p>',
      }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const TerminateWorkflowExecutionInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The domain of the workflow execution to terminate.' }),
    ]),
    workflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'The workflowId of the workflow execution to terminate.' }),
    ]),
    runId: Type.Optional(
      Type.Intersect([
        WorkflowRunIdOptionalSchema,
        Type.Any({ description: 'The runId of the workflow execution to terminate.' }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        TerminateReasonSchema,
        Type.Any({ description: ' A descriptive reason for terminating the workflow execution.' }),
      ]),
    ),
    details: Type.Optional(
      Type.Intersect([
        DataSchema,
        Type.Any({ description: ' Details for terminating the workflow execution.' }),
      ]),
    ),
    childPolicy: Type.Optional(
      Type.Intersect([
        ChildPolicySchema,
        Type.Any({
          description:
            '<p>If set, specifies the policy to use for the child workflow executions of the workflow execution being terminated. This policy overrides the child policy specified for the workflow execution at registration time or when starting the execution.</p> <p>The supported child policies are:</p> <ul> <li> <p> <code>TERMINATE</code> – The child executions are terminated.</p> </li> <li> <p> <code>REQUEST_CANCEL</code> – A request to cancel is attempted for each child execution by recording a <code>WorkflowExecutionCancelRequested</code> event in its history. It is up to the decider to take appropriate actions when it receives an execution history with this event.</p> </li> <li> <p> <code>ABANDON</code> – No action is taken. The child executions continue to run.</p> </li> </ul> <note> <p>A child policy for this workflow execution must be specified either as a default for the workflow type or through this parameter. If neither this parameter is set nor a default child policy was specified at registration time then a fault is returned.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'TerminateWorkflowExecutionInput' },
)

export type TerminateWorkflowExecutionInput = Static<typeof TerminateWorkflowExecutionInputSchema>

export const UndeprecateActivityTypeInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain of the deprecated activity type.' }),
    ]),
    activityType: Type.Intersect([
      ActivityTypeSchema,
      Type.Any({ description: 'The activity type to undeprecate.' }),
    ]),
  },
  { ref: 'UndeprecateActivityTypeInput' },
)

export type UndeprecateActivityTypeInput = Static<typeof UndeprecateActivityTypeInputSchema>

export const UndeprecateDomainInputSchema = Type.Object(
  {
    name: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain of the deprecated workflow type.' }),
    ]),
  },
  { ref: 'UndeprecateDomainInput' },
)

export type UndeprecateDomainInput = Static<typeof UndeprecateDomainInputSchema>

export const UndeprecateWorkflowTypeInputSchema = Type.Object(
  {
    domain: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain of the deprecated workflow type.' }),
    ]),
    workflowType: Type.Intersect([
      WorkflowTypeSchema,
      Type.Any({ description: 'The name of the domain of the deprecated workflow type.' }),
    ]),
  },
  { ref: 'UndeprecateWorkflowTypeInput' },
)

export type UndeprecateWorkflowTypeInput = Static<typeof UndeprecateWorkflowTypeInputSchema>

export const ResourceTagKeyListSchema = Type.Array(ResourceTagKeySchema, {
  ref: 'ResourceTagKeyList',
})

export type ResourceTagKeyList = Static<typeof ResourceTagKeyListSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) for the Amazon SWF domain.' }),
    ]),
    tagKeys: Type.Intersect([
      ResourceTagKeyListSchema,
      Type.Any({ description: 'The list of tags to remove from the Amazon SWF domain.' }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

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
